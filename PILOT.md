# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**22 December 2026 · Private Windows preview · Deployment on hold**

The assistant now checks whether a filename belongs to the invoice in the question, even when the answer is just “Yes.” If two chat replies start with the same words, Side chat needs the selected reply’s identity before it can quote either one. The original conversation stays visible.

**Check the original note before relying on an approval or a file reference.** A note can say who approved an invoice without establishing where it was filed. In 144 controlled turns on the packaged app, the assistant kept supported answers and refused conflicting proposals. The tests included quoted filenames, folders, separate lines and a different invoice in the same note. They used scripted replies to exercise the app’s checks.

Broader exercises still exposed limits. The app sometimes declined a valid answer when one note described two affirmative filings. Some Serbian requests for a full account label also returned `UNKNOWN` despite a matching note. A follow-up change for those requests has been tested separately and is outside this build.

## How accurate are the answers?

We repeated the same 167 fictional turns on the local Qwen 3.5 4B model. The app used 159 model calls and handled eight turns directly. Twenty invoice questions used structured checks. The other 147 had exact-text targets. The measures below overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 107/167 | 103/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the target | 155/167 | 154/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 16/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Service start to first reply | 167 s | 172 s |

The strict check considers the original model reply, the displayed text and the saved evidence. Two turns gained a strict match and six lost one. The same 141 answers met their exact-text targets in both builds.

- **Approvals** accounted for all six exact-text misses. Three answers named the right person in a full sentence. The others described a denial or declined to identify an approver. The test expected `UNKNOWN` when the source did not establish who approved.
- **References** differed from the target 13 times. Eleven replies were exactly `UNKNOWN`. One declined to identify an approver. Another withheld a list after the model mentioned an excluded invoice. That also cost the user two valid results.
- **Startup** remains slow. The first model call took about 137 seconds. The next 38 calls took a median of 1.8 seconds. We still need to measure when the first useful text appears in the desktop window.

## Language switching

In a separate 22-turn exercise, the assistant repeated the same account in both Serbian scripts, kept its leading zero and switched to the other person’s account when asked. The app handled those two repeats locally using current evidence. It used the model for the other 20 turns.

All 22 displayed replies matched the requested format and saved references. The model alone matched the format on 7 of its 20 replies. The app preserved the exact quoted tag in 18 of 18 displayed cases. This small exercise included right-to-left text and language changes. It does not establish fluency in every language or the availability of every action in each language.

## Build and recovery checks

- Two Windows builds produced identical archives. The final run passed 5,036 Python tests. Two checks could not run under the local Windows PowerShell 5.1 execution policy and symbolic-link permissions.
- The JavaScript checks covered 1,715 distinct named results, including five parent groups. Desk Lab ran all 636 cases skipped by plain Node. Two PowerShell probes, 12 desktop walkthroughs and the packaged Privacy and Plans walkthroughs passed.
- On Linux, 14 targeted tests passed with four additional account-language checks and 13 filing checks.
- Controlled tests checked interrupted repair, separate project drafts, late mail approvals and conflicting task receipts. A sender who leaves during a send gets a status without the other account’s details. Team shows how many conflicting receipts a confirmation covers and checks which review the operator saw.

## Why deployment is on hold

All 871 dependency files matched the draft inventory. Independent approval is pending. The test PC had no eligible publisher certificate, and all four Windows scripts remain unsigned. The new report distinguishes a comparison for the current signing job from a historical match. Publisher trust and timestamps on a clean Windows machine remain unverified.

## Next five priorities

1. **Trusted signing** — Obtain independent inventory approval, verify all four scripts and timestamps, interrupt signing and reject a delayed return from an older job. Check trust on a clean PC.
2. **Personal answers** — Test the Serbian account change against corrections and conflicting owners. Keep valid answers from multi-invoice notes without introducing details about excluded records. Measure time to first visible text.
3. **Windows recovery** — Interrupt an upgrade, repair and roll back on a clean machine. Check sign-in shortcuts and draft isolation across two profiles.
4. **Mail and calendar** — Use dedicated test accounts to revoke access or switch accounts mid-action. Inspect the outcome of a lost response before retrying.
5. **Two desks** — Disconnect two PCs after a reviewed handoff, reconnect and pair again. Confirm one copy reaches the intended recipient, with no duplicate or adjacent private material.
