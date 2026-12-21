# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**21 December 2026 · Private Windows preview · Deployment on hold**

This build handles more ways of asking who owns an account and which file belongs to an invoice. In 52 focused checks, it kept unrelated filenames out of the answer and blocked invented qualifications about the account holder.

**Before relying on a reply, check the original note.** In broader scripted tests, an account conflict could send both candidate numbers to the local model before the app refused to choose. After a note was forgotten, an earlier question could still supply the old name or a number typed into the chat. No wrong number appeared in the tested replies. A repair is being tested separately. Forgetting a note leaves your visible conversation intact.

## How accurate are the answers?

We ran 167 fictional turns against the rebuilt archive with the same local Qwen 3.5 4B model. An update interrupted the trial between groups. We verified the receipts for the first 85 turns, then ran the remaining 82 on the identical archive. The app used 159 model calls and answered eight turns directly. Twenty invoice questions used structured checks, leaving 147 exact-text comparisons. The measures overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 105/167 | 103/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the test target | 153/167 | 156/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 16/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Service start to first reply | 164 s | 188 s |

The strict score checks the original model reply, displayed text and saved evidence. Four turns lost strict matches and two gained them. None changed its exact-text result. A single comparison cannot separate model variation from product changes.

- **Approvals.** Three answers named the correct person in a full sentence. Three others described one person declining to approve an invoice. The expected answer was `UNKNOWN` because the notes did not establish who approved it.
- **References.** All 11 saved-reference differences occurred on `UNKNOWN` replies. The test expected links to consulted notes. A consulted note may be too weak to cite as proof of an answer.
- **Startup.** The first model call took 153 seconds, including 69 seconds loading and 83 seconds processing the prompt. The next 38 calls took a median of 1.8 seconds. The time until text appears in the desktop window still needs measuring.

## Language switching

In a separate 22-turn check, the assistant retrieved an account in English, repeated the ID in both Serbian scripts with the leading zero intact, and switched to the correct account for a different person. The app copied two repeats from verified notes. The local model generated the other 20 replies.

All 22 displayed replies matched the requested format, identifiers and saved references. All 18 quoted tags and writing-system checks passed, including right-to-left examples. Both missing or conflicting records produced the expected abstention. Only 6/20 original generations matched the requested format before app processing. These short examples do not measure general fluency.

## What else ran

| Check | Result |
| --- | --- |
| Rebuild | Two byte-identical private Windows archives, each containing 381 application files. |
| Python | 4,828 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the account lacked symbolic-link permission. |
| JavaScript | 1,711 distinct named passes including five parent results. All 632 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running package from one ZIP. Plans passed from the other. |
| Scripted sources | The app withheld 12 invented filenames and 12 changed filenames. A wider exercise flagged 14 cases for review, including legitimate file descriptions the app refused. |
| Recovery and consent | Tests covered cleanup after interrupted repairs. Twelve simulated consent sequences and seven simulated delivery or reconnect sequences passed. |

**There is no public installer.** All 871 files in the text-only setup matched the draft inventory. Independent approval remains pending. The test PC had no eligible publisher certificate. All four scripts remain unsigned. Timestamps and publisher trust on a clean PC remain unverified.

## Next five priorities

1. **Trusted signing.** Obtain independent inventory approval. Verify signatures and timestamps for all four scripts on an authorized station. Check the exact returned build on clean Windows.
2. **Personal answers.** Keep retired questions and competing account IDs out of model input. Preserve valid approval details. Test corrections and language changes after restart. Reduce time to first reply.
3. **Windows recovery.** Interrupt an upgrade, repair it and roll back. Verify draft isolation, recovery of the previous installation and shortcut ownership with two Windows profiles.
4. **Accounts and calendar.** Test revocation and account switching on dedicated accounts. If a reply is lost, inspect the outcome before attempting another action.
5. **Two desks.** Disconnect after a reviewed handoff, reconnect and pair again. Check the receiving PC for one copy, the correct recipient and no adjacent private material.
