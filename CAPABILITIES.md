# What you can ask Desk Companion to do

[Overview](README.md) · [Office setup and privacy](OFFICE.md)

The examples below describe the Windows development preview. The new office features are in development and have not been validated with live accounts, users or calls.

## Open the widget and get to work

Use **Ctrl + Alt + D** while the desktop helper is running, or open Desk Companion from Start. The small view has chat, a file picker, a local file search and Mail. Expand to see **Assistant Manager** next to the conversation.

- Type in the chat field. While a grey suggestion is visible, press **Enter** to accept it as editable text. Press **Enter** again to submit. Use **↓** to cycle available suggestions, **Esc** to dismiss and **Shift + Enter** to add a line. Suggestions use a local phrase list and the selected document type.
- The globe opens **Reply language**. Automatic follows your question. Pick a fixed language for this window, or enter a standard language code. The language setting applies to ordinary chat, private chat and questions about selected excerpts. The local model’s fluency varies. Menus, speech support and recognized commands have separate language coverage.
- Select **Tools** or press **Ctrl + K** inside the assistant. Search for an action, such as “calendar” or “writing”.
- Dictate a request, ask a question about a selected file or listen to a reply. Speech input requires the local speech components and a working microphone.
- Open **Private chat** for a temporary exchange without saved notes or file tools. Close it to clear the conversation from that view.
- Use the writing tools to work on a draft. Public research is a separate online action. Review the sources before using a claim.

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

The file picker accepts PDF, DOCX, XLSX, saved email, CSV, TSV, Markdown, JSON, log and plain text files. The chat reader supports up to five selected sources, up to 8 MiB each. Extraction has limits. A scanned image, protected file or complex spreadsheet may yield little or no usable text. A search can be partial.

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

## Run reception

> Schedule a meeting with Alex Monday at 10:30 for 45 minutes and remind me.

After you set office hours and a time zone, the assistant prepares a proposal. It checks for conflicts and can offer other times. Check the exact slot before confirming. A calendar entry and a confirmation email are separate actions.

The **Office** panel holds the local agenda, business hours, approved answers, callback requests and times you are willing to offer. **Away** pauses new bookings. A separate phone connection can present approved answers, take a callback request and ask a caller to confirm an available appointment. A local booking does not update another calendar service.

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

