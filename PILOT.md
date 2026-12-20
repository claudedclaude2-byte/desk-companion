# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**20 December 2026 · Private Windows preview · Deployment on hold**

Two builds produced byte-identical ZIPs, each with 380 verified application files. Windows reported that all four setup and startup scripts were unsigned. The 871 files in the text-only dependency inventory matched the draft. Independent approval, publisher signatures, timestamps and trust checks on a clean PC are still outstanding. There is no public installer.

## Can I rely on an answer?

**Use fictional data and check the original note before acting.** The app found the expected sources in all 167 trial turns, including four follow-ups that reused earlier evidence. It still sometimes withheld useful answers or missed the requested format.

The app correctly answered two questions in English and Serbian that included a location in the question. In another case, it said the note did not identify the approver, without speculating that somebody else had approved the invoice.

Three examples show where the current package still falls short.

- A request for just the account number returned the correct digits with the account prefix attached.
- A Serbian answer named the correct approver. The model added a phrase about the source, and the app displayed “UNKNOWN”.
- An invoice question asked about two records and excluded a third. The model gave both correct approvals and added an unsupported claim about the third. The app withheld the entire answer.

A separate change addresses these examples. It passed 212 focused tests, including scripted replays of these answers. The change awaits integration, a new build and a live model trial. The comparison below uses the rebuilt ZIPs.

## Local answer trial

The previous and current builds used the same 167 fictional turns. The current app answered eight directly and made 159 local calls to Qwen 3.5 4B. **43 of 167 turns passed every strict check.** These checks include the original model reply where applicable, the selected sources, the displayed answer and the saved record. A correct value with extra words can miss an exact-text check.

| Measure | Previous build | Current build |
| --- | ---: | ---: |
| Fresh lookup alone matched expected sources | 163/167 | 163/167 |
| Source preview including inherited references matched | 167/167 | 167/167 |
| Saved references matched | 157/167 | 154/167 |
| Displayed the exact requested text | 101/147 | 106/147 |
| Passed every strict check | 41/167 | 43/167 |
| Exact text on follow-ups | 26/26 | 26/26 |
| Passed every check when narrowing invoice lists | 17/20 | 18/20 |
| Exact text on mixed personal and work questions | 25/40 | 27/40 |
| Exact text on the separate challenge set | 10/30 | 12/30 |
| Exact text on polite approval questions | 12/12 | 11/12 |
| Startup to first reply | 163 s | 162 s |

The 20 invoice-list turns used structured targets and are excluded from the 147 exact-text comparisons. All 13 saved-reference misses involved an “UNKNOWN” response or a withheld answer with no citation. Nine of those responses correctly said “UNKNOWN”. Across 101 turns with specific notes marked off limits, none of those notes appeared in the checked reference lists.

On this PC, the first model call took 134 seconds. The next 38 calls took a median of 1.78 seconds. These times come from one run.

## What changed

- **Signing.** If the signing request or return changes during verification, the earlier result no longer establishes readiness. Interrupted checks require a fresh comparison.
- **Personal memory.** Tests covered exact invoice and account associations, names in both Serbian scripts, leading zeros, and restoring a full identifier on a follow-up. A denial by one person alone cannot establish what others did.
- **Windows recovery.** Setup checks the chosen installation and profile again before offering recovery instructions. A change during inspection can make the earlier advice unsafe to use.
- **Accounts and planning.** Calendar recovery clears addresses supplied by a disconnected account while preserving manual edits. A change of time zone during an import requires a fresh review.
- **Team.** After an interrupted send, the app checks beyond the first page of Sent before a retry. Check the result before preparing another copy. A Sent entry alone cannot establish receipt on the second PC.

<details>
<summary>Build and verification details</summary>

- Python passed 4,325 tests. Windows policy blocked one PowerShell 5.1 check. The test account lacked permission to create a symbolic link for another.
- JavaScript passed 1,597 distinct named checks, including five parent results. Node recorded 129 and Desk Lab recorded 1,495, with 27 shared. Desk Lab covered all 518 Node skips. The total excludes 73 whole-file entries.
- All 12 source desktop walkthroughs and two PowerShell probes passed. Privacy and Plans passed separately from the rebuilt ZIPs.
- In a separate scripted test, 24 correct account values were kept and 72 substitutions were blocked. All nine explicit digits-only cases restored the full identifier on request. Eight additional ways of asking for just the number still retained a prefix.
- On 48 scripted approval and follow-up cases, one citation-order check flagged the same two current sources in reverse order. Both references were present. Scripted checks are separate from the local model trial.

</details>

## Next five priorities

1. **Trusted signing.** Independently approve the dependency inventory. Sign and timestamp the four scripts on an authorized station. Match the returned files to the current request and verify publisher trust on a clean PC.
2. **Personal answers.** Integrate the three focused fixes and rerun the full checks. Keep valid source links when an answer needs clarification. Test household location questions involving more than one person, and measure first-reply time separately from later replies.
3. **Windows recovery.** Interrupt an upgrade, repair it and roll back on a clean PC. Check which version starts for two Windows profiles and verify private drafts survive.
4. **Accounts and planning.** Revoke consent during pending mail and calendar actions on dedicated test accounts. Switch accounts, reconnect and check recipients, attachments, dates and duplicate prevention.
5. **Two physical desks.** Disconnect during delivery, reconnect and pair again. Verify one reviewed copy reaches the intended desk, an old approval cannot be reused and adjacent private material stays local.

**Recommendation.** Keep the pilot private. Start with one supervised personal profile after signing, recovery and answer checks pass. Add connected accounts and sharing only after their own trials.
