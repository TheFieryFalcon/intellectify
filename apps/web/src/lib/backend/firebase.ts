import { FirebaseError, initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  linkWithCredential,
  linkWithPopup,
  signInWithCredential,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import { addDoc, arrayUnion, collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getDocFromServer, getDocs, getDocsFromServer, getFirestore, deleteField, onSnapshot, increment, limit, orderBy, query, runTransaction, serverTimestamp, setDoc, Timestamp, updateDoc, where, writeBatch } from "firebase/firestore";
import { emptyEconomy, type EconomyState } from "@intellectify/engine";
import { mergeAchievements, mergeProfile, mergeProgress } from "../claim";
import { loadCourseIndex } from "../courses";
import { DEVICE } from "../sync";
import { OWNER_UIDS } from "./context";
import { EconomyMoved, emptyProfile, emptyProgress, type AchievementRecord, type AttemptRecord, type Backend, type Ban, type ChallengeState, type MarkingJob, type MonthlyRecord, type MonthlySubmission, type PastPaperMarks, type Post, type Profile, type PublicProfile, type Report, type StoredSkillState, type ThreadSummary, type User } from "./types";

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

/** Plain-English messages for the auth errors students can actually hit. */
const AUTH_MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/user-not-found": "Wrong email or password.",
  "auth/invalid-email": "That email address isn't valid.",
  "auth/email-already-in-use": "An account with that email already exists. Sign in instead.",
  "auth/account-exists-with-different-credential": "That email already has an account with a password. Log in with your email instead.",
  "auth/provider-already-linked": "This account already has that login.",
  "auth/weak-password": "Use a password of at least 6 characters.",
  "auth/missing-password": "Enter your password.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "Couldn't reach the server. Check your connection.",
  "auth/popup-blocked": "Your browser blocked the Google sign-in window. Allow pop-ups and try again.",
  "auth/operation-not-allowed": "This sign-in method isn't enabled for the project yet.",
  "auth/admin-restricted-operation": "This sign-in method isn't enabled for the project yet.",
  "auth/unauthorized-domain": "This site isn't on the project's list of authorized domains.",
};

/** Rethrow Firebase auth errors with a readable message. Returns silently if the user closed the popup. */
function friendly(err: unknown): never | void {
  if (err instanceof FirebaseError) {
    if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") return;
    throw new Error(AUTH_MESSAGES[err.code] ?? "Sign-in failed. Try again.");
  }
  throw err;
}

/**
 * Firestore layout (docs/SPEC.md §17.3):
 *   users/{uid}                                  profile
 *   users/{uid}/courses/{course}                 rollupRanks
 *   users/{uid}/courses/{course}/skillStates/{skillId}
 *   users/{uid}/courses/{course}/responseSkillStates/{id}
 *   users/{uid}/courses/{course}/attempts/{attemptId}
 *   users/{uid}/courses/{course}/challenges/{sectionId}   Section Challenge progress
 *   users/{uid}/courses/{course}/meta/achievements         achievement stats and earned dates
 *   users/{uid}/markingJobs/{jobId}                         free-response answers and their LLM marks
 *   monthly/{key}/students/{uid}                            a monthly problem record (SPEC §8.6)
 *   monthly/{key}/students/{uid}/submissions/{id}           its marked submissions
 */
