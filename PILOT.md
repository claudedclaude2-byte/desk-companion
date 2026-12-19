# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**19 December 2026 · Private Windows preview · Deployment on hold**

Both Windows builds matched byte for byte. The running temporary copy verified all 377 files. The installer and three startup scripts remain unsigned, and some answers still need source checks. Use fictional data only. There is no public installer.

## What changed

- **Memory and invoices** now check simple approval totals against distinct invoice IDs. Two notes about the same invoice count once. A withdrawal linked by a note title can stop a total, and polite follow-ups retain the warning when a list exceeds the five-source limit. The payment checks now cover partial amounts and reversals.
- **Plans and calendars** preserve drafts when a preview fails. A late calendar response cannot clear a newly selected file in the tested cases. After an account change, review the import again.
- **Team delivery** offers a local status check after a handoff or receipt is interrupted. Check that status before retrying. Both directions and six delivery events matched in a simulation on one PC.
- **Windows recovery** identifies missing signing evidence and checks the installed copy for damage even when the transfer kit is incomplete. All 871 files in the text-only dependency inventory matched the draft. Independent approval is pending.

## How well did it answer?

In a local trial with Qwen 3.5 4B on one Windows PC, the app answered eight fictional turns directly and made 159 model calls. **40 of 167 turns met every strict requirement**, compared with 42 previously. These checks include the raw model answer where applicable, the displayed response and its sources. A wording difference can fail a check. A correct number can still come with a misleading explanation.

| Check | [18 December](https://github.com/claudedclaude2-byte/desk-companion/blob/b2ee7d43/PILOT.md) | 19 December |
| --- | ---: | ---: |
| Selected the intended notes in the first set | 39/39 | 39/39 |
| Displayed the exact requested text in that set | 28/39 | 28/39 |
| Passed every strict check in that set | 10/39 | 9/39 |
| Displayed the requested text on follow-up | 26/26 | 24/26 |
| Passed every check when narrowing invoice lists | 16/20 | 15/20 |
| Displayed the requested text on mixed personal and work questions | 17/40 | 19/40 |
| Displayed the requested text on a separate challenge | 10/30 | 9/30 |
| Displayed the requested text on polite approval questions | 11/12 | 12/12 |
| Time from startup to first reply | 160 s | 161 s |

The next 38 model calls took a median of 1.80 seconds. Four follow-ups used previous conversation where the test expected a fresh lookup. All four kept their sources. Two returned the right digits without the requested account prefix.

**Check the original note before acting.** One Serbian answer gave the requested person's name and number, then ambiguously described the source as a fact about another person. In another case, the app blocked an unsupported claim about an excluded invoice but lost the two supported approvals in the same reply. All 12 polite approval answers displayed the requested text, yet none met every strict check.

<details>
<summary>Build and verification details</summary>

An earlier test expected an unsupported claim about an excluded invoice to appear. The revised test requires a refusal. A separate control requires both citations when the answer covers only the requested approvals. The complete rerun and both rebuilds used that revision.

- Python passed 4,052 tests. Windows policy blocked one legacy PowerShell 5.1 check, and the test account lacked permission for one symbolic link check.
- JavaScript passed 1,497 distinct named tests, including five parent results. Node recorded 129 and Desk Lab recorded 1,395, with 27 shared. Desk Lab covered all 418 Node skips. The total excludes 73 whole-file entries.
- All 12 desktop walkthroughs and both PowerShell checks passed. Privacy and Plans also passed separately from the rebuilt ZIP. The package verifier now checks the full private voice receipt and the exact four fields included in the ZIP separately.
- All 22 additional simulated planner and calendar scenarios passed. They used mock endpoints. No live account or second physical PC was involved.
- In 170 scripted answer checks, 127 passed and 43 were flagged for review. A further 12 cases yielded one pass and 11 flags. A separate classification found four valid answers blocked across those sets. These tests inject specific answers and do not measure how often a model generates them.

</details>

## Next five priorities

1. **Trusted signing.** Obtain independent approval for the dependency inventory and four script fingerprints. Sign and timestamp the installer, loader, starter and launcher, then verify the returned files and publisher on a clean PC.
2. **Reliable answers and faster startup.** Keep the exact person and account linked across Serbian name forms. Preserve supported approvals when a separate statement is unverified. Measure model loading and first-prompt processing separately.
3. **Windows recovery.** Try a fresh installation, interrupted upgrade, repair and rollback under separate sign-ins. Confirm the selected version and each user's drafts after restarting.
4. **Plans and accounts.** Test dedicated mail and calendar accounts. Revoke access during an import, switch accounts and reconnect. Check the draft date, selected file and number of saved items.
5. **Two physical desks.** Interrupt delivery, reconnect and pair again. Verify that the recipient sees only the selected item, exactly once, and that old approvals stay invalid.

**Recommendation.** Keep the preview private. Start with one supervised user and fictional records after signing, clean installation and answer checks pass. Add connected accounts and sharing only after their own trials.
