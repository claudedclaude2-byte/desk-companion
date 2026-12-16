# Desk Companion pilot progress

[Overview](README.md) · [What you can ask](CAPABILITIES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview**

Desk Companion now checks which person, object or record you meant before using a saved note. Work on the installer continues. All four Windows scripts still need a trusted publisher’s signature.

## What changed

| Try this | What to expect |
| --- | --- |
| Ask about invoice 713 when you saved only invoice 712 | The saved due date for 712 should stay out of the answer. The same check covers a number written with “No.” or “#”. |
| Say “Remember that my pottery class is on Wednesdays.” | You get a proposal to review. Nothing is saved until you approve it. An unclear code prompts a question. |
| Ask for a list after switching projects | A saved format can apply without pulling the subject of an earlier list into the new one. |
| Reconnect a colleague’s desk | A previous sharing approval expires. Review the selected text and destination again. |
| Retry setup while another operation is running | The busy message identifies the installation in use. A separate installation can keep working. |

## What we verified

We used fictional data on one Windows PC. We compared the same 50 examples before and after the changes.

| Memory check | Previous preview | Current preview |
| --- | ---: | ---: |
| Selected the expected notes and excluded unrelated ones | 5/20 | 20/20 |
| Proposed the expected draft or withheld it, without automatic action | 22/30 | 30/30 |

The command examples covered English and Serbian in both alphabets. We also checked the packaged code against all 50 examples. A simulated model showed which notes reached the answer. This exercise does not measure the accuracy of a live model’s wording.

- **Restart.** Across three restarts, the assistant kept the right list preference and left forgotten facts out. A different simulated mailbox could not recover the first mailbox’s draft.
- **Sharing.** One simulated recipient got the selected title and text exactly once. The other got nothing. The source label, other notes and attachments stayed out.
- **Recovery.** All 39 checks passed in two temporary installation folders, including damage detection, repair and rollback. The real Start menu and sign-in shortcuts stayed untouched.
- **Rebuild.** Two unsigned archives matched byte for byte. All 12 source walkthroughs passed. The packaged app separately verified its build and 370 files.

<details>
<summary>Test counts and limits</summary>

3,143 Python tests passed. Node ran 124 named checks and reported 61 whole-file passes separately. The browser simulation ran 1,151 checks and covered all 292 Node skips. Across both environments, 1,241 different JavaScript test titles passed. Seven passing observations share three titles, so the logs alone cannot assign each to an individual file.

The restart checks used one Windows account. The sharing exercise used local test profiles. We still need to try separate Windows users, live mail and calendar accounts, real speech input and two physical computers.

</details>

## What comes next

1. **Verify the publisher.** Approve the dependency list, sign and timestamp the installer and its startup scripts, then verify the signed package.
2. **Try a clean Windows installation.** Interrupt an upgrade, repair it, roll back and check which copy starts at sign-in.
3. **Use two personal profiles.** Check notes, reminders, attachments and drafts after a different person signs in.
4. **Reconnect two office PCs.** Repeat the reviewed handoff after a disconnect and re-pairing. Check for missing or duplicate copies.
5. **Try dedicated mail and calendar accounts.** Change accounts or withdraw access while a draft, message or calendar request is open.

There is no public installer yet. The [interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) uses fictional examples.
