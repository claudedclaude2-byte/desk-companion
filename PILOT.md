# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**21 December 2026 · Private Windows preview · Deployment on hold**

**The account-ID repeat now works across both Serbian scripts.** In the latest trial, the assistant found an account in English, repeated it in Serbian Latin and Cyrillic with the leading zero intact, then switched correctly to a different person. For an explicit request to repeat only the ID, it can copy the previous verified value locally. It checks the current note, project, version and competing entries first.

**An approval answer still needs a source check.** One answer named the correct approver but also cited a file the assistant had never received. The app saved that claim. A separate fix rejected the recorded reply and passed 184 focused tests. It has yet to go through the full rebuild and live trial.

**No installer is available.** Both private rebuilds produced identical ZIPs. All 380 application files matched. Windows found four unsigned scripts and no eligible signing certificate on the test PC. All 871 files in the text-only setup matched the draft inventory. Independent approval, trusted signatures, timestamps and publisher verification on a clean PC remain open.

## How accurate are the answers?

The main comparison used the same 167 fictional turns throughout. The latest build made 159 calls to the local Qwen 3.5 4B model and handled eight turns directly. Twenty invoice questions have structured targets, leaving 147 exact-text comparisons. The rows overlap.

| Measure | Previous preview | First update | Second update | Latest rebuild |
| --- | ---: | ---: | ---: | ---: |
| Exact displayed answer | 138/147 | 141/147 | 141/147 | **141/147** |
| Passed every strict check | 106/167 | 108/167 | 104/167 | **109/167** |
| Fresh lookup matched | 163/167 | 163/167 | 163/167 | 163/167 |
| Source preview including earlier evidence matched | 167/167 | 167/167 | 167/167 | 167/167 |
| Saved references matched the original target | 156/167 | 156/167 | 155/167 | 157/167 |
| Exact follow-up answers | 26/26 | 26/26 | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 18/20 | 17/20 | 17/20 |
| Exact mixed personal and work answers | 32/40 | 34/40 | 34/40 | 34/40 |
| Exact answers on the challenge set | 29/30 | 30/30 | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 | 12/12 | 12/12 |
| Time to first reply | 160 s | 163 s | 161 s | 166 s |

- Strict scoring includes the original model output, the displayed reply and saved evidence. The score fluctuated even when the same questions produced the expected display. One run cannot establish a sustained gain.
- Six displayed answers missed their exact targets. Two gave the right person in a sentence, one added the unsupported filename, and three described a refusal and asked follow-up questions when the target was `UNKNOWN`.
- Four answers inherited earlier evidence. All 167 source selections matched when those were included. No excluded note appeared in the checked links on 101 turns with exclusions. A correct link does not guarantee that every detail of the answer is supported.
- Ten answers returned the expected `UNKNOWN` without the reference the test expected. In a separate replay of 12 questions, nine replies abstained and three gave supported answers. Forgetting the source removed the link in all 12.
- The first model call took 136 seconds, including about 54 seconds to load and 82 seconds to process the question and context. The next 38 calls took a median of 1.8 seconds. The table includes starting the test service. Opening the desktop window was outside this measurement.

## Language switching and live answers

A separate 22-turn test used 20 model calls and two local ID copies. All 22 identifiers, leading zeros and saved reference sets matched. Neither repeat sent the account to the model. Both the missing-record and conflict questions received the expected abstention.

All 18 quoted tags and all 18 script checks matched, including right-to-left examples. The displayed result matched the exact format on **21/22** turns. The French answer used *gris* where the target was *grise*. Both mean gray. Only six of the 20 generated replies already had the exact format before the app processed them. The original scorer also flags both direct copies because they skipped generation. These examples do not establish accuracy in every language or for every action.

## What changed

1. **Publisher checks.** Incomplete signing returns now identify each script with missing or malformed timestamp evidence. Setup stays blocked until the complete return passes.
2. **Personal answers.** Repeating an account ID checks the current source and competing entries. An explicit request for digits preserves leading zeros. An ordinary approval question can keep a full verified sentence. A name-only request can shorten a simple affirmative. A missing or disputed directory entry blocks the proposed pair.
3. **Windows recovery.** The final inspection checks the destination, installation lock and folder layout again while holding the release selection. Simulated changes that used to pass now stop the check.
4. **Mail and calendar.** A delayed inbox response can no longer open an old message or attachment in the tested profile-switch scenarios. Calendar registration and Clear results are tied to the original profile and project. These checks used simulated services.
5. **Team updates.** Drafts survive a lost connection. Old inbox and Sent results cannot clear the retry warning. Check Sent and waiting updates before retrying. A local list alone cannot prove what the other PC received.

## What ran on the corrected rebuild

An early run caught an approval response shortened without a request. The corrected version passed that original test and the full rerun.

| Check | Result |
| --- | --- |
| Python | 4,526 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the test account lacked symbolic-link privileges. |
| JavaScript | 1,679 distinct named passes, including five parent results. All 600 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running 380-file package from one ZIP. Plans passed from the other. |
| Scripted account and approval checks | 96/96 requested formats, 24/24 repeats and 48/48 source sets matched. All 48 citation sequences matched in this run. The old format rule still expects a prefix for nine digits-only replies. |
| Additional scripted cases | 128/128 identity and repeat checks, 18/18 directory cases, 22/22 checks on the fallback for language switches, 48/48 additional account and invoice checks, 126/126 name and invoice cases, 108/108 account checks and 72/72 earlier regression cases passed. |
| Approval wording | 21/24 exact replies on ordinary questions. Three retained a supported full sentence. All 24 matched when the positive questions explicitly asked for just the name. |

Independent checks against the ZIP passed 429/429 scripted assertions. In two additional, intentionally ambiguous scripted lookups, the app put both candidate IDs in the prompt. Neither answer displayed a competing ID. Asking for clarification first would avoid supplying both values.

The scripted checks use controlled responses. They are separate from the live model trials above.

 Next five priorities

1. **Trusted signing.** Obtain independent approval for the 871 listed files. Sign and timestamp the four scripts on an authorized station. Verify the returned files against the exact package and test the publisher on a clean Windows PC.
2. **Personal intelligence.** Integrate the file-reference fix and retest supplied and invented citations. Clarify ambiguous names before retrieval. Repeat the same conversations across model starts. Check names, account prefixes, approvals, corrections and exclusions against the original notes. Separate a note consulted during a refusal from one that actually supports an answer. Measure first visible text in the desktop app and evaluate an optional warm-up.
3. **Windows installation and recovery.** Use a clean PC and two Windows users. Interrupt an upgrade, repair the installation, roll back and sign in again. Verify the active shortcut, unshared drafts and profile isolation. Exercise the two skipped Windows checks on a suitable test station.
4. **Mail, calendar and planning.** Use dedicated test accounts. Revoke consent during an attachment preview or calendar change, reconnect under a different identity and verify the appointment date, recipient and outcome before retrying.
5. **Two physical desks.** Interrupt a send, reconnect and pair again. Compare Sent, pending updates and the recipient's inbox. Verify that one reviewed copy arrives once and that nearby private notes and attachments stay local.

**Recommendation.** Keep using fictional information. Start the supervised pilot with one personal profile after signing, recovery and answer checks pass. Add connected accounts and sharing only after their separate trials.
