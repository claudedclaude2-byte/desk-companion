# Desk Companion pilot progress

[Overview](README.md) · [What you can ask](CAPABILITIES.md) · [Office setup and privacy](OFFICE.md)

**16 December 2026 · Private Windows preview**

The latest build passed all 12 desktop walkthroughs. The next milestone is a signed installation kit that an office can verify on a clean Windows PC. There is no public installer or pilot download yet.

## Work in progress

The next build is in testing. It adds recovery for interrupted handoffs and checks for two installations trying to replace the same Windows shortcuts. We’re also checking that Serbian file requests search only the named Windows folder. The results below cover the previous completed build.

## What changed at the desk

| When you… | What the preview does |
| --- | --- |
| Ask a follow-up in Side chat | Keeps it tied to the original reply. If you clear the conversation and receive the same words again, the old Side chat answer stays cleared. |
| Send a task to a colleague | Distinguishes a copy in the shared folder from a receipt returned by the other desk. A time ahead of your clock stays hidden until the clock catches up and the view refreshes. |
| Close an inbox during sign-in | Cancels the pending connection. A late sign-in response cannot restore a withdrawn approval. A message already being sent may still go out. |
| Retry an interrupted update | Can finish restoring shortcuts and repair a damaged fallback record. We tested these recovery paths in temporary Windows installations. |

### Why a receipt matters

Suppose a colleague goes offline just as you hand over a revised delivery plan. A copy in the shared folder tells you the file reached the folder. Only a receipt from the other desk tells you what happened there. You can check the task before sending a duplicate.

In a rehearsal, two desk profiles on one computer exchanged two tasks in opposite directions. All six recorded events matched. The next trial will repeat this on two separate office PCs with an interrupted connection.

## What we checked

Two runs on the same revision gave matching results. Each row below counts the work once.

| Check | Result |
| --- | --- |
| Desktop walkthroughs | 12 of 12 passed using fictional office data in the development environment |
| Side chat memory | All 116 scenarios passed in both the interface and the server |
| Repeat builds | All 370 application files matched byte for byte |
| Python | 2,858 tests passed. Windows policy blocked one optional PowerShell 5.1 check |
| JavaScript | 1,013 distinct named tests passed across two environments. The second covered all 264 checks skipped by the first |

We corrected the earlier count of 1,047. The first environment passed 118 named tests and reported 36 whole files separately. The second passed 920 named tests, with 25 titles in common. We now count each shared title once and leave whole files out of the total.

The 12 walkthroughs used the source version. In a separate check we unpacked the previous build into a temporary folder, opened the packaged app and pressed **Verify files**. It identified the expected build and verified all 370 files. This was a check on one computer, with no changes to its installed copy. The signing rehearsals used simulated approvals. Live provider sign-in, real speech and delivery between physical PCs were outside this round.

## What comes next

1. **Verify the publisher.** Check the exact set of returned files. Sign and timestamp all four installation and startup scripts with an approved certificate, then verify Windows recognizes the publisher.
2. **Complete the installation kit.** Check required dependencies against an approved inventory and identify optional voice components separately. Confirm the kit works from its intended installation media.
3. **Try a clean Windows PC.** Verify the packaged files from the app, interrupt an update, repair it and roll back. Check that shortcuts, drafts and reminders survive.
4. **Connect two office PCs.** Disconnect one during a handoff, restart and reconnect. Confirm one task, one result and an accurate delivery history.
5. **Try dedicated mail and calendar accounts.** Switch accounts and revoke access during a request. Confirm that withdrawn approvals stay withdrawn and that a send already underway is reported accurately.

## A product idea we want to test

**“What changed for this client?”** A new delivery date could affect a draft, a reminder and a colleague’s task. We want to show the original source, the revised date and the affected work together. You could review each change before editing anything or contacting anyone.

This is a design proposal. The [capability guide](CAPABILITIES.md) describes what the current preview can do.
