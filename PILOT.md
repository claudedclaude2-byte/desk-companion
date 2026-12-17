# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**17 December 2026 · Private Windows preview · Pilot on hold**

The assistant selected the right notes in all 39 questions in our local trial. **Two Serbian replies still cast doubt on whose account it was.** Keep using fictional data. A trusted installation and reliable account answers are still pending. There is no public installer.

## What changed

- **Memory.** A narrower question can leave out a person, invoice or amount from an earlier list, even when several records share a note. The assistant also filters previous answers after a subject change, including repeated account numbers.
- **Short answers.** “Sent for approval” and “approved” have different meanings. The formatter now keeps qualifications visible in more cases, including a withdrawn approval and a different day or project.
- **Windows setup.** Checks identify missing or mismatched publisher records. Recovery tests cover the selected startup behavior and separate users’ drafts.
- **Calendar and Team.** Closing a calendar reply returns keyboard focus to its button or to **Refresh** if the row disappeared. A busy Team inbox explains when to wait and retry. A receipt is checked against access for the project.

## What the local model answered

We used the same 39 fictional questions as the earlier run. These results describe this test set on one Windows PC.

| Check | Previous run | This build |
| --- | ---: | ---: |
| Selected the intended set of notes | 31/39 | 39/39 |
| Displayed the exact answer requested | 12/39 | 30/39 |
| Passed every strict check, including the raw model text | 9/39 | 10/39 |

The original eight questions are included in the 39. All eight displayed the exact requested answer. Both list questions returned the two requested invoices in full sentences. Two replies gave the expected number but questioned whether it belonged to the person. We counted those as errors. The first response took about 134 seconds.

### Follow-up conversations

- **26 turns across ten conversations.** All 26 displayed answers matched the exact request, up from 12. The neighboring test account stayed out of the prompts and replies. Four history checks flagged missing references on repeated answers. Twelve turns passed every strict check. The trial reopened saved data eight times within one process.
- **20 turns about narrowing invoice lists.** Fourteen replies contained the requested details. Twelve passed every strict check. Three replies shortened a surname. Two exclusion requests missed records that should have stayed in the answer. A sixth reply was withheld because the model repeated the excluded invoice number from the question.
- **Practical advice.** Ask about one invoice at a time. Check the original sentence for the person, date and any conditions before relying on an answer. An ordinary account note without tags was missed in a separate test.

<details>
<summary>Windows build and test results</summary>

Two unsigned builds matched byte for byte. In a temporary copy, **App status → Verify** identified the running package and checked all 371 files. The text-only dependency inventory reproduced 871 entries and rejected an incorrect fingerprint. Independent approval is pending. Optional speech components were outside this inventory.

- Python passed 3,482 tests. Local policy prevented one Windows PowerShell 5.1 compatibility test. Both PowerShell checks and all 12 browser walkthroughs passed.
- Node passed 129 named checks and 69 whole-file checks. Desk Lab passed 1,229 checks, including the 296 skipped by Node. The counts overlap. Seven results shared names across files. Separate runs confirmed all seven.
- Edge passed 35 keyboard and interaction checks.
- In 84 separate checks, the notebook selected and explained the intended records and returned the expected context. These checks ended before model generation.
- Scripted answers tested how the app shortens text and saves it. All 17 replies with a qualification, a different role, a denial or a conflicting detail kept that distinction. One positive account reply remained a full sentence when only a number was requested. A scripted reply alone cannot prove the assistant retrieved the fact.

No eligible signing certificate was available. The installer and three startup scripts are unsigned. No trusted installation, live account trial or two-PC delivery took place.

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

1. **Trusted signing.** Independently approve the dependency inventory and source fingerprints. Sign and timestamp the installer, loader, starter and launcher. Verify the returned files and publisher on a recipient PC.
2. **Reliable memory.** Resolve contradictory account assignments in both Serbian alphabets. Check plain notes without tags, missing sources on repeated answers and the delay on first use. Show the supporting sentence or ask for clarification when the evidence is unclear.
3. **Clean Windows installation.** Test sign-in under separate users on a fresh machine. Interrupt an upgrade, repair it and roll back. Check the selected startup version and each user’s drafts after every step.
4. **Drafts and account changes.** Keep the typed title and Pin controls when a plan is full, busy or has a duplicate task. Distinguish those cases from revoked access. Use dedicated mail and calendar accounts to test switching identities during a request.
5. **Two physical desks.** Disconnect and reconnect during a handoff. Pair again and check that old approvals stay invalid, only the chosen text is shared and it arrives once.

**Recommendation.** Keep the preview private. Start a supervised trial with fictional data after the signing, installation and memory checks above pass. Test live accounts and sharing separately before using either with real work.
