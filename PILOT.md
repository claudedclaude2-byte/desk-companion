# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**20 December 2026 · Private Windows preview · Deployment on hold**

Two independent builds matched byte for byte. The running package verified all 379 files. Windows reported the installer and three startup scripts as unsigned. There is no public installer. **Keep testing with fictional data.**

## Can I trust the answers?

**Check the original note before relying on an answer.** In one Serbian Cyrillic reply, the assistant said nobody had approved an invoice. The only note said one person had declined. That leaves other people's decisions unknown. A separate fix blocked this recorded reply. Further tests found other word orders that still failed. The revised fix passed 276 focused checks, including those variants. The tested ZIP predates both fixes.

The source preview matched the expected note IDs and versions on all 167 fictional turns. Four repeat questions used an earlier answer's sources. The other 163 matched through a fresh lookup. Across the 101 turns with specific notes marked off limits, none of those notes appeared in the checked source lists. These checks measure which notes the app picked. They cannot establish that the answer reflects what a note says.

### Local answer trial

The app answered eight turns directly and made 159 local calls to Qwen 3.5 4B. **39 of 167 turns passed every strict check**, down from 42. The strict checks cover source selection, the model's own reply where applicable, what the app displayed and what it saved. Some misses were extra wording around a correct value. Others changed the meaning or omitted useful facts.

| Measure | 19 December | 20 December |
| --- | ---: | ---: |
| Fresh lookup matched the expected sources | 163/167 | 163/167 |
| Saved references matched | 157/167 | 157/167 |
| Displayed the exact requested text | 93/147 | 90/147 |
| Passed every strict check | 42/167 | 39/167 |
| Exact text on follow-ups | 26/26 | 26/26 |
| Passed every check when narrowing invoice lists | 15/20 | 16/20 |
| Exact text on mixed personal and work questions | 18/40 | 18/40 |
| Exact text on the separate challenge set | 9/30 | 6/30 |
| Exact text on polite approval questions | 12/12 | 12/12 |
| Startup to first reply | 158 s | 158 s |

The 20 invoice-list turns had structured targets and are excluded from the exact-text score. In one, the model gave two supported approvals and added a claim about an excluded invoice. The app withheld the whole reply. Nine other source mismatches occurred when the app displayed “UNKNOWN” without saving the consulted note as a citation.

The first model call took about 130 seconds. The next 38 calls took a median of 1.77 seconds. This was one run on one PC.

## What changed in the tested build

- **Personal memory.** Check sources shows which notes came from an earlier answer and which came from a new lookup. Follow-up lists retain exclusions. In the tested cases, repeating an identifier preserved leading zeros through reload. A request for digits alone can still include the prefix.
- **Accounts and plans.** Interrupted account checks preserve editable, non-secret settings. If a plan change has an uncertain outcome, reload the plan before trying again. Check the date and whether the change already took effect.
- **Team.** An interrupted direct send keeps the draft in the current view and prompts a check of Sent. A Sent entry alone cannot prove the recipient received it. The trials used simulated connections.
- **Windows.** Checks cover signing returns, the original signed starter required for upgrades and changed runtime files. All 871 files matched the draft inventory. Independent approval and a trusted publisher remain outstanding.

<details>
<summary>Build and verification details</summary>

- Python passed 4,146 tests. Windows policy blocked one PowerShell 5.1 test and the test account lacked permission to create a symbolic link for another.
- JavaScript passed 1,538 distinct named checks, including five parent results. Node recorded 129 and Desk Lab recorded 1,436, with 27 shared. Desk Lab covered all 459 Node skips. The count excludes 73 whole-file entries.
- All 12 desktop walkthroughs and both PowerShell probes passed. Privacy and Plans passed separately using the rebuilt ZIP.
- A separate set of 73 isolated checks on the ZIP passed with scripted replies. These checks are separate from the local model trial.

</details>

## Next five priorities

1. **Trusted signing.** Independently approve the dependency inventory and verify all four script fingerprints. Sign and timestamp them on an authorized station. Reject old returns after interruptions and verify publisher trust on a clean PC.
2. **Personal answers.** Integrate the refusal fix and rerun the complete checks. Preserve independently verified facts when a reply adds an unsupported claim. Retest both Serbian scripts, exact references, terse answers and startup time.
3. **Windows recovery.** Interrupt an upgrade on a clean machine. Test repair, rollback and sign-in using two profiles. Check the selected version and saved drafts each time.
4. **Accounts and planning.** Use dedicated mail and calendar accounts to revoke consent during pending actions. Switch accounts, reconnect and verify the date, attachments and number of changes.
5. **Two physical desks.** Disconnect during delivery, reconnect and pair again. Confirm one reviewed copy, no adjacent private material and no reuse of old approval.

**Recommendation.** Keep the pilot private. Start with one supervised user after the signing, recovery and answer checks pass. Add connected accounts and sharing only after their own trials.
