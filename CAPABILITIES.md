# What you can ask Desk Companion to do

[Overview](README.md) · [Office setup and privacy](OFFICE.md)

This guide describes features in development. Availability varies by private Windows build. There is no public installer. Testing with two physical PCs, live calendar accounts, a signed installer and a clean Windows machine remains outstanding.

## Open the widget and get to work

Use **Ctrl + Alt + D** while the desktop helper is running, or open Desk Companion from Start. The small view has chat, a file picker, a local file search and Mail. Expand to see **Assistant Manager** next to the conversation.

- Type in the chat field. While a grey suggestion is visible, press **Enter** to accept it as editable text. Press **Enter** again to submit. Use **↓** to cycle available suggestions, **Esc** to dismiss and **Shift + Enter** to add a line. Suggestions use a local phrase list and the selected document type.
- The globe opens **Reply language**. Automatic follows your question. Pick a fixed language for this window, or enter a standard language code. The language setting applies to ordinary chat, private chat and questions about selected excerpts. The local model’s fluency varies. Menus, speech support and recognized commands have separate language coverage.
- Select **Tools** or press **Ctrl + K** inside the assistant. Search for an action, such as “calendar” or “writing”.
- Dictate a request, ask a question about a selected file or listen to a reply. Speech input requires the local speech components and a working microphone.
- Choose **Side chat** from the conversation header for a separate question. It uses the local model without file or email tools. Include a preview of the latest main reply for one turn if you choose. The next question can use the last three side exchanges. Closing the panel keeps this draft in the window. Clearing it, reloading or changing projects removes the conversation.
- **Pin to day plan** saves a separate copy of the selected question and answer. Review the text, edit the task title and choose today or tomorrow. Choose **Once**, **Every day** or **Monday to Friday**. A saved copy survives clearing Side chat. Remove the task to delete that copy.
- Open **Today → Day plan** or type **Show tomorrow’s plan**, **Plan für morgen**, **Plan za sutra** or **План за сутра**. Mark a task done for the day or undo it. An unfinished one-time task stays visible after its due date. Recurring tasks appear on their next scheduled day. These are checklist items. Set a separate reminder for a timed alert.
- **Use as main draft** puts an answer in the composer. **Append to main draft** keeps your original text above it. Finish pending approvals and clear attachments before transferring a reply. Review the draft before sending.
- Open **Private chat** for a temporary exchange without saved notes or file tools. Close it to clear the conversation from that view.
- Use the writing tools to work on a draft. Public research is a separate online action. Review the sources before using a claim.

## Use company memory

> Find in company memory Example Studio

Search the active project for a client, a reference or a few words. Choose **Best match** for relevance or **Timeline** for dates. Undated items come last. Filter by record type to narrow the results. Expand a result to check its details before using it.

1. **Add context.** Choose **File record** to capture a meeting, call, message, milestone or document. Add a client, owner, date and source label when you know them. For an attachment, select one document or highlight a passage and choose **File in memory**. Check up to 4,000 characters before saving.
2. **Check a scan.** Ask **“Scan page”**, choose an image or PDF up to 8 MiB and enter the page number starting at 1. For a longer PDF, open **Language and multiple pages**. Choose an available Windows language or an **Offline pack** language, then a range of up to 64 pages. The optional Windows x64 pack offers English, German, Serbian Latin and Serbian Cyrillic. An administrator installs it separately. Read eight pages at a time. Retry failed pages or use **Save progress**. After a restart, choose the same document and resume the saved range. The bookmark keeps a fingerprint and settings. It reads the original again. From a linked citation, reselect that file to view the page and highlight a uniquely matched line. An incorrect OCR language can change a price, a minus sign or a date. Select the pages to use. Stop cancels the rest of the range. A failed page stays visible for review. Check each page against its original. Use **Show on page** to locate an original line. Check dates, currency, separators, minus signs and parentheses. Review any stamp in context. Accept a correction before applying it to a draft. Include corrections in saved progress only if you want them retained. After reopening, recheck suggestions against the original. **Prepare ledger entry** opens a draft in Finance. Save the text and ledger entry separately.
3. **Connect the work.** A filed document can become a job draft. After saving, open the linked record from the job. Search also includes eligible project notes, decisions, jobs, estimates, tracked replies, ledger entries, bookings and workflows.
4. **Ask a specific question.** Select up to 12 records, choose **Ask about selection** and check the excerpts. Remove notes and decisions and keep the combined excerpt under 4,000 characters. Starting local review saves the request and result in Solution Finder. Solution Finder checks the wording of the answer against the selected versions. A wording match alone cannot establish that a conclusion is true. Reopening a linked review checks access and versions again. If a source changed or was removed, select the current records for a fresh review. Older estimates stay in the history with their original decisions. A replaced, undecided estimate no longer appears pending.

