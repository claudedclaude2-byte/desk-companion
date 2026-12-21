# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**21 December 2026 · Private Windows preview · Deployment on hold**

**The filename fix is in the rebuilt app.** The previous preview named the right approver but cited a file it had never received. The rebuilt app rejected that recorded answer. In a fresh Cyrillic conversation it named the right approver, saved the correct note link and invented no filename. Always check the linked note before relying on a decision.

**There is no public installer.** The two private builds produced byte-identical ZIPs with 381 application files. The test PC had no eligible signing certificate. All four Windows scripts remain unsigned. All 871 files in the text-only setup matched the draft inventory. The independent approval, signatures, timestamps and clean-PC publisher checks remain open.

## How accurate are the answers?

We used the same 167 fictional turns as the previous preview. The app called the local Qwen 3.5 4B model 159 times and answered eight turns directly. Twenty invoice questions have structured targets, leaving 147 exact-text comparisons. The rows below overlap.

| Measure | Previous preview | This rebuild |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | **141/147** |
| Passed every strict check | 109/167 | **107/167** |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the test target | 157/167 | 158/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 18/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Service start to first reply | 166 s | 161 s |

The strict score includes the raw model reply, the displayed answer and saved evidence. Five turns lost strict matches and three gained them. The overall result remains below target.

- Three correct approvers appeared in full sentences where the test expected names alone. Three other answers described an individual’s refusal and asked a follow-up instead of returning `UNKNOWN`. One person declining does not tell us who else approved the invoice.
- Four turns used earlier evidence. With those included, all 167 selected source sets matched. In 101 turns with exclusions, none of the excluded notes appeared in the checked links. Selection alone cannot guarantee a correct answer.
- All nine saved-reference differences involved a correct `UNKNOWN` with no supporting citation. A note checked while declining an answer should remain distinguishable from a note that proves a claim.
- The first model call took 130 seconds, including about 52 seconds loading and 78 seconds processing the prompt. The next 38 calls took a median of 1.8 seconds. The table includes service startup. The time until a user sees text in the desktop window still needs measuring.

## Language switching and live answers

In a separate 22-turn trial, the assistant found an account in English and repeated the identifier in Serbian Latin and Cyrillic, preserving its leading zero. Both repeats copied a verified value locally. Switching to a different person produced the other person’s account. The remaining 20 turns used the model.

All 22 identifiers and saved reference sets matched. Both abstentions, all 18 quoted tags and all 18 writing-system checks passed, including right-to-left examples. The displayed format matched on **21/22** turns. The French answer used *gris* where the target was *grise*. Both mean gray. Only 6/20 raw model replies had the exact format before app processing. These examples cover a limited set of languages and tasks.

## What changed

1. **Publisher checks.** An incomplete signing return now identifies missing or truncated entries by script. A failed check keeps setup on hold.
2. **Personal answers.** Asking which source supported the last answer now checks its current note and version in the same project. A filename written in a note does not establish that the assistant opened the file. The tested conflicting accounts now trigger a clarification before either identifier reaches the model.
3. **Windows recovery.** Setup rechecks who owns a claimed installation during inspection, upgrade, repair and rollback. Simulated changes to the owner stopped the operation and preserved drafts.
4. **Mail and calendar.** Switching local profiles hides the previous mail editor and review immediately. Late results stay with the original profile. The current page keeps only the latest such result. Check the account, date and outcome before retrying.
5. **Team updates.** Reconnecting checks the intended recipient and prior copies before retrying. A delayed or incomplete Sent list cannot establish delivery. Switching senders clears private drafts in the tested flows.

## What ran on the corrected rebuild

The first full run caught a rejected account reply that included a locker number the user had supplied earlier. After the repair, the app returned just the verified account. The original test and the complete rerun passed with two Windows skips.

| Check | Result |
| --- | --- |
| Python | 4,574 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the test account lacked permission to create symbolic links. |
| JavaScript | 1,709 distinct named passes, including five parent results. All 630 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running package from one ZIP. Plans passed from the other. |
| Scripted source and account checks | All 30 unsupported file or document claims were blocked. Of 24 replies marked for retention by the generator, 10 were retained and 14 withheld. Some paraphrased genuine evidence, while others changed the role or used malformed wording. All 48 generated account cases passed. |
| Earlier scripted cases | 128/128 identity and repeat checks, 126/126 name and invoice cases, 108/108 account checks and 72/72 earlier regression cases passed. All 48 sets of references matched. One appeared in a different order. |
| Independent ZIP checks | 521/531 scripted assertions passed. All 47 new source checks, 31 account privacy checks and 24 locker controls passed. Ten older cases received a clarification instead of the requested `UNKNOWN`. Neither competing identifier reached the model. |

A separate wording fix passed 302 focused checks in isolation. The verified ZIP still asks for clarification in those ten cases. Scripted checks use controlled responses and are separate from the live model results.

## Next five priorities

1. **Trusted signing.** Obtain independent approval for the 871 listed files. Sign and timestamp all four scripts on an authorized station. Verify the returned files against the exact final build and confirm publisher trust on a clean Windows PC.
2. **Personal intelligence.** Integrate and rebuild the `UNKNOWN` fix. Preserve genuine source wording without accepting invented file claims. Distinguish checks from citations, repeat the model trials across restarts and measure the first visible reply.
3. **Windows installation and recovery.** Use a clean PC and two Windows users. Interrupt an upgrade, repair it, roll back and sign in again. Check the active shortcut, folder ownership and private drafts. Run the two skipped tests on a suitable test station.
4. **Mail, calendar and planning.** Use dedicated test accounts. Revoke consent during an attachment preview or calendar change. Reconnect as another user and verify the date, recipient and previous outcome before retrying.
5. **Two physical desks.** Interrupt a send, reconnect and pair again. Compare the sender’s records with the recipient’s inbox. Verify that the reviewed copy arrives once and nearby private notes and attachments stay local.

**Recommendation.** Keep using fictional information until signing, recovery and answer checks pass. Start the supervised pilot with one personal profile. Add connected accounts and sharing only after their separate trials.
