# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**22 December 2026 · Private Windows preview · Deployment on hold**

The Windows preview now recognizes more ways to ask for a full account ID in Serbian. It preserves leading zeros and can distinguish a previous assignment from a current one when the note identifies both. In controlled tests, it also kept the right filename when one note described two separate invoice filings.

**Check the account number and the original note before using an answer.** In a wider exercise, the app sometimes accepted a wrong number and cited a real note. A short entry such as “Name: account ID” could fail where a full sentence worked. We also found unsupported claims about which invoice a file belonged to. These tests used deliberately incorrect, scripted replies. They show what the app can let through, without estimating how often the model makes those errors.

A separate source correction passed 1,719 focused tests. Its scripted results improved from 11 to 26 of 38 account and filing cases, and from 36 to 52 of 60 conversation turns. The remaining differences involved refusals without citations and clarifications phrased as instructions. These changes still need a rebuilt app and a fresh local-model trial.

## How accurate are the answers?

We repeated 167 fictional questions with the same local Qwen 3.5 4B model. The app made 159 model calls and handled eight turns locally. There were 147 exact-text targets and 20 structured invoice checks. The measures below overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 103/167 | 105/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched the target | 154/167 | 157/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 16/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Trial start to first reply | 172 s | 217 s |

A strict pass checks the model response, the displayed answer and the evidence. Five turns gained a strict pass and three lost one. The exact-text results stayed the same on every question.

- **Approval wording.** Three answers gave the right person in a full sentence. Three described a denial or declined to identify an approver. The expected answers were a name alone or `UNKNOWN`.
- **Missing references.** Nine of the ten differences were `UNKNOWN` replies without an affirmative citation. The other was a refusal that lost two valid approvals after the model mentioned an invoice the user asked to exclude.
- **First reply.** The first model call took 182 seconds. The median for the next 38 calls was 1.86 seconds. A separate 12-call diagnostic measured 147 seconds to the first text fragment on a fresh process and 0.11 seconds on a warm repeat. These timings measure the engine. We still need to measure when the first useful text appears in the desktop window.

## Language switching

In a separate 22-turn exercise, the assistant kept the same leading zero across English and both Serbian scripts, then switched to a different person’s account. It resolved the two repetitions locally from the current source. The displayed answers matched all 22 format and reference targets and kept all 18 quoted tags. The model alone matched the requested format on 7 of 20 generated replies. The exercise included right-to-left text. Coverage of specific actions varies by language.

## Build and recovery checks

- Two Windows builds produced identical archives. The final run passed 5,226 distinct Python tests. We excluded 26 duplicate executions from that count. Two checks could not run under local Windows PowerShell 5.1 policy and symbolic-link permissions.
- JavaScript checks covered 1,725 distinct named results including five parent groups. Desk Lab ran all 646 cases skipped by plain Node. Two PowerShell probes and 12 desktop walkthroughs passed. After fixing a timing problem in the Privacy view, both the Privacy and Plans walkthroughs passed on the packaged app.
- Linux passed 14 targeted tests, eight account and grammar checks, 13 filing checks and eight approval checks.
- Controlled exercises covered interruptions during repair, project drafts, duplicate replies to a calendar action and delivery receipts arriving late. Clean Windows profiles, dedicated mail and calendar accounts, and a second physical PC still require hands-on trials.

## Why deployment is on hold

All 871 dependency files matched the prior draft inventory. Independent approval is pending. The test PC had no eligible publisher certificate. All four Windows scripts are unsigned. We still need to verify publisher trust and timestamps on a clean Windows machine.

## Next five priorities

1. **Trusted signing** — Obtain independent inventory approval and the publisher’s signing credentials through an approved process. Check all four signatures and timestamps, reject late results from older jobs and verify trust on a clean PC.
2. **Personal answers** — Retest the account and filing corrections in a rebuilt app. Keep both valid approvals when the reply only acknowledges an exclusion. Measure the first visible answer in the desktop window.
3. **Windows recovery** — Interrupt an upgrade, repair and roll back on a clean machine. Check sign-in shortcuts and draft isolation across two profiles.
4. **Mail and calendar** — Use dedicated test accounts to revoke access or switch accounts during a pending action. Inspect the outcome of a lost response before retrying.
5. **Two desks** — Disconnect two computers after a reviewed handoff, reconnect and pair again. Confirm one copy reaches the intended person without unrelated private material.