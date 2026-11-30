/**
 * Sealing a monthly problem's secret part (SPEC §8.6): its marking guide, solution and time estimate are
 * encrypted to the owner's public key, so the public repository and the static site never carry them.
 * Only a holder of the private key (the Worker secret MONTHLY_PRIVATE_KEY, and the owner's own copy) can
 * open them. Anyone can seal with the committed public key, so authoring never needs the secret.
 *
 * ECDH P-256 with a fresh key per seal, HKDF-SHA-256, then AES-256-GCM with the problem ID as associated
 * data, so a sealed part can't be moved onto another problem. WebCrypto only: runs in Node and Workers.
 */
const subtle = () => globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();
const INFO = enc.encode("intellectify-monthly-v1");

const b64 = (bytes: ArrayBuffer | Uint8Array) => {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (const c of u) s += String.fromCharCode(c);
  return btoa(s);
};
const unb64 = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

/** The public half of the owner's key pair (content/monthly/public-key.json). */
export interface PublicKeyJwk {
  kty: "EC";
  crv: "P-256";
  x: string;
  y: string;
}
/** A sealed secret part as stored in a problem file: base64 of this JSON. */
interface Envelope {
  v: 1;
  /** The sender's one-off public key. */
  epk: { x: string; y: string };
  iv: string;
  ct: string;
}

const ECDH = { name: "ECDH", namedCurve: "P-256" } as const;

/** A new key pair, as JWKs. The private one goes in MONTHLY_PRIVATE_KEY and the owner's password manager. */
export async function generateKeyPair(): Promise<{ publicJwk: PublicKeyJwk; privateJwk: JsonWebKey }> {
  const pair = (await subtle().generateKey(ECDH, true, ["deriveBits"])) as CryptoKeyPair;
  const pub = await subtle().exportKey("jwk", pair.publicKey);
  return { publicJwk: { kty: "EC", crv: "P-256", x: pub.x!, y: pub.y! }, privateJwk: await subtle().exportKey("jwk", pair.privateKey) };
}

async function aesKey(shared: ArrayBuffer, usage: "encrypt" | "decrypt") {
  const base = await subtle().importKey("raw", shared, "HKDF", false, ["deriveKey"]);
  return subtle().deriveKey({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(32), info: INFO }, base, { name: "AES-GCM", length: 256 }, false, [usage]);
}

/** Encrypt `plaintext` to the owner's public key, bound to `id` (the problem ID). */
export async function seal(plaintext: string, publicJwk: PublicKeyJwk, id: string): Promise<string> {
  const recipient = await subtle().importKey("jwk", { kty: "EC", crv: "P-256", x: publicJwk.x, y: publicJwk.y }, ECDH, false, []);
  const eph = (await subtle().generateKey(ECDH, true, ["deriveBits"])) as CryptoKeyPair;
  const shared = await subtle().deriveBits({ name: "ECDH", public: recipient }, eph.privateKey, 256);
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle().encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(id) }, await aesKey(shared, "encrypt"), enc.encode(plaintext));
  const epk = await subtle().exportKey("jwk", eph.publicKey);
  const envelope: Envelope = { v: 1, epk: { x: epk.x!, y: epk.y! }, iv: b64(iv), ct: b64(ct) };
  return b64(enc.encode(JSON.stringify(envelope)));
}

/** The envelope inside a sealed string, or null if it isn't one. */
export function readEnvelope(sealed: string): Envelope | null {
  try {
    const e = JSON.parse(dec.decode(unb64(sealed.replace(/\s+/g, "")))) as Partial<Envelope>;
    const ok = e.v === 1 && typeof e.epk?.x === "string" && typeof e.epk?.y === "string" && typeof e.iv === "string" && typeof e.ct === "string";
    return ok ? (e as Envelope) : null;
  } catch {
    return null;
  }
}

/** Decrypt a sealed part with the private key. Throws if the key, the ID or the data don't match. */
export async function open(sealed: string, privateJwk: JsonWebKey, id: string): Promise<string> {
  const e = readEnvelope(sealed);
  if (!e) throw new Error("not a sealed monthly part");
  const own = await subtle().importKey("jwk", privateJwk, ECDH, false, ["deriveBits"]);
  const sender = await subtle().importKey("jwk", { kty: "EC", crv: "P-256", x: e.epk.x, y: e.epk.y }, ECDH, false, []);
  const shared = await subtle().deriveBits({ name: "ECDH", public: sender }, own, 256);
  try {
    const pt = await subtle().decrypt({ name: "AES-GCM", iv: unb64(e.iv), additionalData: enc.encode(id) }, await aesKey(shared, "decrypt"), unb64(e.ct));
    return dec.decode(pt);
  } catch {
    throw new Error(`can't open the sealed part of ${id}: wrong key, or it belongs to another problem`);
  }
}
