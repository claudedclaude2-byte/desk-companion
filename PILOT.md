# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**17 December 2026 · Private Windows preview · Pilot on hold**

**Use fictional data only.** The next build is in development. The team has integrated changes to how the assistant checks approval evidence, finds a specific item and handles a save when the connection drops. The full rebuild and repeat tests are pending. Windows still reports all four setup and startup scripts as unsigned.

**Last completed evaluation.** The previous build selected the right notes for all 39 memory questions. All 26 follow-up answers matched the requested text. It still sometimes gives an incomplete invoice answer or drops a condition. Windows signing and a clean installation remain open. There is no public installer.

## What changed in the previous build

- **Memory** tracks which notes contributed to a repeated name or number. When an answer depends on too many notes to verify them all, it stays visible but cannot be reused automatically or quoted in Side chat.
- **Today and Side chat** keep your edited title after a duplicate, full plan or busy response. If midnight passes, the task keeps its original date or asks you to choose again. A lost or unreadable response can still leave the outcome unclear. Check the plan before trying again.
- **Windows setup** checks whether the dependency list belongs to the selected build and explains when a previous version is missing during rollback.

## What the local model answered

We repeated the same 39 fictional questions on one Windows PC. Selecting a note and answering from it are separate steps.

| Check | Previous build | Latest build |
| --- | ---: | ---: |
| Selected the intended set of notes | 39/39 | 39/39 |
| Displayed exactly the requested answer | 30/39 | 29/39 |
| Passed every strict check, including the raw model text | 10/39 | 10/39 |

The two earlier Serbian replies that questioned whose account it was did not recur in this run. We still need to check consistency across repeated runs. The first reply took about **139 seconds**. The median for the other 38 was **1.8 seconds**.

### Follow-up conversations

- **26 turns across ten conversations.** All 26 displayed answers matched. Four follow-ups used conversation history where the test expected a fresh lookup. All four saved the source reference. Eight turns met every strict check, including the raw reply and the source checks.
- **20 turns narrowing invoice lists.** Sixteen passed every strict check, up from 12. Two mentioned the invoice the user excluded. One repeated the exclusion, while the other claimed there was no record of a decision. Two other replies failed to use available details.
- **22 personal questions.** The intended notes were selected in 21 cases, including an account stored without tags. Fourteen replies matched the requested text exactly. For a missing key, the assistant answered “UNKNOWN” but had received notes about two other keys.

**Practical advice.** Ask about one invoice at a time. Check the original sentence for the name, date, approval and any later change. A name alone cannot tell you whether someone approved the invoice or just submitted it.

<details>
<summary>Windows build and test results</summary>

Two unsigned packages matched byte for byte. In a temporary copy, **App status → Verify** identified the running package and checked all 371 files. The text-only dependency inventory reproduced 871 entries and rejected an incorrect fingerprint. Independent approval is pending. Optional speech components were outside that inventory.

- **The full run failed.** Eight of twelve browser walkthroughs passed initially. Memory and Advance passed on a separate source retry. Privacy and Plans timed out again on source, then passed separately on the packaged copy. We still need one clean run.
- Python passed 3,650 tests. Windows privileges prevented one symbolic link check. A separate junction test passed. Both PowerShell probes passed.
- Node passed 129 named checks, excluding 72 whole-file results. Desk Lab passed 1,267, including all 296 skipped by Node. The two environments shared 27 passing checks. Separate runs confirmed seven results that had ambiguous names. The separate test mapping check passed.
- Scripted tests passed 60 memory scenarios over 165 turns. A separate challenge showed the app could still accept an unsupported name when a simulated model supplied only a name. These checks do not measure how often the local model makes that mistake.
- In 44 simulated plan interactions, 42 passed. An unreadable refusal in Today lost the editor at both tested widths. Neither case wrote a task.

Windows reported the installer and three startup scripts unsigned. No eligible signing certificate was available. No trusted installation, live account trial or two-PC delivery took place.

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

1. **Trusted signing.** Get independent approval for the dependency list and script fingerprints. Sign and timestamp the installer, loader, starter and launcher. Verify the returned files and publisher on a recipient PC.
2. **Memory people can check.** Keep conditions and changes to records visible, require direct evidence for approval, and ask for clarification when a specific item is missing. Repeat English and Serbian trials and reduce the delay on first use.
3. **Windows recovery.** Resolve the browser timeouts. On a clean PC, test sign-in under separate users, interrupt an update, repair it and roll back. Check the selected version and each user’s drafts.
4. **Plans and account changes.** Keep the draft when a save result is unclear. Check the plan before offering a manual retry. Test mail and calendar access with dedicated accounts, including a switch or revocation during a request.
5. **Two physical desks.** Disconnect during a handoff, reconnect and pair again. Check that earlier approvals stay invalid, only the chosen text arrives and it arrives once.

**Recommendation.** Keep the preview private. Start with one supervised user and fictional records after the signing, memory and clean Windows checks pass. Verify connected accounts and sharing separately before using them for real work.
