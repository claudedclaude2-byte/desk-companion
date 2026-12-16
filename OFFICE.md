# Office setup and privacy

[Overview](README.md) · [Capability guide](CAPABILITIES.md) · [Pilot progress](PILOT.md)

This page describes the development design. The software is still in private development. No public package or hosted service is offered here.

## Start on one desk

Each Windows user has a local profile. The desktop needs an installed local language model and the approved runtime components. The office installation scripts are designed for an administrator to prepare an offline kit and independently supply approved dependencies. An installation does not transfer another person’s accounts, conversations, pairings or documents.

### What the office kit needs

An application archive alone leaves out the runtime and approved dependencies. For the current Office setup, plan for Windows x64, PowerShell 7.2 or later, and a 64-bit system installation of CPython 3.12 with `venv` and `ensurepip`. A newer Python minor version does not satisfy this installer’s version check. The desktop also uses Microsoft Edge and Windows .NET Framework components for its window and selection helpers.

The **Verify files** action checks the running application's files against its local manifest. Publisher verification is a separate step. The [pilot report](PILOT.md) explains which checks still need a clean PC.

### Check a private installation

1. Ask the administrator for the expected publisher and file fingerprints through a trusted channel. Check the kit before running it. Stop if a script has changed or the publisher cannot be verified.
2. Start the widget in a separate Windows profile with fictional material. Check the displayed shortcut, type a question and open a test file. Confirm the required language packs are available. If the default shortcut is occupied, use the one the launcher registered.
3. If an update fails verification, preserve the profile, installation folders and recovery information. A fallback selects a previously verified build. It leaves the damaged copy in place. If no verified fallback exists, ask the administrator to inspect the installation before proceeding.

Where a separate repair tool is supplied, use an independently verified package for the exact version. Review the target and confirm the repair. Keep the damaged copy for diagnosis if one is retained. Repairing a version while a healthy fallback is selected leaves the fallback active. Check the selected version afterward. A successful package check cannot establish that the widget starts on this PC.

A signed installer, clean-machine installation and physical shortcut activation still require verification.

The office can adopt one capability at a time.

| Capability | Required setup | Where information goes |
| --- | --- | --- |
| Chat, memory and planning | Local model and application data folder | Local conversation and notes. Each project has its own chat. |
| Solution Finder | Give the assistant a goal and choose supporting material | A local job history shared across your projects stores goals, selected context, drafts and answers. |
| File search | Permit folder access and open a result | Personal filename search reads names and metadata. Opening a file reads its contents. |
| Company search | Connect a permitted subfolder and run a search | Supported documents are read on demand. The folder connection lasts 30 minutes and result links expire after five minutes. A document added to chat becomes a temporary source. |
| Email | Compatible provider account and permitted mail protocols | Your mail server receives login requests and approved outgoing messages. |
| Public research | Choose an online research action | External search and web services receive the requests you approve. |
| Reception | Configure business hours, answers and explicitly available times | Appointment details and callback requests stay in the local agenda. The phone provider processes a connected call. |
| Team | A private mapped drive and paired desks | Selected handoffs travel through a shared folder. Each recipient has its own local history. |

## Pair two desks

1. Ask the office administrator for a dedicated, access-controlled exchange folder on a mapped drive. Keep this separate from the company document library and private app data.
2. Open **Team** on both PCs. Give each desk a distinct name and select the same exchange folder.
3. Exchange the pairing codes directly. Compare the displayed fingerprints through an independent trusted channel, then pin the other desk on each PC.
4. Choose **Check folder** manually, or enable two-minute pickup for the current desktop page. Restarting the page clears this choice. A sleeping or disconnected PC can delay delivery.

5. For each verified PC, choose whether direct posting from typed commands or local drafting of incoming tasks is appropriate. These two choices are separate and last for the current page. Review remains the default.

A named handoff uses encrypted files. Folder observers may still see metadata. A general shared-folder copy is readable by everyone with access, so it requires separate confirmation. The preview accepts a limited set of document formats up to 2 MiB for Team transfers. A posted file does not prove a colleague has read it. Check the receipt and task status.

### Share one note

Suppose reception needs a delivery instruction from a supplier agreement. Write **Delivery** as the title and **Use bay 3.** as the note. Put the document name in **Source**. Anything you put in the title or note will be in the copy.

1. Open **Company knowledge** in the right project. Under **Allowed recipients**, choose the paired PC and select **Save note**. Saving sends nothing.
2. Choose the recipient and select **Review copy**. Compare the desk name and fingerprint with the intended PC. Read the title and the entire note.
3. Select **Cancel** to keep the saved note and recipient choice. The keyboard returns to **Review copy**, so Enter opens the preview again. Changing the note or recipient requires a new review.
4. To send the reviewed text, select **Send encrypted copy** once. Check **Team** for delivery status. Removing access later cannot recall a delivered copy.

