# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**22 December 2026 · Private Windows preview · Deployment on hold**

The Windows preview now keeps ordinary conversation available when switching between English and Serbian account questions. In 48 scripted conversations, all 48 retained the relevant context and kept retired account details out of the new lookup. The previous preview passed 16 of those conversations.

**Check the original note before acting on a payment or approval.** In six additional tests we gave the app deliberately incorrect replies. Three treated a request for approval as a completed approval. Three denied use of the current account after a correction. The app accepted all six with a citation. These tests measure what the app will let through. They do not estimate how often a model gives those answers.

## What happened with the local model?

We repeated the same 167 questions using local Qwen 3.5 4B. The app made 159 model calls and answered eight turns locally. There were 147 exact-text targets and 20 structured invoice checks. The measures overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 107/167 | 105/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the target | 154/167 | 154/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 18/20 | 16/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Trial start to first reply | 207 s | 255 s |

The strict checks cover the proposed answer, displayed text and evidence together. Two turns gained a strict pass and four lost one. All displayed answers matched their saved text after reopening.

- **Invoice lists** improved on one previously withheld pair. Another pair was withheld when the model described one invoice as the only approval and then listed a second one.
- **Approval wording** accounted for all six differences from exact text. Three answers named the correct person in a full sentence. Three denied that the person approved or declined to confirm an approver. The target was a name alone or `UNKNOWN`.
- **References** differed from the target on ten `UNKNOWN` replies and three longer refusals. Consulting a note can help the app abstain without establishing an affirmative claim.
- **Startup** remains slow. The first model call took 174.7 seconds. The median of the next 38 was 1.84 seconds. In a separate headless Edge exercise, frames showed the right one-digit answer about 164 seconds after submission with a fresh model process and 1.35 seconds with the model loaded. Those are two observations on one PC.

## Language switching

All 22 displayed replies met the expected format and saved-reference checks in a separate exercise that included right-to-left text. The app resolved two account repeats directly from the current source, preserving the leading zero across changes of script. The model alone followed the requested format on 6 of 20 generated replies. Available actions and accuracy can vary by language.

## Build and recovery checks

- Two Windows builds produced identical archives. We recorded 5,546 distinct Python passes after excluding 26 duplicate executions. Two checks were skipped because Windows PowerShell 5.1 script execution and symbolic links were unavailable under local policy and permissions.
- JavaScript recorded 1,730 distinct named passes including five parent groups. Desk Lab ran all 648 cases skipped by plain Node. Two PowerShell probes, 12 desktop walkthroughs and both packaged walkthroughs passed.
- On Linux, 25 targeted checks passed before the test harness lost track of an imported module. After we corrected the harness, the same 25 checks and a linked-folder refusal passed. The equivalent Windows test remains unverified.
- Controlled exercises covered interrupted repairs, changes to calendar access and delayed delivery receipts. Clean Windows profiles, dedicated test accounts and physical PCs still need hands-on trials.

## Why deployment is on hold

All 871 files matched the draft dependency inventory. Independent approval remains pending. The test PC has no eligible signing certificate. All four scripts remain unsigned. Publisher trust and trusted timestamps still need verification on a clean machine.

## Next five priorities

1. **Trusted signing** — Obtain independent approval and an authorized publisher identity. Sign and timestamp all four scripts, reject stale returns and verify the final package on a clean PC.
2. **Personal answers** — Check the six incorrect citations after the repair. Verify current and previous account IDs separately, keep genuine approvals available and measure time to the first useful answer.
3. **Windows recovery** — Interrupt an upgrade, repair and roll back on a clean PC. Check that private drafts stay within the right profile. Retire a restore preview when access changes.
4. **Mail and calendar** — Revoke access or switch accounts while an action is pending. Check the outcome of a lost response before retrying.
5. **Two desks** — Check similar device names, disconnect two PCs after a reviewed handoff, reconnect and pair again. Verify one delivery to the intended person with no unrelated data.