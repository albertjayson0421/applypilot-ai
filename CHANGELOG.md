# ApplyPilot AI — changelog

Oldest first. The newest entry is at the bottom.

Version 0.1.1: tab URL permission and live JD extraction fixes. If scanning is denied, click Grant site access and approve the current site.

## v0.2.0
Approve all/unapprove all, live counters, loading spinner, Midnight/Daylight themes. Auto approval and Generate & Fill only use exact matches from saved profile lines such as `Email: you@example.com`, `Full name: Your Name`, `Phone: ...`, `GitHub: ...`. AI answers still require review; sensitive fields and existing values are skipped. Save theme and auto approval in Settings. Replace files in the existing extension folder and reload to preserve local storage. Browser integration is not verified.

## Clear All (v0.2.1)
Use Clear All in Job context and confirm to reset the saved JD, detected fields, generated answers, approvals and counters. Profile, resume, API settings, theme and values already entered on the website are preserved. Rescan before starting a new application.

## v0.2.5
AI requests now run in the open side panel instead of the service worker. Keep it open. Two questions per batch, compact JD excerpts, 120-second timeout and one retry on transient errors. Retries may consume quota or incur charges on paid models. No automatic provider switching.

### v0.2.8
Stop cancels the current browser request and retry delay, skips remaining questions, and preserves drafts in the open panel. Generate again to resume. A provider may still process a request already received.

### v0.2.9
Native select matching and best-effort ARIA combobox selection after approval. Custom selections require visual verification.

### v0.2.10
Detects visible Yes/No screening button pairs with nearby question text. Clicks approved choices only; checks accessible selection state and reports unverified clicks. Unknown factual answers require confirmation.

### v0.3.1
Scan a manually filled form to display existing values for eligible stable personal facts. Click Remember verified fact and confirm the value. Existing fields remain protected from autofill. No automatic capture or JD-specific answer reuse. Rescan after editing website values.

## v0.3.2 Smart learning
Suggestions appear after editing a supported answer in the panel (leave the field to trigger), or scanning a website with existing eligible values. Save suggestion requires confirmation. Dismiss lasts for the panel session. Only allowlisted personal facts and narrowly defined professional questions qualify. No continuous website monitoring or AI extraction. Disable in Settings and save settings.

### In-app Help (v0.3.10)
Open the Help tab for setup, feature explanations, troubleshooting and privacy guidance.

### Job URL Finder (0.3.13)
Open the dedicated Job Finder tab, separate from Apply.
Find related job description and application URLs from the active page using visible link labels, JobPosting metadata and supported ATS URL patterns (Ashby, Lever, Greenhouse, Workday). Inferred URLs are labeled and not network-verified. Open or copy results; no AI requests or new permissions. Generic detection also inspects button destinations, embedded frames, application forms, job text and referrer candidates on any accessible website. Dynamic buttons without exposed URLs may return no link. No buttons are clicked automatically.

### Universal Job Finder 0.4.2
Search is host-independent. Generic link attributes and multilingual labels are collected; AI may select relevant links by index. Both search modes investigate linked pages; description mode retains the current hostname restriction. JavaScript-only buttons without exposed destinations, private pages and unindexed jobs may remain undiscoverable.

### v0.4.11 Help update
Expanded in-app Job Finder help covering overrides, both search modes, deeper search, Stop, result filtering, ranking, Open/Copy URL, diagnostics, timing and limitations. No search engine changes.

### v0.4.29
Resume processing timeout no longer blocks unrelated fields. Busy indicators are scoped by resume-related context; individually busy fields are skipped. Non-file recovery remains available even if resume processing is unconfirmed. Verify attachment and website values before submitting.

### v0.4.30
Resume attachment verification checks retained file name and size or a visible matching filename in attachment context, independently of parsing status. Existing matching attachments are skipped. Unconfirmed attachments remain flagged.

## v0.4.31
Persistent sticky status dock with draft/fill counters, state colors and bounded scrollable diagnostics. AI and autofill logic unchanged.

## v0.4.32
- Resolve native radio question headings from shared containers. Group related checkboxes including unnamed options and hidden conditional inputs. Pronoun groups remain manual.

## v0.4.33
- Prefer visible ARIA checkbox wrappers over hidden backing inputs; resolve semantic group and option labels separately.
- Support distinct names in explicit groups, required ARIA controls, and exclusive choices.
- Reject detached checkbox nodes during verification.

## v0.4.34
Normalize dropdown placeholders in scanning, recovery and filling; retain real selections and count detected unanswered required fields after filling.

## v0.4.37
Floating side-panel scroll-to-top button appears after 240 pixels of scrolling; supports reduced motion and both themes. No AI or form logic changes.

## v0.4.38
Approve all reports a summary in the status bar: approved, skipped (no answer), needing individual approval, manual only, and already filled on the site. Approval rules unchanged.

## v0.4.39
File inputs ignore generic upload-widget text ("Choose files", "1 file selected", "No file chosen", "Browse", "Drag and drop") as their label and use the nearby field heading instead, so custom file pickers (e.g. Bootstrap custom-file) labelled "Resume" are recognized as the resume attachment. Cover letter, photo and other uploads stay manual.

## v0.4.40
Read-only date pickers (date/DOB/birth/calendar/datepicker/datetime in class, name, id, placeholder or aria-label) are now scanned and filled; other read-only fields are still skipped. Date of birth comes only from a Profile line such as `Date of birth: 1995-04-21` and is never sent to AI. Dates are converted to the field format (data-date-format or placeholder such as MM/DD/YYYY, default YYYY-MM-DD). Filling briefly lifts read-only, dispatches input/change/blur, restores it and verifies the value. Profile matching now tolerates labels ending in a colon (e.g. "Email:").

## v0.4.41
Embedded application forms (iframes, e.g. Greenhouse embeds on company career pages) are now scanned. A lightweight probe checks every frame; only frames with form controls are scanned and the one with the most fields is used for generating, filling, retries and resume recovery. If the form frame is on a site without access, use Grant embedded form access (one-time permission), then scan again, or Open embedded form in new tab. Forms on the main page behave as before. Job description scanning still reads the main page.

## v0.4.42
Custom dropdowns (e.g. react-select on Greenhouse) whose menus exist only while open are now opened briefly during scanning to read their options (ArrowDown, then mousedown/click; menus rendered elsewhere on the page are found too), then closed with Escape; nothing is selected. Answers must match a listed option. Search-as-you-type dropdowns with no listed options stay free text. Displayed selections are recognised as existing answers and used to verify filling.

## v0.4.43
Custom dropdown filling (e.g. Greenhouse react-select): menus are opened with ArrowDown or mousedown on the control (not only click), the full option list is checked before typing, and matching accepts exactly one candidate: exact text, then case/punctuation-insensitive ("Sr" -> "Sr."), then a unique option starting with the answer ("Philippines" -> "Philippines +63"). Search dropdowns retry with the first part of the answer and select only a single result containing its first and last parts (city and country). Existing displayed selections are preserved, failed attempts clear typed text and close the menu, and success is verified against the chosen option.

## v0.4.44
Custom dropdowns that open on key-up or mouse-up (e.g. Greenhouse) now open: scanning and filling send full keydown/keyup and pointer/mouse down-up-click sequences instead of single events, and close with Escape keydown/keyup. Comma-separated answers try each part against the option list ("Porac, Pampanga, Philippines" -> "Philippines"). Selections whose widget displays only part of the option (e.g. "+63" for "Philippines+63") are verified as filled. Verified on the live Greenhouse form in headless Chrome.

## v0.4.45
- Saved screening answers: Profile lines such as `Country: Philippines`, `Current location: ...`, `Seniority: Sr.`, `Employment type: Full-time`, `Source: LinkedIn`, `Notice period: 2 weeks`, `Hourly rate: 25 USD`, `Years of experience: 8`, `English level`, `Remote`, `Willing to relocate` answer matching questions locally without AI. A line with the exact question text (`What is your notice period?: 2 weeks`) also works. Dropdown answers must match exactly one option; otherwise the question goes to AI. Sensitive/manual fields are never answered this way. Exact matches can be auto-approved; adjusted matches need review.
- Rate limits: when the provider is cooling down or returns HTTP 429, generation waits for the cooldown (countdown shown, max 90 s) and retries only failed questions once, with the same model. Stop cancels.

## v0.4.46 — Development tests
Automated tests live in the sibling folder `../ApplyPilot-tests` (outside the extension, so they are never packaged; no change to extension behavior). Requires Node.js. Set APPLYPILOT_DIR to test an extension folder elsewhere.

```
cd ../ApplyPilot-tests
npm install        # once: jsdom and puppeteer-core
npm test           # all tests/*.test.js (offline, about 15 s)
npm test -- frames # only files whose name contains "frames"
npm run test:live  # real Greenhouse form in local headless Chrome (network; never submits)
```

Coverage: Approve all summary, resume label detection, read-only date pickers, embedded form frames, custom dropdown scanning and filling (react-select), saved screening answers, generation with rate-limit auto-retry (full panel in jsdom with a fake AI endpoint), and static checks (syntax, manifest, displayed version, identical scanPage copies). Live test env vars: CHROME_PATH, FORM_URL, HOST_RESOLVER_RULES. Run `npm test` before each release.

## v0.4.47
Development tests moved out of the extension folder to `../ApplyPilot-tests`; the extension folder now contains only extension files (about 256 KB). No functional changes.

## v0.4.48
- Hidden file inputs (`aria-hidden`) inside visible upload widgets ("Choose a file / or drop it here") are detected; the nearby heading names them, so a Resume upload gets the saved resume attachment. Hidden templates stay ignored.
- Honeypot (bot-trap) fields are never shown, sent to AI or filled: instruction-only labels ("Leave this empty", "Do not fill this field"), trap-like names (honeypot, hp_, bot-trap), or unreachable fields (tabindex -1) inside aria-hidden containers. Filling them can get an application discarded as spam.
- Attachment verification also accepts the file name shown with its size (e.g. "resume.pdf 1 KB") when the website clears its file input after reading it.

## v0.4.49
- **Report problem** button (Apply page, 02 · Application). Saves `applypilot-report-<site>-<time>.json` to Downloads with the extension version, page and frame URLs, embedded frames without access, scan results, each answer card's state and note, recent status messages, and a copy of the form. If the form was not scanned on this tab, it scans for the report only; panel answers are unchanged.
- Privacy in the report: typed values, textarea text, selections, hidden input values (tokens), scripts, styles and inline handlers are removed. Identifying profile lines (name, email, phone, address, links, birth date, ID numbers), Memory facts of those types, the resume file name, long answers, emails, phone-like numbers and the AI/Tavily API keys are replaced with `[redacted]`. Values the website itself pre-filled are kept. No AI or network calls. Check the file before sharing it.
- Development: the project and the tests are git repositories; tests gained a fixture corpus of real forms (see `../ApplyPilot-tests/README.md`).

