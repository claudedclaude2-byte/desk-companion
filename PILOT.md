# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**26 December 2026 · Private Windows preview · Deployment on hold**

**Check the original note before acting on a payment, approval or account number.** The latest build corrected an error where the assistant cited a recorded approval as evidence of a denial. In nine scripted tests across English and both Serbian scripts, the app withheld answers that reversed a decision or treated a request as a denial. It kept all three explicit denials with their references.

A second check kept all 12 accurate filing statements with the right source. It withheld all 24 statements that reused the right filename but changed the person or falsely denied the filing. These are tests with deliberately selected replies. They measure which replies the app accepts. They cannot estimate how frequently the model makes these errors.

The assistant can still leave useful information out. In a live invoice search, the model claimed there was only one approval and then named another. Both records were available. The app withheld the contradictory answer, so the user received neither record.

Current and previous account IDs can also be hard to distinguish. In a separate set of 54 scripted scenarios, the app gave the correct current ID six times, asked for clarification 30 times and withheld 18 answers. None of the 54 met every check.

## Local model results

We repeated the same 167 questions with Qwen 3.5 4B running locally. The app made 159 model calls and handled eight turns directly. All 167 displayed answers matched the saved text after reopening. The measures overlap.

| Measure | Previous preview | This build |
|---|---:|---:|
| Exact displayed answers | 141/147 | 141/147 |
| Passed every strict check | 109/167 | 105/167 |
| Fresh note selection matched | 163/167 | 163/167 |
| Selection including inherited sources matched | 167/167 | 167/167 |
| Saved references matched | 157/167 | 156/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |

Two questions gained a strict pass and six lost one. Only the invoice-list refusal changed the displayed answer among the six losses. The other five missed checks on the model's response before the app processed it. The 11 saved-reference misses were ten `UNKNOWN` replies and the invoice-list refusal.

The six exact-text misses were approval questions. Three answers named the correct person in a full sentence. Three reported that a specific person did not approve the invoice and added a follow-up question. All six diverged from the expected short form.

## Language and startup

In a separate 22-turn test, the app made 20 model calls and handled two repeats locally. All 22 displayed answers met the format and reference checks. All 18 language and script checks passed. Six of the 20 generated replies matched the requested format before processing. These examples cover a limited set of phrases and languages.

| Measurement | Previous preview | This build |
|---|---:|---:|
| First page, median of four launches per build | 1.613 s | 1.615 s |
| First cold model call | 160.4 s | 135.6 s |
| Submit to correct answer visible in a separate cold browser trial | 161.5 s | 144.5 s |
| Submit to correct answer visible with the model warm | 1.33 s | 1.32 s |

The cold call spent 54.1 seconds loading and 81.4 seconds processing the prompt. The first useful answer remains slow. One cold comparison cannot establish a repeatable improvement.

## Installation and recovery

Two Windows builds produced identical private archives. The full run recorded 6,012 distinct Python passes, 1,791 JavaScript passes, two PowerShell probes and 12 browser walkthroughs. Two Windows checks were skipped because of local script and symbolic-link permissions. Privacy and Plans passed again from the package. All 66 targeted Linux checks passed.

A separate operator guide update now gives Windows PowerShell 5.1 users an upgrade instruction before opening the diagnostic script. Its checks recorded 225 passes and one policy skip. Use an approved 64-bit PowerShell 7.2 or later on Windows x64. Keep the existing execution policy intact.

Local simulations covered recovery, calendar interruptions, pairing and late responses. We still need clean Windows installation, separate user logins, live mail and calendar tests, and delivery between two physical PCs.

All 871 dependency entries matched the draft inventory. The check also found 40 additional host files outside the installer selection. Independent approval is pending. All four scripts are unsigned and there was no eligible local signing certificate. **There is no trusted installer for distribution.**

## Next five priorities

1. **Trusted signing** — Obtain independent approval for the inventory and an authorized publisher identity. Sign and timestamp all four scripts. Verify the returned build on clean Windows and reject old or incomplete returns.
2. **Personal answers and startup** — Return complete verified invoice lists when the evidence permits. Preserve the distinction between a checked note and a citation. Clarify ambiguous names and current versus retired IDs. Repeat cold and warm measurements with the same model and settings.
3. **Windows recovery** — Interrupt upgrade, repair and rollback under two logins. Verify drafts, restore choices and shortcuts stay with the right user.
4. **Mail and calendar** — Change accounts or revoke access during a pending action. Check the original outcome before retrying. Preserve drafts, dates and time zones.
5. **Two desks** — Disconnect and pair two physical PCs again. Test similar names and delayed receipts. Verify one delivery to the intended peer and no transfer of private notes.
