# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**20 December 2026 · Private Windows preview · Deployment on hold**

The latest package keeps leading zeros in account numbers and recovers complete invoice lists when the saved notes support them. It can still decline an answer even when the right source is available. Use fictional data and check the original note before acting.

Two separate builds of the same revision produced identical ZIPs. All 380 application files matched. Windows found **four unsigned scripts** and no eligible signing certificate on this machine. The 871 files in the text-only dependency inventory matched the draft. Independent approval, trusted signatures, timestamps and verification on a clean PC remain open. There is no public installer.

## How accurate are the answers?

The same 167 fictional turns were checked before the work, after the first rebuild and after a correction. In the final trial, Qwen 3.5 4B ran locally on 159 turns. The app handled eight directly. The strict check includes the original model output where applicable, the displayed answer, source selection and the saved result. It can fail even when the app corrects a model error.

| Measure | Previous round | First rebuild | Corrected rebuild |
| --- | ---: | ---: | ---: |
| Fresh lookup alone found the expected sources | 163/167 | 163/167 | 163/167 |
| Source preview including inherited references matched | 167/167 | 167/167 | 167/167 |
| Saved references matched the original target | 154/167 | 142/167 | 146/167 |
| Displayed the exact requested text | 106/147 | 128/147 | 129/147 |
| Passed every strict check | 43/167 | 45/167 | 46/167 |
| Exact text on follow-ups | 26/26 | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 18/20 | 17/20 | 18/20 |
| Exact text on mixed personal and work questions | 27/40 | 31/40 | 31/40 |
| Exact text on the separate challenge set | 12/30 | 27/30 | 27/30 |
| Exact text on polite approval questions | 11/12 | 12/12 | 12/12 |
| Startup to first reply on this PC | 162 s | 165 s | 160 s |

The 20 invoice-list questions have structured targets and are scored separately from the 147 exact-text comparisons. Four follow-ups reused an earlier source. Across the 101 turns with exclusions, zero excluded notes appeared in the checked reference lists. This check measures source selection. Claims in the answer still need separate checks.

### What the numbers mean

- **A complete list recovered.** On one question, the model said the invoice list was unavailable. The app returned the two requested approvals and their accounts from the verified notes. On another, it removed a claim about an excluded invoice.
- **A useful answer lost.** A response gave the right account digits after a label and a colon. The app returned `UNKNOWN`. Another response gave the digits and contradicted the identity of the owner. The app withheld that one too.
- **Citations need context.** Of 21 saved-reference mismatches, 18 displayed the expected `UNKNOWN` and three missed requested account answers. A note marked **Checked** was consulted. Its contents may explain why the app declined to give an answer. In a separate replay of 12 approval questions, nine showed consulted notes and three cited supporting facts. Forgetting the note removed its link in all 12.
- **The first answer is slow.** In this run, the first model call took 132 seconds. The next 38 calls took a median of 1.78 seconds. The timer measured the chat service and excluded desktop window startup.

## What changed

1. **Publisher checks.** An archived success cannot override a newer interrupted attempt. Conflicting current approval records or a change during verification stop the handoff.
2. **Personal answers.** A number-only request keeps leading zeros, and a follow-up can restore the full identifier. The app checks the person, project and invoice before shortening an answer. It can recover supported approvals while dropping an unrelated claim. Household questions distinguish a location supplied in the question from one that is missing.
3. **Windows recovery.** Diagnostics check the selected installation and recheck the launcher. They reject a new destination nested inside a retained profile.
4. **Mail and calendar.** The mail composer rechecks the sender, permission and reviewed text. A late sign-in code stays hidden after the account changes. Calendar checks used simulated services.
5. **Team updates.** A lost response leaves the draft available. A manual retry reuses the submission identifier. A change of recipient or desk cancels the old review. The interrupted-delivery tests used simulated desks.

## What ran on the corrected rebuild

| Check | Result |
| --- | --- |
| Python | 4,386 passed, two skipped. Local policy blocked PowerShell 5.1 file execution and the account lacked symbolic-link privileges. |
| JavaScript | 1,624 distinct named passes, including five parent results. All 545 Node skips passed individually in the browser simulation. Whole-file results are excluded. |
| PowerShell and desktop | Two probes and 12 source walkthroughs passed. Privacy verified the running 380-file package. Plans passed on the second ZIP. |
| Account and approval replay | 96/96 first-turn checks passed under the requested format rule. All 24 repeat cases passed. All 48 source sets matched, with one pair in reverse order. Nine historical checks still expected a prefix on digits-only answers. |
| Additional scripted checks | 192/192 in the original sets. A further 36/36 invoice checks and 30/36 Serbian account checks passed. Three inflected names led to six unanswered requests. |
| Independent scripted checks | 237/237 on the corrected ZIP, up from 231/237. Three incomplete or false invoice answers and three refusals in the wrong format were corrected. |
| Chat language switching | 36/36 scripted checks across 18 language and script settings, including right-to-left writing. The checks covered the question, reply instructions and reloaded text. |

The scripted checks use predetermined model responses. They do not establish translation quality, display quality for every script, or tool support in every language. Free-text chat accepts any language. By default the app asks the model to follow the latest question’s language and writing system.

## Next five priorities

1. **Trusted signing.** Independently approve the inventory, sign and timestamp the four scripts on an authorized station, and compare the returned files with the current request. Verify publisher trust on a clean Windows PC.
2. **Personal intelligence.** Resolve the three missed names without merging similar people. Accept unambiguous account labels with punctuation, retain meaningful qualifications and distinguish consulted notes from supporting citations in scoring. Test language switches with real replies, including right-to-left text. Measure cold startup separately.
3. **Windows recovery.** Interrupt an upgrade, repair it and roll back on a clean PC. Verify the version launched at sign-in, profile boundaries and draft survival under two Windows users.
4. **Accounts and planning.** Revoke consent during mail and calendar actions on dedicated test accounts. Switch identities, reconnect and verify recipients, attachments, dates and duplicate prevention.
5. **Two physical desks.** Disconnect during delivery and pair again. Require a check of sent or pending updates before a retry. Verify a single reviewed copy reaches the intended recipient and private material stays local.

**Recommendation.** Keep the preview private. Run the first supervised trial with one personal profile after the signing, recovery and answer checks pass. Add connected accounts and sharing only after their own trials.