export function createFirebaseBackend(config: FirebaseConfig): Backend {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  // Local testing against the Firebase emulators (auth 9099, Firestore 8089): VITE_FIREBASE_EMULATOR=1 pnpm dev.
  if (import.meta.env.DEV && import.meta.env.VITE_FIREBASE_EMULATOR === "1") {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8089);
  }
  const courseDoc = (uid: string, course: string) => doc(db, "users", uid, "courses", course);
  const economyDoc = (uid: string) => doc(db, "users", uid, "meta", "economy");
  /** The saved economy, with server timestamps as ms. */
  const toEconomy = (d: Record<string, unknown> | undefined): EconomyState | null => {
    if (!d) return null;
    const at = d.researchCreditedAt as Timestamp | undefined;
    const { clock: _clock, ...rest } = d;
    return { ...emptyEconomy(), ...(rest as Partial<EconomyState>), researchCreditedAt: at ? at.toMillis() : null };
  };

  const toProfile = (d: Record<string, unknown>): Profile => {
    const at = d.changedAt as Timestamp | undefined;
    return { ...emptyProfile(), ...(d as Partial<Profile>), ...(at ? { changedAt: at.toMillis() } : {}) };
  };
  /** Goes on the profile with every save another device should read (SPEC §17.2a). */
  const mark = () => ({ changedAt: serverTimestamp(), changedBy: DEVICE });
  const markChanged = (uid: string) => setDoc(doc(db, "users", uid), mark(), { merge: true });
  /** The account's saved name, once it's known to differ from the sign-in's copy. */
  let savedName: { uid: string; name: string } | null = null;

  const listeners = new Set<(u: User | null) => void>();
  const toUser = (u: FirebaseUser): User => ({
    uid: u.uid,
    displayName: (savedName?.uid === u.uid && savedName.name) || u.displayName || u.email?.split("@")[0] || (u.isAnonymous ? `Anonymous ${u.uid.slice(0, 4)}` : "Student"),
    email: u.email,
    local: false,
    anonymous: u.isAnonymous,
    google: u.providerData.some((p) => p.providerId === "google.com"),
    joined: u.metadata.creationTime ? Date.parse(u.metadata.creationTime) || undefined : undefined,
  });
  const emit = (u: FirebaseUser | null) => listeners.forEach((l) => l(u ? toUser(u) : null));

  // Emit only once Firebase knows who is signed in: before that, currentUser is null even for a signed-in
  // student, and treating that as "signed out" sent them to the login page mid-load.
  onAuthStateChanged(auth, (u) => emit(u));

  /** Everything an anonymous account holds, read while still signed in to it (SPEC §2.1a). */
  async function exportAccount(uid: string) {
    const courses = (await loadCourseIndex(fetch)).map((c) => c.id);
    const [profile, jobs, perCourse] = await Promise.all([
      api.loadProfile(uid),
      api.loadMarkingJobs(uid),
      Promise.all(courses.map(async (c) => ({ c, progress: await api.loadProgress(uid, c), achievements: await api.loadAchievements(uid, c) }))),
    ]);
    return { profile, jobs, perCourse };
  }

  /** Merge an anonymous account's progress into the account now signed in. */
  async function importInto(uid: string, from: Awaited<ReturnType<typeof exportAccount>>) {
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Perth" }).format(new Date());
    const merged = mergeProfile(await api.loadProfile(uid), from.profile, day);
    await setDoc(doc(db, "users", uid), JSON.parse(JSON.stringify({ xp: merged.xp, questionXpAt: merged.questionXpAt, placement: merged.placement, yearGroup: merged.yearGroup, hideYear12: merged.hideYear12, daily: merged.daily, stats: merged.stats, peeks: merged.peeks ?? {}, iterate: merged.iterate ?? {}, courses: merged.courses, defaultCourse: merged.defaultCourse })), { merge: true });
    for (const { c, progress, achievements } of from.perCourse) {
      const changes = mergeProgress(await api.loadProgress(uid, c), progress);
      if (Object.keys(changes.skills).length || Object.keys(changes.responseSkills).length) await api.saveResult(uid, c, changes, null);
      if (achievements) await api.updateAchievements(uid, c, (saved) => mergeAchievements(saved, achievements)!);
    }
    for (const job of from.jobs) await api.saveMarkingJob(uid, job);
  }

  const api: Backend = {
    kind: "firebase",
    onUser(cb) {
      listeners.add(cb);
      void auth.authStateReady().then(() => {
        if (listeners.has(cb)) cb(auth.currentUser ? toUser(auth.currentUser) : null);
      });
      return () => listeners.delete(cb);
    },
    async signInWithGoogle() {
      await signInWithPopup(auth, new GoogleAuthProvider()).catch(friendly);
    },
    async signInWithEmail(email, password) {
      await signInWithEmailAndPassword(auth, email.trim(), password).catch(friendly);
    },
    async signUpWithEmail(name, email, password) {
      try {
        const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await updateProfile(user, { displayName: name.trim() });
          await setDoc(doc(db, "users", user.uid), { displayName: name.trim(), nameSet: true }, { merge: true });
          emit(auth.currentUser);
        }
      } catch (err) {
        friendly(err);
      }
    },
    async sendPasswordReset(email) {
      await sendPasswordResetEmail(auth, email.trim()).catch(friendly);
    },
    async signInAsGuest() {
      // Anonymous accounts work on any domain, so deploy previews can be tested without adding them to Firebase.
      await signInAnonymously(auth).catch(friendly);
    },
    async signOut() {
      await signOut(auth);
    },
    async upgradeWithGoogle() {
      const anon = auth.currentUser;
      if (!anon?.isAnonymous) return false;
      try {
        await linkWithPopup(anon, new GoogleAuthProvider());
        return true;
      } catch (err) {
        if (err instanceof FirebaseError && err.code === "auth/credential-already-in-use") {
          // That Google account already has an Intellectify account: log in to it and bring this progress along.
          const cred = GoogleAuthProvider.credentialFromError(err);
          if (!cred) throw new Error("Couldn't sign in with Google. Try again.");
          const data = await exportAccount(anon.uid);
          await signInWithCredential(auth, cred);
          await importInto(auth.currentUser!.uid, data);
          return true;
        }
        friendly(err);
        return false;
      }
    },
    async upgradeWithEmail(mode, name, email, password) {
      const anon = auth.currentUser;
      if (!anon?.isAnonymous) return false;
      if (mode === "sign-up") {
        try {
          await linkWithCredential(anon, EmailAuthProvider.credential(email.trim(), password));
        } catch (err) {
          friendly(err);
          return false;
        }
        if (name.trim()) {
          await updateProfile(anon, { displayName: name.trim() });
          await setDoc(doc(db, "users", anon.uid), { displayName: name.trim(), nameSet: true }, { merge: true });
        }
        return true;
      }
      const data = await exportAccount(anon.uid);
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (err) {
        friendly(err);
        return false;
      }
      await importInto(auth.currentUser!.uid, data);
      return true;
    },
    async loadProfile(uid) {
      // From the server only: a cached copy can be partial (e.g. just the "last seen" fields written at
      // sign-in), and treating it as the whole profile once reset a student's data. Offline → it throws.
      return toProfile((await getDocFromServer(doc(db, "users", uid))).data() ?? {});
    },
    watchProfile(uid, cb) {
      return onSnapshot(
        doc(db, "users", uid),
        { includeMetadataChanges: true },
        (d) => {
          // Only what the server holds: a cached copy can be partial (see loadProfile).
          if (!d.metadata.fromCache && !d.metadata.hasPendingWrites && d.exists()) cb(toProfile(d.data()));
        },
        () => {
          /* signed out, or refused: coming back to the page still reads the latest */
        },
      );
    },
    useName(uid, name) {
      const u = auth.currentUser;
      if (u?.uid !== uid || (savedName?.uid === uid && savedName.name === name)) return;
      savedName = { uid, name };
      if (u.displayName !== name) void updateProfile(u, { displayName: name }).catch(() => {});
      emit(u);
    },
    async saveShiftKeys(uid, keys) {
      // mergeFields replaces the whole map, so keys set back to their default disappear.
      await setDoc(doc(db, "users", uid), { shiftKeys: keys }, { mergeFields: ["shiftKeys"] });
    },
    async savePeeks(uid, changes) {
      // Entry by entry, so a peek made on another device stays.
      const peeks = Object.fromEntries(Object.entries(changes).map(([k, t]) => [k, t ?? deleteField()]));
      await setDoc(doc(db, "users", uid), { peeks }, { merge: true });
    },
    async setPlacement(uid, placement) {
      await setDoc(doc(db, "users", uid), { placement }, { merge: true });
    },
    async setDisplayName(u, name) {
      // The saved copies first: if they're refused, nothing has changed. They win over the sign-in's own copy.
      const batch = writeBatch(db);
      batch.set(doc(db, "users", u.uid), { displayName: name, nameSet: true }, { merge: true });
      if (!u.anonymous) batch.set(doc(db, "publicProfiles", u.uid), { displayName: name }, { merge: true });
      await batch.commit();
      savedName = { uid: u.uid, name };
      if (auth.currentUser) await updateProfile(auth.currentUser, { displayName: name }).catch(() => {});
      emit(auth.currentUser);
    },
    async grantXp(u, grant) {
      const batch = writeBatch(db);
      const own: Record<string, unknown> = { xp: increment(grant.amount) };
      if (grant.questionId) own.questionXpAt = { [grant.questionId]: Date.now(), ...(grant.generationId ? { [grant.generationId]: Date.now() } : {}) };
      if (grant.visitDay) own.lastVisitDay = grant.visitDay;
      batch.set(doc(db, "users", u.uid), own, { merge: true });
      await batch.commit();
    },
    async markSeen(u) {
      // Keep a small profile document (name, email, last seen) for profiles and leaderboards.
      await setDoc(doc(db, "users", u.uid), { displayName: u.displayName, email: u.email, lastSeen: serverTimestamp() }, { merge: true });
    },
    async saveDaily(u, daily) {
      await setDoc(doc(db, "users", u.uid), { daily }, { merge: true });
    },
    async savePublic(u, stats, pub, economy) {
      // The economy (SPEC §13.10) saves with it, only over the copy it was worked out from, so two devices saving at
      // once both count. Its two counters move by increments; Firestore rules refuse any lowering.
      await runTransaction(db, async (tx) => {
        if (economy) {
          const last = ((await tx.get(economyDoc(u.uid))).data()?.saveIds as string[] | undefined)?.at(-1) ?? null;
          if (last !== economy.after) throw new EconomyMoved();
          const { researchCreditedAt: _r, ...fields } = economy.fields as typeof economy.fields & { researchCreditedAt?: unknown };
          tx.set(economyDoc(u.uid), { ...JSON.parse(JSON.stringify(fields)), lemmasEarned: increment(economy.earned), lemmasSpent: increment(economy.spent) }, { merge: true });
        }
        tx.set(doc(db, "users", u.uid), { stats, ...mark() }, { merge: true });
        // Public mirror for leaderboards and profiles (SPEC §12.2). Anonymous test accounts stay off it.
        // Courses merge key by key, so a course not touched this session keeps its last mirror.
        if (!u.anonymous) tx.set(doc(db, "publicProfiles", u.uid), JSON.parse(JSON.stringify(pub)), { merge: true });
      });
    },
    async saveSettings(uid, settings) {
      await setDoc(doc(db, "users", uid), settings, { merge: true });
    },
    async dismissHubNote(uid, id) {
      await setDoc(doc(db, "users", uid), { hubNotes: arrayUnion(id) }, { merge: true });
    },
    async loadEconomy(uid) {
      return toEconomy((await getDocFromServer(economyDoc(uid))).data());
    },
    async creditResearch(uid, credit) {
      // The server's clock: stamp it on the document, then read it back inside the transaction, so a
      // changed device clock gains nothing (SPEC §13.3).
      await setDoc(economyDoc(uid), { clock: serverTimestamp() }, { merge: true });
      return runTransaction(db, async (tx) => {
        const snap = await tx.get(economyDoc(uid));
        const data = snap.data() ?? {};
        const saved = toEconomy(data)!;
        const now = (data.clock as Timestamp | undefined)?.toMillis() ?? Date.now();
        const r = credit(saved, now);
        const next = { ...saved, lemmasEarned: saved.lemmasEarned + r.lemmas, researchHours: saved.researchHours + r.hours, researchCreditedAt: r.creditedAt };
        tx.set(economyDoc(uid), { lemmasEarned: next.lemmasEarned, researchHours: next.researchHours, researchCreditedAt: Timestamp.fromMillis(r.creditedAt) }, { merge: true });
        return next;
      });
    },
    async listThreads() {
      const snap = await getDocs(query(collection(db, "discussions"), orderBy("updatedAt", "desc"), limit(300)));
      return snap.docs.map((d) => ({ ...(d.data() as Omit<ThreadSummary, "key">), key: d.id }));
    },
    async loadPosts(key) {
      const snap = await getDocs(query(collection(db, "discussions", key, "posts"), orderBy("at", "asc"), limit(1000)));
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Post, "id">), id: d.id }));
    },
    async addPost(u, t, body, parent, name) {
      const ref = doc(collection(db, "discussions", t.key, "posts"));
      const post: Post = { id: ref.id, uid: u.uid, name, body, at: Date.now(), parent };
      // One transaction: the post, and the thread's count and search text.
      await runTransaction(db, async (tx) => {
        const threadRef = doc(db, "discussions", t.key);
        const prev = (await tx.get(threadRef)).data() as Partial<ThreadSummary> | undefined;
        tx.set(threadRef, { day: t.day, course: t.course, year: t.year, questionId: t.questionId, posts: (prev?.posts ?? 0) + 1, updatedAt: post.at, text: `${prev?.text ?? ""}\n${body}`.slice(-200000) });
        tx.set(ref, { uid: post.uid, name, body, at: post.at, parent });
      });
      return post;
    },
    async deletePost(key, post) {
      await runTransaction(db, async (tx) => {
        const threadRef = doc(db, "discussions", key);
        const prev = (await tx.get(threadRef)).data() as ThreadSummary | undefined;
        if (prev) tx.set(threadRef, { ...prev, posts: Math.max(0, prev.posts - 1), text: prev.text.replace(`\n${post.body}`, "") });
        tx.delete(doc(db, "discussions", key, "posts", post.id));
      });
    },
    async addReport(u, r) {
      await addDoc(collection(db, "reports"), JSON.parse(JSON.stringify({ ...r, uid: u.uid, name: u.displayName, at: Date.now(), status: "open" })));
    },
    async confirmedReports(uid, course) {
      const snap = await getDocs(query(collection(db, "reports"), where("uid", "==", uid), where("course", "==", course), where("status", "==", "confirmed")));
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Report, "id">), id: d.id }));
    },
    async isAdmin() {
      const u = auth.currentUser;
      return !!u && (OWNER_UIDS.includes(u.uid) || (await u.getIdTokenResult()).claims.admin === true);
    },
    async listReports() {
      const snap = await getDocs(query(collection(db, "reports"), orderBy("at", "desc"), limit(500)));
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Report, "id">), id: d.id }));
    },
    async setReportStatus(id, status) {
      await updateDoc(doc(db, "reports", id), { status });
    },
    async listBans() {
      const snap = await getDocsFromServer(collection(db, "bans"));
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Ban, "uid">), uid: d.id }));
    },
    async setBan(uid, until) {
      const by = auth.currentUser?.uid;
      if (!by) throw new Error("Not signed in");
      await setDoc(doc(db, "bans", uid), { at: Date.now(), until, by });
    },
    async liftBan(uid) {
      await deleteDoc(doc(db, "bans", uid));
    },
    async listPublic() {
      const snap = await getDocs(query(collection(db, "publicProfiles"), limit(1000)));
      return snap.docs
        .map((d) => ({ ...(d.data() as Partial<PublicProfile>), uid: d.id }))
        .filter((p) => typeof p.xp === "number")
        .map((p) => ({ displayName: "Student", stats: null, daily: null, achievements: {}, courses: {}, updatedAt: 0, ...p }) as PublicProfile);
    },
    async loadAchievements(uid, course) {
      const d = await getDocFromServer(doc(courseDoc(uid, course), "meta", "achievements"));
      return d.exists() ? (d.data() as AchievementRecord) : null;
    },
    async updateAchievements(uid, course, update) {
      const ref = doc(courseDoc(uid, course), "meta", "achievements");
      return runTransaction(db, async (tx) => {
        const saved = await tx.get(ref);
        const next = update(saved.exists() ? (saved.data() as AchievementRecord) : null);
        tx.set(ref, JSON.parse(JSON.stringify(next)));
        return next;
      });
    },
    async loadPastPaperMarks(uid, course) {
      const d = await getDocFromServer(doc(db, "users", uid, "pastPapers", course));
      return { papers: {}, ...(d.exists() ? (d.data() as Partial<PastPaperMarks>) : {}) };
    },
    async savePastPaperMark(uid, course, year, record) {
      // Only this paper's field is replaced (mergeFields), so other papers are never touched and parts left out go.
      const ref = doc(db, "users", uid, "pastPapers", course);
      if (record) await setDoc(ref, { papers: { [year]: record } }, { mergeFields: [`papers.${year}`] });
      else await updateDoc(ref, { [`papers.${year}`]: deleteField() });
      void markChanged(uid).catch(() => {});
    },
    async loadMonthly(key, uid) {
      const d = await getDocFromServer(doc(db, "monthly", key, "students", uid));
      return d.exists() ? (d.data() as MonthlyRecord) : null;
    },
    async listMonthly(key) {
      const snap = await getDocsFromServer(collection(db, "monthly", key, "students"));
      return snap.docs.map((d) => d.data() as MonthlyRecord);
    },
    async addMonthlySubmission(key, uid, submission, update) {
      const ref = doc(db, "monthly", key, "students", uid);
      return runTransaction(db, async (tx) => {
        const saved = await tx.get(ref);
        const next = update(saved.exists() ? (saved.data() as MonthlyRecord) : null);
        // The moderator's review is theirs to write: never send it back.
        const { review: _review, ...mine } = next;
        tx.set(doc(ref, "submissions", submission.id), JSON.parse(JSON.stringify(submission)));
        tx.set(ref, JSON.parse(JSON.stringify(mine)), { merge: true });
        return next;
      });
    },
    async saveMonthlyFollowUp(key, uid, followUp) {
      await updateDoc(doc(db, "monthly", key, "students", uid), { followUp: JSON.parse(JSON.stringify(followUp)) });
    },
    async listMonthlySubmissions(key, uid) {
      const snap = await getDocsFromServer(query(collection(db, "monthly", key, "students", uid, "submissions"), orderBy("at", "desc")));
      return snap.docs.map((d) => d.data() as MonthlySubmission);
    },
    async reviewMonthly(key, uid, review) {
      await updateDoc(doc(db, "monthly", key, "students", uid), { review: JSON.parse(JSON.stringify(review)) });
    },
    async loadMarkingJobs(uid, since) {
      const jobs = collection(db, "users", uid, "markingJobs");
      const snap = await getDocsFromServer(since === undefined ? query(jobs, orderBy("createdAt", "desc"), limit(100)) : query(jobs, where("updatedAt", ">", since), limit(100)));
      return snap.docs.map((d) => d.data() as MarkingJob);
    },
    async saveMarkingJob(uid, job) {
      // Firestore rejects undefined values; a JSON round trip drops them.
      const batch = writeBatch(db);
      batch.set(doc(db, "users", uid, "markingJobs", job.id), JSON.parse(JSON.stringify(job)));
      batch.set(doc(db, "users", uid), mark(), { merge: true });
      await batch.commit();
    },
    async updateMarkingJob(uid, id, update) {
      const ref = doc(db, "users", uid, "markingJobs", id);
      return runTransaction(db, async (tx) => {
        const snap = await tx.get(ref);
        const saved = snap.exists() ? (snap.data() as MarkingJob) : null;
        const next = update(saved);
        if (!next) return saved;
        const clean = JSON.parse(JSON.stringify(next)) as MarkingJob;
        tx.set(ref, clean);
        tx.set(doc(db, "users", uid), mark(), { merge: true });
        return clean;
      });
    },
    async idToken() {
      return auth.currentUser ? auth.currentUser.getIdToken() : null;
    },
    async loadChallenge(uid, course, section) {
      const d = await getDocFromServer(doc(courseDoc(uid, course), "challenges", section));
      return d.exists() ? (d.data() as ChallengeState) : null;
    },
    async saveChallenge(uid, course, section, state) {
      const ref = doc(courseDoc(uid, course), "challenges", section);
      if (state) await setDoc(ref, state);
      else await deleteDoc(ref);
      void markChanged(uid).catch(() => {});
    },
    async loadProgress(uid, course, since) {
      const progress = emptyProgress();
      const base = courseDoc(uid, course);
      const changed = (name: string) => (since === undefined ? query(collection(base, name)) : query(collection(base, name), where("updatedAt", ">", since)));
      const [meta, skills, rs] = await Promise.all([
        getDocFromServer(base),
        getDocsFromServer(changed("skillStates")),
        getDocsFromServer(changed("responseSkillStates")),
      ]);
      progress.rollupRanks = (meta.data()?.rollupRanks as typeof progress.rollupRanks) ?? {};
      skills.forEach((d) => (progress.skills[d.id] = d.data() as StoredSkillState));
      rs.forEach((d) => (progress.responseSkills[d.id] = d.data() as StoredSkillState));
      return progress;
    },
    async loadStates(uid, course, skills, responseSkills) {
      const base = courseDoc(uid, course);
      const read = async (name: string, ids: string[]) => {
        const docs = await Promise.all(ids.map((id) => getDocFromServer(doc(base, name, id))));
        return Object.fromEntries(docs.filter((d) => d.exists()).map((d) => [d.id, d.data() as StoredSkillState]));
      };
      const [a, b] = await Promise.all([read("skillStates", skills), read("responseSkillStates", responseSkills)]);
      return { skills: a, responseSkills: b };
    },
    async loadAttempts(uid, course, since, max) {
      const snap = await getDocsFromServer(query(collection(courseDoc(uid, course), "attempts"), where("at", ">", since), orderBy("at", "desc"), limit(max)));
      return snap.docs.map((d) => d.data() as AttemptRecord);
    },
    async saveResult(uid, course, changes, attempt) {
      const base = courseDoc(uid, course);
      const batch = writeBatch(db);
      for (const [id, s] of Object.entries(changes.skills)) batch.set(doc(base, "skillStates", id), s);
      for (const [id, s] of Object.entries(changes.responseSkills)) batch.set(doc(base, "responseSkillStates", id), s);
      batch.set(base, { rollupRanks: changes.rollupRanks }, { merge: true });
      if (attempt) batch.set(doc(base, "attempts", attempt.id), attempt);
      await batch.commit();
    },
  };
  return api;
}
