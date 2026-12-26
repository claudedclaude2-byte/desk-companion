# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**26 December 2026 · Private Windows preview · Deployment on hold**

**Check the original note before acting on a payment, approval or account number.** In three scripted tests, the assistant displayed a denial even though the note recorded an approval. It cited the note for the incorrect answer. We also saw three uncertain replies with citations. In another six cases, the assistant accepted a changed number in a quoted filing label and cited the original note. A reference alone does not establish that the answer follows from the note.

The account correction fix is now in the rebuilt preview. In a repeat of the 52 correction tests, all 13 correct answers kept the expected source. The app blocked all 39 incorrect proposals. The earlier build displayed 24 of those incorrect proposals with a citation.

In a separate set of 54 account situations, six gave the correct current identifier, 18 refused an incorrect proposal and 30 asked for clarification before calling the model. None displayed an unsupported identifier. All 54 still missed at least one strict requirement, including how the question reached the model or how the clarification was worded.

These tests use deliberately chosen replies. They show which claims the app will accept. They do not measure how often the model makes these mistakes.


## Local model results

We repeated the same 167 questions with Qwen 3.5 4B running locally. The app made 159 model calls and handled eight questions directly. All 167 answers matched the displayed text after reopening. The measures below overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answers | 141/147 | 141/147 |
| Passed every strict check | 106/167 | 109/167 |
| Fresh note selection matched | 163/167 | 163/167 |
| Selection including inherited sources matched | 167/167 | 167/167 |
| Saved references matched | 154/167 | 157/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 17/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Trial start to first app response | 174 s | 193 s |

Six questions gained a strict pass and three lost one. The strict check can fail on the raw model response even when the displayed answer is correct. The ten saved-reference misses were nine `UNKNOWN` replies and one refusal to confirm an approver.

The six exact-text misses concerned invoice approvals. Three replies named the expected person in a full sentence. Two reported a named person’s denial and added a question. One declined to confirm who approved the invoice.

The first cold model call took 160.4 seconds, up from 142.5 seconds in the previous trial with the same prompt. Loading took 64.0 seconds and processing the prompt took 96.4 seconds. This one comparison shows no first-answer speedup.


## Languages and response time

In a separate 22-turn conversation test, the app called the model 20 times and handled two repeats locally. All 22 displayed answers met the format and reference checks. The 18 prompts with a language or script requirement met those checks. Only six of the 20 generated replies met the format before the app processed them. This trial covers a limited set of phrases and languages.

Across four paired launches, the median time to show the first page fell from 2.00 to 1.60 seconds. Some work moved to first use. With the first scan and voice checks included, the two versions both took about two seconds.

In a separate browser trial, the first correct answer took **161.5 seconds** to appear after submission with a cold model. The warm answer took **1.3 seconds**. The earlier cold trial missed the requested format, so we cannot compare time to a correct answer across those two trials.

## What the rebuild verified

Two Windows builds produced identical private archives. The test run recorded 5,828 distinct Python passes, 1,791 JavaScript passes and 12 browser walkthroughs. Two Windows checks were skipped because of local script and symbolic-link permissions. Privacy and Plans passed again from the package. Another 43 targeted Linux checks passed.

Simulations covered restoring an earlier version, changing calendar access, stopping a request while it finishes, distinguishing similar device names and handling late receipts. Clean Windows installation, separate user logins, live mail and calendar providers, and delivery between two physical PCs still need verification.

The dependency inventory matched all 871 recorded entries. Independent approval remains outstanding. All four Windows scripts are unsigned. No eligible local signing certificate was available. **There is no trusted installer for distribution.**

## Next five priorities

1. **Trusted signing.** Obtain independent approval for the dependency inventory and an authorized signing identity. Sign and timestamp all four scripts. Check the exact returned package on clean Windows and reject late returns from an earlier build.
2. **Personal answers and startup.** Check approvals and denials in both directions. Preserve corrected IDs and real filenames, distinguish checked notes from supporting citations, and measure time to the first correct visible answer with a cold model.
3. **Windows recovery.** Interrupt an upgrade, repair and roll back under two separate Windows logins. Verify that each user sees only their drafts, shortcuts and current restore options.
4. **Mail and calendar.** Revoke access or change accounts during a pending action. Check the provider’s result before allowing another submission. Verify saved drafts, event dates and time changes.
5. **Two desks.** Disconnect and pair two physical PCs again. Exercise similar device names, delayed receipts and retries. Confirm that the intended recipient gets exactly one copy and that private notes stay on their original PC.

