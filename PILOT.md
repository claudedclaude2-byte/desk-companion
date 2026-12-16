# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview · Pilot on hold**

The rebuilt assistant kept the second person’s account number out of the original Serbian reply. **Keep using fictional data.** A separate test found that asking to exclude a record could still put it in the assistant’s working context. The installer and three startup scripts are unsigned.

## What changed

| When you… | What changed in this preview |
| --- | --- |
| Ask about a person or invoice | The assistant distinguishes more similar names and exact invoice identifiers. When you change subjects, it filters earlier answers, including a repeated account number. |
| Start the local assistant | The first request can wait longer for the model to load. The first cold response here still took about 135 seconds. |
| Check an installation | Setup can identify more missing or mismatched approval records. The recovery tests cover preserving the selected launch behavior and keeping project drafts separate. |
| Close a calendar reply | Keyboard focus returns to the original button or to **Refresh** if the row disappeared. Reopening a day plan retires the old view. |
| Open a busy Team inbox | The first view and **Refresh** explain when to wait and retry. A handoff receipt is checked against access for that project. |

## Memory trial

The local model ran with fictional people and invoices. We checked the notes it selected, the words it received and the reply the user could see.

- **Original eight questions.** The assistant selected exactly the intended notes in **8 of 8**, up from 3 of 8. All eight replies contained the expected answer. Four followed the exact format requested.
- **Wider set of 39 questions, including those eight.** The assistant selected the expected notes in **31 of 39**. It missed four Serbian name variants and two invoice lists. Twice it also selected a note that mentioned the invoice without proving approval. The unrelated approver and number were filtered out of those two prompts.
- **Answer quality.** Only 12 of 39 replies followed the exact requested format. Nine passed every strict check. One reply gave the correct account and then contradicted itself by saying the answer was unknown.
- **Ten conversations, 26 turns.** Each answer contained the intended value or said it was unknown. We found no neighboring test account number in the model input or replies. Twelve replies used the exact requested format. Four follow-up checks flagged a missing repeat citation. The trial reopened saved data eight times within the same running process.

In a separate retrieval test in English and both Serbian alphabets, a request for accounts 88 and 89 that explicitly excluded 90 still supplied the note for 90. That test checked which notes reached the model. It did not generate a reply. **Fixing exclusions and checking the broader questions again come next.**

<details>
<summary>Build, signing and test coverage</summary>

Two fresh unsigned Windows builds matched byte for byte. **App status → Verify** in a temporary copy identified the running package and checked all 370 files. The text-only dependency inventory reproduced all 871 entries and rejected an incorrect fingerprint. It still needs independent approval. Optional speech components were outside that inventory.

- All 3,392 Python tests, two PowerShell checks and 12 browser walkthroughs passed.
- Node passed 129 named checks and 69 file checks. Desk Lab passed 1,229 checks, including all 296 skipped by Node. The environments overlap. Seven results with ambiguous names were confirmed by running the relevant files individually.
- Edge passed 35 keyboard and interaction checks. Separate packaged interface checks used simulated services.

We found no eligible signing certificate on the test PC. No signed installation, physical two-PC delivery or live mail and calendar trial took place.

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

1. **Trusted publisher.** Approve dependencies independently. Sign and timestamp all four scripts. Verify the publisher and returned files on a recipient PC.
2. **Personal memory.** Honor explicit exclusions, separate mentions from approvals and handle name endings and invoice lists. Check concise answers and first-use speed.
3. **Clean Windows setup.** Install the signed kit on a fresh PC. Test sign-in, interrupted upgrades, repair and rollback with separate users’ drafts intact.
4. **Mail and calendar.** Use dedicated test accounts. Switch accounts and revoke access during pending operations. Check what happens to a draft if the original message disappears.
5. **Two physical desks.** Disconnect, reconnect and pair again. Recheck who may receive a note and confirm that only the selected text arrives once.

There is no public installer. The next milestone is a supervised trial on a signed build.
