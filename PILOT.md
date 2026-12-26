# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**26 December 2026 · Private Windows preview · Deployment on hold**

**The invoice list that lost two approvals now returns both with their source notes.** The test asked for every approved invoice except one. One valid approval shared a note with the excluded invoice. In a fresh local-model run the answer included the two right people, invoice IDs and accounts. The excluded invoice stayed out and both source references survived reopening.

The fresh model answered correctly without needing the correction. To check the correction itself, we replayed three earlier model replies with both note orders and both identifier orders. All 12 combinations kept the two verified approvals. Separate scripted checks met 190 invoice, 70 account-holder and 40 withdrawal expectations. These groups overlap. Check the underlying note before acting on any account or approval.

## Local model results

We repeated the same 167 questions with Qwen 3.5 4B running locally. The app made 159 model calls and answered eight turns directly. All 167 displayed replies matched the saved text after reopening. The measures overlap.

| Measure | Previous preview | This build |
|---|---:|---:|
| Exact displayed answers | 141/147 | 141/147 |
| Passed every strict check | 105/167 | 103/167 |
| Fresh note selection matched | 163/167 | 163/167 |
| Selection including inherited sources matched | 167/167 | 167/167 |
| Saved references matched | 155/167 | 155/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 16/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |

Two questions gained a strict pass and four lost one. All four losses kept their previous displayed text. The 12 source mismatches were 11 UNKNOWN replies and one refusal to confirm an approver. These still count as misses.

Of the 139 model replies with an exact target, 97 matched before processing. The app recovered 36 more and answered eight directly. Six missed the exact target on approval questions. Three gave sentences instead of names, two described an individual's denial and one declined to confirm an approver. A separate 851-turn scripted comparison remained unchanged, including unresolved wording and ambiguous names.

## Language and startup

The multilingual test used 20 generations and two local replies. Seven generations matched the requested format before processing. All 22 displays kept the identifiers and expected references, and 21 matched the target format. One French answer used *gris* instead of *grise*. All 18 script checks passed. These checks do not establish general language accuracy.

| Measurement | Previous preview | This build |
|---|---:|---:|
| First page, paired median of four launches per build | 1.596 s | 1.596 s |
| First cold model call | 136.7 s | 134.1 s |
| Submit to correct visible answer, separate cold browser run | 160.9 s | 148.8 s |
| Submit to correct visible answer with the model warm | 1.28 s | 1.33 s |

The first model call spent 55.6 seconds loading and 78.5 seconds processing the prompt. Across five prepared runs, the median from starting the test to the first chat return was 163.8 seconds. The warm response alone leaves out that wait. A single cold comparison cannot establish a sustained speedup.

## Installation and recovery

Two Windows builds produced identical private archives. There were 6,453 distinct Python passes, two skips, 1,834 distinct JavaScript passes, two PowerShell probes, 12 source walkthroughs and two packaged walkthroughs. The skips involved the Windows PowerShell 5.1 execution policy and unavailable symlink privileges. All 88 targeted Linux checks passed.

Use an approved 64-bit PowerShell 7.2 or later on Windows x64. The operator guide includes a version check for Windows PowerShell 5.1. Keep the existing execution policy intact.

Local tests covered recovery, user isolation, interrupted calendar actions and reconnecting paired desks. Clean Windows installation, two real user logins, live service tests and delivery between two physical PCs remain unverified.

All 871 dependency entries matched the draft inventory. The check found 40 additional host files outside the installer selection. Independent approval is pending. All four scripts remain unsigned and no eligible local signing certificate was present. **There is no trusted installer for distribution.**

## Next five priorities

1. **Approval and account answers.** Retest exclusions, withdrawn approvals and conflicting notes. Distinguish an individual denial from an unknown approver and clarify ambiguous account holders.
2. **Trusted signing.** Obtain independent inventory approval and an authorized publisher. Verify each returned script, timestamp and job ID on clean Windows. Test interrupted and late returns.
3. **First useful answer.** Measure repeated cold launches through the first correct answer. Track load and prompt processing, immediate submission, cancellation and recovery.
4. **Windows and owner controls.** Test upgrade, repair and rollback under two logins. Verify that a reviewed action can run only once, against its intended target, and that changing access cancels the approval.
5. **Connected actions.** Revoke mail or calendar consent during a pending change. Preserve drafts and time zones. Reconnect two real PCs and check that a delayed acknowledgment never causes a second delivery.
