# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**26 December 2026 · Private Windows preview · Deployment on hold**

**Check the current note before acting on a payment, approval or account number.** The latest preview recovered both valid approvals in an invoice search that previously returned neither. The excluded invoice shared a note with one of the valid approvals. The final answer left it out, kept both current references and survived reopening. The underlying model still mentioned the excluded invoice, so this turn missed the strict check.

A separate test found a serious limitation. After an approval was withdrawn, the preview accepted a deliberately outdated list and cited the note in eight Serbian test cases. These were scripted replies, so they tell us what the app allowed through. They do not measure how often the model produces this error.

Two further private builds of a proposed correction produced identical archives. With scripted replies, the correction met all 190 invoice checks, all 70 account-holder checks and 40 checks covering withdrawal, retries and reopening. The full Windows and live model results below apply to the earlier preview.

## Local model results

We repeated the same 167 questions with Qwen 3.5 4B running locally. The app made 159 model calls and handled eight turns directly. All 167 displayed answers matched the saved text after reopening. The measures overlap.

| Measure | Previous preview | This build |
|---|---:|---:|
| Exact displayed answers | 141/147 | 141/147 |
| Passed every strict check | 105/167 | 107/167 |
| Fresh note selection matched | 163/167 | 163/167 |
| Selection including inherited sources matched | 167/167 | 167/167 |
| Saved references matched | 156/167 | 158/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |

Three questions gained a strict pass and one lost it. All nine saved-reference misses were `UNKNOWN` answers without a citation. A note the assistant consulted may be insufficient to support an answer.

Among the 139 generated turns with an exact-text target, 100 matched before processing. App checks brought another 33 to the requested text. The eight direct replies also matched. The remaining six were full sentences about a named person's approval or denial. One Cyrillic follow-up contained a grammatical error.

## Language and startup

In a separate 22-turn test, the app made 20 model calls and handled two repeats directly. All 22 turns preserved the expected identifiers and references. The displayed format matched in 21 of 22 turns. The French answer used *gris* where the test expected *grise*. All 18 script checks passed. Six of the 20 generated replies matched the requested format before processing. These checks cover a limited set of phrases and languages.

| Measurement | Previous preview | This build |
|---|---:|---:|
| First page in a paired comparison, median of four launches each | 1.60 s | 1.55 s |
| First cold model call | 135.6 s | 170.3 s |
| Submit to correct answer visible in a separate cold browser trial | 144.5 s | 184.5 s |
| Submit to correct answer visible with the model warm | 1.32 s | 1.34 s |

The app now loads the PDF reader and image library on first use. The page appeared earlier in all four paired comparisons. The first answer took longer in the separate cold trial. The cold model call spent 69.3 seconds loading and 100.9 seconds processing the prompt. In five other trials, starting the model in advance gave a median first chat call of 2.05 seconds. The median from starting the test process through that first response was still 185.5 seconds. More paired runs are needed to tell how much of the difference will repeat.

## Installation and recovery

Two Windows builds produced identical private archives. The full run recorded 6,144 distinct Python passes, 1,834 JavaScript passes, two PowerShell probes and 12 browser walkthroughs. Two checks were skipped because of local script and symbolic-link permissions. Privacy and Plans passed again from the package. All 72 targeted Linux checks passed.

Use an approved 64-bit PowerShell 7.2 or later on Windows x64. The operator guide includes a version check for Windows PowerShell 5.1. Keep the existing execution policy intact.

Local simulations covered recovery, switching users, interrupted calendar actions and reconnecting paired desks. We still need clean Windows installation, separate user logins, live service tests and delivery between two physical PCs.

The signing handoff can now check a return against the expected job ID. All 871 dependency entries matched the draft inventory. The check found 40 additional host files outside the installer selection. Independent approval is pending. All four scripts are unsigned and there was no eligible local signing certificate. **There is no trusted installer for distribution.**

## Next five priorities

1. **Invoice and account accuracy** — Integrate the withdrawal correction and repeat the full test and model comparison. Test current and retired accounts, ambiguous owners, stale replies and saved references across languages.
2. **Trusted signing** — Obtain independent inventory approval and an authorized publisher identity. Sign and timestamp all four scripts. Check the exact returned package on clean Windows and reject delayed or mismatched returns.
3. **Time to first answer** — Repeat matched cold and warm trials. Measure model loading, prompt processing and the first correct visible answer separately. Test immediate submission, cancellation and recovery.
4. **Windows recovery** — Interrupt upgrade, repair and rollback under two logins. Verify that drafts, restore choices and shortcuts stay with the right user.
5. **Connected actions** — Revoke mailbox or calendar access during a pending request. Check the original result before retrying. Re-pair two physical PCs and verify one delivery to the intended peer without transferring private notes.

