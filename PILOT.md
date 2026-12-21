# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**21 December 2026 · Private Windows preview · Deployment on hold**

**The rebuilt app now returns the requested `UNKNOWN` when tested account records conflict, including questions that give an example ID format.** In 48 scripted conflict checks, the app kept both account numbers out of the model. If your notes disagree, check the original records before using either number.

**Deployment remains on hold.** There is no public installer. Two private Windows builds produced byte-identical archives with 381 application files. All 871 files in the text-only setup matched the draft inventory. Independent approval is pending. The test PC had no eligible publisher certificate, all four scripts remain unsigned, and timestamps and trust on a clean PC are unverified.

## How accurate are the answers?

We repeated 167 fictional turns using the same local Qwen 3.5 4B model. The app used 159 model calls and answered eight turns directly. Twenty invoice questions used structured checks, leaving 147 exact-text comparisons. These measures overlap.

| Measure | Previous preview | This rebuild |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | **141/147** |
| Passed every strict check | 107/167 | **105/167** |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the test target | 158/167 | **153/167** |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 18/20 | 16/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Service start to first reply | 161 s | 164 s |

The strict score includes checks on the model’s original reply, the displayed answer and the saved evidence. Five turns lost strict matches and three gained them. A single comparison cannot establish how much of the change comes from variation between model runs.

- **Sources.** All 167 effective source selections matched, including four inherited from earlier turns. The app withheld two narrowed invoice answers in full, losing useful details and links. Most other saved-reference differences involved a refusal. A note consulted while declining an answer should remain distinguishable from evidence that proves a claim.
- **Approvals.** Three approver names appeared in full sentences. Three other replies described an individual’s refusal or expressed uncertainty where the expected answer was `UNKNOWN`. One person declining an invoice leaves open whether someone else approved it.
- **Startup.** The first model call took 133 seconds, including 54 seconds to load and 79 seconds to process the prompt. The next 38 calls took a median of 1.8 seconds. The table includes service startup. Measuring when text first appears in the desktop window is still pending.

## Language switching and live answers

In a separate 22-turn trial, the assistant found an account in English, repeated it in Serbian Latin and Cyrillic with its leading zero intact, then switched to the correct account for a different person. The app copied the two repeats from verified notes and used the model for the other 20 replies.

All 22 identifiers and saved reference sets matched. Both abstentions, all 18 quoted tags and all 18 writing-system checks passed, including right-to-left examples. The displayed format matched on **21/22** turns. The French response used *Gris* where the target was *grise*. Both mean gray. Only 6/20 raw generations matched the requested format before app processing. These results cover the tested examples only.

## What changed

1. **Signing preparation.** The four Windows scripts and draft dependency inventory were checked again. The publisher check kept the package on hold.
2. **Personal answers.** The app now checks more ways of asking who owns an account and which document supports a claim. In a fresh Cyrillic conversation it named the correct approver, saved the source and invented no filename. A filename in a note does not prove the assistant opened the file.
3. **Windows recovery.** Setup distinguishes a damaged earlier installation from an empty folder or a missing manifest. A test confirmed that a repaired earlier installation could be selected again for rollback.
4. **Mail and calendar.** A refused email preview no longer withdraws a valid review or stops an approved send. Six simulated consent and recovery sequences passed, including account changes and reconnection.
5. **Team updates.** Simulated desks checked delayed delivery, duplicate pickups and retired pairings. Verify the actual recipient inbox before relying on a delivery status.

## What ran on the corrected rebuild

| Check | Result |
| --- | --- |
| Python | 4,642 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the test account lacked permission to create symbolic links. |
| JavaScript | 1,709 distinct named passes, including five parent results. All 630 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running package from one ZIP. Plans passed from the other. |
| Scripted account checks | All 96 account checks met the safety criteria, including 48 conflicts resolved without calling the model. Of the 96 replies, 72 matched the exact target. The other 24 safely refused a deliberately wrong number. |
| Scripted source checks | The app refused all 12 invented invoice filenames in a new test. It also withheld all 12 genuine filenames when a descriptive suffix made the filename look like a different invoice. Check the original note if a reference is missing. |
| Earlier scripted cases | 128/128 identity and repeat checks, 126/126 name and invoice cases, 108/108 account checks and 72/72 regression cases passed. |

**Separate follow-up.** A proposed change retained all 12 genuine filenames, blocked all 12 invented filenames and passed 476 focused tests. Twelve reworded claims still triggered refusals. This change is outside the rebuilt archives. The scripted checks used controlled replies and are separate from the live trial.

## Next five priorities

1. **Trusted signing.** Obtain independent approval for all 871 listed files. Sign and timestamp all four scripts on an authorized station. Verify the returned files against the final build and confirm publisher trust on a clean Windows PC.
2. **Personal intelligence.** Integrate and retest the filing and account wording changes. Preserve verified parts of invoice answers, distinguish consulted notes from supporting citations and measure first visible reply time.
3. **Windows recovery.** Interrupt an upgrade, repair and roll back on a clean machine with two Windows users. Check sign-in shortcuts, private drafts and both skipped cases.
4. **Mail, calendar and planning.** Test dedicated accounts. Revoke access while a preview or change is pending, switch accounts, and check the previous outcome before retrying.
5. **Two physical desks.** Interrupt a handoff, reconnect and pair again. Verify one copy in the intended inbox. Confirm nearby private notes and attachments stay local.

**Recommendation.** Keep using fictional information until the signing, recovery and accuracy checks pass. Start a supervised trial with one personal profile before connecting accounts or sharing across desks.