## v0.4.50
- Phone fields with a country/dial-code picker (intl-tel-input and similar: an unlabelled country button or select beside one phone input) are handled as one field. The picker is no longer a separate card, so its location-based default (e.g. "Malaysia +60") is no longer shown as "Existing value preserved".
- Filling a phone with a country code (`+63 …` or `0063 …`) makes the picker match. If the site switches country itself, that is accepted; otherwise ApplyPilot chooses the single country with that dial code from the list. Codes shared by several countries (+1, +7, +44…) are not guessed unless the site picks one: the card says "Check country code".
- Verification compares the selected dial code plus the digits in the box with your number, so a reformatted national number ("950 618 6342" with +63) counts as Filled instead of "Check validation". When the site shows the dial code separately, only the national number is kept in the box.
- A saved phone without a country code is still typed, but if the site's picker shows a different code the card says "Check country code" and asks you to save Phone with your country code (e.g. `Phone: +63 912 345 6789`).
- Labelled country questions (e.g. Greenhouse "Country") and phone fields without a picker are unchanged.

## v0.4.51
- Dropdown libraries: Select2, Chosen, Tom Select, Choices.js, MUI Select/Autocomplete and Ant Design Select are filled through their own menus, so the visible widget and the site's data both change. A hidden `<select>` behind such a widget is scanned once, with the widget's question and options.
- Ant Design Select: options are read from the visible menu when the accessibility list holds only part of them, and the shown value is checked after picking.
- Date pickers: flatpickr, Pikaday-style, react-datepicker and Ant Design DatePicker are recognised. Dates are chosen in the calendar when the field is read-only; dates in several formats ("2026-01-15", "15/01/2026", "January 15, 2026") are understood.
- Location fields that clear themselves unless a suggestion is picked (e.g. Lever "Current location") now pick the single matching suggestion. If several match, the card says to choose on the site. Country names match ISO codes ("Philippines" = PH/PHL).
- Short labels inside a labelled group get the group name, e.g. "Expected salary — Amount".
- More sensitive questions stay manual: ethnicity (Hispanic/Latino), sexual orientation, transgender/LGBT, marital status, pregnancy, medical conditions.
- Upload fields labelled only "Drop files here", "2 files selected" or "(.pdf, .docx)" use the nearby question or heading. Video/audio recording widgets no longer appear as extra upload cards.
- Hidden placeholder characters (zero-width spaces) and "-- Select --" first options are no longer read as existing answers.

## v0.4.52
- Job Finder is faster. A normal search used two AI requests before and between the web searches, plus one AI request for every 8 URLs found. It now runs about three web searches together and one AI request for the 12 strongest results. The AI job-reading request runs only when the page does not state the company (or for Search deeper).
- Results appear as soon as the web searches finish, ranked from evidence; the AI check then refines the order.
- Ranking no longer depends on the AI alone. Each URL is scored from: title words in the result title/URL, company match, employer site or application-system site (Greenhouse, Lever, Ashby, Workday…), job board copy (LinkedIn, Indeed… are always "listing" and rank lower), job-list pages, and closed postings (capped and marked "may be closed").
- One web search is limited to application-system sites, where the original form usually lives. An "Apply" link found on the current page ranks high.
- If the AI is unavailable, the evidence-based ranking is still shown. Rows not checked by AI say "not AI-checked".
- Not live-tested with real API keys in this release: verified with mocked search/AI responses only.

## v0.4.53
- A phone box that the site pre-fills with only a dial code (e.g. Recruitee shows "+972" or "+31" from your location) is no longer treated as "Existing value preserved". The card is editable and filling replaces the default. A real number already in the box is still preserved.
- When your saved phone has no country code and the site needs an international number, the card says "Check country code" and asks you to save Phone with your country code, instead of "Check validation".

## v0.4.54
- A question answered by a video or audio recorder (e.g. Recruitee "Why are you interested…?" with Record Video / Upload Video) now appears as one manual card named after the question, with the note "Video or audio answer: record or upload it on the site yourself". ApplyPilot never fills it and never attaches the resume to it.

## v0.4.55
- "Unable to locate field" after a resume upload (Greenhouse School / Degree): when the site redraws part of the form during filling, a dropdown whose option list was empty at scan time and loaded later is now matched again by its question and type. If two fields share the same question, nothing is guessed.
- Native dropdown verification reads the selected option by index.

## v0.4.56
- New setting: Settings → Preferences → "Fill sensitive questions too (gender, ethnicity, veteran, disability, consent, work authorization)". Off by default (unchanged behaviour: these cards stay manual). When on, sensitive cards get suggested answers, can be edited, are included in Approve all and are filled like other fields. Uploads and video answers stay manual. Nothing is submitted automatically; check these answers before you submit.

## v0.4.57
- Sensitive text questions (for example "By indicating your full name, you confirm…") could not be typed in: the card was read-only with "Manual confirmation required". Every sensitive card except file uploads can now be typed in or chosen and individually approved, even with "Fill sensitive questions too" off. With the setting off these cards are still not AI-drafted and not included in Approve all.
- A leading "*" required marker is removed from questions ("*First name" → "First name"); the field is still marked required.
- Upload labels built from aria-labelledby drop generic button text ("Resume Choose file" → "Resume").
- If the page reloads or navigates during filling and the result is lost, the panel shows a clear message instead of "Cannot read properties of null".

## v0.4.58
- Stop button now also works while filling ("Fill approved answers" and the fill step of "Generate & Fill"). It stops after the field being filled, leaves the remaining answers approved, and the status shows how many are left. Press "Fill approved answers" again to continue. Stop already worked for answer generation and Job Finder searches.

## v0.4.59
- Answer memory: when an approved answer is filled successfully, it is saved on this computer (Knowledge → Saved answers) and reused the next time the same question appears, on any site, with no AI call. Matching ignores case, punctuation and required markers. Choices are saved by option label, so they map onto another form's option list.
- Not saved: uploads, date pickers and job-specific questions ("Why do you want to work here?", cover letters, "anything else"). Those still get a fresh AI draft.
- Reused answers follow the normal approval rules; sensitive questions are prefilled but still need individual approval unless "Fill sensitive questions too" is on.
- Controlled by the existing Settings toggle, now named "Remember the answers I fill and reuse them for the same question". Saved answers can be searched and deleted in Knowledge, and are included in Export / Import.

## v0.4.60
- Long dropdowns (Greenhouse "Please indicate your nationality", "In which country do you currently work?"; 200–600 options) lost their option list at scan and appeared as a free-text card. The list is now kept, so the card is a dropdown. Lists over 200 options are not sent to the AI; its answer is mapped onto the list (exact, or a unique near match).
- Multi-select dropdowns (react-select chips): a picked chip is now verified as "Filled" instead of "Selection clicked; verify", and an existing chip is detected at scan.
- The sensitive-card note no longer says "Not AI-drafted" (dropdown cards can carry a suggestion); it now says the answer is not filled until you tick Approve for filling.

## v0.4.61
- New button under Approve all: "Approve N sensitive answers too". It appears when sensitive cards (consent, gender, nationality, ethnicity…) have an answer that is not approved, and approves them in one click. Approve all still skips them unless "Fill sensitive questions too" is on.
- The Approve all status now says "N sensitive not approved yet" and points to the button instead of "need individual approval".

## v0.4.62
- The "Need attention" counter in the status bar is now clickable: it scrolls to the next question that needs attention, highlights it, and shows "Needs attention 2 of 5: <question>". Click again for the next one. It clears any question search/filter first so the card is visible.
- "Fill sensitive questions too" is now on by default: sensitive questions (gender, nationality, ethnicity, veteran, disability, consent) get suggested answers and are included in Approve all and filling. Turn it off in Settings → Preferences to go back to individual approval. Final submission is still always manual.

## v0.4.63
- "Generate & Fill verified fields" is now "Generate & Fill all answers": one click generates answers, approves every answer (sensitive questions included while "Fill sensitive questions too" is on) and fills the form. Uploads without a saved resume are not touched, and nothing is submitted.
- New setting, on by default: Settings → Preferences → 'One-click "Generate & Fill" fills all answers, including AI drafts'. Turn it off to get the old behaviour (only exact saved profile matches are filled; AI drafts wait for review).

## v0.4.64
- Knowledge → Saved answers: each saved answer now has an Edit button. Change the text and press Save; the updated answer is used the next time the same question appears. For choice answers (Yes/No, dropdowns), type the option text exactly as the site shows it.

## v0.4.65
- Dropdown fix (Workable and similar): a dropdown that names its option list in both `aria-controls` and `aria-owns` had every option counted twice, so the fill reported "No unique matching dropdown option". Options are now counted once.
- Resume already attached: when the site shows an attached file (a file name next to a delete/remove/replace control), the upload field and the site's "Import resume" button are treated as already done. The import is no longer repeated on each fill (repeating it made Workable add the same Experience entries again). The attached upload is labelled by its real name ("Resume") instead of "Replace file".

