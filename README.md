# ChatGPT Helper

[![Author](https://img.shields.io/badge/Author-Daniel_Rudaev-000000?style=flat)](https://github.com/daniel-rudaev)
[![Studio](https://img.shields.io/badge/Studio-D1DX-000000?style=flat)](https://d1dx.com)
[![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4?style=flat&logo=googlechrome&logoColor=white)](https://github.com/D1DX/chatgpt-helper)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat)](./LICENSE)

Chrome extension for exporting ChatGPT conversations and memories. Export in 6 formats with filters, attachments, and adaptive rate limiting.

## What It Does

| Action | Description |
| ------ | ----------- |
| **Export Conversations** | Download conversations as JSON, Markdown, JSONL, HTML, CSV, or plain text |
| **Retry IDs** | Re-fetch specific conversation IDs (useful for failed items from a prior run) |
| **Attachments** | Read an existing export JSON and download only the attachments it references as ZIP volumes (~100 MB each) + a metadata zip with `conversations.json` and `attachments-index.json` |
| **Export Memories** | Download all ChatGPT memories as JSON, Markdown, or plain text |

## How It Works

1. Authenticates using your active ChatGPT browser session
2. Calls ChatGPT's internal API to list and fetch conversations or memories
3. Applies your filters client-side
4. No data leaves your browser. No external servers. No telemetry.

## Install

```
git clone https://github.com/D1DX/chatgpt-helper.git
```

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select the cloned folder
4. The extension icon appears in your toolbar

## Use

1. Open [chatgpt.com](https://chatgpt.com) and log in
2. Click the extension icon
3. Choose a tab: **Export** (conversations) or **Memories**
4. Set filters/format and click the action button

### Long exports

For large accounts (1000+ conversations), the export can take hours due to API rate limits. To run overnight:

1. Run `caffeinate -d -i -s` in Terminal (prevents Mac sleep)
2. Leave Chrome open with the chatgpt.com tab visible (not minimized)
3. Start the export and close the popup — it runs in the background
4. Reopen the popup anytime to check progress or cancel

## Export Formats

| Format | Extension | Best for |
| ------ | --------- | -------- |
| JSON | `.json` | Full backup, programmatic use, attachments |
| Markdown | `.md` | Reading, AI context windows, RAG |
| JSONL | `.jsonl` | Fine-tuning, embeddings, batch processing |
| HTML | `.html` | Browsable archive, sharing |
| CSV | `.csv` | Spreadsheet analysis |
| Plain text | `.txt` | Grep-friendly, simplest |

Memories export supports JSON, Markdown, and plain text.

## Filters

| Filter | Scope | Notes |
| ------ | ----- | ----- |
| Project | Conversations | Select a ChatGPT project or inbox |
| Source | Conversations | Active, archived, or both |
| Date range | Conversations | UK calendar days; select conversations overlapping the period by creation and last update; retain whole trees |
| Keyword | Conversations | Matches conversation title |
| Limit | Conversations | Cap the number of conversations processed |
| Attachments | JSON export only | Include uploaded files and generated images |

## Permissions

| Permission | Why |
| ---------- | --- |
| `activeTab` | Access the current ChatGPT tab |
| `scripting` | Inject the extension logic into the page |
| `host_permissions: chatgpt.com` | Make API calls to ChatGPT's backend |

No other permissions. No background processes. No data collection.

## Privacy

All processing happens locally in your browser. Conversations are never sent to any external server. Authentication uses your existing ChatGPT session. No analytics, tracking, or telemetry.

## Disclaimer

This extension is not affiliated with, endorsed by, or associated with OpenAI. It uses ChatGPT's internal web API, which is undocumented and may change without notice. Use at your own risk. The authors are not responsible for any consequences of using this tool, including but not limited to account restrictions or data loss. Always comply with OpenAI's Terms of Service.

## License

MIT License — Copyright (c) 2026 Daniel Rudaev @ D1DX

## LogTools26 export workflow

Use Fresh, select a project and UK date range, export all, and choose JSON with attachments disabled. Retain conversations.json and run-manifest.json together in `C:\Proj\MentatLogToolsData\{yyyy}\{yyyy-MM}\ChatGPTBrowser\{project}\{run-folder}`. The browser controls downloads; move the run folder manually. The manifest records filters, project label/ID, listing counts, actual message-date coverage, missing conversation IDs and errors. Successful fetches prove only completion of the selected plan, not completeness of account history. Project endpoint archive coverage is unverified. Threads may contain messages outside the requested dates; import by individual timestamps. Repeated overlapping exports should be deduplicated by the importer. Start a fresh run after upgrading rather than resuming a legacy date-selection checkpoint.

## 4.0.3 project batches

Fresh exports now use an explicit checkbox selection of projects and optional Inbox. Select all selects the currently discovered projects plus Inbox. Date range and selected IDs are restored after a run. Fresh batch exports use conversations-only JSON; By IDs and From file retain the previous formats and attachment workflows. Limits apply per project. Archived-only is supported for Inbox; archive coverage of project endpoints remains unverified.

Projects are handled sequentially, with numbered project subfolders inside a batch run folder. JSON volumes target 64 MiB and retain complete trees (one oversized conversation may exceed the target). Each project has a manifest and the batch has a final manifest. Download confirmation uses the browser downloads permission; failure retains the active project checkpoint for Resume. Discovery failures are recorded and processing continues; conversation fetch failures produce a partial project export. Pause/Resume retains completed project results. Retry failed projects by selecting them in a new run. Move the numbered project folders to the appropriate permanent data location manually. The batch manifest is a run-level inventory, not a conversation file. Browser download confirmation and large real exports need live testing.
