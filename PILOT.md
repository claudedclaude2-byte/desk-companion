# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview · Pilot on hold**

**The appointment and layout keyboard fixes are in the rebuilt preview.** The installer and three startup scripts are unsigned. One reply included a second fictional account number. Keep testing with fictional data.

## In progress

We’re testing whether a question about one person or invoice can bring in a nearby record. We check both what the assistant reads and what it replies. Work is also underway on publisher checks, interrupted setup, calendar keyboard navigation and sharing a single selected note.

The results below cover the previous preview. The pilot stays on hold.

## What changed

| When you… | What you should see |
| --- | --- |
| Check an appointment | Focus moves to the review heading. **Tab** reaches **Confirm appointment**, then **Enter** confirms. If you close and reopen the panel, an earlier check can’t bring back an old review. If the first load failed, the empty view offers **Refresh**. |
| Preview a layout | **Use layout** returns focus to the drawing. **Discard** returns to the preview control or the compact Design tab. The brief stays intact. |
| Ask to remember a fact | Polite requests such as “Молим вас, упишите да је испорука у понедељак.” open a draft for review. The text keeps its original alphabet. |
| Replace a mailbox or reopen a day plan | Late results from the old message or plan stay out of the new view in the cases tested. |
| Return to a saved draft | If a saved copy is missing or cannot be opened, the assistant explains what happened. |
| Reconnect an office desk | When the original approval has expired, a blocked reply explains why it cannot be retried. |

## What we verified

Two fresh unsigned Windows packages matched byte for byte. Opening **App status → Verify** in a temporary copy confirmed the running build and all 370 files. We also reproduced all 871 entries in the text-only dependency inventory. An intentionally incorrect fingerprint was rejected. Independent approval of those dependencies is still pending. Optional speech components were outside that inventory.

### What the local model got right and wrong

The first cold chat request timed out after 90 seconds. We kept that result and ran the following checks separately with the model already loaded.

- **Personal memory.** All 13 answers contained the right value or said “UNKNOWN.” Twelve followed the exact requested format. One gave the correct code in a sentence. The checks included correcting a fact, pausing memory, reopening a profile and forgetting a fact.
- **Similar names and invoice numbers.** In eight fictional examples, the assistant chose only the intended notes three times and four replies followed the requested format. Just one met all checks together. The assistant supplied two neighboring invoices to the model when asked about a missing invoice. The model answered “UNKNOWN” both times. One Serbian reply included a second person’s account number alongside the one requested.

The extra number came from another note in the same fictional project. We saw no evidence of a transfer between users in this exercise. We’re keeping the pilot on hold until the assistant can separate those records reliably.

<details>
<summary>Test coverage and limitations</summary>

- All 3,269 Python tests passed. Both PowerShell checks and all 12 source walkthroughs passed.
- Node passed 124 named checks and 67 whole-file checks. Desk Lab passed 1,221 checks, covering all 296 Node skips. The two environments overlap.
- Seven passing results shared names across six files. Running those files individually verified all seven. The totals above exclude those reruns.

The final revision passed 21 additional Edge interaction checks. A separate Edge test used the packaged interface with simulated services. It covered closing and reopening appointments, recovering after a failed load, confirming once, and using or discarding layouts on compact and wide screens.

We used fictional data. The sharing tests ran on one machine with simulated desks. Mail and calendar tests used simulated accounts. Clean installation, a real Windows sign-in and recovery using a signed kit are still pending.

</details>

<details>
<summary>Earlier personal and office checks</summary>

In an earlier preview, we compared the same 50 fictional examples before and after changes to memory selection.

| Memory check | Before | After |
| --- | ---: | ---: |
| Selected the expected notes and excluded unrelated ones | 5/20 | 20/20 |
| Proposed the expected draft or withheld it without automatic action | 22/30 | 30/30 |

Those prompts covered English and Serbian in both alphabets. A simulated model recorded which notes reached it. The local model checks above are separate.

Across three restarts the assistant kept the right list preference and left forgotten facts out. A different simulated mailbox could not recover the first mailbox’s draft. In a sharing exercise, one simulated recipient got only the selected title and text, exactly once. The other got nothing.

All 39 earlier recovery checks passed in two temporary installation folders. They covered damage detection, repair and rollback on one PC. The real Start menu and sign-in shortcuts stayed untouched.

</details>

## Next five priorities

1. **Trusted publisher.** Approve the dependency inventory independently. Sign and timestamp all four scripts, then verify the publisher and exact returned files on a recipient PC.
2. **Personal memory.** Match exact invoice IDs, distinguish people with similar names and withhold unrelated account details. Test startup on a cold machine and repeat the memory and attachment checks with separate Windows users.
3. **Clean Windows setup.** Install the signed kit on a fresh PC. Test sign-in, interrupt an upgrade, repair the installation and roll back with the draft intact.
4. **Mail and calendar.** Use dedicated test accounts to switch and revoke access while a response is pending. Keep keyboard focus reachable if a reminder update removes the invitation that opened a file review.
5. **Two physical desks.** Disconnect, reconnect and pair again. Reject stale approvals. Deliver one selected note once and verify that adjacent private material stays private.

There is no public installer. The next milestone is a supervised trial on the signed build.

