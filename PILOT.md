# Desk Companion pilot progress

[Project guide](README.md) · [Interactive examples](https://claudedclaude2-byte.github.io/desk-companion/#demo) · [Practice tasks](EXAMPLES.md) · [Office setup and privacy](OFFICE.md)

**22 December 2026 · Private Windows preview · Deployment on hold**

**Check the full, current note before using an account number or acting on an approval.** The preview blocked six previously reported false statements in tests with deliberately incorrect answers. Three treated a request as an approval. Three incorrectly denied that a person used their current account.

Two broader exercises uncovered additional mistakes after an account correction. Of 39 deliberately wrong proposals in the first exercise, 24 appeared with a citation. In the second exercise, 10 unsupported answers appeared with citations and four without. Examples included an old number and a number that lost a leading zero. These exercises test what the app accepts when given a bad answer. They do not measure how often a model produces one.

A follow-up fix passed 2,148 focused tests in isolation. In the first exercise it kept all 13 supported answers and blocked all 39 incorrect proposals. In the second exercise we saw no unsupported answers. The original strict checks still flagged changes to the prompts and clarification wording. This fix has yet to be integrated, rebuilt or tested with the live model.

## Local model results

We repeated the same 167 questions using local Qwen 3.5 4B. The app made 159 model calls and resolved eight turns locally. There were 147 exact-text targets and 20 structured invoice checks. The measures overlap.

| Measure | Previous preview | This build |
| --- | ---: | ---: |
| Exact displayed answer | 141/147 | 141/147 |
| Passed every strict check | 105/167 | 106/167 |
| Fresh lookup matched | 163/167 | 163/167 |
| Source preview including inherited notes matched | 167/167 | 167/167 |
| Saved references matched | 154/167 | 154/167 |
| Exact follow-up answers | 26/26 | 26/26 |
| Strict checks on narrowed invoice lists | 16/20 | 17/20 |
| Exact mixed personal and work answers | 34/40 | 34/40 |
| Exact answers on the challenge set | 30/30 | 30/30 |
| Exact answers to polite approval questions | 12/12 | 12/12 |
| Trial start to first reply | 255 s | 174 s |

Strict checks include the model proposal, the displayed result and the evidence. Five turns gained a strict pass and four lost one. All 167 saved answers matched the displayed text after reopening.

- **Invoice lists** still need work. One answer correctly listed both requested approvals. Its heading mentioned the excluded invoice and the app withheld the answer.
- **Approval wording** accounted for all six exact-text misses. Three replies named the right person in a longer sentence. Three denied that a named person approved or declined to confirm who approved. The benchmark expected a name or `UNKNOWN`.
- **Source references** differed from the target for 11 answers of `UNKNOWN` and two longer refusals. A refusal may have consulted a note without citing it in support of a claim.
- **Multilingual chat** had 22 separate turns. All 22 displayed answers matched the requested format, codes and saved references. Six of 20 generated replies already matched the format. The app handled two direct repeats locally. This small set covers only the languages and tasks tested.
- **First response** remains slow. The first model call took 142.5 seconds. Subsequent calls in that group had a median of 1.8 seconds. These are single-run measurements. A separate browser check received the correct total in a sentence on the first question and as a single digit on the second. Only the second met the requested format. We could not verify first-answer display time under the original rule.

## What we verified

Two private Windows builds produced identical archives. We counted 5,697 distinct passing Python tests and 1,735 JavaScript results, including five parent results. Two Windows checks were skipped because the local policy blocked an older PowerShell script and the account lacked permission to create a symbolic link. Two PowerShell probes, 12 browser workflows and two packaged walkthroughs passed. All 30 targeted Linux checks passed, including the rollback check that needs symbolic links. The separate Windows check remains open.

Six simulated restore scenarios and four additional controls passed. We also tested late replies and interrupted actions with local fixtures. Clean upgrades, connected mail and calendar accounts and delivery between two physical PCs remain unverified.

The dependency inventory matched 871 entries. Independent approval is still outstanding. All four Windows scripts remain unsigned. We found no eligible local signing certificate. This preview has no trusted installation package.

## Next five priorities

1. **Trusted signing** — Obtain independent inventory approval and an authorized signing identity. Sign and timestamp the four scripts. Verify the returned package and a rollback on clean Windows.
2. **Personal answers** — Integrate the tested follow-up. Distinguish current, previous and rejected identifiers. Preserve complete approval pairs, even when a heading repeats the exclusion. Test any repairs on a new package and measure the first useful answer.
3. **Windows recovery** — Interrupt an upgrade, repair and roll back under two Windows logins. Check draft isolation, shortcuts and restore previews after an access change.
4. **Mail and calendar** — Switch accounts or revoke access during a pending action. Check what actually happened before retrying. Verify calendar times around clock changes.
5. **Two desks** — Test similar device names, disconnection, delayed receipts and re-pairing on separate PCs. Confirm one delivery to the intended person and no unrelated data.
