# Desk Companion examples

[Overview](README.md) · [Pilot progress](PILOT.md) · [Office setup](OFFICE.md)

## Use it on your own

You can start on one Windows PC without pairing a second desk. The preview needs a local language model and the Windows components described in [setup and privacy](OFFICE.md#start-on-one-desk).

- **“Show tomorrow’s plan.”** Look over the day and mark finished tasks done.
- **“Remind me on Monday at 10:30 to return the library books.”** Check the day and local time. Keep the desktop app running to receive the alert.
- **“Find my latest PDF.”** Check the file name, folder and modification date before opening the document. A recently edited file may be an older receipt.

[Try the fictional examples for home and work](https://claudedclaude2-byte.github.io/desk-companion/#demo)

## Remember a fact

For a personal note, start in **Personal**. Type one of these examples in chat.

| Language | What to type |
| --- | --- |
| English | Remember that my pottery class is on Wednesdays. |
| Serbian Latin | Zapamti da čas keramike imam sredom. |
| Serbian Cyrillic | Запамти да час керамике имам средом. |
| Formal Serbian Latin | Molim vas, upišite da čas keramike imam sredom. |
| Formal Serbian Cyrillic | Молим вас, упишите да час керамике имам средом. |

Read the proposed note. Keep **Use across all projects in this workspace** off to keep it in Personal. Select **Save note** to remember it, or close the review to leave it unsaved.

A saved fact can inform a later answer. To get an alert, ask for a reminder with a day and time.

**Working with a file open?** You can review a new note while keeping the file selected. If you meant to ask about the file, close the review and replace your message with a question about the document.

**Try a missing item.** Save three fictional notes, “The green studio key is in locker 5171”, “The green garage key is in locker 6282” and “The red studio key is in locker 7393.” Ask **“Where is the red garage key? Give only the number or UNKNOWN.”** The expected answer is **UNKNOWN**. None of those notes gives a location for that key.

### Look up one person or invoice

Try this with fictional notes in a private preview.

1. Save “Ada approved invoice INV-17” and “Bea approved invoice INV-18” as separate notes.
2. Ask **“Who approved invoice INV-17?”** Check that the answer names Ada.
3. Ask **“Who approved invoice INV-19?”** The assistant should say it has no matching note. A nearby number is a different invoice.
4. Ask **“List every approved invoice except INV-18.”** Only INV-17 should appear. Leaving an invoice out tells you nothing about its approval status. If the answer is unclear, try **“What does my saved note say about INV-17?”**

**Try a follow-up** before changing the notes. Ask who approved INV-17, then type **“Repeat just the name.”**

**Try these checks in order.** Keep the first two notes and save each new note separately.

| New note | Ask in chat | What to check |
| --- | --- | --- |
| Ada approved invoice INV-17 on Monday. | How many invoices were approved? | Expect **2** because three notes describe two distinct invoices. |
| Give the note the title **INV-18** and write “Approval was withdrawn.” | How many approved invoices are there? | The assistant should say it can’t verify the total. Check the withdrawal in the original note. |
| Invoice INV-19 was paid 100 EUR out of 500 EUR. | Has invoice INV-19 been paid in full? | The note shows a partial payment. A claim of full payment should be withheld. |

**Check the sources before you ask.** Open **Memory → Recall & privacy**, enter your question and choose **Check sources**. The preview stays out of chat.

- **New question** — Compare **Selected** with **Left out** when both appear.
- **After a list** — Try “How many are there?” Under **Selected for your previous list**, check that the list still excludes the invoices you left out.
- **After an account ID** — Suppose the answer is `acct-06903`. Try **“Only the account number, please.”** for `06903` or **“Repeat just that identifier.”** for `acct-06903`. Check the prefix and leading zeros under **From your previous answer**. After a correction or a project switch, ask again with the full name and project.

| If you see… | What to try |
| --- | --- |
| A long list or a total | One answer can draw on up to five saved notes. Long notes can fill that space sooner. Check the original invoices before relying on a count. |
| An empty list | Try **“List all approved invoices.”** Ask for one invoice number at a time if a formatted list misses entries. |
| Two similar names | Try **“Koji račun koristi Ana Ilić?”** Compare the full name and any leading zeroes in the account number with the original note. |

**Check the person’s role.** Try a fictional note, “Approval AP-7741 was requested by Ilaria Voss and reviewed by Dario Kell.” Ask **“Who requested approval AP-7741?”** and then **“Who reviewed approval AP-7741?”** The first answer should name Ilaria and the second Dario.

**Was it approved?** Check the original note for conditions or a later withdrawal. Sending, requesting or reviewing an invoice doesn’t establish approval. If the note only says one person declined, everyone else’s decision is still unknown.

**Try forgetting a note.** In a fresh project, save only the two original notes. Forget the INV-17 note and ask who approved INV-18. The answer should name Bea.

Earlier replies can stay visible after you pause memory or forget a note. Check your chat before sharing your screen. If Side chat can’t reuse a long answer, ask about a smaller set of records.

[How we checked memory and restarts](PILOT.md)

## Ask for a file in one folder

| Example language | What to type |
| --- | --- |
| English | Find my latest PDF in Downloads. |
| Serbian · Latin | Pronađi najnoviji PDF u Downloads. |
| Serbian · Cyrillic | Пронађи најновији ПДФ у Downloads. |

All three requests ask for the most recently modified PDF in Downloads. Check the name and date before opening it. Put a filename in quotes if it contains a folder name, as in **Find "Documents checklist.pdf" in Downloads**.

Try **Files** in the [illustrated preview](https://claudedclaude2-byte.github.io/desk-companion/#demo). Change the language at the top of the widget to compare the same example. The website uses fictional results and never reads your computer.

## Catch up before a client call

Type **Show client history for Field Studio**. If two companies use that name, choose the right profile by its ID and billing details. Check current estimates and past versions before promising a date or price. [Set up a client and link records](CAPABILITIES.md#open-a-client-timeline).

In **Company memory → Clients**, each saved profile has its own ID. You decide which records belong to it. An approved alias helps find possible matches. It never joins two companies by itself.

## Start your day

Type **Show my follow-ups** and open an invoice. Check the balance and client ID. In builds with direct actions you can create a local task or set a reminder after reviewing the date, time and time zone. On a tracked message with a recipient, open an editable reply in Mail. You decide whether to send it. [Try the morning review](CAPABILITIES.md#start-the-day).

Type **Show my priorities**. Open a deadline, check a tracked reply or prepare a task for a colleague. Snooze a suggestion without moving the real deadline. Press **Ctrl + K** in the project window to search the tools and star favorites.

Choose **Side chat** to explore a question without losing the message you are writing. Bring an answer back as an editable draft, or choose **Pin to day plan** to turn it into a project checklist item. Type **Show tomorrow’s plan** to see what is coming up. [Read the guide](CAPABILITIES.md#start-the-day).

**If a task won’t save**, check the message under the title. For a duplicate task or a full plan, your title stays in the open editor.

- If the planner is busy, choose **Try again** when the other action finishes.
- If the plan has changed, choose **Reload plan**. The date you picked stays selected after midnight if it’s still available. If its date has passed, choose a new day.
- If the save was **unconfirmed**, choose **Reload plan** before trying again. If a matching task appears, check it in **Today → Day plan**. If there’s no match, check the title and date, then save once.
- If your access changed, reopen **Today**. A request you already sent may have gone through. Check its status and the plan before repeating it.

## Start a conversation

If you have the Windows build, open **Desk Companion** from Start. Once it is running, **Ctrl + Alt + D** brings the widget back. A grey suggestion is there to edit. Press **Enter** once to insert it, then again to submit. Use **Esc** to dismiss it. The globe sets the language of text replies. If the shortcut is busy, check **Keyboard shortcut** in the tray menu.

Use the sun or moon in the top bar to switch between dark and light mode. The choice stays in this browser profile. The welcome eye follows the pointer. Turn off Windows animation effects to keep it centered. Some document and planning views keep their own colors.

## Pick up a client’s story

Ask **“Find in company memory Example Studio”**. Switch to **Timeline** to put a call, a repair job, a scanned invoice and a follow-up in date order. Open an item to check the source. Select the repair and invoice, then choose **Plan across departments** to see who needs to do what.

If the first page says “approved” and the second says “not approved”, choose **Find exact quotes** and check the page labels before acting. For two filed records, choose **Compare two records** to see the changed wording and amounts.

A date in an answer can match the record even when the rest of the sentence has no exact match. Open the linked passage and check for a correction or cancellation. [Read a source check](CAPABILITIES.md#check-the-original-wording).

When a customer asks to meet, open the email and choose **Prepare meeting** or ask **“Show meetings”**. Check appointments and bookings, read an optional calendar snapshot, try an alternative time and prepare an invitation for review. [See how calendar access works](CAPABILITIES.md#prepare-a-meeting).

When the plan is ready, choose **Review task queue**. Approving it sets up five linked tasks. A colleague can return a completion receipt through Team. You decide whether to use it. Change the owner, add a deadline or set a local reminder. Archive the batch when finished.

[Set handoff permissions](OFFICE.md#choose-what-each-desk-can-receive) · [Back up selected records](CAPABILITIES.md#move-selected-records-to-another-pc)

## Move a project to another PC

Ask **Open portable recovery**. A basic backup takes selected current records. For a project snapshot, check whether your build offers separate choices for the client directory and saved scan corrections. The directory can include billing contacts for clients outside your selection. Review the scope before export.

Rehearse the restore first. If the new PC already has a client named Field Studio, compare the two profiles before linking any work. A matching name is only a suggestion. [Practice a move with fictional records](OFFICE.md#practice-a-move).

If the bill is €1,234.50 and you expect to start with €2,000, ask **“Show forecast”**. With no other movements, that leaves €765.50. Try postponing incoming payments to see where cash might run short.

[Try the company memory walkthrough](CAPABILITIES.md#use-company-memory) · [See who can read a record](https://claudedclaude2-byte.github.io/desk-companion/memory.html)

## Start with the work that needs attention

Ask **“What needs my attention today?”** to open the daily briefing for your current project. A late supplier bill, a client waiting for a reply and two jobs due on the same day can appear together. Pick an item to see the relevant record or tool.

- **Follow a bill.** Choose one readable invoice and press **Read invoice**. Check the details, choose income or expense and save it. Record partial payments to keep the outstanding amount current.
- **Follow a conversation.** Choose a message and press **Track reply**. Set who owes the reply and when. A follow-up can become a job, with a link back to the original follow-up.
- **Repeat a task.** Open a saved job and choose **Make recurring**. Edit the steps and schedule. While the assistant runs, it checks the active project and creates local jobs when due.
- **Coordinate a shift.** Ask **“Show team board”**. Choose what to share with one paired colleague. The recipient can review the update before saving a copy.

These actions leave payments, outgoing mail and calls in your hands. [Walk through the project tools](CAPABILITIES.md#start-the-day).

## Work from the original documents

Open **Documents** to find wording inside a folder you choose. The Windows build includes the Records Intelligence evidence engine. Existing users can preview their Records Intelligence folder and connect it for a read-only session. Conversations and settings stay separate.

The selected files guide the next step. For a supplier agreement, look for the actual notice clause. For a pair of compatible CSV exports, assign each file a role and compare the rows. Open a date on the timeline to see where it came from. Review a dossier before downloading a ZIP containing the originals. See [document tools and limits](CAPABILITIES.md#work-with-the-documents-you-selected).

## From a sketch to a client estimate

Ask **“Sketch a 12 × 8 m office with eight desks, reception on the left and a meeting room on the right.”** Compare a second arrangement. Select the meeting room and try a table with six chairs. The desks outside that room stay in place.

**Try it with the keyboard.** In Plan Studio, choose **Preview layout**. When the preview is ready, **Use layout** has keyboard focus. Check the drawing before you choose.

- Press **Enter** to apply the layout and move to the drawing.
- Press **Tab** to reach **Discard**, then **Enter** to try another idea. Your brief stays in place. On a narrow screen, choose **Design** to get back to it.

[![The Windows Plan Studio showing a fictional office, reception and six-seat meeting room](docs/plan-studio.png)](docs/plan-studio.png)

Use **Costs** to price furnishings and **Draft a client estimate** to create an editable job. Give the job an owner and a next step. Ask **“Which jobs need attention?”** to find overdue requests, missing prices or decisions waiting for someone. A service visit, supplier order or contract renewal can start directly in **Client jobs**.

[Plan Studio walkthrough](CAPABILITIES.md#design-a-space) · [Client jobs](CAPABILITIES.md#keep-track-of-client-jobs) · [Proposed Pilot and Pro options](CAPABILITIES.md#pilot-and-pro)

## When a client changes a deadline

Imagine a client moves delivery of the revised plan from May to June. Attach the updated PDF or select the email and ask **“Find commitments in these files.”** Check the original sentence, the name and the proposed date. Choose the matching open job, review the change and save. The history keeps the previous deadline.

- **Show clients** groups each client's jobs and separates open estimates by currency.
- **Show workload** shows who has several deadlines on the same day and which requests still need an owner.
- **Open purchasing** compares two offers for the quantity still needed after counting stock.
- **Assign via Team** drafts a task for a paired PC. The colleague can accept it and return a completion note. Review the note before adding it to the job.

[See an example deadline change](docs/deadline-change.png) · [Compare estimate revisions](docs/revisions.png) · [Preview a room in 3D](docs/room-preview.png)

## From a plan to a delivery

A client wants twelve chairs. Five are in storage. The installer also needs the van.

1. In Plan Studio, open **Costs** and capture two layouts. Compare the furniture counts, check the prices and restore the version the client chose.
2. Ask **“Show inventory”**. Record the count of five with a reason. **Purchasing** uses that count to compare offers for the remaining seven chairs.
3. Ask **“Show bookings”**. Link the installer and van to a saved job. Desk Companion checks for overlapping bookings across projects on this PC.
4. Highlight the receiving instructions in a document and choose **Save passage**. Ask **“Search knowledge for receiving”** to find the note. To share it, choose an allowed PC and review the exact copy in **Knowledge**.
5. Open an approved, fully priced estimate with a named client. Choose **Prepare accounting import** to preview a CSV with your invoice reference, dates and column names.

[How project notes and sharing work](CAPABILITIES.md#keep-project-knowledge) · [Bookings and inventory](CAPABILITIES.md#check-clients-deadlines-and-supplies)

## Schedule a private appointment

Suppose you want to set aside half an hour for a supplier visit.

1. Open **Office** and expand **Schedule an appointment or callback**. Choose **Private appointment**.
2. Enter “Supplier visit”, a start time within office hours and a duration of 30 minutes. Choose **Check availability**.
3. If the slot is available, read the date and time under **Confirm appointment**. Choose **Edit** to change the details. To book from the review heading, press **Tab** once, then **Enter**.

The appointment stays in your local agenda. The supplier receives no invitation.

**Agenda missing after reopening Office?** Choose **Refresh** when you see “Refresh to load your agenda.” Check the agenda before entering the appointment again.

## An example from the front desk

A supplier calls to change a delivery. The office needs to know whether the contract allows the change, who is available and what to tell the customer.

1. **Find the evidence.** Ask “Search company documents for delivery changes.” The assistant looks in the connected library and shows matching passages. Open the source to see the exact wording.
2. **Work out the response.** Select the relevant document and ask “Solve this using the attached file. Give me two options and draft a reply.” Solution Finder divides the work into planning, drafting, critique and revision. You can follow each step.
3. **Coordinate locally.** Say “Tell Alex that the supplier can deliver on Thursday.” Check the handoff in Team. Alex’s assistant can pick it up from the office share. Alex can accept the task and send back the outcome.
4. **Close the loop.** Ask “Remind me on Monday at 10:30 to confirm the delivery.” Review the draft email, choose the sending account and approve the exact message.

This is an illustrative workflow for the preview. It describes separate actions, each with its own access requirements.

## One task across two desks

> “Assign Alex to compare the quotes and prepare a recommendation.”

With two paired PCs and pickup enabled, Alex can see the assignment in Team. Alex may allow private drafts from your desk. In that case the local model on Alex’s PC prepares a response using only the task text. Alex can review it, add evidence and send the result back. Each desk controls who may request drafts. A request gives the sending desk no access to the recipient’s files or mailbox.

## What the assistant is being built to do

| At your desk | In the office |
| --- | --- |
| Open a compact chat, dictate a question and hear a reply. | Work with an office calendar, offered times, callbacks and reminders. |
| Search local filenames, open selected documents and compare passages. | Find a procedure or agreement inside an approved shared folder. |
| Keep project notes, corrections, decisions and follow-ups. | Exchange selected notes, assignments and files with paired colleagues. |
| Use several local AI roles to turn one request into a draft and a decision. | Hand the result to another desk for follow-up and track the reply. |
| Read a mailbox, prepare a response and approve a send. | Give callers approved answers and offer appointments through an optional phone connection. |

## Development status

**Desktop foundation** · The local Windows prototype includes the widget, a local language model, document reading, research tools and reminders.

**Current development** · The private build includes Assistant Manager, chat scheduling, expanded mail setup, Solution Finder, company search, team handoffs and optional telephone reception with English and German menus. Local checks have covered chat, drawing, PDF import, client estimates and reminders with fictional data. A live office rollout still needs validation. See the [capability guide](CAPABILITIES.md) for the limits of each.

**Availability** · These guides describe features in development. Your private build may differ. A physical two-PC handoff, live calendar accounts, a signed installer and a clean-machine installation still need verification.

**Setup matters** · Local model work runs on your PC. Mail, public research, phone service and office sharing use the connections you configure. Read [how information moves](OFFICE.md) before connecting a real account or company folder.
