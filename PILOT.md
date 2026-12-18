# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**18 December 2026 · Private Windows preview · Deployment on hold**

Use fictional data only. The two rebuilds matched, and all 12 desktop walkthroughs passed. Windows still reports all four setup and startup scripts as unsigned. The assistant can select the correct notes and still give a misleading answer. There is no public installer.

## What changed

- **Memory** distinguishes similar Serbian names and keeps instructions about formatting separate from the search. The corrected invoice example now returns the right approver. When the matching records exceed the five-source limit, the app asks you to narrow common list and count requests.
- **Plans and accounts** check the date and saved task before treating a reply as confirmation. A delayed calendar sign-in result should leave a newer request alone. If a save is uncertain, inspect the plan before trying again.
- **Team** checks for an earlier handoff when a reply is lost. Recovery tests used two simulated desks on one PC.
- **Windows setup** gives more detail about which signing stage needs attention. The inventory check reproduced all 871 files for the text-only setup and rejected both a wrong fingerprint and a one-byte change. Independent approval remains pending.

## What the local model answered

We ran 167 fictional turns on one Windows PC with Qwen 3.5 4B. The app answered eight directly and made 159 model calls. Across all six sets, 42 turns met every strict requirement, including the raw response where applicable. These results describe one run. Exact wording, source selection and factual correctness are separate checks.

| Check | [17 December](https://github.com/claudedclaude2-byte/desk-companion/blob/f31ed96b/PILOT.md) | 18 December |
| --- | ---: | ---: |
| Selected the intended notes | 39/39 | 39/39 |
| Displayed the exact requested text | 27/39 | 28/39 |
| Passed every strict check, including the raw answer | 11/39 | 10/39 |
| Displayed the requested answer on follow-up | 26/26 | 26/26 |
| Passed every check when narrowing invoice lists | 16/20 | 16/20 |
| Selected the intended notes on a separate challenge | 23/30 | 30/30 |
| Time from startup to first reply | 136 s | 160 s |

After the first reply the median for the next 38 was 1.81 seconds. Four follow-ups relied on history where the test expected a fresh search. All four kept the expected source reference.

The separate challenge produced 10 exact replies out of 30. On 40 mixed personal and work questions, the app selected the intended notes 40 times and displayed the requested text 17 times. One valid approver was replaced with “UNKNOWN.” On 12 polite approval questions, the displayed answer matched the request 11 times, up from zero. A genuine approval in Serbian Cyrillic was missed. None of the 12 passed every check when the raw model reply was included.

**Check the full source before relying on an answer.** In one Serbian reply the model returned the right account number and then suggested it belonged to someone else. In another case it claimed there was no approval record for an invoice the user had excluded. A separate scripted test found that adding “please” to a follow-up count could lose the incomplete-list warning.

<details>
<summary>Build and verification details</summary>

Two unsigned builds matched byte for byte. App status → Verify checked all 376 files in the running temporary copy. Privacy and Plans passed separately on that copy.

- Python passed 4,014 tests. Windows policy blocked one legacy PowerShell 5.1 check. The test account lacked permission for one symbolic link check.
- JavaScript passed 1,484 distinct named tests. Node recorded 129 and Desk Lab recorded 1,382, with 27 shared. Desk Lab covered all 405 Node skips. The count excludes 73 whole-file entries. Separate checks of six files resolved seven ambiguous names without adding extra passes.
- All 12 desktop walkthroughs and two PowerShell checks passed. Additional simulations covered 25 recovery steps, 22 plan and calendar scenarios, six account changes and 11 Team delivery cases.
- Of 170 scripted answers, 127 passed and 43 were flagged for review. A further 12 targeted cases yielded one pass and 11 flags under the same strict scoring rules. A separate check found no saved unsupported claims in these fixtures, down from seven in the original 170. Four valid answers were blocked across the two sets. These tests supply deliberate mistakes and cannot measure how often a model generates them.

</details>

## Next five priorities

1. **Trusted signing.** Approve the dependency inventory and script fingerprints independently. Sign and timestamp the installer, loader, starter and launcher. Verify the returned files and publisher on a clean recipient PC.
2. **Reliable answers.** Keep incomplete-list warnings through polite follow-ups. Test identities, approval roles and exclusions against the exact source sentence. Reduce startup delay and measure first replies again.
3. **Windows recovery.** Test separate sign-ins, interrupted updates, repair and rollback on a clean PC. Verify each user's drafts and the active version.
4. **Plans and accounts.** Use dedicated mail and calendar accounts. Revoke access while a request is open, switch accounts and reconnect. Check for late replies and duplicate saves.
5. **Two physical desks.** Disconnect during delivery, pair again and retry. Verify that only the selected item arrives, exactly once, and that old approvals remain invalid.

**Recommendation.** Keep the preview private. Start with one supervised user and fictional records once signing, clean installation and answer accuracy pass. Introduce connected accounts and sharing after their own trials.
