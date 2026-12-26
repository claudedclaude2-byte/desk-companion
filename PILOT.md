# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**26 December 2026 · Private Windows preview · Deployment on hold**

**Check the current source note before acting on an approval or an account number.** The latest preview stopped showing a withdrawn approval in all eight cases that failed in the previous preview. It kept the remaining valid invoice and account through repeat requests and reopening. The scripted checks covered 190 invoice cases, 70 account-holder cases and a separate set of 40 withdrawal checks. These sets overlap.

In a separate live test, the assistant left out two valid approvals. The question asked for every approved invoice except one. The excluded invoice shared a note with a valid one. The app supplied both valid approvals to the local model and hid the excluded record’s details. The model named both valid invoices, then said none matched. The app withheld the answer and saved no references.

A separate correction recovered both approvals and their citations in all 12 replays of three recorded replies across different note and identifier orders. It passed 2,925 focused tests. Two builds produced identical archives. The live scores below remain those of the preview that missed the list. The correction needs its own full comparison.

## Local model results

We repeated the same 167 questions with Qwen 3.5 4B running locally. The app made 159 model calls and answered eight turns directly. All 167 displayed replies matched the saved text after reopening. The measures overlap.

| Measure | Previous preview | This build |
|---|---:|---:|
| Exact displayed answers | 141/147 | 141/147 |
| Passed every strict check | 107/167 | 105/167 |
| Fresh note selection matched | 163/167 | 163/167 |
| Selection including inherited sources matched | 167/167 | 167/167 |
| Saved references matched | 158/167 | 155/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |

One question gained a strict pass and three lost one. Of the 12 reference mismatches, ten displayed `UNKNOWN`, one declined to identify an approver and one withheld the valid invoice list. A consulted note does not always support a positive answer. The invoice list had no exact-text target, so its omission did not lower the 141/147 score.

Of the 139 generated turns with exact targets, 98 matched before processing. The app brought another 35 to the requested text. The eight direct replies also matched. The six remaining differences were three full-sentence approvals, two individual denials and one refusal.

## Language and startup

All 22 replies in the separate multilingual test matched the expected format, identifiers and saved references. All 18 script checks passed. The model matched the format unaided in six of its 20 replies. The app handled two repeats directly. These checks cover selected phrases and languages.

| Measurement | Previous preview | This build |
|---|---:|---:|
| First page, median of four paired launches per build | 1.572 s | 1.535 s |
| First cold model call | 170.3 s | 136.7 s |
| Submit to first correct visible answer in a separate cold browser test | 184.5 s | 160.9 s |
| Submit to correct visible answer with the model warm | 1.34 s | 1.28 s |

The page appeared earlier in all four paired launches. The cold model call spent 56.1 seconds loading and 80.6 seconds processing the prompt. In five preloaded trials the median first call took 1.97 seconds, but the median time from starting the test process through that response was 165.3 seconds. One cold browser run per build gives too little evidence to attribute the difference to a code change.

## Installation and recovery

Two Windows builds produced identical private archives. The full run recorded 6,435 distinct Python passes, 1,834 JavaScript passes, two PowerShell probes and 12 browser walkthroughs. Two checks were skipped because of local script and symbolic-link permissions. Privacy and Plans passed again from the package. All 80 targeted Linux checks passed.

Use an approved 64-bit PowerShell 7.2 or later on Windows x64. The operator guide includes a version check for Windows PowerShell 5.1. Keep the existing execution policy intact.

Local tests covered recovery, user isolation, interrupted calendar actions and reconnecting paired desks. Clean Windows installation, two real user logins, live service tests and delivery between two physical PCs remain unverified.

All 871 dependency entries matched the draft inventory. The check found 40 additional host files outside the installer selection. Independent approval is pending. All four scripts remain unsigned and no eligible local signing certificate was present. **There is no trusted installer for distribution.**

## Next five priorities

1. **Invoice and account accuracy** — Verify every exclusion case in both note orders on the next full build. Keep withdrawn approvals out of repeats. Check current and older identifiers, ambiguous names and leading zeros.
2. **Trusted signing** — Obtain independent inventory approval and an authorized publisher identity. Sign and timestamp the four scripts, reject late or mismatched returns and check the final package on clean Windows.
3. **First useful answer** — Repeat matched cold and warm runs. Separate loading, prompt processing and display. Test immediate questions, cancellation and recovery.
4. **Windows recovery** — Interrupt upgrade, repair and rollback under two logins. Check drafts, restore choices and shortcuts for each user.
5. **Connected actions** — Revoke mailbox or calendar consent during a pending action. Check the original result before retrying. Reconnect two PCs and verify one delivery to the intended desk.