[Try the fictional example](https://claudedclaude2-byte.github.io/desk-companion/#share-note)

## Check a delayed delivery

Open **Team** and check the destination and delivery status before sending a second copy.

- **Original folder offline.** Reconnect the same share and choose **Check folder**. If **Retry** is available, use it on the waiting item. The same sealed copy is checked against current permissions.
- **Access changed.** Check the paired desk, project code and operator key. For a file, check file transfer permission too. A replaced key may require a new review. Check whether the first copy arrived before preparing another handoff.
- **Conflicting files or receipts.** Keep both copies. Ask the folder owner to check the conflict. [Compare the receipt for the same step on both desks](#compare-a-task-between-two-desks) before applying a task update.

A posted file may still be waiting for pickup. A desk key identifies the paired installation. It cannot identify the person at the keyboard.

## Control what appears on the Team board

**Inbox busy?** Wait for the current action to finish, then choose **Refresh inbox**. If the board did not finish opening, close it and ask “Show team board” again. Check for the original message before sending another copy.

A sender chooses the recipient, day, availability and optional details. Job titles and notes may contain personal information. Read the outgoing preview carefully. Recipients review each update and choose whether to save it. The board keeps one local copy per sender, project and desk in browser storage. Clearing that storage can remove those copies. Removing a copy from the board leaves the Team message intact.

Finance records, tracked replies and recurring jobs stay in the selected project. The widget can display a count of due items. A copied briefing or downloaded ledger may include business names and amounts. Keep exported copies in an appropriate location.

## Search the office library

Choose a dedicated folder that your Windows account is allowed to read. Search is limited to 120 documents, 8 MiB per document and 64 MiB combined per request. You can inspect up to 20 ranked hits. The assistant reports when it reaches a limit. A failed match does not establish that a document is absent. Windows shares that cannot provide reliable file identities may be refused.

## Connect mail

Yahoo, Gmail and iCloud may require a provider-issued app password. Outlook.com and Microsoft 365 use a registered Microsoft client and device sign-in. Your organization must permit IMAP and SMTP access. Other compatible providers need a public server name and encrypted mail ports. Account policies and authentication options vary.

### Return to the calendar after a reply

If a reminder update removes a meeting from the list while you are [checking a reply file](CAPABILITIES.md#record-an-attendee-reply), the selected file stays open for review. Choose **Close** to leave the review. Keyboard focus returns to **Import reply (.ics)** if the meeting is still listed, or **Refresh** if it has disappeared.

## Add phone reception

The desktop alone cannot answer an ordinary phone line. The optional integration needs a Twilio voice number, a configured account and a dedicated HTTPS route to the separate phone receiver. Keep the desktop chat interface local. The office decides which answers callers can hear and which time slots they can book.

The main menu offers German with key 7 and English with key 6. Supply the actual wording of published questions and answers in a language your callers understand. Callers can request a callback or confirm an offered appointment. The owner can pause new bookings. The preview does not dial out or synchronize third-party calendars. No phone number is connected by default.

## Choose what each desk can receive

Ask **“Show desk roles”** on the sending PC. Select a paired desk and save its outbound role. The role applies across projects on that PC. Existing pairing and review requirements still apply.

| Role | What can leave this PC for that desk |
| --- | --- |
| All handoffs | Existing permitted notes, files, tasks and receipts |
| Notes only | Text notes, including information you put into a note |
| Blocked | No new outgoing Team delivery to that desk |

Changing a role clears its direct-send approval. A retry checks current permissions. Older queued messages without review information may require a fresh review. When a paired desk is restricted, Team also prevents an unencrypted shared-folder copy that could expose the file to that desk.

The activity panel shows recent decisions without storing message contents in its log. Changing the role cannot recall delivered copies. By default an unlocked profile can change these settings. To restrict changes, expand **Protect Team by project**. Complete pending handoffs first. Older unscoped items remain stored but hidden when protection is enabled.

Enter the local administrator’s name and a passphrase of 12 or more characters. Store the passphrase safely. It can be changed with the old one. There is no built-in reset. Each desk enrolls independently. Set the operator label for the paired PC and use the same unique project code on both desks. Set each permission explicitly for receiving, sending, reading, working on tasks, transferring files and sharing. A pairing identifies the PC by its key. The name is a local label and does not verify who is at the keyboard.

A changed policy invalidates pending approvals. Keep copies already delivered in mind when revoking access. These controls do not grant or revoke Windows file access.

### Give each local operator a key

In **Desk roles**, protect the desk with the administrator passphrase, then issue a private key for each person who needs this project’s Team inbox. Give the key to its owner privately. The key is shown only once. Each operator signs in to **Team** on this PC for up to 15 minutes. Sign out before handing the PC to someone else. Signing out or expiry clears unsent Team drafts on that page.

For a protected project, start in **Desk roles** and use **Issue private key**. Review each operator separately. Both sensitive permissions start off.

- Choose **Allow file transfers** for a person who needs to handle Team files. Permissions for the paired desk and project still apply.
- Choose **Allow finance approvals** for a person responsible for recording financial changes and estimate decisions. The person must sign in to Team and review the individual action. Granting permission never approves a price or sends money.

Before changing access, check the waiting handoffs. Use **Replace key** for a lost key or **Revoke** when access ends. A replacement starts without the old grants. Old offline deliveries cannot be retried with a new key. After a permissions change, sign in again and check the recipient and files before preparing a fresh handoff. Delivered copies remain with their recipients.

Operators share the local project inbox. These controls limit actions inside Desk Companion. Use separate Windows accounts to isolate files. A private-network trial on two physical PCs remains outstanding.

### Compare a task between two desks

Open **Receipt history** on a shared task. Compare the same step on each desk, such as pickup or completion. A matching SHA-256 fingerprint links both desks to the same encrypted packet. A queued task can still be waiting for delivery. A copy in a shared folder does not establish that a colleague opened it. Resolve conflicting results with the other desk before applying a change.

## Protect company memory

A project is the boundary for searching records on one PC. Anyone using that same unlocked profile may see the project. Use separate Windows accounts for people who need separate access. Pairing desks does not grant access to each other’s histories.

- **Client profiles.** Record only the contact and address details needed for billing. An approved alias can suggest a profile. Review the record and link it manually. Original labels stay on the records, even after a merge.
- **Morning actions.** A confirmed task or reminder can change local data. Check the project, client and time zone. A reply handed to Mail is an unsent draft. Check the sending account and recipient separately. Clipboard contents can be visible to other applications.
- **Local copies.** Filing text creates a separate project record. Deleting the original file does not remove that record. Remove filed copies from Memory and saved AI reviews from Solution Finder separately.
- **Sharing.** For a job, estimate, invoice, booking, tracked reply or workflow, choose **Prepare Team note**. Select one paired desk and review the exact text. Sending gives that desk an independent encrypted message. Removing your record cannot recall the message.
- **Retention.** Versions stores selected eligible Knowledge notes on this PC alongside the project. Review titles, bodies and source labels before capture. Delete old versions when you no longer need them. A restored note starts private. Decide separately who may receive it.
- **Recovery.** These versions help with an accidental edit or deletion. Losing the drive can also lose its local versions. Use [portable recovery](CAPABILITIES.md#move-selected-records-to-another-pc) for selected current filed entries. Keep a separate protected backup of other critical records. Practice restoring a copy into an empty project.
- **Before a move.** Review who needs the encrypted copy. An optional directory transfer can include every client’s billing contact, aliases and address, even if you selected just one document. A saved scan correction can contain line text. Decide whether to include each section and keep the passphrase separate.

### Practice a move

1. In a test project, create two clients called Field Studio and give them different contacts. Link a fictional invoice to one client and a repair job to the other. Save a correction on a sample scan if your build supports it.
2. Make an encrypted project snapshot. Review **All client profiles** and **Scan corrections for selected documents** separately when available. Include the associated invoice, job and document. Keep the original scan if you need to check it later.
3. On the destination, choose **Rehearse only**. Check the counts and file matches. Then preview a restore in a test project without overlapping records. If the destination already has its own Field Studio profile, review the incoming profiles and confirm they should stay separate.
4. After restoration, open each client’s history. New profile IDs are expected. Check that the original contact and links on the destination survived, the incoming invoice and job are separate, and the correction can be reviewed. If an option was missing, [recreate the links](CAPABILITIES.md#open-a-client-timeline) from the original labels.
5. Use the [recovery checklist](CAPABILITIES.md#keep-a-recovery-report) to review access, mail, calendars and paired desks. Reconnect the intended calendar account and read current busy times before confirming a new appointment. If you are testing undo, do it before editing the restored data.

## Manage retained information

Local history is protected by the Windows account and storage permissions. Limit access to the PC, its backups and the shared drive. Remove completed jobs that contain sensitive material. Forgetting a note or unpairing a PC cannot recall a copy that someone has already received. Keep sensitive documents, account details and customer information out of public GitHub issues.

