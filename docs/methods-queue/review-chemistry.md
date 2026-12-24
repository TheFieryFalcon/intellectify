# Chemistry: Review Log

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-24 12:37

| Skill, quiz or Challenge | Reviewed (UTC) | Questions checked | Fixes made |
|---|---|---|---|
| `chem.atoms.atomic-structure` | 2026-12-24 01:46 | 17 and the tutorial | 0 |
| `chem.atoms.periodic-trends` | 2026-12-24 01:46 | 25 and the tutorial | 3: the right option was always B in `similar-reactions` and always A in `largest-atom`, whatever the variant, and the app doesn't shuffle options, so the options now have different orders; part (b) of `beryllium-and-aluminum` asks for any property that must differ, but its rubric accepted only the valency |
| `chem.atoms.spectroscopy` | 2026-12-24 01:46 | 17 and the tutorial | 2: the tutorial said an atom in the ground state absorbs all the wavelengths that it emits, which is false for jumps between two higher levels, and `levels-from-six-lines` tests exactly this; `right-lamp-for-the-job` was about mercury atoms in a flame, but mercury is measured as a cold vapor, so it is now about cadmium |
| `chem.atoms.isotopes` | 2026-12-24 06:42 | 13 and the tutorial | 2: `separating-uranium` said that no chemical reaction can separate uranium's isotopes, which is false (chemical exchange has done it) and clashes with `how-identical-are-they`, so it now asks why it is hard; the tutorial said that an unstable nucleus "breaks down", now "decays" |
| `chem.atoms.relative-atomic-mass` | 2026-12-24 06:42 | 16 and the tutorial | 1: `abundance-of-the-lighter` rated 1430 for the tutorial's Example 3 with new numbers, now 1390 (Tier 2) |
| `chem.materials.mixtures` | 2026-12-24 06:42 | 12 and the tutorial | 1: `three-solids` rated 1440 for the tutorial's Example 3 with one more step, now 1390 (Tier 2) |
| `chem.materials.nanomaterials` | 2026-12-24 06:42 | 12 and the tutorial | 0 |
| `chem.materials.ionic-formulas` | 2026-12-24 07:43 | 17 and the tutorial | 1: part (b) of `fluoride-in-teeth` gave a point for why fluoride can replace hydroxide, but asked only about oxide, so it now asks for both |
| `chem.materials.ionic-bonding` | 2026-12-24 07:43 | 17 and the tutorial | 2: the right option was always B in `what-the-bond-is`, so its variants now have different orders (its distractor also said "oxide atoms", now "oxygen atoms"); `four-sodium-halides` rated 1460 for the argument of the tutorial's Example 3, now 1390 (Tier 2) |
| `chem.materials.metallic-bonding` | 2026-12-24 07:43 | 16 and the tutorial | 1: `sodium-and-aluminum` rated 1470 for the tutorial's Example 3 with one more step, now 1390 (Tier 2) |
| `chem.materials.covalent-molecular` | 2026-12-24 07:43 | 16 and the tutorial | 0 |
| `chem.materials.covalent-networks` | 2026-12-24 08:42 | 16 and the tutorial | 0 |
| `chem.materials.bonding-properties` | 2026-12-24 08:42 | 25 and the tutorial | 1: `two-chlorides` rated 1430 for the tutorial's Example 2 with other substances, now 1390 (Tier 2) |
| `chem.materials.percentage-composition` | 2026-12-24 08:42 | 13 and the tutorial | 1: `ore-for-a-target` asks for the appropriate number of significant figures, but one variant gave a mass of 250 kg, which could have 2 or 3, now 245 kg |
| `chem.materials.naming-hydrocarbons` | 2026-12-24 11:43 | 17 and the tutorial | 5: the tutorial defined an alkane as any hydrocarbon with only single bonds, which includes rings, so CₙH₂ₙ₊₂ was wrong for some of them and `only-one-product` had a second answer (cyclooctane), and an alkane is now a chain; two variants of `branched-alkene-structure` rejected correct formulas such as `CH3CH=C(CH2CH3)CH3`; the title of `carbon-atoms-from-a-mass` said "alkene" for the alkane variants too; `branched-alkene-structure` rated 1470 for the tutorial's Example 3 with another molecule, now 1390 (Tier 2), and `structure-with-branches`, which is easier, 1410, now 1380 |
| `chem.materials.hydrocarbon-reactions` | 2026-12-24 11:43 | 16 and the tutorial | 0 |
| `chem.reactions.equations` | 2026-12-24 11:43 | 19 and the tutorial | 1: `a-precipitate-forms` rated 1440 for the tutorial's Example 3 with other substances, now 1390 (Tier 2) |
| `chem.reactions.enthalpy` | 2026-12-24 11:43 | 16 and the tutorial | 1: `heat-for-a-given-amount` rated 1400 for the tutorial's Example 3 with other values, now 1390 (Tier 2) |

