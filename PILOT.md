# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**20 December 2026 · Private Windows preview · Deployment on hold**

Two independent builds produced identical ZIPs. The packaged app verified all 379 files. Windows reported the installer and three startup scripts as unsigned. The 871 files in the text-only dependency inventory matched the draft. Independent approval of that inventory, publisher signatures, timestamps and clean-PC trust checks are still outstanding. There is no public installer.

## Can I rely on an answer?

**Use fictional data and check the original note.** The app found the expected sources on all 167 trial turns, including four follow-ups that inherited evidence from an earlier answer. It still made mistakes when interpreting those sources.

For example, a Serbian Cyrillic note said one person declined to approve an invoice. The earlier reply said nobody approved it. This build caught that wording. In a fresh trial, the answer acknowledged that the approver was unknown, then speculated that somebody else probably approved it. The note supports neither conclusion about other people.

Another answer incorrectly said the user had excluded an invoice they had asked to include. In a separate case, the app withheld two supported approvals because the model added an unsupported claim about an excluded invoice.

### Local answer trial

The same 167 fictional turns ran on the previous and current builds. The current app answered eight directly and made 159 local calls to Qwen 3.5 4B. **41 of 167 turns passed every strict check.** The checks include the model's original reply where applicable, the selected sources, the displayed answer and the saved record. A correct value with extra words can miss an exact-text check. A wrong attribution is a more serious error.

| Measure | Previous build | Current build |
| --- | ---: | ---: |
| Fresh lookup alone matched expected sources | 163/167 | 163/167 |
| Source preview including inherited references matched | 167/167 | 167/167 |
| Saved references matched | 157/167 | 157/167 |
| Displayed the exact requested text | 90/147 | 101/147 |
| Passed every strict check | 39/167 | 41/167 |
| Exact text on follow-ups | 26/26 | 26/26 |
| Passed every check when narrowing invoice lists | 16/20 | 17/20 |
| Exact text on mixed personal and work questions | 18/40 | 25/40 |
| Exact text on the separate challenge set | 6/30 | 10/30 |
| Exact text on polite approval questions | 12/12 | 12/12 |
| Startup to first reply | 158 s | 163 s |

The 20 invoice-list turns had structured targets and are excluded from the 147 exact-text comparisons. Nine of the ten saved-reference misses occurred when the app displayed “UNKNOWN” without citing the consulted note. The tenth was the withheld two-approval answer. On the 101 turns with specific notes marked off limits, none of those notes appeared in the checked reference lists.

The first model call took 133 seconds. The next 38 calls took a median of 1.77 seconds. This was a single run on one PC.

## What changed

- **Signing.** The handoff checks which signing request is current. In simulated interruptions, an older successful return could not stand in for an unfinished request, even with the same files.
- **Personal memory.** Polite requests to repeat an account identifier use the earlier answer's current source. Tests covered leading zeros, changed prefixes, new subjects and forgotten or paused notes. A request for digits alone can still get the full label on a first lookup.
- **Windows recovery.** Setup diagnostics recheck the selected installation and profile before reporting success. Real sign-in, repair and rollback trials are still needed.
- **Accounts and planning.** Tests covered late replies after switching accounts or projects. If a save was interrupted, reload the plan and check the intended date and existing entries before trying again.
- **Team.** After uncertain delivery, check Sent before preparing a new copy. A matching Sent entry alone cannot establish that the recipient received it. The trials used simulated connections.

<details>
<summary>Build and verification details</summary>

- Python passed 4,241 tests. Windows policy blocked one PowerShell 5.1 check and the test account lacked permission to create a symbolic link for another.
- JavaScript passed 1,573 distinct named checks, including five parent results. Node recorded 129 and Desk Lab recorded 1,471, with 27 shared. Desk Lab covered all 494 Node skips. The count excludes 73 whole-file entries.
- All 12 desktop walkthroughs and both PowerShell probes passed. Privacy and Plans passed separately from the rebuilt ZIP.
- A separate scripted set improved from 27/48 to 48/48 on approval and follow-up cases. Nine initial answers retained an identifier prefix despite a digits-only request. The original scoring rule expected the full identifier, so those formatting issues are reported separately.
- A further 96 scripted checks on the ZIP kept 24 correct identifiers and blocked 72 substitutions. Scripted checks and live model results are reported separately.

</details>

## Next five priorities

1. **Trusted signing.** Independently approve the dependency inventory. Sign and timestamp the four scripts on an authorized station. Verify the returned files against the current request and publisher trust on a clean Windows PC.
2. **Personal answers.** Check each claim against its source. Keep supported approvals when an unrelated clause fails, respect exclusions and ask for clarification when evidence is missing. Retest both Serbian scripts, digits-only requests and first-reply time.
3. **Windows recovery.** Interrupt an upgrade, repair it and roll back on a clean PC. Confirm which version starts for two Windows profiles and check that private drafts survive.
4. **Accounts and planning.** Revoke consent during pending mail and calendar actions on dedicated test accounts. Switch accounts, reconnect and check recipients, attachments, dates and duplicate prevention.
5. **Two physical desks.** Disconnect during delivery, reconnect and pair again. Verify one reviewed copy reaches the intended desk, old approval cannot be reused and adjacent private material stays local.

**Recommendation.** Keep the pilot private. Start with one supervised personal profile after signing, recovery and answer checks pass. Add connected accounts and sharing only after their own trials.
