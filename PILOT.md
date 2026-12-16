# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [What you can ask](CAPABILITIES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview**

Plan Studio now returns keyboard focus after a delayed layout preview. The Windows installer is still unsigned.

## What works in the rebuilt preview

| Try this | What to expect |
| --- | --- |
| Request a layout preview | With a delayed reply, a ready preview focuses **Use layout**. A refusal returns you to **Preview layout** with the brief intact. |
| Check appointment availability | The review heading gets focus. Press **Tab** to reach **Confirm appointment**, then **Enter** to confirm. Opening the review alone creates no appointment. |
| Find a file for a particular client | A local test with 42 fictional files found the requested document and withheld an answer for the wrong city. |
| Choose a client with a familiar name | In a test with two identically named clients, the assistant opened the selected record and kept its identity through follow-up. |

## Keyboard fixes awaiting a rebuild

Two issues remain in the tested package.

- A late appointment review can move focus away from **Close** or reappear after the panel reopens. Neither case saved an appointment.
- Applying or discarding a layout can leave the keyboard without a selected control. A simulated instant reply also exposed a focus issue when creating the preview.

In a separate test version, the appointment review respects your focus and ignores late replies after reopening. **Use layout** focuses the drawing. **Discard** returns to the preview button or, on compact screens, the Design tab. All 71 targeted checks passed. The fixes still need a full test run and a fresh package.

<details>
<summary>Rebuild and test results</summary>

Two unsigned archives matched byte for byte. All 12 source walkthroughs passed. A separate check in the packaged app verified its running build and all 370 files.

- 3,143 Python tests passed, with no skips.
- Node passed 124 named checks and 62 whole-file checks. The browser simulation passed 1,154 checks, covering all 292 Node skips.
- Across both environments, 1,244 distinct JavaScript test titles passed. Seven results shared three titles across six files. We reran those files individually to confirm the results and counted no additional titles.

We used fictional data and simulated appointment requests. An extra Edge check caught a mistaken test expectation. It expected the appointment confirmation button to have focus immediately. The browser first focuses the review heading. We excluded that test and verified the keyboard sequence separately. The other keyboard findings above remain open in this build.

</details>

<details>
<summary>Earlier personal and office checks</summary>

In the previous preview, we compared the same 50 fictional examples before and after changes to memory selection.

| Memory check | Before | After |
| --- | ---: | ---: |
| Selected the expected notes and excluded unrelated ones | 5/20 | 20/20 |
| Proposed the expected draft or withheld it without automatic action | 22/30 | 30/30 |

The prompts covered English and Serbian in both alphabets. A simulated model recorded which notes reached it. Accuracy of a live model’s wording remains a separate question.

Across three restarts the assistant kept the right list preference and left forgotten facts out. A different simulated mailbox could not recover the first mailbox’s draft. In a sharing exercise, one simulated recipient got only the selected title and text, exactly once. The other got nothing.

All 39 earlier recovery checks passed in two temporary installation folders. They covered damage detection, repair and rollback on one PC. The real Start menu and sign-in shortcuts stayed untouched.

</details>

## Next five priorities

1. **Trusted installation.** Approve the dependency inventory, sign and timestamp the installer and three startup scripts, then verify the publisher on the receiving PC.
2. **Keyboard reliability.** Integrate the two corrections, repeat the full suite and test both flows in a fresh package on compact and wide screens.
3. **Clean Windows setup.** Check sign-in, interrupt an upgrade, repair it and roll back without losing a draft.
4. **Private use and account changes.** Check memory, reminders and attachments across separate Windows users. Test a local model with similar names and numbers, then switch or revoke dedicated mail and calendar accounts.
5. **Two office computers.** Disconnect and reconnect both desks. Require fresh approval after re-pairing and verify one selected copy reaches only the intended recipient.

All four scripts are unsigned. The preview remains for isolated testing. There is no public installer yet.
