# ApplyPilot AI

A Chrome side-panel extension (Manifest V3) that scans a job application form, drafts answers from your profile with an AI model, and fills the answers you approve. It never submits an application.

## Install
1. Open `chrome://extensions`, turn on Developer mode, click Load unpacked and choose this folder.
2. Click the toolbar icon to open the side panel.
3. In Settings enter an OpenAI-compatible chat completions endpoint (for example OpenRouter), a model, your API key and the data-sharing consent, then save. For the Job Finder also save a Tavily key.
4. In Profile enter your details as `Name: Value` lines, paste or upload your resume text, and optionally save a resume file and a cover letter file.

## Use
Open the application page, scan the form, generate answers, review and approve them, then fill. Submit on the website yourself. The Help tab in the panel explains every button.

## Notes
- No build step: plain JavaScript, loaded as is.
- API keys, profile and answers are stored in `chrome.storage.local` on this computer, not encrypted. Use a restricted key and a browser profile you trust.
- API calls are billed by your provider.
- Check every filled field before you submit, and do not use the extension on sites that prohibit automation.

## Files
- `panel.html`, `style.css`, `panel.js`: the side panel. `pageAgent` in `panel.js` is the code injected into the job page (`scanPage` reads the form, `fillPage` fills it).
- `search.js`, `joblinks.js`: Job Finder. `memory.js`: saved answers and facts. `background.js`: opens the panel.
- `CHANGELOG.md`: version history.

## Development
Tests live outside the extension in `../ApplyPilot-tests` (Node.js required):

```
cd ../ApplyPilot-tests
npm install
npm test            # offline regression tests
npm run test:live   # real public forms in local headless Chrome; never submits
npm run format      # reformat panel.js after editing
```
Commit Test