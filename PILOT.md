# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**22 December 2026 · Private Windows preview · Deployment on hold**

The rebuilt app now checks short account entries such as “Name: account ID” against the named person before citing a note. It preserves leading zeros in English and both Serbian scripts. An independent exercise kept all 24 correct answers with their sources and blocked all 48 wrong or shortened IDs. The previous preview let 12 of those incorrect answers through. These were scripted tests with fictional notes.

**Check the original note before acting on an account or approval.** In a separate trial with the local model, the app dropped two valid approvals when a reply added an unsupported statement about an excluded invoice. It also sometimes left ordinary conversation out of the next model request after a switch to Serbian. The earlier messages remained visible in chat. In a scripted test of this behavior, 16 of 48 conversations passed every check. The other 32 lost unrelated context in the model request.

## How accurate are the answers?

We repeated the same 167 questions using local Qwen 3.5 4B. The app made 159 model calls and answered eight turns locally. There were 147 exact-text targets and 20 structured invoice checks. The measures below overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 105/167 | 107/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the target | 157/167 | 154/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 18/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Trial start to first reply | 217 s | 207 s |

A strict pass checks the model response, displayed answer and evidence. Four turns gained a strict pass and two lost one. Every displayed answer matched its saved text after reopening.

- **Approval wording.** Three answers named the correct person in a full sentence. Three described a denial or declined to identify an approver. The expected answers were a name alone or `UNKNOWN`.
- **References.** Eleven of the 13 misses were `UNKNOWN` replies. Two were longer refusals, including the lost pair of approvals. A note can help the app decide to abstain without supporting an affirmative claim.
- **Startup.** The first model call took 136.5 seconds. The median of the next 38 calls was 1.805 seconds. In a separate headless browser trial, captured frames showed the correct one-digit answer about 161 seconds after submission with a fresh model process and 1.37 seconds with the model already loaded. This was one pair of observations on one PC.

## Language switching

A separate 22-turn exercise switched from English to Serbian Latin and Cyrillic, repeated an account ID with a leading zero, then changed to another person. The app resolved two repeats from the current source. All 22 displayed answers met the format and saved-reference targets. All 18 requested tags were preserved. The model alone followed the required format on 6 of 20 generated replies. These examples included right-to-left text. Accuracy and available actions can vary by language.

## Build and recovery checks

- Two Windows builds produced identical archives. We recorded 5,380 distinct Python passes after excluding 26 duplicate executions. Two checks were skipped because Windows PowerShell 5.1 file execution and symbolic links were unavailable under local policy and permissions.
- JavaScript recorded 1,725 distinct named passes including five parent groups. Desk Lab ran all 646 cases skipped by plain Node. Two PowerShell probes, 12 desktop walkthroughs and both packaged walkthroughs passed.
- On Linux, a test initially sent a full-ID question to the helper for digits-only answers. After we corrected the test to use the app’s answer checker, 14 targeted tests and 52 additional checks passed.
- Controlled tests covered interrupted repairs, separate drafts, calendar access changes and delayed delivery receipts. Clean Windows profiles, dedicated mail and calendar accounts, and two physical PCs still need hands-on trials.

Two further changes passed 1,839 focused tests together in isolation. They aim to keep unrelated conversation available when appropriate and preserve verified approvals while omitting an unsupported aside. Both still need a fresh build and the same live comparison.

## Why deployment is on hold

All 871 dependency files matched the draft inventory. Independent approval is pending. The test PC had no eligible publisher certificate. All four Windows scripts remain unsigned. Publisher trust and timestamps still need verification on a clean machine.

## Next five priorities

1. **Trusted signing** — Obtain independent inventory approval and an authorized publisher identity. Sign and timestamp all four scripts, reject delayed results from older jobs and verify the final package on a clean PC.
2. **Personal answers** — Integrate both follow-up changes, repeat the account and approval tests, and measure whether startup changes shorten the wait for a correct first answer.
3. **Windows recovery** — Interrupt an upgrade, repair and roll back on a clean machine. Verify shortcuts and private drafts across two sign-ins.
4. **Mail and calendar** — Revoke access or switch accounts while an action is pending on a dedicated test account. Check the outcome of a lost response before retrying.
5. **Two desks** — Disconnect two computers after a reviewed handoff, reconnect and pair again. Confirm one copy reaches the intended person without unrelated private material.