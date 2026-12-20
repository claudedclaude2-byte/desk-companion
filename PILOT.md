# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**20 December 2026 · Private Windows preview · Deployment on hold**

Desk Companion displayed the requested text on **138 of 147** fictional questions with a single expected answer. The first reply still took about **160 seconds** on the test PC. Two requests for a full account identifier returned just the digits. Check the original note before relying on a name, account or approval.

**There is no public installer.** Two separate builds from the same revision produced identical ZIPs. All 380 application files matched. Windows reported four unsigned scripts and no eligible signing certificate on the test PC. The 871 dependency files matched the draft inventory for the text-only setup. Independent approval, trusted signatures, timestamps and a clean Windows trust check remain open.

## How accurate are the answers?

The comparison used the same set of 167 fictional turns on each revision. The final trial made 159 calls to the local Qwen 3.5 4B model. The app handled eight turns directly. Twenty invoice questions have structured targets, leaving 147 exact-text comparisons. Each row below describes part of the same trial.

| Measure | Previous round | First rebuild | Corrected rebuild |
| --- | ---: | ---: | ---: |
| Exact displayed answer | 129/147 | 136/147 | **138/147** |
| Passed every strict check | 46/167 | 41/167 | **106/167** |
| Fresh lookup matched | 163/167 | 163/167 | 163/167 |
| Source preview including prior answers matched | 167/167 | 167/167 | 167/167 |
| Saved references matched the original target | 146/167 | 144/167 | 156/167 |
| Exact follow-up answers | 26/26 | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 18/20 | 15/20 | 17/20 |
| Exact mixed personal and work answers | 31/40 | 34/40 | 32/40 |
| Exact answers on the challenge set | 27/30 | 28/30 | 29/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 | 12/12 |
| Time to first reply | 160 s | 162 s | 160 s |

### What the numbers mean

- **Strict scoring includes the original model output.** It also checks the displayed answer, selected sources and saved result. A corrected answer can still fail. One correct invoice reply in passive voice also triggered a flag. The table retains the original scores.
- **Nine displays missed the exact target.** Two dropped the prefix from a full account ID. Six approval answers used whole sentences where the test expected a name or `UNKNOWN`. One listed both correct warehouse numbers in a sentence. The two account responses and the warehouse response had matched on the first rebuild.
- **Four turns reused earlier evidence.** All 167 previews matched once those references were included. No excluded note appeared in the checked references on the 101 turns with exclusions. All 11 saved-reference differences displayed the expected `UNKNOWN` and cited no supporting note. A separate replay of 12 approval questions showed eight consulted notes and four supporting citations. Forgetting the note removed the link in all 12.
- **Starting the model is slow.** The first model call took about 131 seconds. The next 38 calls took a median of 1.80 seconds. The 160-second measurement includes starting the chat service and excludes opening the desktop window.

## Multilingual chat with real replies

A separate trial used 22 turns across 15 fictional profiles. It included switching languages mid-conversation, Serbian in both scripts, Arabic, Hebrew and East Asian writing systems. The final package called the model on all 22 turns. The first build called it on 21 and asked for clarification directly on one.

| Displayed result | First rebuild | Corrected rebuild |
| --- | ---: | ---: |
| Requested answer format | 2/22 | 19/22 |
| Exact code including leading zeros | 15/22 | 21/22 |
| Exact quoted tag | 6/18 | 18/18 |
| Expected script on word answers | 17/18 | 18/18 |
| Expected word | 6/18 | 16/18 |
| Correctly declined when facts conflicted or were missing | 2/2 | 2/2 |
| Saved references matched | 20/22 | 21/22 |
| Text preserved after reload | 22/22 | 22/22 |

The final model produced the requested format on 6 of 22 turns before the app adjusted formatting. All 16 displayed color answers conveyed the intended color and included only the requested tag. The Serbian and Hebrew answers used different grammatical forms on two turns. A Serbian Cyrillic request to repeat a known account ID produced a clarification request from the model. The app withheld it and incorrectly warned in English about an unrecognized person or record.

You can type in any language. The app asks the model to follow your latest language and script. These examples cover a small set of questions. They leave translation quality, right-to-left layout and tool commands in other languages open for testing. Identifier-only answers are excluded from the script score.

## What changed

1. **Publisher checks.** The final handoff rechecks its inputs around the approval step. Tests covered six changes that left file sizes unchanged.
2. **Personal answers.** The app checks similarly spelled names, corrections, projects, invoice approvals and account numbers together. If two people fit the same inflected name, it asks for clarification. Short answers preserve the requested tag more reliably.
3. **Windows recovery.** Setup diagnostics keep the installation selection stable while checking which user owns the profile.
4. **Calendar.** After a window regains focus, a pending Clear action cannot be submitted a second time. Late replies from an earlier sign-in are ignored. The tests used simulated accounts.
5. **Team updates.** If delivery is uncertain, the draft stays available. Check Sent, including waiting updates, before retrying. Checking only the inbox leaves the retry blocked. The tests used simulated desks.

## What ran on the corrected rebuild

| Check | Result |
| --- | --- |
| Python | 4,462 passed. Two skipped because local policy disabled PowerShell 5.1 file execution and the test account lacked symbolic-link privileges. |
| JavaScript | 1,656 distinct named passes, including five parent results. All 577 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running 380-file package from one ZIP. Plans passed from the other. |
| Scripted accounts and approvals | 96/96 requested formats, 24/24 repeats and 48/48 source checks passed. The older scoring rule kept nine differences because it expected a prefix on digits-only requests. |
| Additional scripted cases | 126/126 name and invoice cases, 108/108 account checks and 72/72 earlier regression cases passed. These used controlled model responses. |

Independent offline checks on the same ZIP passed **285/285** scripted cases. They included the three corrected accounts that failed on the first build, ambiguous names, reloading saved replies and keeping single-field requests separate from two-field requests. These checks are separate from the live model scores.

## Next five priorities

1. **Trusted signing.** Obtain independent inventory approval. Sign and timestamp all four scripts on an authorized station. Match the returned files to the current package and verify Windows publisher trust on a clean PC.
2. **Personal intelligence.** Preserve the entire ID on a full-label request, including after a language switch. Keep refusals in the user's language. Test several runs of the same question, check the exact account and source, and measure ways to reduce first-reply time.
3. **Windows recovery.** Interrupt an upgrade, repair it and roll back on a clean PC. Check sign-in shortcuts, draft survival and profile separation with two Windows users.
4. **Accounts and planning.** Revoke mail and calendar access during pending actions on dedicated accounts. Reconnect under a different identity and verify recipients, attachments, appointment dates and duplicate prevention.
5. **Two physical desks.** Disconnect during a send, reconnect and pair again. Reconcile Sent and waiting updates before a retry. Verify that one reviewed copy reaches the intended recipient and private material stays local.

**Recommendation.** Keep testing with fictional data. After signing, recovery and answer checks pass, start with one supervised personal profile. Add connected accounts and Team sharing only after their separate trials.