## v0.4.66
- Radio groups without a label of their own (Rippling's SMS consent Yes/No) were skipped by the scan. The text block directly before the group is now used as the question.
- Upload fields that already show an attached file keep their real name ("Résumé", "Cover letter") instead of the file chip text, and are recognised as attached even when the site shortens the file name ("Senior Full Sta...pdf") or labels its remove button indirectly.

## v0.4.67
- Side panel redesign (style and button positions only; no behaviour changes): underline tab bar in a single row, the hero banner removed, buttons grouped in aligned rows (Scan form + Generate answers, Approve all + Unapprove all, Grant access + Scan JD, Clear JD + Clear All), "Generate & Fill all answers" as the main green action, "Report problem" moved to a quiet footer row, section headings as small caps labels, cleaner cards, focus rings, consistent spacing and a refreshed dark and light palette.

## v0.4.68
- New "04 · Submit" card on the Apply tab with a "Submit application" button. It finds the website's own final Submit / Apply button and clicks it only after you press the button and confirm in a dialog. The dialog names the site button and warns when fields on the site look empty or invalid, or when panel questions still need attention.
- Nothing is clicked when: the form was not scanned, the site button is disabled (required fields or captcha pending), the page only has a Next / Continue step, or more than one possible submit button is found.
- ApplyPilot still never submits on its own: scanning, generating and filling do not touch the submit button. After the click the panel reports what the site shows; it does not claim the application was received, so check the website's confirmation.

## v0.4.69
- Replace a site value from the panel: cards for text fields and normal dropdowns that already have a value on the site are now editable. Type a different answer, tick Approve for filling, and Fill replaces the site value. The card shows which site value will be replaced. Untouched existing values are never overwritten, and Approve all / Generate & Fill only include existing cards you edited.
- If a field was empty when the fill started and the site's own autofill (for example a resume import) wrote into it during the fill, the approved panel answer now replaces it instead of "Skipped existing value".
- Stricter Submit: "Submit application" is blocked while fields on the website are empty-required or marked invalid, or while panel questions need attention. The status lists the fields by name and the panel jumps to the first question that needs attention. A separate "Submit anyway" button appears after a block; it still asks for confirmation and lists what looks incomplete.

## v0.4.70
- Fill no longer stops with "Rescan current page" when the website only rewrites its own URL. Workable adds `?autofill` to the address after a resume import; the panel compared the tab URL with the scanned URL exactly, so Fill approved answers, Generate and Submit were refused and blank fields stayed blank. The panel now checks whether the scanned fields are still in the page; if they are, it carries on. A really different page still asks for a rescan.
- After a submit that the website confirms, the job description, scanned fields, answers and approvals are cleared automatically. Success is claimed only when a new confirmation message (for example "Thank you for applying") appears after the click and the scanned form is gone. If the site shows an error, a captcha or nothing recognisable, nothing is cleared. Profile, resume, memory and settings are kept.

## v0.4.71
- A field that got a value on the site after the scan (the site's own resume autofill, or something typed by hand) is no longer stuck on "Skipped existing value". The first fill still does not overwrite it, but the card now shows the site value and says so; tick Approve for filling and fill again to replace it with the panel answer. Before, the card did not know the site value existed, so every fill was skipped.

## v0.4.72
- Ticking "Approve for filling" on a card by hand now means overwrite: if the site already has a different value in that text field or normal dropdown, Fill replaces it with the panel answer instead of returning "Skipped existing value". Approve all and Generate & Fill are unchanged and still never overwrite a value that is already on the site.

## v0.4.73
- Submit: a successful submission is no longer reported as "website still shows the form". Two causes: an older notice already on the page (Workable's "Autofill completed!") was read as a submit error, and the panel looked only once, 2.5 seconds after the click, while the site was still sending. Now only a message that appears after the click counts, and the panel keeps watching for the website's confirmation for about 20 seconds. When it appears, the status says "Submitted successfully" and the job data is cleared.
- Scan: text inside an icon (`<svg><desc>`) is no longer used as a field name. Workable's Photo and Resume uploads were named "SVGs not supported by this browser.", which also made Submit report questions needing attention under that name.

## v0.4.74
- Submit is no longer blocked by an upload or resume-import card that was skipped because the site already has the file ("Skipped existing file"). That result is not a problem: the card is now treated as done, its note says a file is already attached, and it is not counted as needing attention.

## v0.4.75
- The "Needs attention" badge on a card is removed once that card is filled successfully. Before, a card the AI could not answer kept the badge after you typed the answer yourself and filled it.

## v0.4.76
- Help tab updated for v0.4.65 to v0.4.75: one-click Generate & Fill, card badges, replacing values already on the website, the new "Submit — sending the application" section (block rules, Submit anyway, confirmation and automatic clearing), and troubleshooting entries for "Skipped existing value", "Rescan current page" and blocked or unconfirmed submits.

## v0.4.77
- Follow-up questions that a site adds while the form is being filled (for example Greenhouse shows "Please identify your race" after "Are you Hispanic/Latino? No") are picked up without a manual rescan. After each fill the panel checks the page again; new questions get their own cards and are drafted (saved answers first, AI only for the new questions). Generate & Fill all answers also approves and fills them, for up to three rounds. After Fill approved answers they are drafted and wait for your approval; the status names them.

## v0.4.78
- Cover letter file: Profile has a second saved attachment. It is attached to upload fields named Cover letter (not to combined resume/cover fields), with the same approval rules as the resume.
- Uploads with a meaningless accessible name such as `aria-label="file-input"` (BambooHR) are named from the visible label next to them, so "Resume" is recognised and the saved resume is attached.
- Dropdown buttons whose accessible name is "label + current value" ("State –Select–", "Country United States") are named by the label only, and are required when the hidden native select behind them is required.
- Synthetic clicks now carry `detail: 1` like a real mouse click. BambooHR's dropdowns ignore clicks with `detail: 0`, so they never opened.
- A value already shown in a custom dropdown can be replaced (edit the answer, tick Approve). A Country dropdown whose site default differs from the Profile country proposes the Profile country.
- "Date available" style date fields are filled from the Profile availability / notice period ("Immediately" = today).
- Checkbox lists whose inputs have numbered names (JazzHR `resumator-checkbox-123-1`, `-2`, …) are grouped under their question. Before, each option was its own card named "None" or "Others", and identical names in two lists gave "Field identity ambiguous; rescan".

### v0.4.79
- Dropdown fill waits (up to about 6 s) for an option list that is still loading on the site. BambooHR loads its Country list with a separate request; a fill that started first found an empty list and reported "No unique matching dropdown option" for Country and State. A list that never arrives now reports "Dropdown has no options yet" and is retried once.
- Country is filled before the other fields, because State / Province usually depends on it.
- The dropdown "control" lookup no longer mistakes a field wrapper such as `MuiFormControl-root` for the clickable control.
- "Date available": more Profile wordings (`Available to start:`, `Start date:`, "one month", "available to start immediately"); several lines are accepted when they give the same date.
- Checkbox lists that already have ticks on the site, or were just filled, can be changed: edit the ticks on the card, tick Approve for filling, fill again. Before, the ticks could be changed after a fill but Approve answered "This field already has this value on the site".

### v0.4.80
- Submit: a link styled as a button is now recognised as the site's submit button (JazzHR / applytojob.com uses `<a href="#">Submit Application</a>`). Before, only real buttons were looked at, so the panel said "No submit button found". A link counts only when it does not lead to another page (no address, `#` or `javascript:`), so an "Apply now" link to a different page is never clicked. A link button marked with the class `disabled` is treated as disabled.

### v0.4.81
- Shadow DOM forms: sites built from web components (SmartRecruiters "Easy apply", and other component-based career pages) keep every input, label and button inside shadow roots. The scan saw none of them: on SmartRecruiters it found one field, the hidden profile photo upload. Scanning, filling, checking and "Submit application" now look inside shadow roots too (open ones, and closed ones where Chrome allows it for extensions).
- Field names inside components: taken from the label inside the component, or from the component's own `label` / `aria-label` attribute; `required` on the component marks the field required. Text passed through slots (section titles such as "Resume *", button text such as "Submit") is read.
- Typed values are sent with events that cross the shadow boundary, so the website's own code notices them.
- An image upload named "Upload profile image" keeps that name instead of borrowing unrelated nearby text ("Fields marked with * are required.").
- Report problem now includes the content of shadow roots (cleaned and redacted like the rest), so a report from such a site shows the real fields.
- Pages without shadow roots behave exactly as before. The website's own scripts are not affected: the change lives only in the extension's isolated script world.
- Tested on a local page that imitates the SmartRecruiters component structure, in jsdom and in headless Chrome. Not tested on the live SmartRecruiters form: it shows automated browsers an error page. Its City search box and phone country picker are custom widgets inside shadow roots and may still need work.

### v0.4.82
Zoho Recruit and similar forms built from custom components (checked on a live Zoho Recruit form in headless Chrome with test data; nothing submitted):
- Field names: a field inside a custom component is named from the component's own label attribute (`label`, `aria-label`, `cx-prop-label`…) when the component holds only that field. Fixes the Salutation dropdown shown as a second "First Name", and Zip/Postal Code, City, State/Province, Mobile, Skill Set and X (formerly Twitter) shown as "inputId", "rec-form_…", "Search and add skills" and "@". A required star on the row label is kept.
- "-None-" in a dropdown is a placeholder, not an existing answer, so Salutation and Current Job Title are no longer "Existing value on the site".
- Phone: a picker that shows only a dial code, e.g. "(+60)", beside a plain text box is treated as one phone field (no "Unlabeled field" card). Filling `+63 912 345 6789` switches the picker to +63 and leaves the national number in the box.
- Text boxes with suggestions (Zip, City, State): the suggestion list of the field itself is read (not another field's list). When no single suggestion matches, the answer stays as typed text if the website keeps it, instead of "No unique matching dropdown option". A box that clears itself still reports the problem.
- Radio buttons and checkboxes inside a hidden pop-up (Zoho "Choose skill proficiency") are no longer scanned as a question.
- Uploads described as "resumes" / "CVs" (plural) are recognised as resume uploads.
- Not changed: the Country box on this form held "Philippines +63". That text came from Saved answers (an option label saved on another site), not from the scan. Edit or delete it in Knowledge → Saved answers.

### v0.4.83
Teamtailor career sites (checked on a live Teamtailor form in headless Chrome; nothing submitted):
- A dropdown built as a button that opens a menu of single-choice items (`role=menu` with `role=menuitemradio`) is now scanned and filled like any other dropdown. Fixes the required "How did you hear about us?" question missing from the panel. The pick is confirmed through `aria-checked`, the menu is closed afterwards, and a rescan shows the chosen option as the existing value.
- A trigger that repeats its placeholder for screen readers ("Select an option Select an option") is read as empty, not as an existing answer.
- Plain action menus (Share, settings) are still ignored.
- Known: the question text of this dropdown includes its help text, and it is listed after the other fields.

### v0.4.84
Resume upload boxes whose link only opens the file picker (Zoho Recruit "Autofill Application"; checked on the live form in headless Chrome with a dummy PDF, nothing submitted):
- A link such as "Upload your resume" inside a drop zone was treated as an upload-mode switch. ApplyPilot clicked it, waited for the hidden file input to become visible, and gave up with "Resume upload mode not activated; open Attach resume manually". Now, when the click only opens the file picker of that same input, the picker is cancelled and the file is attached to the input directly.
- A real mode link (one that reveals the upload input) works as before, and a link that reveals nothing still reports the problem.
- On Zoho the site then parses the resume, fills its own fields and attaches the file to the Resume field; the later Resume card reports the existing file.

### v0.4.85
careers-page.com forms (checked on a live form in headless Chrome with a dummy PDF; nothing submitted):
- Resume upload shown as a read-only "Select the attachment" box with a Browse button: the real file input is hidden and has no label of its own, and the read-only box beside it stopped the label search, so the upload was dropped from the scan. A read-only box next to a file input no longer blocks the label search; the field is scanned as "Resume*" and the saved resume is attached.
- A tick box built as a button with `role=checkbox` was skipped because its element type is "button". It is now scanned, named from the text beside it ("I agree to the terms and conditions & privacy policy") and ticked like other checkboxes. Consent boxes still need your approval.
- Test tooling: fixtures made from reports now include shadow DOM content.

### v0.4.86
Dropdowns that build their list only when opened (Zoho Recruit "Current Job Title"; checked on the live form in headless Chrome, nothing submitted):
- The scan saw such a dropdown with no options, so the AI wrote a free-text answer (a real job title) that could never match the site's choices. A dropdown that reports itself closed and has no options yet is now opened once during the scan, its options are read, and it is closed again without selecting anything. The AI then answers from the real choices. At most 12 such dropdowns are opened per scan.
- When no option matched, the dropdown was left open over the form. Cause: once the site moves its list to the end of the page, the check for "are options still showing" also counted unrelated page elements with "option" in their class name, so after Escape closed the list the trigger was clicked again and reopened. The same false positive could stop a later fill from opening the list. The lookup no longer widens to the whole page, and closing follows the dropdown's own `aria-expanded` state when it has one.

### v0.4.87
Forms that repeat the same fields, and a résumé that was uploaded again on every fill (UKG / UltiPro and Zoho Recruit reports; Zoho checked on the live form in headless Chrome, nothing submitted):
- **Résumé uploaded again on every fill.** After a site takes the résumé and hides its upload box, the hidden file input was still offered as an empty résumé field. Every fill uploaded again, the site restarted its import and rebuilt the form mid-fill ("Unable to locate field", cleared address). A file input that is hidden together with its own label is no longer offered. One hidden behind a visible label or button still is.
- **"Field identity ambiguous; rescan" on repeated fields.** Same-named fields (Location, Work Duration, Skill level, "I currently work here") now get their own name: the name of the block they sit in ("Work Experience 2 — Location"), else the text that describes them ("Skill level — C#"), else a number ("Work Duration (1 of 4)"). The AI can tell them apart and each one is found again when the site redraws the form during filling.
- **Dropdowns with the same name had no options.** The dropdown pass skipped a trigger whose name matched another dropdown, so Zoho's four month/year lists per row were never read. They are now opened and read like other lazily built lists (limit raised from 12 to 40 per scan, about 6 seconds at most).
- **Doubled labels** ("First Name First Name") when a page uses the same id twice: label text is counted once, and visible labels win over hidden ones. A more specific accessible name ("From month") is used over a bare label ("Month").
- **Problem reports:** sign-in tokens in page addresses (JWTs, `id_token=`, `access_token=` and similar) are removed from the report.
- **Placeholder taken for a value (Himalayas):** a dropdown showing "Choose one", or any text the site marks with `data-placeholder`, was treated as already filled and got no answer. It is now empty.
- **Native date boxes (Himalayas "Date of Graduation": "Check validation"):** a browser date box only accepts YYYY-MM-DD. The AI is now asked for that format and the answer is converted before typing; a date without a day is reported as "Date not recognised" instead of being typed.
- Known limits: UKG and Himalayas were not run live (sign-in needed); they are covered by tests that copy their markup. A field's name changes when it gains a block name or number, so a saved answer for the old name is not reused. Zoho's hidden "Choose skill proficiency" pop-up is still scanned.

### v0.4.88
- Maintenance only, no behaviour change. `scanPage` now exists once: the scanner and the filler live inside one injected function, `pageAgent`, instead of the scanner being copied into `fillPage`. `panel.js` went from 245 KB to 196 KB before formatting.
- `panel.js` is formatted one statement per line (Prettier, single quotes, width 140). The minified code before and after formatting is byte-identical.

### v0.4.89
- Maintenance only, no behaviour change. The filler is split by field type: `fillFile`, `fillAriaRadio`, `fillCheckboxGroup`, `fillCheckbox`, `fillButtonGroup`, `fillDropdown`, `fillRadio`, `fillSelect` and `fillValue`, each called from the per-answer loop in `fillPage`.
- Removed `test-form.html` (an early sample page; the tests in `../ApplyPilot-tests` replaced it).
- The version history moved from `README.md` to this file.

### v0.4.90
- Date boxes that refuse a pasted date (masked input, e.g. Workable `MM/DD/YYYY`): the day is now chosen in the site's calendar, and the calendar is closed afterwards. Before, the date stayed empty, the calendar stayed open and its Select month / Select year boxes were added as new questions.
- A date box that asks for the number keypad (`inputmode=tel`) is no longer treated as a phone field, so it no longer gets the "Check country code" message.
- Controls inside an open calendar popup are not scanned as questions.
- Resume upload / import: a file name the site shows in two pieces (start + ending) is recognised, so the upload is confirmed instead of "attachment no longer visible; verify attachment" (which also blocked Submit).
- A named progress bar that is not about the upload (e.g. "Scroll progress") no longer makes every upload wait the full 20 seconds.
- Multi-select lists (plain `<select multiple>` or behind a Select2-style widget, e.g. careers-page.com Languages / Nationalities) were not scanned at all. They are now shown as a tick list named by their label, with a filter box when the list is long, and filled by selecting the ticked options. A list the site is still loading is waited for (3 seconds at most).
- The search box inside a select's own widget no longer stops the select from finding its label.
- Tests: `masked-date.test.js`, `multi-select.test.js`; live check `live-workable.js` added to `npm run test:live`.

### v0.4.91
- New: tailored resume and cover letter (Profile → "Tailored resume and cover letter"). When it is on and a prompt file (.txt or .md) is uploaded, Generate makes one extra AI request per job description and builds a resume PDF and a cover letter PDF, which are attached to the resume and cover letter upload fields in place of the saved files. Each card has a View button.
- The prompt file sets style and structure. Facts come only from the profile, the resume text and verified knowledge: skills, certifications, employers and schools that are not there are removed in code and listed on the card; a file containing a figure, job title or date that is not there is not approved automatically and waits for the user's tick.
- Header details (name, email, phone, address, LinkedIn) are taken from the profile lines, not from the model.
- Without a prompt file, job description or resume text, or when the request fails, the saved file is used and the card says why.
- New file `tailor.js` (prompt, fact check, PDF writer with standard fonts). `ai()` accepts a longer timeout for this request (180 s).
- Tests: `tailor.test.js`.

### v0.4.92
- Tailored files now have a review step: they are never approved automatically (also not by "Generate & Fill all answers" or "Approve all"). The card says to view the file and tick Approve.
- The resume card lists the skills, certifications and languages that were left out because the profile does not show them. The user ticks the ones that are true and clicks "Add ticked to my verified knowledge and rewrite"; they are saved in Memory knowledge and the files are written again.
- Tests: `tailor.test.js` updated.

### v0.4.93
- New: "View reference example (not for submission)" on the tailored resume card. One AI request on first click writes an example resume and cover letter to the prompt file without the profile limit and opens it in a tab. Every page carries a red "REFERENCE EXAMPLE - NOT FOR SUBMISSION" line, the first lines list what the profile does not show, and the file is never attached to a form or offered as an attachment.
- Tests: `tailor.test.js` extended.

### v0.4.94
- Tailoring: a model answer with text or a second object after the JSON is read (first complete object) instead of failing with "Unexpected non-whitespace character after JSON".
- "View reference example" no longer fails with "Cannot read properties of null" when the tailored files are gone from memory; it says to click Generate answers. Changing the switch or prompt file puts the cards back on the saved files.
- A lone checkbox under a statement (JazzHR "I certify that … [ ] I acknowledge.") is named by the statement, not only by "I acknowledge."
- A draft such as "Immediately" or "2 weeks" for a start-date calendar box becomes a date; "How soon can you start?" is recognised as a start-date question.
- Upload fields that are not a resume or cover letter (screenshots, certificates) no longer say "save a resume in Profile".
- Tests: `tailor.test.js`, `statement-checkbox.test.js`.

### v0.4.95
- The reference example is now two PDFs, opened by "View reference resume" and "View reference cover letter" on the resume card. Both come from one AI request and both carry the "not for submission" line on every page.
- Tests: `tailor.test.js` updated.

### v0.4.96
- After the reference example is opened, the tick list on the resume card also shows the skills, certifications and languages the reference used that the profile does not show. Ticked items are saved in Memory knowledge and the tailored resume is rewritten with them.
- Tests: `tailor.test.js` extended.

### v0.4.97
- Same-named fields under different headings are named by their heading ("Education — Summary", "Work History — Summary (1 of 3)"), so an education box no longer gets an experience answer (Breezy).
- A date box is named by the text before it ("Start date"), not by a placeholder the browser never shows ("Company").
- A text area with no label or placeholder is named by the heading before it ("Experience Summary"), not by its internal name ("cSummary").
- A tick box beside its own text is named by that text; a hidden error message next to a field is no longer taken as its label ("A phone number is required").
- Tick boxes that sit beside plain text with no label element are read as one question with its options ("Where did you hear about this job opportunity?"), not as separate boxes named by an internal name ("section_…_question_1 (1 of 6)").
- Tests: `section-names.test.js`.

### v0.4.98
- The reference resume and cover letter can be used after the user confirms them. Once the reference is opened, the resume card shows what it contains beyond the profile and one statement: "I have read the reference resume and cover letter, and everything in them is true for me." With the statement ticked, the same content is written as clean files that replace the tailored files (still waiting for Approve for filling), and its skills, certifications, languages, experience, education and summary are saved in Memory knowledge. Without the tick nothing changes and the normal tailored resume is used.
- Tests: `tailor.test.js` extended.

### v0.4.99
- When a tailored or confirmed reference file has been attached to a form, a copy is saved to the Downloads folder, or to a folder inside it set in Profile ("Folder for a copy of each tailored file that was attached"). One copy per file. New permission: downloads.
- Tests: `tailor.test.js` extended.

### v0.4.100
- A tick list is no longer named by an option the site keeps hidden ("1212" on a Predictive Index page). When the list has no heading of its own, the text block just before it is the question ("Please read the list of words below and check those that …").
- Tests: `section-names.test.js` extended.

### v0.4.101
- After Scan form, when the form has an empty resume or cover letter upload and tailoring is set up, ApplyPilot asks whether to tailor the files for this job. OK writes the tailored files straight away; Cancel keeps the saved profile files for this scan, and Generate does not tailor. Forms without such an upload are not asked.
- Tests: `tailor.test.js` extended.


### v0.4.102
- The resume step sits between Scan form and Generate answers in "02 · Application": it shows whether tailored or saved files are used, and holds the buttons to tailor, view the tailored resume and cover letter, view the reference files, confirm the reference, tick left-out skills, and go back to the saved files. The upload cards keep only the file name, the note and Approve for filling.
- "Add ticked to my verified knowledge and rewrite" rewrites the files only; it no longer generates the other answers.
- Tests: `tailor.test.js` updated.

### v0.4.103
- Tailoring sends the confirmed Memory lines first and up to 30,000 characters of Memory knowledge (was 6,000), so confirmed experience, skills and certifications are no longer cut off before they reach the model.
- Tests: `tailor.test.js` extended.

### v0.4.104
- Tailoring is one step: the resume and cover letter are written to the prompt file and the job description, shown as marked reference files, and used only after the user ticks "I have read the reference resume and cover letter, and everything in them is true for me." Without the tick the saved files are used. The facts-only tailored file and the tick list of single skills are gone.
- Confirmed files and their content are kept for the current application only, not in Memory. Generate answers uses the content. They survive a rescan and closing the panel, and are deleted only after a successful submission, Clear All, or clearing the job description.
- Permanent Memory is no longer sent to tailoring or changed by it.
- Tests: `tailor.test.js` rewritten for the new flow.
- The saved copy of an attached tailored file is named by the job title and the time it was saved ("Full Stack Engineer1765850000000.pdf"; the cover letter adds " Cover Letter"). The file attached to the form keeps its own name.

### v0.4.105
- Scanning a job description also deletes the confirmed files and content of the previous application.
- Tests: `tailor.test.js` extended.

### v0.4.106
- A field is no longer named by invisible text: a decorative legend holding only a zero-width space gave "​ (1 of 5)" for First Name, Last Name, LinkedIn, Phone and salary on a Dover form. The visible label above the box is used.
- A choice question is no longer named by its first option ("Yes", "ASAP"): the text inside an option's own label is not a heading.
- Files confirmed in the resume step need no second approval: Generate & fill attaches them like a saved resume.
- Tests: `section-names.test.js`, `tailor.test.js`.

### v0.4.107
- The saved copy of an attached tailored file is named by the job title and the local date and time: "Software Engineer-2026-12-16-11-56-34.pdf" (the cover letter: "Software Engineer Cover Letter-2026-12-16-11-56-34.pdf").
- Tests: `tailor.test.js` updated.

### v0.4.108
- Filling no longer opens the computer's file dialog. On a Dover form the "Autofill from resume" box was clicked to find its upload, and that click opened the Windows "Open" window. A box that holds its own upload input is now filled without a click, and any click that would open the file dialog during a resume import is cancelled and its input is used.
- With a resume import box on the page, the form's own "Resume" upload was never filled. It is now filled after the import if it is still empty, and counts as filled when the import already put the file there.
- A file name the site shows in bold ("Resume: **name.pdf**") is recognised as an attached file.
- Tests: `import-zone.test.js`. Live check on the Dover form in headless Chrome with a dummy PDF (nothing submitted).

### v0.4.110
- After a submission that the website confirms, the status shows the job title, the job description URL and the resume name, and the application is added to a new list "05 · Submitted applications" on the Apply page (newest first, kept on this computer, with a Clear button).
- Job description URL: the address of the page read with "Scan job description"; for a pasted job description, the form's address. Resume name: the file ApplyPilot attached (the saved copy's name for a tailored file).
- v0.4.109 (Google Sheet log) was withdrawn; this version is built on v0.4.108.
- An upload with no label is named by the first line of its own drop zone when that text says what the file is. On a Zoho Recruit form the "Upload your resume or drag and drop it here" box was named "rec-easyresume_file", so the resume was not attached there.
- When a page has two resume uploads (an autofill box and the form's own Resume field), both are filled in the same run; a second fill does not attach again.
- Tests: `submitted.test.js`, `upload-zone-name.test.js`. Live check on the Zoho Recruit form in headless Chrome with a dummy PDF (nothing submitted).

### v0.4.111
- Submitted applications: a Copy button on each entry and "Copy all rows" put the job title, job description URL and resume name on the clipboard, separated by tabs (three cells of one row when pasted into a spreadsheet).
- Tests: `submitted.test.js` extended.

### v0.4.112
- A confirmed submission is now detected when the form itself already carries thank-you wording. A Workable form said "Thank you for your interest in applying", so the later "Your application has been submitted successfully" was not accepted: nothing was cleared and the application was not added to Submitted applications. Wording that was on the page before the click still does not count; wording that is new after the click does.
- Copy order for a submitted application is now: job URL, resume name, job title.
- Tests: `url-change.test.js` extended, `submitted.test.js` updated.

### v0.4.113
- Tailoring is now offered when the form's Resume upload already holds a file from the site. On a Workable job-board form the account's saved resume was already attached, so the scan asked nothing and the resume step stayed hidden. The question and the resume step now appear; a resume you confirmed for this job replaces the site's file when you approve its card and fill.
- Without a confirmed file the site's file is kept: the saved profile resume never replaces it, and the site's resume import is not run again.
- Tests: `tailor-replace.test.js`.

### v0.4.114
- Tailoring: when the model stops at the length limit before the resume and cover letter are finished ("finish reason: length"), ApplyPilot asks once more with twice the room (16,000 tokens, 5 minute timeout) instead of failing. Seen with a free model that writes a longer answer than the previous one. If it is cut off again, the upload card says to choose another model.
- Tests: `tailor.test.js` extended.

### v0.4.115
- Settings test and every AI request: the reason a provider gives for refusing a request is shown when the provider wraps its error in a list (Google Gemini). Before, the message was empty ("HTTP 400: "). When a provider gives no reason at all, the message says so.
- Tests: `provider-error.test.js`.

### v0.4.116

- Resume import (the site's own "Import resume" tool): ApplyPilot now waits while the site shows a popup with a progress bar ("Processing your resume" on Workable), up to one minute. Before, a popup that stood still (for example at 95%) was not recognised, so ApplyPilot filled the form under it and uploaded the resume a second time.
- If the site has not finished after a minute, the fill stops. The import card says the site is still processing, and the other answers stay approved for the next fill.
- Tests: `import-busy.test.js`. Checked live on a Workable form with a dummy resume and the site's answers slowed down; nothing was submitted.

### v0.4.117

- Tailoring: when the model answers with plain text or broken JSON instead of the resume data, ApplyPilot asks once more before falling back to the saved file. Before, one such answer ended tailoring ("the model did not return JSON"). If it happens twice, the Resume card says so.
- Tests: `tailor.test.js`.

### v0.4.118

- Application form shown in a popup (jobs.workable.com "Apply now"): the scan closed a dropdown with the Escape key, and on such a site Escape closes the whole popup, form included. The fill then found no fields ("Unable to locate field"). ApplyPilot no longer sends Escape to anything inside a popup (modal dialog); dropdowns and calendars there are closed with a click. Outside a popup nothing changes.
- Content the site has switched off (`inert`), such as a collapsed feedback survey, is no longer scanned as a question.
- Tests: `modal-escape.test.js`. Checked live on a jobs.workable.com form with a dummy resume (scan three times, fill by upload and by import); nothing was submitted.

### v0.4.119

- Cover letter as text: when a form has a text box for the cover letter ("Cover Letter:") in place of a file upload, the cover letter that was written and confirmed for this application is put there as plain text. No AI request is made for it, so a busy model no longer leaves the box empty. Text you typed on the card yourself is kept.
- Not used when: no tailored files were confirmed for this application, the box already has text on the site, or the letter is longer than the box allows. Then the AI drafts the answer as before. A question that only mentions a cover letter is not treated as the letter box.
- Tests: `letter-text.test.js`.

### v0.4.120

- Dropdowns named only by their prompt (Rippling: `aria-label="Select"`): they were listed as "Select (1 of 3)" with no options, so the AI could not answer them. The question is now taken from the text beside the dropdown, and the options are read. A prompt such as "Select", "Search" or "Choose" is never used as a dropdown's name.
- Uploads: a file is confirmed when the site itself says so ("File resume.pdf uploaded successfully"), also when that message is written for screen readers only. Before, a site that empties its file input and shows a shortened name got "attachment not confirmed" after a 20 second wait, although the file was attached. A message that the upload failed is not taken as confirmation.
- Tests: `prompt-label.test.js`. The live form sits behind a Cloudflare check that blocks automated browsers, so this was checked on a copy of the form's structure, not on the live site.

### v0.4.121

- Tailoring: when the model stops before the files are finished and the second request with the higher length limit is needed, ApplyPilot remembers that for the models in Settings. The next job starts with the higher limit, so the first request (about a minute and a half) is no longer wasted every time. Changing the model or the endpoint goes back to the normal limit.
- Tests: `tailor.test.js`.

### v0.4.122

- Submit check: in a question with several tick boxes, the boxes you did not tick were counted as "fields on the website empty or invalid" and blocked Submit (Greenhouse: "Desktop; Enterprise; Embedded; …"). When at least one box of the group is ticked, the question is answered and nothing is reported. A group with no box ticked, and a single unticked box of its own, are still reported.
- After "Submit anyway": fields that were already counted before the click no longer cut the wait for the site's answer short. Before, ApplyPilot gave up after a few seconds and said "Submission not confirmed" while the site was still sending the form, so a "Thank you for applying" page that came later was missed and the application was not recorded. Only a new error message or newly marked fields shorten the wait now, and the form is looked at once more before anything is reported.
- Tests: `submit-group.test.js`.

### v0.4.123
- AI requests: a provider can answer "200 OK" and still carry a failure of its own (a host that timed out or is overloaded). Before, its reason was thrown away ("finish reason: unknown") and the fallback model was not tried, so tailoring waited three minutes and ended with nothing. Now the provider's reason is shown, and the fallback model is tried.
- Tailoring note for this case: "The provider sent no text back; try again later or choose another model in Settings."
- Tests: `provider-error.test.js` (8 new).

### v0.4.124
- Submit: when the website confirms later than ApplyPilot's wait after the click (a captcha to solve, a slow server; Lever "Application submitted!" came after about 20 seconds), the application was not recorded and its data was not cleared. The tab is now watched for 3 more minutes: when the confirmation appears, the application is recorded and cleared as usual. Any other action in the panel ends the watch.
- Pressing Submit application again on the site's confirmation page records the application instead of saying "Scan form first". Nothing is clicked a second time.
- Tests: `submit-watch.test.js`.

### v0.5.1
- Version number only: the 0.4 line had reached v0.4.124, so numbering continues from v0.5.1. No change in behaviour; v0.5.1 is the same code as v0.4.124.

### v0.5.2
- Tailoring is asked as a stream. While the resume and cover letter are written, the status shows the part the model is on and the words so far ("… experience, job 2 · 640 words so far") instead of one fixed message for minutes. The total time is the model's; it is not shorter.
- A model that sends nothing within 60 seconds, or stops sending for 60 seconds half-way, is given up then ("Timed out: no answer started within 60s") and the fallback model is tried, instead of waiting the full 3 or 5 minutes. An endpoint that does not support streaming is asked the plain way, as before. Answer generation is not streamed.
- New: AI use of the current application, under "03 · Review answers": requests the provider answered and the tokens it reported for them (in and out), including failed and cut-off tries. A request without a token count from the provider is said so, never guessed. The count is also in the submit message, kept with the submitted application, added to the problem report (`aiUse`), and starts at zero for the next job. The Settings connection test is not counted.
- Tests: `stream.test.js`, `token-count.test.js`.

### v0.5.3
- Problem report: the status log now records why each model try failed (model name and the provider's reason, such as a timeout, a rate limit or an HTTP error), not only "Provider unavailable". When a tailoring answer has the wrong format, the log records which fault it was and the length of the answer. The status line is unchanged and the answer text is not kept.
- Tests: `try-reason.test.js`.

### v0.5.4
- Fix: "Scan job description" now also reads a job posting that the website shows inside an embedded frame of its applicant system (for example a company careers page with a Greenhouse frame). Before, only the page around the frame was read, so the saved job description held no job text and the resume, cover letter and answers were written without it. If ApplyPilot may not read the frame yet, the status says so and offers "Grant embedded form access".
- Fix: the job title of a submitted application (status, Submitted list, Copy, name of the saved resume copy) is the heading of the job posting read by "Scan job description". The title the model wrote on the resume is only the fallback. A careers page heading such as "Acme Careers" is not taken for a job title.
- The status after a scan names the job title that was read.
- Tests: `jd-frame.test.js`; live check `live-jd-frame.js`.

### v0.5.5
- New setting in Profile, off by default: "Use the tailored files without my review". When it is on, the resume and cover letter written for a job go onto the upload cards as soon as they are written, without the reading and confirming step, and Generate answers uses their content. The status and the resume step say that the files were not reviewed and list what they contain beyond the profile; the files can still be viewed, and "Use my saved files instead" goes back to the saved files. Switching the setting on asks for confirmation. With the setting off nothing changes.
- Tests: `tailor-noreview.test.js`.

### v0.5.6
- Slider questions (for example "How many years of experience…" on Teamtailor forms) are answered and filled. A slider always holds a number, so an untouched one was read as "already filled on the site": its card was locked ("Existing value preserved"), no answer was drafted and nothing was filled. Now a slider counts as answered only after it was moved; its card shows the limits ("slider, 0 to 30"), can be edited, and the model is told the smallest and largest number. A draft such as "10+ years" becomes 10; a number above the top becomes the top with a note to check it.
- Filling sets the number and, where the site draws its own slider over a hidden one, also presses the drawn bar at that number, so the number shown on the site changes too. A number outside the slider is refused with a message instead of being changed silently.
- Tests: `range.test.js`; live check `live-range.js` (fills the two sliders on a public form, never submits).

### v0.5.7
- An upload box that fills the application from a resume but is not named "resume" (for example "Easy Apply — Choose an option to autocomplete your application" on SmartRecruiters) is now treated as the site's resume import: it gets the resume first, the site fills what it can (including sections ApplyPilot cannot see, such as Experience and Education), then the approved answers are filled and the form's own Resume upload after that. Before, the box was left as "Attach this file on the site yourself". It is recognised by the wording of its own section (autocomplete / autofill / prefill / import … application, profile, form, details), not by the site; a box named after another document, or one that takes only pictures, is left alone.
- Yes/No questions built as web-component radio groups, where the options are handed into the group through a slot (SmartRecruiters "Preliminary questions"), are now scanned and filled. Before, the group looked empty to the scan, so those questions had no card.
- Tests: `import-box.test.js`, `slot-radio.test.js`, fixtures `smartrecruiters-sgs` and `smartrecruiters-sgs-screening` (page snapshots from the reports). Not tested live: SmartRecruiters refuses headless Chrome (HTTP 403).

### v0.5.8
- Update from GitHub (Settings → Updates). ApplyPilot reads the version in its GitHub repository when the panel opens (at most every 6 hours; only the version file is read) and on "Check for updates". A newer version is shown next to the version number in the header, with what changed. "Update now" downloads all files of that version and writes them into the extension folder; "Reload extension" starts the new version. Chrome does not let an extension change its own files, so the first update asks you to choose the ApplyPilot folder that is loaded in chrome://extensions and to allow editing it; the folder is remembered. Everything is downloaded and checked before the first file is written, a folder of another extension is refused, and settings, API keys, profile and saved answers are not touched.
- Removed the "AI use for this application: … requests · … tokens" line from the panel, from the message after submitting and from the submitted list. The count is still put in the problem report.
- Tests: `update.test.js`, `token-count.test.js`; live checks `live-update.js` (real GitHub repository) and `live-update-panel.js` (the panel loaded as an extension in Chrome, updating a throw-away copy).

### v0.5.9
- Removed the update from GitHub added in v0.5.8 (Settings → Updates, the version check when the panel opens, and `update.js`). ApplyPilot no longer contacts GitHub. The AI-use line stays removed.

### v0.5.10

- A number box (for example a salary question) drops anything that is not a plain number, so an answer such as "$15,000" or "15000 USD" left it empty and the card said "Check validation". The fill now gives the box the number alone ("$15,000" → 15000, "15k" → 15000). An answer with two numbers ("15000-18000") or with none is not guessed at: the card asks for one number.
- The AI is told that a number box takes one number, digits only.
- When a question already has an option chosen on the site, the card now says which option it is and that ApplyPilot does not change a choice made on the site, instead of only "Skipped existing radio".
- Ashby shows "Hooray, you've applied!" after submitting. That wording was not known as a confirmation, so the application was not recorded and the panel kept waiting. "You've applied" / "You have applied" now counts as the website's confirmation.

### v0.5.11

- Free-only mode: a model that refuses at once (HTTP 429) no longer uses up one of three tries. Up to eight free models are tried; only tries that took long are still limited to three.
- A model that accepted the request but did not start within a minute gets one wait of up to 3 minutes when no other model is left (resume and cover letter writing). Paid models: the two set models only, as before.
- The upload card note after a failed tailoring is whole and short: how many tries, and each reason once.

### v0.5.12

- Submit clicked but not confirmed by the website: the application is kept under Submitted applications, marked as not confirmed, with its job description URL, resume name and job title; the status shows the three lines. A later confirmation replaces the row.
- Submit pressed again while the form is gone and the website has not confirmed yet (Teamtailor checks the browser first): the tab stays watched instead of "Scan form first", and nothing is clicked twice.

### v0.5.13

- Providers other than OpenRouter (NVIDIA and others): the model is asked not to think before answering, because a reasoning model could spend the whole length limit on it and never write the files. An endpoint that refuses the setting gets the same request without it.
- A model that stops at the length limit: the problem report now says how much was answer text and how much was the model's own reasoning.
- Free-only mode: a free model that refuses the request as invalid or unknown (HTTP 400, 404, 410, 422) no longer ends the round; the next free model is tried.
- Connection test waits up to 60 seconds for each model and shows the time also when a model fails.
- Generate answers on providers other than OpenRouter receives the answer as a stream: the limit is on the answer starting and on pauses in it, not on the whole answer arriving within 30 seconds. OpenRouter is unchanged.
- The provider's own reason is shown for errors sent as problem details (NVIDIA: for example a retired model).

### v0.5.14

- Submitted applications: when the site takes the resume and then rebuilds the form (a resume reader that fills the application, as on UKG), the resume name is still recorded. A file the site never showed is recorded with "(not confirmed)". When ApplyPilot attached nothing because the site already had a resume, that file is named with "(already on the site)" instead of "none attached by ApplyPilot".
- A file name shown under a "Documents" or "Attachments" heading counts as the site showing the attached file.
- Contact boxes the site filled before ApplyPilot (address, address line 2, city, postal code, email, phone) are checked against the Profile. A value the Profile does not have is marked Needs attention with what the site put there; when the Profile has its own value, it is offered for approval. An address line 2 without a number (a job title, for example) is flagged also when the Profile has no address.
- Boxes with a short character limit: the model is told the exact limit. A draft that is still too long is asked for once more; if it is still too long, the card says so and stays empty.

### v0.5.15

- An optional resume upload whose own section says the site fills the application from the file (UKG: "You can use a resume to fill out your application faster") is the site's resume import, also when the box is named "Upload Resume". It is no longer approved by itself: the card says that the site rewrites the form from the file, and when you approve it, it runs first and your other approved answers are filled after the site has finished. A required resume upload stays the form's Resume field (Rippling).
- The search for that text passes a small upload form of its own and a list that only picks files already saved on the site.
- Zoho Recruit's "Autofill Application" upload is now recognised as the resume import as well (it was already left for you to approve).

### v0.5.16

- Scan form and Generate answers take the full width of the panel again. Each sits alone in a two-column button row (the resume step is between them), so each filled only the left half. A button alone in its row, or the only one not hidden, now takes the whole row.

### v0.5.17

- Profile: the headings Resume attachment, Cover letter attachment and Tailored resume and cover letter have space above them instead of touching the text before. The help under the Remove saved resume, Remove saved cover letter and Remove prompt file buttons starts on its own line instead of wrapping around the button.

### v0.5.18

- Job Finder: new button "Catch job details from this page". It reads the job title, company, location, remote or on-site, employment type, salary, posting and closing dates, job ID and the job description from the page you have open, and shows them in a card. The page's own job data is used first, then its headings, then its text; a value read from the text is marked "check it". No AI and no search credits are used.
- The card has "Use as job description" (puts the details into Job context on the Apply tab) and "Copy all".


### v0.5.19

- Job Finder, "Find original application URL": the employer's own list of open jobs is checked on Greenhouse, Lever, Ashby, Workable, SmartRecruiters and Recruitee. The employer's board is taken from links on the posting and in the search results, and guessed from the company name. A job with the same title found there is open now and is ranked first ("open now in the employer's own job list"), also when the web search did not return it; with several, the one in the same location comes first. This uses no search credits and no AI.
- A job on a board the posting itself links to stays on top even if the AI check disagrees. A board found only by guessing the company name is still checked by the AI.
- A different seniority level (Senior against Lead, or no level) no longer counts as the same job: such results are marked "different seniority level" and ranked lower.
- Search diagnostics list every employer job list that was read and how many open jobs it had.


### v0.5.20

- Job Finder: "Catch job details from this job description". Paste the job description into the new box (empty: the job description on the Apply tab is used) and the job title, company, location, workplace, employment type and salary are read from that text. A page that lists several jobs can no longer mix them up. Labelled lines ("Job title:", "Company:") and plain wording are read without AI; one short AI request is used only when the text does not label the title and company, and a value from the AI is kept only when the text itself contains it.
- After that, "Find original application URL" and "Find job description URL" search for the caught job and do not read the open page (its links and its other jobs are ignored). "Clear caught job" goes back to reading the page.
- The page reader is still there as "Read the open page instead", for a page that shows one job.


### v0.5.21

- Job Finder: a company name that can be written another way is searched and matched under both spellings: a digit for a word ("Code4AI" and "CodeForAI"), "&" and "and". A job board that spells the employer differently from the employer's own site no longer hides that site. One extra search is used only for such names.
- When nothing convincing comes back, a sentence of the job description is searched once, in quotes, next to the broader search: copies of the posting on other sites often name the employer's own site.
- When the posting's Apply button leads to the same site's sign-in or registration page, the results say so ("The application link is behind sign-in") and that page is not offered as an application.
- "Read the open page instead": the company is taken from "… at Company" in the page title before any element elsewhere on the page.


### v0.5.22

- Job Finder: "Report problem" button under the results. It saves a report file to Downloads with what the last search did: the job that was searched for, whether the Apply link was behind sign-in, every search and employer job list that was read, and the ranked results with their scores and reasons. Profile details and API keys are removed, as in the Apply tab's report. Nothing is searched again and no AI is asked.
- Job Finder reads the company from "… at Company" in the page title when the page states it nowhere else, so no AI request is needed for that.


### v0.5.23

- Job Finder reads the employer's job list on careers-page.com (a seventh application system). When the web search returns only the employer's list page, the job with the same title is taken from the list and offered with its own address.
- A place in brackets after the company name ("Company (City, Country)") is taken off the name and used as the job location, so the company is recognised in the results and the searches no longer carry the brackets.
- The sentence searched from the job description is prose only: lists of benefits and lines glued together are passed over. Text read from the page keeps the boundaries between lines.
- Job Finder says when a site keeps its Apply link locked ("Get the apply link"); the report file records it.


### v0.5.24

- Job Finder: "Clear all" button under the results. It empties the job description box, the caught job, the title and company overrides, the filter and the results, and forgets the last search (so "Report problem" asks for a new search). Saved settings, keys, the profile and the Apply tab are not touched.


### v0.5.25

- Job Finder no longer shows a job board's own Apply link (same site as the posting, such as board.com/jobs/<job>/apply) as the application URL. Such a link passes through the board, and Chrome does not let the panel read where it lands. The search now runs, the employer's own job list is read, and the board's link stays in the results marked as passing through the board. On the employer's own site or an application system the Apply link is shown at once, as before.
- The Job Finder report records the direct-link case: which link was shown without searching.


### v0.5.26

- Job Finder reads the job's own part of the page: the container that holds the page heading. On a page whose only article element is a card in "Related jobs" (We Work Remotely), it had read that card, so the company and the salary came from another job.
- The company is taken from "... at Company" in the page title, then from an element next to the heading; never from a list of other jobs.


### v0.5.27

- Job Finder: "Clear all" moved to the top of the tab, next to "Grant site access". Its explanation shows when the pointer rests on the button.


### v0.5.28

- New look for the whole panel, in dark and light: violet-to-rose gradient on the main buttons and the active tab, a pill-shaped tab bar, softer rounded panels, a soft colour glow behind the header, a frosted status bar and a styled file chooser. Colours and shapes only: every button, setting and feature is where it was. Motion is switched off when the system asks for reduced motion.


### v0.5.29

- Apply tab, 01 · Job context: "Clear All" moved up next to "Grant site access" (as in Job Finder), "Scan job description" moved under the two text boxes, and "Clear JD" removed. Emptying the job description box by hand now does what Clear JD did: the tailored files of that application are dropped and the answers are kept.


### v0.5.30

- Profile and Settings have no Save buttons. Personal information and resume text are saved as you type (and after a resume text import); every setting, the theme and the Tavily key and consent are saved as you type or tick a box. Typing is saved a third of a second after the last key, and at once when the field is left or the panel is hidden. The status line confirms each save.
- Chrome shows its site-access prompt only after a click or key press. When it cannot be shown while a setting is saved, the setting is still saved and the prompt comes with the next click on Test AI connection, Generate answers or Test search. An endpoint that is not https is not saved; while you are still typing it nothing is said, and the status line says so when you leave the box.
- Apply tab: "Generate answers" and "Generate & Fill all answers" share one row.


### v0.5.31

- Profile: View buttons. "View saved resume" and "View saved cover letter" open the saved attachment in a new tab (Chrome shows a PDF itself and downloads a Word file); "View prompt file" and "View resume text" open the saved text in a new tab. Each button is there only when there is something to view. The files are read from this computer; nothing is sent anywhere.


### v0.5.32

- A Yes/No choice that is already on the site can be changed from the panel. Before, the card of a radio question or a Yes/No button pair was locked once it was filled (or once the site had a choice), so a wrong "No" could only be corrected on the site itself (reported on a Workable form). The card now stays open like a text box: pick the other option, tick Approve for filling and fill again.
- A choice on the site is still never changed unless you changed the card and approved it yourself. Sensitive questions that are filled by hand only (consent, visa, gender and similar) stay locked as before.
- The card of plain radio buttons and of a Yes/No button pair now shows which option the site holds.


### v0.5.33

- Tailored resume and cover letter: new designed look. A violet-to-rose strip and a softly tinted header, the name in DM Serif Display, text in DM Sans, small violet section headings with a hairline, job title in bold with the company in rose, dates and place on a small grey line, violet bullet dots, skills in two columns. Cover letter: the same header, a serif greeting, the bullets in a tinted box, a serif signature and a strip at the bottom. Pages are A4.
- The two font families are inside the extension (pdf-fonts.js, SIL Open Font License, see fonts-license.txt) and inside each PDF, so the files look the same everywhere. Nothing is downloaded. A PDF is now about 130-150 KB. If the font file cannot be loaded, the same layout is written with the standard fonts.
- The files are still text, not pictures: every word is one piece of text, so resume readers take the words out whole. Letter spacing in headings is kept small for that reason.
- The header is yours and is not rewritten for the job: the title line under the name is the "Title:" (or "Headline:") line of your Profile, or else your most recent job title. Before, the target position was printed there.
- Section order is Summary, Professional Experience, Education, Skills, Additional Information.
- The model is told to keep every job (title, company, dates, place) and every education entry as your profile gives them, and to rewrite only the summary, the bullets of each job and the skills.
- A letter with a mark that the fonts do not hold (for example in a name) is written as its plain letter and no longer as "?".


### v0.5.34

- Job Finder: an employer job list whose name differs from the company name is read when a search result from that list names the company in its title (reported for Shore360: its list is called "jobs360", and the result was titled "... - Shore360 | Career Page"). Before, such a list was dropped and the open job on it was missed.
- Job Finder: an employer site of the form name.careers-page.com is read. It has no job feed, so its own job search is asked for the first words of the job title (two requests at most) and the job links of the answer are used. The site is also guessed from the company name.
- A list of another employer is still not read: the name of the list must resemble the company name, or the title of the search result must name the company.


### v0.5.35

- Job Finder: an employer job list seen in the search results is also read when the text of that result names the company, not only its title (reported for Banco Plata, S.A., Institución de Banca Múltiple: its Greenhouse list is called "platacard", the search returned other jobs from it, and the wanted job was open on that list but was not found).
- A list is still not read when its search result names the company nowhere, even if it holds a job with the same title.
- Catch job details: a price that the reader would pay (a job board's own subscription, "part of Pro, from $2.99 a week") is no longer read as the salary. The pay of the job is still read when the page states it.


### v0.5.36

- Job Finder: a job open now on the employer's own job list (same title) is always ranked above copies of the posting on other sites, whatever score the AI check gives a copy. Reported for Banco Plata: aprica.com.ng, another job board's copy, was picked as the best application link with a score of 90.
- Job Finder: a page titled "<job> at <company> ... | <other site name>" (or "<job> - <company> - <other site name>") on a site whose address does not hold the company name is treated as a job board copy, also when that site is not on the list of known job boards. It is still shown, but never as the application link. Pages of application systems, and sites whose address holds the company name or part of it, are never called copies.

### v0.5.37
- Tailoring: a long answer with real line breaks inside the text (a cover letter with blank lines), a comma before } or ], or a quotation mark that was not escaped is repaired in code and read, instead of failing as "broken JSON" (no extra AI request).
- When the answer still cannot be read, the status log and problem report say why JSON.parse refused it, without quoting the answer.

### v0.5.38
- Scan: help text just before a box (an element whose class or id says description, help, hint or instructions, or that the box names in aria-describedby) is no longer taken as the question when the field's own label sits one level higher. Ashby (Hire Hangar): "What country will you be located in?" instead of "Please choose the country you will spend more than 50% of your time in…". Help text is still used when nothing better is found.

### v0.5.39
- Scan: a field is required when its own question title (the label, legend or heading whose text is the question, with no other field in between) has a "required" class (Ashby "_required_…", "Mui-required") or a * drawn by CSS ::after or ::before, or when its group has aria-required. "not-required" classes and titles that say optional are not. Ashby (Hire Hangar): the country, English level and other radio questions are now required, as the page shows.

### v0.5.40
- Every answer can be changed after generating or filling: date pickers, native date and time boxes, single tick boxes and sensitive questions no longer stay locked when the site already has a value or ApplyPilot filled one. Edit the card, tick Approve for filling and fill again. Only a file stays as it is (a tailored file can still swap it). Sensitive questions are still filled only when you tick them.
- Fill: a custom dropdown that already shows a value is changed when you approved the change, instead of being skipped as "existing value".
- Scan: the card of an answered tick box shows Checked, and number, date and time boxes show the value the site has, so the card starts from what is on the site.

### v0.5.41

- A job search page no longer shows its result controls as questions: "Sort by", "Results per page" and any box inside a search region (role=search) get no card and are not opened during the scan (careers.joinhgs.com showed one "Sort by" card).

### v0.5.42

- Dropdowns that are a button opening a popup with "Type or select an option" (Typeform, Radix and cmdk popovers) are found: their options are read by opening the popup once during the scan, and filling types the answer into the popup's search box when the list shows options only after typing (topflightapps Typeform "Which role are you applying to?" was not detected).
- A question whose label sits in the block above the box is read from that label, without a question number shown beside it ("9 Which role…" became "Which role…").
- Generating answers repairs line breaks and stray quotation marks inside an answer, a comma before ] or }, and one answer sent as an object instead of a list, instead of losing the batch as "Invalid batch JSON".
- Review fixes: a list inside one answer object is not taken as the whole batch; a * beside the label (not inside it) still makes the question required; the popup search step types only into a text or search box and clears it when no option matches.

### v0.5.43

- Scan form no longer closes an application form that is shown in a popup, and leaves no dropdown or site dialog open. The Escape key is never sent to anything inside such a form (Radix and MUI dialogs, and popups without any role).
- Fill: an answer is never put into the dropdown before it. A closed popup fades out for a moment; its rows are no longer read as the rows of the next dropdown, and the next one is opened after it is gone.
- Fill: a dropdown that was answered on the site after the scan keeps that answer until you approve the change. An answered dropdown of the Typeform kind stays in the list and can be changed.
- Fill: rows that only carry a style for switched-off rows (Tailwind "data-[disabled=true]:…") can be chosen. A row that is only highlighted is not reported as filled. Only the search box of a dropdown's popup is typed into, never another box in it, and the note says when that search found nothing.
- Dropdowns for several answers: an answer shown as a small box with a cross (MUI, Base UI/shadcn, Mantine and others, not only react-select and Ant Design) counts as the answer of that question. Filling no longer removes or replaces it. An empty one is really filled, read back, and its list is closed afterwards.
- Scan: a prompt in the site's own words ("Select framework…"), also as the value of a read-only box, is not taken as an answer.
- Scan: the whole block above a dropdown is its question, so a sensitive question whose label says only "Your answer" is treated as sensitive. "Required" or a prompt is not taken as the question. Two dropdowns with the same name are two questions. Two dropdowns that show "Yes" and "No" are not read as a pair of buttons. A * that is hidden does not make a dropdown required.
- Scan: dropdowns are opened by Scan form only, not again before and after each fill. The first rows of a long list that loads while scrolling are not offered as the whole choice. A button that the site draws anew when its popup opens is still read. Pages without https can be scanned.
- Generating answers: the answers are found among the model's reasoning, remarks or several objects, and a draft from its reasoning is not used. An answer that can only be read in part (code with unescaped quotation marks) is asked for again instead of being cut off. When one question of a batch is refused, its card says why and the others keep their answers.
- Knowledge: the answer to "Which role are you applying to?" and similar questions about the job applied for is not saved, and an answer saved earlier is not reused for another job. "How did you hear about this position?" and the like are still remembered.
- Problem report: your answers are also removed where the site shows them outside text boxes (dropdown buttons, chosen rows, ticks, messages for screen readers), where the site copies typed text into the page (React), and in ApplyPilot's own notes and messages. Reports of earlier versions can contain them.

### v0.5.44

- Scan: the menu that switches the language of the job site itself (Personio, in the page header: "Select language, current: English") is no longer listed as a question, and Scan form does not open it. It is recognised by its name, its markup or the language it shows, and by its place in the header, navigation or footer or apart from the form. Questions about languages in the application stay, also one that is simply called "Language".

### v0.5.45

- Scan: v0.5.44 could hide real questions together with the language menu of a job site (for example "Preferred language" between dropdowns that are buttons, in the header or footer of a card or a form, as the only question of a step, or with several languages chosen). The rule is new: left out is only a menu in the page's own header, navigation or footer, and one that calls itself a language switcher. In any doubt it is listed.
- Scan: language menus that were still listed are left out now: built with MUI, Radix, Headless UI, react-select, Ant Design, Select2 or Tom Select, beside a search box, a list of countries or a newsletter, called "Languages", shown as "Norsk", "简体中文" or "SE", and on a page that an older version had scanned. The arrow button beside such a box is not opened either.
- Fill: an approved answer reaches a language question that the site has drawn anew since the scan.
- Dropdowns that draw their arrow as a character (Radix: "English ▼"): the arrow is no longer read as a part of the answer, and a filled one is reported as filled.
- Problem report: the copy of the page marks a language menu that was left out and says the language of the page.

### v0.5.46

- Scan: v0.5.45 still hid a question about languages when the whole application stands in the page header and has nothing but dropdowns. As long as nothing shows that the application is somewhere else, a header with more in it than the language menu counts as the application.
- Scan: Yes / No questions and other choices built with Radix (shadcn/ui) are listed. Their round buttons have no text, the answers are in the labels beside them, and those were not read: the whole question was missing.
- Fill: a plain radio box that also carries role="radio" is reported as filled, not as "Radio state not verified", and an answer that is there already is not replaced without an approved change.

### v0.5.47

- Scan: round button choices (Radix, shadcn/ui) with a help text between the question and the answers are listed under the question, not under the help text. Sensitive questions are recognised there again.
- Scan: several choices on one page that use the same ids are all listed, each with its own answers ("Yes / No", not "Yes Yes / No No").
- Scan: a plain radio box with role="radio" and an aria-label that is answered already is no longer shown as empty.
- Scan and fill: answers that the site has switched off are not offered, and a switched-off first answer no longer blocks the fill.
- Scan: a choice in a fieldset is listed once, not twice, and its first answer no longer includes the question.
- Scan: plain radio boxes whose question is ordinary text above them are listed under that question; "Select one option." and "Select all that apply." are not taken for a question, also for tick boxes.
- Scan: a real question about languages is no longer hidden when the application stands in the page header and another dropdown mentions a search.
- Scan: the language menu of the site is left out in more places: on steps with nothing to type in, on pages that only show a job or an upload, in a small form of its own, beside a country list, a theme switch, a log-in or a job search with CV upload, and when the application stands in the footer or a second header. In any doubt it is still listed.

### v0.5.48

- AI: when the provider does not offer a model to the account (HTTP 404), the other saved model is asked, also when that one failed a moment ago. Before, the whole request failed. When neither is offered, the message says so at once instead of waiting.
- Fill: a site that takes the * away from a filled box ("First Name *", then "First Name") no longer makes the question count as new, and the box is found again. Two questions that differ only in the * stay two.
- Generate: "10+ years" for a small box that asks for years becomes "10". Ranges, months, "up to" and "less than" are left to you.
- CAPTCHA: never sent to the AI and never remembered. Its card says to solve it on the website, it no longer blocks Submit, and the question before submitting reminds of it. It is recognised by its picture too, not only by its name.
- Submit: messages the site shows after the click are written down, so a confirmation in a popup is recognised even when the popup is closed again (Zoho Recruit: "Success! Thank you. We will get back to you soon..."). Other words are shown in the panel and claim nothing.
- Submit: when the site already says thank you and its form is still behind that message, the panel no longer asks to submit again, and pressing Submit again clicks nothing: a second application is avoided.
- Problem report: also removed are your town and province, an address cut off in the middle ("jane.doe@"), the account at the AI provider, values that a site repeats in attributes of its own, and chosen skills.

### v0.5.49

Fixes for everything a code review of v0.5.48 found, and for what the check on live forms showed after that.

- Scan: the name of a question no longer depends on what is chosen beside it. Zoho Recruit shows the chosen salutation next to the box for the first name, and the scan took "Mr." for the label of that box: that is why "First Name *" turned into "First Name" and was missed or announced as new. v0.5.48 took this for a change made by the site. On other pages a box could even be named "+63" or "Mr." after the button or dropdown in front of it, or "SQL" after a chosen chip.
- Scan: questions built with web components keep their required mark. On Zoho Recruit, Mobile, Zip/Postal Code, City, State/Province and Skill Set were shown as optional although the form requires them.
- Submit: only words that confirm the application record it. A question of the site ("Once your application is submitted, you cannot make any changes"), a thank-you with something left to do, a greeting, or "Success! Resume attached." no longer does, and nothing is cleared by them. More confirmations are recognised ("Your submission was successful.", "Your response has been recorded."), also in a message with a heading or a cross, one that is faded in, and one that follows a long line of progress messages.
- Submit: pressing it again is no longer refused for three minutes. When the site had thanked after the last click, the panel asks before it clicks again, also when another button was pressed in between.
- Submit: a site that empties its form or loads another page after a success is understood. Without a message the panel says to look for a confirmation before submitting again; it asks to fix fields and submit again only when the site names a mistake or marks fields.
- Submit: the watch for a late confirmation goes on after other buttons (Scan form ends it), and a job description entered for the next job in the meantime is kept.
- Fill: an answer never goes into a question that only looks the same ("State *" and "State", the next step of a form, an optional dropdown of the same name), nor into choices that the site has put in another order. A question that becomes required while filling still gets its answer, or is announced when it has none. "Company * (1 of 2)" that turns into "Company" is not announced as a new question, and a box that loses only its * in an otherwise unchanged form is still filled.
- Scan: a new, empty question no longer starts with the draft of another one. A saved answer is not used when the form asks the same thing twice, and answers to "If yes, please explain", "Please specify" and the like are no longer saved for other forms.
- Fill: a web address without https:// gets it when the box demands one. A box that refuses its answer is reported as "Check validation", not as filled.
- Generate: a small box for years takes a number only when the whole draft is one ("10+ years"). "Never used PHP 8" or "18 mos" gives none, and a long answer is never cut down to a number.
- CAPTCHA: a consent that mentions reCAPTCHA and questions about CAPTCHAs are ordinary questions again. "What is 4 + 5?", "Enter the text shown in the image" and more names of such boxes are recognised. The text of an old picture is not typed again for a new one, and a CAPTCHA no longer counts as a failed answer to retry.
- AI: when one model is not offered (HTTP 404) and the other is only rate limited, Generate waits and asks again instead of giving up.
- Problem report: also removed are a town given alone or in a remark, each part of an address, e-mail addresses cut off anywhere, the organisation or project at the AI provider, values and choices of web components, chosen skills such as "ASP.NET", and what the site said after Submit unless it consists of everyday words. "Willing to relocate: Yes" no longer removes every "Yes" from a report.

### v0.5.50

For two reports: a question on an Ashby form that was missing in the panel ("How many hours per week are you available?"), and two dropdowns on Comeet that were listed without options and stayed empty.

- Fill: questions that the website adds a moment later are found. Ashby asks its own server first, so "How many hours per week are you available?" came 0.6 seconds after "Part-time" was ticked, and the panel had looked only once, right after filling. It now looks until 1.5 seconds after the last choice, longer while the website is still loading something, and never longer than 6 seconds. The new question is added and drafted like the others. Stop ends the wait.
- Fill: several boxes of one question are ticked one after another, each after the website has answered to the one before. They used to be ticked in the same moment. On Ashby the requests could then overtake each other, and its server lost the last box ("Part-time") although the page showed it as ticked; the question that depends on it did not come either. On websites that send nothing, such a form takes about a second longer.
- Submit: before it clicks, the panel looks once more for questions that are not in its list, for example because you ticked something on the website yourself. It adds them, names them and clicks nothing, without calling the AI.
- Panel: when it adds questions by itself, a required one is marked as needing attention, and cards that could not be filled keep their reason.
- Scan and Fill: dropdowns made of a button with a plain list behind it have their options and are filled: Comeet, Bootstrap 3, 4 and 5, React-Bootstrap, and the menus of Radix, Headless UI and MUI. An answer that is changed later is filled again, and the menu is closed afterwards.
- Such a list counts as the options of a question only when its button asks for a choice ("Choose") or shows one of the rows ("Yes"). Share and account menus, menus that lead to other pages, the menus of a text editor and hints below a field are not listed. A menu that adds a file ("From this computer") is never pressed.
- Scan: a question that has a name of its own for screen readers ("Choose answer for Are you legally authorized to work in the US?") is called what the page asks, with its required mark. State and Country on BambooHR now show their * as well.
- Scan: a dropdown is no longer marked as required because another list beside it is. Pages with hundreds of menu buttons are scanned faster.
- Problem report: the chosen row of such a menu is not marked in it.
- Not supported yet: a dropdown whose list holds tick boxes for several answers is not listed. Answer it on the website.

### v0.5.51

Fixes for the seven problems that a code review of v0.5.50 found.

- Fill: on a slow server, or on a website that also sends statistics with every tick, boxes of one question could still get lost. The panel now sees from earlier requests how slow the server is, and a reply to a statistics request no longer counts as the answer being saved. When the answers go to another website, the boxes are ticked at the pace of its replies.
- Fill: a second run for answers that did not stay keeps what the first run learned. A question that the website added late could be missed when the second run was short.
- Fill: a dropdown with rows that are links to "#" changes the address of the page. The second run and a resume upload that comes last were then left out. When the page really changes before a second run, the results of the first run are kept.
- Fill: a dropdown that does not say whether it is open no longer takes the rows of another menu that is already open on the page.
- Scan: such a dropdown is closed once after its options were read, and not opened again. Before, a few of them could use up the time for reading options.
- Scan: a line break in an option of a closed menu is read as a space ("Full-time 40 hours", not "Full-time40 hours"), so the option can be filled.

### v0.5.52

For a report from careers-page.com (Manatal): the currency and pay period beside "Current Salary" and "Expected Salary" were listed as "993605 (1 of 2)" and taken for answered, and the salaries stayed empty.

- Scan: several boxes under one label are called what the page asks: "Current Salary: *", "Current Salary — Currency *", "Current Salary — Period *". They were called by a number from the code of the page, and the required mark was missing.
- Scan: a list that only shows its first row because nobody chose yet ("Barbados dollar", "Hourly") is no longer taken for answered. It gets a draft like any other question. A row counts as chosen when the page marks it, when it is not the first one, or when you or ApplyPilot chose it.
- Generate: amount, currency and period are filled together from one line of the Profile, without AI: "Current salary: 1200 USD/month", "Expected salary: 1500 USD/month". When the line lacks one of the three, or the form has no box for one of them, the AI is asked.
- Generate: the AI is told that such boxes are parts of one amount, that a salary stated in the Profile is confirmed, and not to convert it. The parts are asked in one request.
- Saved answers are used for such boxes only when all parts have one.

### v0.5.53

For two reports: on a Greenhouse form only the first 100 schools could be chosen, although the website finds more while typing; on a Webflow form (Cloud Employee) the box "Upload your CV" was called "Browser a file" and got no resume.

- Scan: a dropdown that shows only the first part of its list, and searches its server for what is typed, is recognised.
- Review: the card of such a dropdown is a box to type in. After two letters the website is searched, and what it finds is shown as buttons. A search chooses nothing on the website and closes the dropdown again.
- Generate: an answer that is not among the first options is kept with a note, no longer refused. The AI is told that the list goes on. Saved answers outside the first options are used again.
- Fill: such an answer is searched on the website, also without a short form at its end ("Angeles University Foundation (AUF)").
- Fill and search wait up to 15 seconds while the list says that it is loading (3 and 5 seconds before). "Finds nothing" is said only when the website says so.
- Scan: the button of an upload ("Browser a file", "Datei auswählen") is no longer taken for its question. The text above it is, so a CV box is known as one and gets the resume.
- "Where are you currently located?" is answered from the location in the Profile, without AI.
- A question with several choices, such as "What roles are you interested in?", is no longer called sensitive in its note.

### v0.5.54

For a report from Cloud Employee (Webflow with Choices.js): "What roles are you interested in?" was called filled, but the box on the website stayed empty. Only the hidden list behind the box was changed, and the box never looks at it.

- Fill: in lists for several choices drawn by Choices.js, Tom Select or Selectize, the choices are picked and removed in the visible box, as a person does it. Chosen and Select2 are told about the change, and then checked the same way.
- Fill: "Filled successfully" is said only when the visible box shows exactly the chosen answers. Otherwise the card names what is missing.
- Scan: what counts as chosen already is what the visible box shows, not the hidden list.
- Scan: such a question is listed once. With Tom Select and Select2 it was listed twice. With Choices.js up to version 10 it had no options.
- Fill: the answers keep their rows when a website changes the order of its list after a choice.
- Fill: a number that the website writes with its own spaces ("+63 917 123 4567") is no longer reported as "Check validation".
