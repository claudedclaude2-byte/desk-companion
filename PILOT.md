# Desk Companion pilot progress

[Overview](README.md) · [What you can ask](CAPABILITIES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview**

You can keep a personal note without setting up Team. If you decide to share one, the preview shows the recipient and the text they will receive. The installer still needs a verified publisher.

## What we tried

| Task | What happened in the test |
| --- | --- |
| Pick up where you left off | We closed and relaunched the app twice using one temporary profile. The saved note and reminder survived. A cancelled draft stayed gone. We checked a correction and a forgotten fact. |
| Share one note | After confirmation, one simulated recipient got the selected title and text exactly once. The other received nothing. Private labels, adjacent notes and attachments stayed out. |
| Change your mind | Cancelling sent nothing. A keyboard user could return to Review and open it again. Changing the recipient or project required fresh approval. |
| Recover from an interrupted update | A damaged copy was refused. We tried switching versions, rolling back, repairing and retrying while another operation was busy. User data in both temporary installations survived. |

## What we verified

We used fictional data on one Windows machine. These counts cover the latest completed build once.

| Check | Result |
| --- | --- |
| Desktop | All 12 walkthroughs passed from source. A separate run opened a copy from the new archive and verified the exact build and all 370 files. |
| Python | 3,057 tests passed |
| JavaScript | 1,098 distinct named tests passed. The second environment covered all 292 skips in the first. |
| Rebuild | Two fresh unsigned archives matched byte for byte. |
| Recovery | All 39 checks passed across two temporary installation folders. The real Start menu and sign-in shortcuts were left alone. |
| Publisher | All four scripts are unsigned. The 17 files in a draft app dependency list matched. That list still needs approval. |

<details>
<summary>How we counted the tests</summary>

We counted named JavaScript tests with their enclosing test names. There were 124 in the first environment and 1,001 in the second, with 27 in common. We excluded 39 whole-file results. Earlier attempts and separate follow-up checks are outside these totals.

</details>

## What comes next

1. **Sign and verify.** Approve the complete dependency list, sign and timestamp all four scripts, then check the publisher and rebuild from the signed copies.
2. **Test a clean Windows PC.** Try installation, an interrupted upgrade, repair and rollback. Check which copy opens at sign-in.
3. **Improve personal recall.** Ask about a dentist when the only saved visit is for a pet. Check whether the assistant asks for the missing information. Review new facts before saving them.
4. **Reconnect two desks.** Remove a pairing, reconnect the same two computers and check that an old approval cannot send anything.
5. **Switch accounts.** Test mail and calendar access with dedicated accounts. Check drafts, attachments and pending replies during a change of account or access.

The restart exercise used one profile. A change of person, live accounts, physical speech input, installation from a signed kit and delivery between two physical computers remain unverified. The [capability guide](CAPABILITIES.md) describes the preview.
