# Desk Companion pilot progress

[Overview](README.md) · [What you can ask](CAPABILITIES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview**

The packaged app verified all 370 files in a fresh copy. The next step is trusted signing. The four installation and startup scripts are unsigned, so there is no public installer yet.

## What changed

| When you… | What to expect |
| --- | --- |
| Look for a personal file | A request such as “Pronađi najnoviji PDF u fascikli Documents” searches the named folder. In a browser test with simulated folders, six requests chose the intended folder and a conflicting request searched none. |
| Switch calendars in a second window | The draft keeps your typed details. Review the changed selection before using it. |
| Cancel a meeting after recording a sent invitation | The earlier send stays visible. Cancelling the local appointment does not notify guests. |
| Send mail | If the local server explicitly refuses the send, the draft stays available for a fresh review. An interrupted response can leave delivery uncertain. |
| Hand work to a colleague | A shared file gets its final name after the write finishes. A copy in a shared folder and a receipt from the other desk are separate steps. |
| Repair an interrupted update | Setup manages leftover staging files and coordinates Start menu and sign-in shortcut changes across installations. |

## What we verified

We used fictional data. The table counts the latest completed build once.

| Check | Result |
| --- | --- |
| Desktop | 12 of 12 walkthroughs passed from source. A separate run opened the packaged app and verified its build identifier and 370 files. |
| Python | 3,038 tests passed |
| JavaScript | 1,080 distinct named tests passed. The second environment covered all 290 skips in the first. |
| Side chat | The same 116 conversation histories passed in both the interface and server tests. |
| Team | Two profiles on one PC exchanged tasks in both directions. All six recorded events matched. |
| Installation | All four scripts matched their source. All 17 files in a draft app dependency list matched. The check rejected an altered inventory identifier. |

<details>
<summary>How we counted the tests and checked the build</summary>

The JavaScript count includes 122 named tests in the first environment and 983 in the second, with 25 in common. It excludes 39 whole-file results. In the previous report, we corrected the count from 1,047 to 1,013 by separating named tests from whole-file results.

The first package check stopped because the setup instructions had changed. We checked the document against the exact source revision, confirmed the old and new checks each rejected the other version, and then rebuilt twice. The resulting archives matched byte for byte.

</details>

## What comes next

1. **Establish publisher trust.** Approve the dependency inventory, sign and timestamp all four scripts and verify the publisher on Windows. Rebuild and check the signed package separately.
2. **Rehearse recovery.** Interrupt an update, try repair and rollback, and confirm which copy opens at sign-in. Repeat on a clean Windows PC with the signed kit.
3. **Spend a day with the personal assistant.** Try reminders, attachments and a corrected fact without setting up Team. Reopen the app and check what each project and account can see.
4. **Check exactly what gets shared.** Compare the selected note, preview and received message. Test a changed recipient and a cancelled approval. Repeat on two physical PCs after a disconnect.
5. **Verify mail and calendar changes.** Switch dedicated test accounts and withdraw access during a request. Check which drafts survive and what happens to work already in progress.

Live accounts, real speech, a clean signed installation and delivery between two physical computers remain unverified. The [capability guide](CAPABILITIES.md) describes the preview.
