# Desk Companion pilot progress

[Interactive guide](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Examples in English and Serbian](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**19 December 2026 · Private Windows preview · Deployment on hold**

**The two private builds matched byte for byte.** The running package verified all 379 files. Windows reported the installer and all three startup scripts as unsigned. There is no public installer. Use fictional data only.

## What changed

- **Memory.** In the tested conversations, repeating an account identifier kept its prefix, leading zeros and original note after reload. Asking about a different person switched sources. The app also recognizes a separate sentence excluding an invoice in English and both Serbian scripts.
- **Invoice answers.** When two plain notes establish two requested approvals, the app can keep both whole sentences and discard an unsupported claim about a third, excluded invoice. A separate withdrawal can prevent this recovery. More complicated replies may be withheld in full.
- **Plans and calendars.** Cancelling a task clears its pending retry. An incomplete reload leaves the draft available. Returning to a calendar import after an account change keeps the selected file for review.
- **Team.** Closing setup or changing projects retires pending attachments and delayed previews. The checks used simulated connections.
- **Windows.** Signing diagnostics distinguish an unavailable certificate from an interrupted receipt. Upgrade checks now inspect the installed runtime when two kit versions share a verified dependency inventory. All 871 files matched the draft text-only inventory. Independent approval remains open.

## How well did it answer?

One Windows PC ran 167 fictional turns with Qwen 3.5 4B. The app answered eight directly and made 159 local model calls. **42 of 167 turns passed every strict check.** These checks include source selection, the raw reply when applicable, the displayed answer and its saved references. They measure more than text matching.

| Check | [Earlier trial](https://github.com/claudedclaude2-byte/desk-companion/blob/400830c1e1727fe9e80365a0d72fe22a77118571/PILOT.md) | Latest trial |
| --- | ---: | ---: |
| Selected the intended notes | 163/167 | 163/167 |
| Displayed the requested text where exact wording was scored | 92/147 | 93/147 |
| Passed every strict check | 40/167 | 42/167 |
| Displayed the requested text in the first set | 28/39 | 28/39 |
| Displayed the requested text on follow-up | 24/26 | 26/26 |
| Passed every check when narrowing invoice lists | 15/20 | 15/20 |
| Displayed the requested text on mixed personal and work questions | 19/40 | 18/40 |
| Displayed the requested text on a separate challenge | 9/30 | 9/30 |
| Displayed the requested text on polite approval questions | 12/12 | 12/12 |
| Time from startup to first reply | 161 s | 158 s |

All 26 follow-ups kept their expected sources. Four used earlier conversation where the test expected a fresh lookup. Only 8 of 26 passed every strict check. All 12 polite approval replies displayed the requested text, but only three had the expected saved references. None passed every strict check.

**Check the original notes before acting.** In a separate scripted check, the Check sources lookup listed two people for a repeat even though chat supplied and cited only the original person. In a small adapted Serbian exercise, six of 12 turns supplied exactly the expected identifiers. These results do not establish dependable attribution.

The first model call took 130 seconds, including about 53 seconds to load and 77 seconds to process the prompt. The next 38 calls took a median of 1.78 seconds. This is one machine and one complete run.

<details>
<summary>Build and verification details</summary>

An earlier trial stopped after 65 turns because two repeat requests lacked a recorded lookup. The final revision handles repeats in the shared chat lookup. The results above come from a fresh complete run.

- Python passed 4,095 tests. Windows policy blocked a PowerShell 5.1 case and the test account lacked permission for a symbolic link case.
- JavaScript passed 1,519 distinct named tests, including five parent results. Node recorded 129 and Desk Lab recorded 1,417, with 27 shared. Desk Lab covered all 440 Node skips. The total excludes 73 whole-file entries.
- All 12 desktop walkthroughs and both PowerShell checks passed. Privacy and Plans passed separately from the rebuilt ZIP.
- All eight scripted invoice replies that included an excluded record were withheld. Six cases had a potentially useful part that was also withheld. These injected replies measure response handling, not how often a model generates mistakes.

</details>

## Next five priorities

1. **Trusted signing.** Approve the dependency inventory and four source fingerprints independently. Sign and timestamp all four scripts on an authorized publisher station. Verify trust on a clean destination before any deployment.
2. **Memory and startup.** Distinguish inherited sources from new searches in Check sources. Retest similar names and inflected forms in both Serbian scripts. Check exact citations, preserve supported facts when safe and measure the first reply again.
3. **Windows recovery.** Install on clean Windows, interrupt an upgrade, then test repair, rollback and sign-in with separate profiles. Confirm the selected version and saved drafts.
4. **Plans and accounts.** Revoke consent during an import using dedicated mail and calendar accounts. Switch accounts, reconnect and check the intended date, selected file and number of writes.
5. **Two physical desks.** Disconnect during delivery, reconnect and pair again. Confirm one copy of the reviewed item, no adjacent private content and no reuse of an old approval.

**Recommendation.** Keep the preview private and use fictional records. Start with one supervised user after signing, installation and answer checks pass. Enable connected accounts and sharing only after their own trials.
