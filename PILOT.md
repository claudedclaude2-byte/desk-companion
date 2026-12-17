# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**17 December 2026 · Private Windows preview · Pilot on hold**

**Use fictional data only.** The rebuilt app passed all 12 desktop walkthroughs. Windows still reports all four setup and startup scripts as unsigned. We also found cases where the assistant could accept an unsupported approval or miss a correction. There is no public installer.

## What changed

- **Memory** checks combinations of details in the same note. In English and both Serbian scripts, asking for a missing red garage key returned “UNKNOWN” instead of the location of a red studio key. The assistant also checks the difference between requesting, reviewing and approving a record.
- **Plans** keep an edited task when the save result is unclear. Check the plan before saving again. If the date has passed, choose a new date.
- **Windows setup** can identify which script failed a signing step. It distinguishes a script problem from a folder or certificate problem. We tested this with simulated signing.

## What the local model answered

We ran these checks on one Windows PC using fictional records. Each row measures a different part of the answer.

| Check | [Previous preview](https://github.com/claudedclaude2-byte/desk-companion/blob/72de00bdaaaca9b0757cf465e86613097d76e088/PILOT.md) | This preview |
| --- | ---: | ---: |
| Selected the intended notes | 39/39 | 39/39 |
| Displayed the exact requested text | 29/39 | 27/39 |
| Passed every strict check, including the raw answer | 10/39 | 11/39 |
| Displayed the requested answer on follow-up | 26/26 | 26/26 |
| Passed all checks when narrowing invoice lists | 16/20 | 16/20 |
| Time to first reply | 139 s | 136 s |

After the first reply, the median for the other 38 was 1.75 seconds. An exact text mismatch can mean extra wording. One clear error occurred when the model found the right approver in a corrected note and the app replaced the answer with “UNKNOWN.”

Four follow-ups used conversation history where the test expected a fresh lookup. All four retained the expected source reference. In the invoice test, one answer echoed the exclusion, another incorrectly said an excluded record did not exist, and two missed details on repeat requests.

On a separate set of 30 new questions the app selected the expected notes in 23 cases. It struggled with some similar Serbian names and requests for a complete list. We repeated that set after one response lacked generation measurements. Both runs selected the expected notes in 23 cases.

A 40-question test covering personal and office requests selected the intended notes in all 40 cases. Eighteen replies matched the requested text. The app handled missing items better than questions where the user included the location in the question.

In a separate test of 12 polite approval questions, all 12 retrieved the intended evidence. The app gave full sentences instead of the requested name or “UNKNOWN” every time. We repeated this test after the first test setup omitted three required checks for a message from an earlier project. The repeat included all three.

**Check the complete source sentence before relying on an answer.** A person who sent an invoice for approval may have no authority to approve it. Check the date, the project and any later change.

<details>
<summary>Build and verification details</summary>

Two unsigned builds matched byte for byte. In a temporary copy, App status → Verify identified the running build and checked all 374 files. Privacy and Plans also passed separately on the packaged copy.

- Python passed 3,950 tests. Windows policy blocked one legacy PowerShell 5.1 check and this account lacked permission for one symbolic link check.
- We verified 1,468 distinct JavaScript passes. Node recorded 129 named passes and Desk Lab recorded 1,366, with 27 shared. All 389 Node skips passed in Desk Lab. The total excludes 73 whole-file results. Running six files separately resolved seven ambiguous test names without adding extra cases.
- The main test run passed. A separate cleanup check remains open. A temporary setting was empty instead of absent. A proposed fix passed 12 isolated checks and still needs a full run.
- The dependency inventory matched 871 files and rejected a wrong fingerprint. Independent approval is pending. The inventory excludes optional speech components.
- Simulated tests covered 25 recovery steps, 64 plan interactions, six account changes and ten Team handoffs. These checks used test data. A clean Windows installation, dedicated account tests and a two-PC trial are still pending.
- In 170 checks with scripted answers, 127 passed and 43 were flagged for review. Seven unsupported or incorrect claims reached saved chat, including cases with the right number assigned to the wrong person. These tests measure whether the app catches deliberately supplied mistakes. They cannot tell us how often the model generates them.

</details>

## Next five priorities

1. **Trusted signing.** Independently approve the dependency inventory and script fingerprints. Sign and timestamp the installer, loader, starter and launcher. Verify the returned files and publisher on a recipient PC.
2. **Reliable memory.** Keep corrections, amounts and approval conditions intact. Check who did what, preserve exclusions on follow-up, and repeat the multilingual tests. Reduce the delay before the first reply.
3. **Windows recovery.** Verify cleanup in a complete run. On a clean PC, test separate sign-ins, an interrupted update, repair and rollback. Check the selected version and each user's drafts.
4. **Plans and accounts.** Use dedicated mail and calendar accounts. Switch or revoke access during a request, reconnect, and confirm an uncertain save is never repeated automatically.
5. **Two physical desks.** Disconnect during a handoff, reconnect and pair again. Check that earlier approvals stay invalid, only the chosen content arrives and it arrives once.

**Recommendation.** Keep the preview private. Start with one supervised user and fictional records after publisher trust, memory and clean installation pass. Introduce live accounts and sharing only after separate checks.
