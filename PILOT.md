# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**21 December 2026 · Private Windows preview · Deployment on hold**

This build improves what the assistant sends to its local model. In the cases we tested, forgetting, editing, excluding or pausing a note kept an old account number out of the next unrelated request, even when the number had been typed into the earlier question. The question stayed visible in chat. An unrelated conversation stayed available too.

**Check the original note before relying on a file reference.** In three scripted cases, the local model received a filename for a different invoice or a filing the note denied. The app refused all three proposed claims. When we changed the filenames to a quoted name containing parentheses, it accepted three false claims and attached a source. A separate fix passed 1,303 focused tests, including the quoted filenames and matching positive controls. It is awaiting integration and a fresh build. This warning applies to the current preview.

## How accurate are the answers?

We compared 167 fictional turns on the same local Qwen 3.5 4B model. The app used 159 model calls and answered eight turns directly. Twenty invoice questions used structured checks, leaving 147 exact-text comparisons. The measures overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 103/167 | 107/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the test target | 156/167 | 155/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Service start to first reply | 188 s | 167 s |

The strict score checks the original model reply, the displayed text and the saved evidence. Five turns gained strict matches and one lost a match. No exact-text verdict changed. Of the 60 turns that missed a strict check, 51 still displayed the expected exact text. One run cannot establish a lasting improvement in speed or accuracy.

- **Approvals.** Three answers named the right person in a full sentence. Three described a denial or declined to identify an approver. The test expected `UNKNOWN` when there was no evidence of who approved. One Cyrillic follow-up also had a grammar error.
- **References.** Eleven saved-reference differences were exact `UNKNOWN` replies. The twelfth was a refusal to name an approver. The app can consult a note without treating it as proof of an answer.
- **Startup.** The first model call took 136 seconds, including 54 seconds loading and 81 seconds processing the prompt. The next 38 calls took a median of 1.8 seconds. We still need to measure when the first text appears in the desktop window.

## Language switching

In a separate 22-turn exercise, the assistant retrieved an account in English, repeated it in both Serbian scripts with its leading zero intact and switched to another person's account. It copied two repeats directly from current evidence. The local model generated the other 20 replies.

All 22 displayed replies preserved the expected identifiers and references. All 18 quoted tags and writing-system checks passed, including right-to-left examples. Both missing and conflicting records produced the expected abstention. The final text matched 21 of 22 expected formats. The French answer used *gris* for grey where the test expected *grise*. Only 6 of 20 original generations matched the requested format before app processing. These short examples do not measure general fluency.

## What else ran

| Check | Result |
| --- | --- |
| Windows rebuild | Two byte-identical private archives, each containing 381 application files. |
| Python | 4,912 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the account lacked symbolic-link permission. |
| JavaScript | 1,711 distinct named passes including five parent results. All 632 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running package from one ZIP. Plans passed from the other. |
| Focused Linux checks | On Python 3.12, 14 retrieval tests and four language checks passed. This covered selected source modules only. |
| Scripted privacy checks | All 96 account checks, 156 subject switches and 71 observations covering typed IDs and retired sources met their criteria. These used fictional data and controlled replies. |
| Invoice evidence | All 75 scored adjacent-record checks passed. A separate 166-case replay still flagged the same 14 refusals for investigation. The quoted filename cases above came from additional tests. |
| Recovery and consent | Repair tests checked that unreadable records and manual backups survived cleanup. Existing Windows and consent checks covered parts of 12 interruption scenarios. Dedicated accounts and a real second Windows profile remain outstanding. |
| Team | Seven simulated delivery and reconnect sequences passed. Real two-PC verification remains outstanding. |

**There is no public installer.** All 871 files in the text-only setup matched the draft inventory. Independent approval is pending. The test PC had no eligible publisher certificate. All four scripts remain unsigned. Timestamps and publisher trust on clean Windows remain unverified.

## Next five priorities

1. **Trusted signing.** Obtain independent approval of the inventory. Verify all four scripts, their timestamps and the publisher on an authorized station. Test that an interrupted signing attempt cannot reuse an older package.
2. **Personal answers.** Bind every file reference to the right record, including quoted names and paths. Preserve valid approvers. Retest the broader refusals, improve multilingual clarifications and measure time to first visible text.
3. **Windows recovery.** Interrupt an upgrade and try repair and rollback on clean Windows. Check which installation starts at sign-in, who owns the shortcuts and whether drafts stay separate across profiles.
4. **Mail and calendar.** Revoke access and switch dedicated accounts during a pending action. Inspect the outcome of a lost response before allowing another explicit confirmation.
5. **Two desks.** Disconnect after a reviewed handoff, reconnect and pair again. Verify one copy at the intended recipient, no duplicate on retry and no adjacent private material.