## Needs the Owner

- `chem.atoms.atomic-structure` (`configuration-of-an-ion`): the answer is 2, 8, 8 for all four variants, so a student who meets it again already knows it. Its three answer boxes don't allow an ion with the configuration 2, 8. Decide whether to change it.
- The 3 skills logged on 2026-12-24 took about 5 minutes by the clock. Answers were worked out from the stems for every variant, with the written ones in outline, and written down before the solutions were opened. The scratch file kept final answers and key points, not full working. Values such as radii, ionization energies and wavelengths were checked from memory, not against a data book. Decide whether that is enough, as for the same question in `review-y11.md`.
- The 4 skills logged later on 2026-12-24 (isotopes to nanomaterials) were checked in the same way: answers from the stems for every variant, with written ones in outline, noted before the solutions were opened, and facts checked from memory. The same decision covers them.
- `chem.atoms.relative-atomic-mass`: none of its calculated questions asks for the appropriate number of significant figures (`workOutSigFigs`), although `docs/science-questions.md` wants about 1 in 10 across Chemistry. Decide whether each skill needs one.
- The 4 skills logged after those (ionic formulas to covalent molecular substances) were checked in the same way: short answers and key points noted from the stems before the solutions were opened, not full working, and facts checked from memory. The same decision covers them.
- `chem.materials.percentage-composition` (`water-in-the-crystals`, 1580): it finds x from a percentage of water in a few routine steps, but `crucible-data` in `chem.reactions.mass-stoichiometry`, which finds x from measured masses, is rated 1520. So it may be Tier 3 (about 1500). Decide the rating.
- `chem.materials.percentage-composition` (`nitrogen-for-the-money`, 1450) and `chem.reactions.mole` (`cheapest-magnesium`, 1480): both compare two solids by the cost of one element in them. Decide whether to keep both.
- The 3 skills logged last on 2026-12-24 (covalent networks to percentage composition) were checked in the same way: calculated answers from the stems for every variant, with a script, and key points for the written ones, noted before the solutions were opened, and facts checked from memory. The same decision covers them.
- `chem.reactions.equations`: only `vinegar-reactions` needs an organic salt written, and the tutorial doesn't mention the metal-last rule (the ionic formulas tutorial does). `docs/science-questions.md` wants such questions at more than one tier in every skill where these salts appear. Decide whether to add one, and a line in the tutorial.
- `chem.materials.hydrocarbon-reactions` (`four-bottles-of-c4h8`): the rubric also accepts a ring of 3 carbon atoms with a methyl group for S, which stays orange with bromine water. Such small rings do react slowly with bromine. Decide whether to accept only the ring of 4.
- `chem.materials.naming-hydrocarbons`: the tutorial's definition of an alkene still covers rings such as cyclohexene, which don't fit CₙH₂ₙ. Decide whether to limit it to chains, as for alkanes.
- The 4 skills from naming hydrocarbons to energy changes, logged on 2026-12-24, were checked in under 10 minutes by the clock, CI included. Short answers for the questions, with written ones in outline and some equations balanced by hand without notes, were written down before the solutions were opened, and facts were checked from memory. The same decision as above covers them.