The view uses the current project. It skips private Knowledge notes and global notebook entries. It does not crawl a mailbox, a shared drive or other desks. [See who can read a record](https://claudedclaude2-byte.github.io/desk-companion/memory.html).

### Open a client timeline

Type **Show client history for Field Studio** or choose **Client history** on a record. Other examples include **Zeige Kundenverlauf für Field Studio** and **Prikaži istoriju klijenta Field Studio**.

1. In **Company memory → Clients**, choose **Add client**. Enter the name, optional billing contact and address. Enter approved aliases one per line, then choose **Save client**. Every profile has its own ID in this project. Two businesses can share a name.
2. Open **Records** and choose **Multiple matches** to find names that could refer to more than one profile. Read the original label and excerpt, compare the ID and billing details, choose the client and press **Link record**. You can also start from **Assign client** on an eligible search result. Creating a profile never links a record by itself.
3. Open a profile and choose **Client history** to see only linked records. A search matching one profile name or alias opens its history. When multiple profiles match, select **Choose client**. Without a matching profile, the search groups unassigned records by their full recorded name. Unicode, case and spacing differences can disappear during matching. For example, Blaße and Blasse may appear together.

To correct one link, choose **Review client**, then **Move record** or **Unlink record**. To split a history, create a second client and move the relevant records individually. To combine duplicate profiles, open the profile to retire, choose **Merge clients**, check **Keep this client** and confirm **Merge into selected client**. Links move to the chosen profile. Original labels stay on the records. Review the surviving profile’s aliases and billing details separately. Use **Undo last change** when offered to reverse the most recent directory change. If a record changed or access was withdrawn, refresh and review the current source.

Use **Overdue** for missed deadlines and **Approved estimates** for current approvals. **Needs review** includes pending and withdrawn estimates. Older estimates appear under **Past estimates** even when an earlier version was approved. Open a record to inspect its source or versions. Dates can be planned deadlines, booking dates or dates filed. A saved meeting or message appears if filed under that client. This view does not scan an entire mailbox or infer connections between names.

### Double-check a scanned amount

Choose **Check amounts** on a scanned page. Desk Companion tries a second local reading of up to six numeric lines with an available English recognizer. Start with disagreements between **First reading** and **Second reading**. Choose **Show on page** to inspect the crop for a stamp, currency or missing sign. Choose **Check field** to review the editable value. If the line location is unavailable, choose **View original**.

For example, **−1.234,50 EUR** and **1.234,50 EUR** have the same digits but opposite signs. Check the minus sign, parentheses, currency and decimal separator before accepting a correction. Even two matching readings can be wrong.

Accept each correction you want, then choose **Use selected pages** to transfer the reviewed text to the draft. Where available, select **Save correction history with this document** before **Save to memory**. The local history ties the edits to the file fingerprint, page and original line. It can include both readings. If you edit the draft again, return to the source and check it again. **Save progress** is a separate way to resume an unfinished scan.

When you reopen a filed document, **Saved scan review · history only** shows retained edits. Editing or deleting the record can remove this history. It stays local unless you include it in a supported [project snapshot](#move-selected-records-to-another-pc). Confirm the numeric amount again in a Finance draft, even if you skipped the second reading or used an earlier saved version. Saving the ledger entry is a separate action.

### Check the original wording

Select records and choose **Find exact quotes**. Enter a short phrase such as **Oak delivery**. The local search shows matching sentences, a revision identifier and line numbers in the filed text. Page labels come from the saved scan. Choose **Check source** to recheck the selection and highlight the wording in context. This search does not send an AI request. If the wording is missing, try another term or open the original document.

Choose **Check a statement** and paste an answer or a short list of claims. For each sentence, look for exact wording, a possible disagreement or missing support. Source labels stay searchable but cannot prove a claim. Check the highlighted text and the page number against the original. A matching quotation establishes what a record says. The record itself could be wrong.

In **Solution Finder**, look for **Dates in the selected records**, **Amounts in the selected records**, **Related commitments** and **Other terms to review**. Each section can show up to six passages. Select fewer records to narrow the search. These passages provide context. Only a complete statement can count as an exact wording match.

If the source reads “Delivery on 12 March was cancelled”, finding “12 March” cannot establish that delivery will happen. Check the client ID, revision and any later correction. A price can belong to an old estimate or a different client with the same name.

The assistant flags some changes in prices, dates and negation for review. It can miss paraphrases or flag a change in formatting. For two selected items, use **Compare two records**. The comparison follows selection order, shows up to 72 changed rows and switches to line positions for long documents. Check the underlying sources before making a decision.

When correcting a filed record, tick **Keep the previous version** to retain the old text. Open **Versions** on that record to review up to five older copies. Loading a version fills a draft. The current record changes only when you save. Removing the filed record also removes its version history.

Ordinary local chat checks some explicit word counts in English, German, Serbian and Russian. If the first answer misses the request, it tries one text-only revision. A warning marks a remaining mismatch. Short forms, punctuation and quoted requests can affect the count.

### Plan across departments

> Ask departments to prepare the delivery

Or select records in Memory and choose **Plan across departments**. Describe the goal and choose **Build department plan**. Local rules prepare five checklists for Sales, Finance, Operations, Purchasing and Administration. Inspect the source numbers and any conflicting dates. Open **Draft job** to edit a proposal before saving. For a second look, review the brief and explicitly start Solution Finder. It runs on the local model. These steps leave orders, messages and commitments for you to approve.

### Hand a task to another desk

> Show task queue

In Departments, choose **Review task queue**. Approval adds five linked tasks to the current project. Sales confirms the scope first. Finance and Purchasing can then work in parallel. Operations follows both, and Administration closes the sequence. Enter an owner and record what was done. Completed steps remain available when you reopen the app.

For a ready step choose **Prepare Team task**. Select one paired desk and check the task before sending. Leave the queue reference at the end. The other desk can pick up the task and send a completion receipt. Check Team, open **Sent** and choose **Review queue receipt**. Use the receipt to fill in the owner or completion text. Confirm the update in your queue to release dependent tasks. Each desk retains its own history.

### Try a 30-day forecast

> Show forecast

Choose one currency and enter starting cash. Set an income delay to see how later receipts change the lowest balance. Bills keep their dates. Overdue and undated entries appear separately. Review deadlines and shortages against recorded stock. A missing count is a reason to check Inventory. This scenario uses the records you entered, leaves Finance unchanged and resets when you switch currency.

### Recover a previous note

> Open knowledge backups

In **Versions**, select up to 25 eligible Knowledge notes, review the text and confirm. Keep up to ten backups per project on this PC. Compare one with today’s notes. Restoring a changed or missing note creates a private copy and preserves the current text. Reader lists stay out of the backup. See [office storage and access](OFFICE.md#protect-company-memory).

Use the task options to change the owner or deadline and add a local reminder. Reusing an archived batch creates a new plan to review. If two desks edit a step, inspect the competing versions before resubmitting. The same completion receipt cannot finish a step twice. Reminders stay independent, so update them separately after changes.

### Prepare a meeting

> Show meetings

1. Start with a selected email or fill in a title, attendees, start, end and time zone. Check the suggested details. A request without a clear date and zone needs manual entry.
2. Expand **Check an external calendar** to read a chosen iCalendar file up to 512 KiB. Specify the zone for dates without offsets. The reader expands a limited set of daily and weekly repeats with a defined end, up to 512 occurrences per series. Check unsupported exceptions, ambiguous times, custom zones and partial imports yourself.
3. For an online check, enable **Read email** in Access. Use your Google desktop client registration with Calendar API enabled, or a Microsoft public client registration with delegated calendar access. Enter the primary calendar email and sign in to that account in your browser. The online form asks permission to check the address before reading availability. A mismatch stops the read. A pending Microsoft sign-in can be retried after the displayed delay. Never enter your account password into the calendar form.
4. Choose **Read busy times**. Online checks use one primary calendar for 31 days starting today UTC. Google uses free/busy access. Microsoft reads the default calendar view and requests start, end, cancellation and availability fields. Partial responses require manual checking. A new snapshot replaces the previous one. Busy times remain in memory for up to 15 minutes.
5. Choose **Check proposed time**. Compare the local time, time zone, UTC offsets and elapsed minutes. A meeting across a clock change can last a different number of minutes than the clock suggests. If a time is skipped or repeated, choose an unambiguous one. All-day events use an exclusive end date. Check again after changing the calendar or refreshing busy times.
6. Save locally. With one attendee you can draft an email invitation for review. For a calendar file, choose **Invitation file** and check the organizer, guests and time. Downloading a file neither sends email nor changes an online calendar.

Use **Reschedule** for a time change. The updated invitation keeps its identifier and starts a new revision. Review existing reminders separately. Replies to the previous revision no longer count.

If you change the guest list after exporting an invitation, check the proposed time again. Compare both lists before choosing **Replace appointment**. This clears prior replies and keeps the old appointment under **Cancellations** with any linked reminder still active. Review the **Cancellation file** for the original attendees and the new **Invitation file** for the revised guest list separately. The new appointment has its own identifier and starts unsent. Nobody is contacted automatically.

### Reply to a calendar file

In **Show meetings**, select **Reply to .ics** and choose an invitation. **Check and track file** records its revision locally. Select the invited address and your answer. Review the organizer, event, time zone and response before downloading the reply. A newer update or cancellation can invalidate an earlier invitation. Saving the reply file does not send a message, reserve time or update an online calendar.

### Record an attendee reply

After you send an exported invitation yourself, choose **Record as sent** on that exact revision. Select **Import reply (.ics)** and check the event and attendee. Verify the sender independently before you record the response. A calendar file alone cannot establish who sent it. The local list shows the latest reply for each attendee. An identical reply is recognized on a second import. An old reply cannot update a rescheduled appointment.

The availability panel displays when it last read busy times and when they expire. Reconnect or reselect a file for a fresh check. Neither the reply import nor the availability check sends mail.

Choose **Check status** if you are unsure whether the calendar is current. If sign-in is pending, finish it in the browser and wait for the indicated retry time. For expired access, reconnect the intended account. For denied access, review its permissions first. If the service is unavailable, try again later or choose a current calendar file. Read the updated busy times and recheck the proposed time. Missing information cannot establish that the time is free.

### Move selected records to another PC

> Open portable recovery

For a **records-only backup**, select up to 25 eligible filed records. Enter a passphrase of at least 12 characters twice and choose **Download encrypted backup**. Keep the resulting .dcr file on a separate protected drive. Store the passphrase separately. You need it to read the file.

On the destination PC, open the intended project, choose the file and enter the original passphrase. Preview new records before confirming. A records-only restore skips exact duplicates and adds copies without replacing existing entries. A project snapshot uses the additional checks below.

The basic archive contains only the selected current entries. For a larger **project snapshot**, choose optional prior versions, jobs with estimate history, ledger entries with payments or specific original files. You can select up to eight files, each up to 2 MiB and together up to 4 MiB. The encrypted snapshot limit is 8 MiB.

#### Decide which client details can travel

Check the options in your private build before relying on a backup. The basic archive leaves out client profiles and saved scan reviews. If the snapshot offers these options, decide on each separately.

- **All client profiles.** This can include the entire project directory, including clients with no selected record, plus approved aliases, billing contacts and addresses. Only links to included records, jobs, estimate versions and ledger entries can travel. The original client labels remain visible. Directory undo history stays on the original PC.
- **Scan corrections for selected documents.** Take the retained review for eligible selected documents. It can contain the original wording and both readings. Keep the original file separately for future comparisons. A restored correction cannot approve a financial entry.

Expand **Review incoming profiles** and compare billing details. Names and aliases can match after normalization. The destination gives each imported profile a new ID. Check the counts and, when matches are reported, confirm **I reviewed the matches. Keep incoming profiles separate.** If you cannot identify the right client, cancel and review the source project.

Choose **Include inactive history** to take a reference copy of task batches, appointments or individually chosen reminders. Choose **Rehearse only** to check the encrypted file, section counts, totals and broken links without restoring anything. Keep the report private. Enter the passphrase again to preview a restore. History stays inactive and cannot trigger alerts or deliveries.

Preview the snapshot before writing anything. Compare section counts, totals, conflicts and attachment hashes. An empty project is the simplest destination. Existing records, jobs, ledger entries or files in a section you want to restore can block the restore. Review each warning before proceeding. Refresh an expired preview after ten minutes.

After restoring, check the client histories and review estimates again before approving a price. Download any original files you need from local project storage. **Undo snapshot restore** is available only while the required project data remains unchanged. Undo leaves files already downloaded in place. Mail, credentials, Team pairings, permissions, active queues, live appointments and settings require separate arrangements.

### Keep a recovery report

Download a report after rehearsal, during snapshot preview or after restoring. The preview separates verified copies, changed files, missing files, extra files and unchecked items. Reports include counts, exclusions and next steps. Client names, original filenames, document text, passwords and amounts stay out of the report. Compare files in the original preview if you need to find a specific mismatch.

Use **Recovery checklist** to compare the originals and review client links, Access, Mail, Calendar and Team. The checkmarks reset when you reload. They never reconnect accounts or grant permissions. If you omitted the directory or restored an older archive, create any missing profiles and [link each restored record](#open-a-client-timeline) after checking its original label.

If someone changes the destination while you review a restore, refresh the preview and compare again. A later edit may prevent undo. Resolve missing or mismatched files before relying on the copy.

## Start the day

Choose **Morning follow-up** or type **Show my follow-ups**. Use **Show** to filter jobs, tracked mail, invitations, invoices, the task queue or Team. Check the commitment, latest decision and next owner. Only accessible sources in this project are considered. An unavailable source can leave a gap in the list.

Choose **Review** and open the original when available. Check the latest balance, deadline and client ID. If a job and its estimate point to different clients, resolve the links first. A deadline can still matter while the amount is in doubt.

| What you need | What to check |
| --- | --- |
| A reminder about an invoice | Choose **Draft reminder**, edit the text and select **Review reminder**. Check the day, local time and time zone before choosing **Schedule reminder**. |
| A task for unfinished work | Choose **Draft task**, edit the text and select **Review task**. Check the source and wording before choosing **Create task**. Sharing through Team takes a separate action. |
| A reply to a tracked message | **Draft reply** appears on eligible items with a recipient. Choose **Review reply** and check the address and wording. **Open in Mail** leaves the draft unsent. |

Direct actions depend on your build. Choose **Edit draft** to make changes before confirming. A reply still needs separate approval in Mail.

If you see **Check and copy**, it rechecks the source and copies the text without attachments. Copying never schedules a reminder or sends a message. Paste into the appropriate tool and confirm there.

If a source, permission or client link changes, refresh and review the item again. If you lose the result of a save, check the destination. Use **Retry same request** when offered to avoid creating another request. Keep any unsaved text you need before closing a draft.

> Show my priorities

**Today** ranks work in the active project, including deadlines, appointments, invoices, tasks and tracked replies. It can also show reminders and decisions on this PC. It does not scan your inbox. Read the source and reason before opening an item. Choose **Delegate** on a job to prepare it for Team review.

Use **Urgent** for overdue and time-sensitive items. Snooze a suggestion for one, four or 24 hours. **Bring back** restores it sooner. The original reminder, email, job and due date stay unchanged. If a record changes, review the new version. Press **Ctrl + K** inside the project window to search tools, return to a recent view or star up to eight favorites.

> Show my briefing

The widget shows how many items are due today or overdue in the active project. Open **Briefing** to filter overdue items, today’s work, things to review or the next seven days. A job can need attention because its next step, owner or price is missing. The briefing also flags shared deadlines, bookings after a deadline and shortages against counted stock. An unknown count stays unknown.

Open a row to inspect the job, ledger entry, email follow-up or related planning tool. A warning names any section that could not be read. **Prepare a status note** gives you the first 12 priorities for review. Check the names and amounts before copying the text.

## Follow the money

> Read this invoice
>
> Show finance

Select one invoice with readable text or highlight a passage. Check the proposed reference, business name, due date, currency and total. Unclear fields may be empty. Choose income or expense before saving. Image-only pages need text recognition first. A current approved estimate can also supply a draft through **Prepare income entry**.

For a €1,234.50 bill, record a €234.50 payment and the outstanding balance becomes €1,000.00. Finance keeps currencies separate. You can undo the latest recorded payment or download the ledger as CSV if file creation is enabled. These are local records. Bank transfers, tax calculations and posting to an accounting service remain separate.

Use **Draft job** on an outstanding entry to plan a collection or review. When you save the job, **Open ledger entry** takes you back to that record. Completing the job leaves the balance unchanged.

## Give a task a schedule

> Show workflows

Start a daily, weekly or monthly checklist. Alternatively, choose **Make recurring** on a saved job. Check the client, owner, start date and steps. The draft takes the next step from the job and leaves out internal notes, prices and attachments. Save the workflow to enable it.

Desk Companion checks the active project while running. Each scheduled date creates one local job. The first step becomes the next action and the checklist goes into the job notes. Review the run history, run due work in batches of up to seven or pause the workflow. Existing jobs stay in place. Workflows have no authority to send messages, share files or move money.

## Keep decisions with the work

> Remember that our delivery reports need a one-paragraph summary.

The assistant proposes a note you can edit and save. Organize notes by project, pin important decisions, record a correction and add dates to follow-ups. The brief groups overdue items, work due today and upcoming deadlines. **Plan my day** uses those notes to suggest priorities. You can include timed reminders and office commitments for the next 24 hours. The office contribution includes times and appointment type. Caller details stay in Office. Expand the plan to see which times were used.

Use **Memory** to inspect, edit, export or forget notes. Pause recall to keep saved notes out of new answers. Shared project preferences apply across your own projects and do not send anything to a colleague.

## Find a document or a clause

| Request | Where to look |
| --- | --- |
| “Find my latest PDF” | Local filenames and modification dates in common personal folders. Choose another folder when needed. |
| “Search company documents for cancellation terms” | A connected folder the office has authorized. Check the matching passage in the original file. |
| “Search Records Intelligence documents for renewal” | Preview the saved Records folder. Confirm the folder before the search starts. |
| “What needs my attention?” | The files or messages you selected. Check the linked wording for requests, deadlines and follow-ups. |
| “Compare the sources” | Select two or more files, then ask what changed. |

The file picker accepts PDF, DOCX, XLSX, saved email, CSV, TSV, Markdown, JSON, log and plain text files. The chat reader supports up to five selected sources, up to 8 MiB each. Extraction has limits. For an image-only page, use **Scan page** in Memory. A protected file or complex spreadsheet may yield little or no usable text. A search can be partial.

### Work with the documents you selected

1. Use **Files** to select documents, or **Documents** to search inside a local or mapped folder. **File names** looks for a file by name. **Inside documents** looks for matching text.
2. If you have the earlier Windows app, **Use Records Intelligence folder** shows its saved document location. Confirming gives read-only access for 30 minutes. The earlier app can stay closed. Its history, notes, approvals and account settings stay there.
3. Select **Add to chat** on a result. Open the file chip to return to the matching passage. A folder search covers up to 120 eligible documents and 64 MiB per request, with additional time and depth limits. Check partial-result notices. Disconnecting ends the folder search. Remove existing attachments separately.
4. Open **Document tools**. The assistant looks for wording and structure and suggests relevant questions. A suggested document type can be wrong. Check the linked text.

| Selected material | What to try |
| --- | --- |
| Contracts and policies | Find notice, renewal or termination wording, steps or exceptions. |
| Invoices and payment records | Inspect dates, references and amounts in the original passages. |
| Two compatible CSVs | Choose the prepared and source files. Confirm their roles to compare matches, differences, unmatched rows and exceptions. |
| Correspondence and meeting notes | Look for requested actions, decisions and owners. |
| Mixed material | Ask a question or open a timeline. General suggestions appear when the type is uncertain. |

The exact comparison requires two distinct complete UTF-8 CSV exports with the header `row_id,document_id,reference,currency,amount`. The limit is 5,000 rows per file. An Excel preview uses stored values. It does not run formulas or convert a workbook into that CSV format.

**Timeline and dossier.** Ask “Show a timeline” after attaching documents. The timeline orders recognized year-month-day and dotted day.month.year mentions. A date in a document may refer to an offer, a deadline or a past event. An undated preview stays separate. Click through to the original extracted text.

**Prepare an evidence dossier** opens a preview. Downloading the ZIP requires confirmation. The package includes copies of the original files, extracted text and a manifest. Local temporary files are used during preparation. The Records Intelligence verifier checks package integrity and exact passage matches where available. It cannot establish whether a claim is true. Original documents may contain information outside the visible excerpts. Keep the ZIP private.

The evidence workflow accepts selected document files, up to 24 MiB of originals in total. Remove email messages first. Scanned pages require text recognition before these features can read them. The reader inspects up to 40 PDF pages and limits extracted text to 100,000 characters per document. Review any extraction warnings.

## Design a space

> Sketch a 12 × 8 m office with 8 desks, a meeting room on the right and reception on the left.

1. Open **Plan Studio** from the widget, the Tools menu or Assistant Manager. Start from the empty sheet, type a brief in **Design** or open a PDF, PNG, JPEG or WebP file up to 8 MiB. With one eligible PDF attached in chat, choose **Sketch over PDF**.
2. For an imported page, draw a line with **Measure** over a distance you know. Enter the distance in metres and rescale the sheet. The drawing keeps the original page underneath. Page text appears in **Source** when available. Scans can be traced manually. The assistant does not read geometry from pixels or perform OCR.
3. Draw rooms, walls, windows and doors. Add text or sketch freehand. The Objects list lets you select, rename, resize or remove objects. Use Undo to reverse an edit.
4. Compare the proposed drawing with the original. **Use layout** replaces the drawing objects on a whole-sheet preview. To change just one room, draw or select its outline and choose **Furnish this room**. Try “One table with six chairs”. Accepting replaces furnishings entirely inside the selected rectangle. Review overlaps and any objects crossing boundaries.
5. Enter unit prices in **Costs**. Download a CSV or use **Draft a client estimate**. Missing prices stay visible and are excluded from the subtotal. A changed currency label does not convert prices.

**Save** downloads an editable .deskplan file containing the drawing, entered prices and any imported page and extracted text. Treat it as a copy of the source. **PNG** exports a picture. Use the original PDF to open a different page. Save before changing projects or quitting.

The layout parser recognizes common English, German and Serbian terms. The optional local model can interpret more complex briefs. **Ask about plan** uses drawing details and a bounded page text excerpt. Verify dimensions, quantities and real-world clearances. This is a concept tool for planning and discussion. Structural work, construction drawings and compliance require professional review.

### Preview the room in 3D

Choose **3D** under the drawing, including while comparing a proposed layout. Drag to orbit, use the arrow keys to look around, pan and zoom, or reset the view. **Back to 2D** returns to the editable drawing. The compact widget gives the preview the full drawing area.

[View a fictional eight-desk office](docs/room-preview.png)

The preview uses drawn or generated objects. Trace an uploaded plan first and calibrate a known distance before relying on scale. Heights are approximate. A background scan, freehand marks, labels and measurements stay in the 2D view. Use the preview to discuss a concept. It cannot verify clearances or construction requirements.

### Compare layouts

In **Plan Studio → Costs**, name a layout and choose **Capture**. Change the drawing or furniture prices, then capture the next option. Select two versions to compare dimensions, rooms, item counts and costs. A total difference requires complete prices in one currency. **Restore** brings an option back into the editor. Use **Undo** to reverse that step.

Keep up to four options in memory for the current drawing. Opening a different drawing or page clears them. Save the editable drawing separately for each version you want to keep.

## Keep project knowledge

> Search knowledge for receiving

Choose **Company knowledge** from the widget or **Knowledge** in Client jobs. Write a note, or highlight a passage in the document reader, choose **Ask about selection**, then **Save passage**. Review the text, give it a title and save. The note stays in the active project on this PC after the attachment session expires.

Search looks for all your words across the title, body and source label. Try a shorter phrase if there are no matches. You can open these office screens in English, German, Serbian or Russian. Examples include “Öffne die Wissensdatenbank”, “Prikaži inventar” and “Покажи бронирования”.

To send a copy, pair both PCs in Team. Open **Allowed recipients** on the note, select the PC and save. Select one recipient, choose **Review copy**, check the fingerprint and read the preview before choosing **Send encrypted copy**. Only the title and note text travel with the message. Check that the text itself contains nothing you want to keep private.

The other desk checks Team and chooses **Review knowledge copy**. It opens as an unsaved private draft. Saving makes an independent copy. Editing or deleting your original, changing its recipient list or unpairing a PC cannot recall earlier copies.

## Keep track of client jobs

> New job Reception refit

Start a job for the active project or draft one from Plan Studio. Choose a checklist for a client enquiry, site visit, renewal, interior project, supplier order or employee setup. Enter the client, owner, next step, stage and due date. **Save job** keeps it on this PC. Names entered under file or email references persist until you edit or delete the job. They do not grant access to the underlying documents.

- **Which jobs need attention?** shows overdue and due-today jobs, waiting items, missing owners, missing next steps and unpriced lines. **Today** can include up to three of these job titles in the brief. Reading it aloud may speak the titles.
- **Set reminder** opens a time to review. A due date alone does not set an alert. **Draft Team note** prepares the title, next step and due date for review. Saving the job does not send a message or synchronize the record across computers.
- **Download estimate** creates printable HTML with the title, client, line items, prices and currency. Review the contents before sharing it. Internal notes, staff assignments, references and original documents stay out of the estimate. The estimate is a snapshot. Subsequent plan edits do not update it automatically.

[View a fictional draft estimate with an unpriced line](docs/draft-estimate.png)

## Review commitments

Choose **Review commitments** or ask **“Find commitments in these files.”** With a highlighted passage, the assistant checks only that passage. Otherwise it checks the selected documents or messages. You can also paste meeting or call notes into **Client jobs → Commitments**.

1. Read the source sentence and page. Common requests and deadlines in English, German, Serbian and Russian can suggest a name or date. Check the source date before using a relative term such as *tomorrow*. Ambiguous dates can stay blank.
2. Compare any suggested match with open jobs. Choose an existing job yourself or draft a new one. Similar wording can refer to different clients.
3. Review the owner, next step, date and quoted text under **Internal notes**. **Save job** retains that text even after the attachment expires. Closing the review clears pasted notes. Job data is separate from chat history.
4. In **Office**, use **Draft job** on an appointment or callback. Check the date in the office time zone. The original calendar item and any alerts remain independent.

[Review a change from May to June](docs/deadline-change.png)

The local reader considers up to five selected sources, 120,000 characters and 40 suggestions per review, or up to 12,000 characters of pasted notes. It can miss unusual wording, sentences longer than 400 characters and pages without readable text. Check the originals.

## Hand work to the next shift

Use **Assign via Team** on a saved job to prepare a task. Inspect the title, next step, date and link code before choosing a paired PC. Remove any sensitive details from those fields. The task leaves out client, estimate, notes and attachments unless you put them in the shared text yourself. Keep the final code line intact to link the reply.

The recipient can **Draft local job**, pick up the task and report completion. On the sending PC, check **Sent → Review job update** in the original project. Review the result and save the notes if appropriate. The sender still decides when to mark the job completed.

This is a handoff between local copies. Each PC keeps its own records. When two windows edit the same local job, the assistant can combine changes to different fields and ask which conflicting values to keep. Review the combined draft before saving. A deleted record cannot be restored this way.

## Compare estimates and prepare an invoice draft

**History & revisions** keeps up to 40 activity entries and 10 estimate versions per job. Compare quantities, unit prices, currency and client details. Record an existing approval or decline once against the current revision. Changing the estimate creates a fresh revision. You can bring an older estimate back as an editable draft. Deleting a job removes its local history.

[See two estimate versions](docs/revisions.png)

A recorded decision is an internal note, with no message or electronic signature. **Invoice draft · CSV** requires a client, complete prices and a current approved version. It downloads line data for manual import. Prices and the single final subtotal use integer cents. Check the receiving software's fields and units before importing. Tax calculation, posting and payment collection remain outside this preview.

The revision view groups changes by exact description. Moving a row does not change its quantity or cost. Expand the revision to inspect the individual unit prices. Missing prices stay unknown and different currencies remain separate.

For a decimal-price CSV, open **Prepare accounting import** on the current approved estimate. Supply the invoice reference, issue date and due date. Match the column names to your software and check the preview. The downloaded file is a draft for manual import. Desk Companion does not post to your accounts.

## Check clients, deadlines and supplies

- **Show clients** groups jobs by client name and shows open estimate amounts by currency. Unpriced lines stay visible. These totals cover quoted work only.
- **Show workload** shows weekly due dates by owner, crowded dates, overdue items and undated jobs. A clear day cannot establish staff availability. Check the actual calendar before promising a visit.
- **Show bookings** opens reservations for saved jobs. Enter a person, equipment or both and choose the start and end in local time. Reuse the same staff or equipment identifier so overlaps across projects on this PC can be detected. Release a booking separately if you delete its job. Other PCs and external calendars keep independent schedules.
- **Show inventory** records counts, deliveries and use in the current project. Check each movement and give a reason. An uncounted item stays unknown until you count it, even if the count is zero. The screen keeps the latest 200 movements. Saving a job does not deduct stock.
- **Open purchasing** compares two supplier offers against the selected open jobs. Matching descriptions and currencies use the saved count once. Include model names and units in the description. Separate lines require their own counts. Manual worksheet overrides and offers clear when Client jobs closes. Export a CSV if you need a copy. No order is placed.

## Pilot and Pro

These are proposed editions. The private development build has billing turned off. Access settings and approvals still apply.

| Area | Free Pilot | Pro additions |
| --- | --- | --- |
| Everyday work | Local chat, personal memory, reminders, calendar and reviewed mail | Recurring job checklists, the project briefing, reply tracking and multi-step work |
| Documents | Find files and check answers against selected passages | Company library, page recognition, evidence dossiers, timelines and reconciliation |
| Design | Draw, preview a first layout, trace, calibrate and save an editable plan | Alternative layouts, 3D previews, plan questions, furnishing budgets and spreadsheet exports |
| Clients and teams | Track a request, owner, due date and next step | Company memory, document comparisons, department tasks, desk roles, portable recovery, note versions, forecasts, project knowledge, commitments, estimate revisions, accounting drafts, finance tracking, workload, bookings, inventory, purchasing, the Team board and reception |

The proposed monthly option includes updates during the subscription. The proposed one-time option keeps the purchased version and includes 12 months of updates. Both would offer the same Pro tools. There is no checkout or final price. Separately configured mail or phone providers may have their own costs.

## Give a task to Solution Finder

> Solve this using the selected documents. Compare the two delivery options and draft a short recommendation.

One local model works through five roles in sequence. The **planner** identifies the questions. The **worker** drafts an answer. The **critic** looks for mistakes. **Revision** addresses the gaps. The **writer** returns the deliverable with unresolved questions.

See intermediate work, stop a job, resume it, forget it, copy the result or prepare a Team handoff. When a desktop session is interrupted, unfinished jobs wait for you to resume them. The roles share one model and can repeat the same mistake. An answer marked complete only means the final draft was produced.

## Set a reminder from chat

> Remind me on Monday at 10:30 to call the supplier.  
> Remind me in 20 minutes to check the delivery.

A clear request creates a local reminder with a date, time and time zone. If the time is missing, reply “10:30” within three minutes. An unrelated message, a project change or cancellation clears the pending request. Conflicting dates need a new request. Daily and weekly repeats, snooze and completion controls are available. Keep the desktop assistant running for alerts. A project follow-up with a date and a timed reminder are separate items.

## Read and reply to mail

Use **Mail** to select Yahoo, Gmail, iCloud, Outlook.com, Microsoft 365 or a compatible custom IMAP and SMTP service. Open a message, inspect a supported attachment or prepare a reply. The send screen shows the account, server, address, subject and body. It asks for approval of that exact message to one recipient. Provider sign-in and mail access rules apply.

### Keep track of replies

> Show replies

Select a message or attach an email file and choose **Track reply**. Check the subject and contact, choose who owes the reply and set a due date. The tracker stores those details and status separately from the email body. You can snooze a follow-up or mark it replied. It relies on your updates and never sends a reply by itself.

Choose **Draft job** to turn the follow-up into work. Save the job to get an **Open email follow-up** link. Choosing **Draft job** again opens the linked job if that reference is still present.

## Run reception

> Schedule a meeting with Alex Monday at 10:30 for 45 minutes and remind me.

After you set office hours and a time zone, the assistant prepares a proposal. It checks for conflicts and can offer other times. Check the exact slot before confirming. A calendar entry and a confirmation email are separate actions.

The **Office** panel holds the local agenda, business hours, approved answers, callback requests and times you are willing to offer. **Away** pauses new bookings. A separate phone connection can present approved answers, take a callback request and ask a caller to confirm an available appointment. A local booking does not update another calendar service.

Callers can press **7** for German prompts or **6** for English from the main menu. Published answers stay in the language the office supplied. An appointment or callback needs the caller’s confirmation. The phone integration is optional and off by default. Live calls still need validation.

## Share availability

> Show team board

Choose a paired desk, day and availability. Add just the job titles, booking windows and note you want to share. Review the preview before sending the encrypted update. Booking windows omit staff and equipment names.

The receiving desk checks the shared folder in Team. Open **Team board** and refresh the local inbox. Review a newer update before replacing the saved copy for that colleague in the current project. Removing a copy leaves the original message in Team. Each update describes one day. Check with your colleague before making a booking.

## Bring in a colleague

> Tell Alex that the supplier can deliver on Thursday.  
> Assign Alex to compare the quotes.  
> Share this file with Alex.  
> Send a copy to the shared folder.

Paired handoffs and general folder copies have different audiences. Review the prepared recipient and item in **Team**. A paired desk can receive an encrypted note, assignment or selected file. A plain copy can be read by everyone with access to that folder.

With pickup enabled, the receiving assistant checks the shared folder periodically while the desktop page is running. The recipient can pick up a task, use Solution Finder, respond and mark it complete. A paired PC can also allow **private drafts** for new signed tasks. Solution Finder receives just the task text and desk identity. It cannot send a reply, book a meeting or search the receiving PC on its own. The recipient chooses when to return the result.

Two permissions can be enabled separately for a paired desk.

- **Direct posting** lets a specific typed chat instruction post an unambiguous note, task or eligible file from the file picker without a second preview. Pasted, dictated or generated messages use the review flow. A general folder copy always needs separate confirmation.
- **Private drafts** lets the receiving assistant prepare a written result locally for a newly collected assignment. It accepts up to two new eligible tasks per pickup. Notes and files do not trigger a job. Additional tasks remain available for manual pickup.

Both permissions start off and reset when the desktop page reloads. The local job history keeps drafts until you remove them.

[Read about setup, storage and access](OFFICE.md)

