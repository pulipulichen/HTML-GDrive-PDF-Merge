# HTML GDrive PDF Merge

[English](./README.md) | [繁體中文](./README_zh_tw.md)

HTML GDrive PDF Merge is a browser-based PDF merger designed for Google Slides workflows. It can fetch slide PDFs through a Google Apps Script (GAS) proxy and merge them with custom page-trimming rules.

## Demo

- [Live Demo](https://pulipulichen.github.io/HTML-GDrive-PDF-Merge/)
- [Public Google Drive Folder for Demo Slides](https://drive.google.com/drive/folders/17y7T0lHtHPQ-PTzyFacbtIWMIizZ6RTV?usp=sharing)

## Features

- Two working modes:
  - **URL Auto Merge (Experimental)**: convert Google Slides URLs to export URLs, download via GAS proxy, then merge in browser.
  - **Local PDF Merge (Recommended)**: select local PDF files and merge directly in browser.
- Auto-generated direct download links for each URL as a fallback when proxy download fails.
- Page-trimming rules per file position:
  - first PDF, middle PDFs, and last PDF can use different start/end rules.
  - start index is 0-based; end uses offset (for example, `-2`).
- Input persistence with localStorage:
  - output filename, GAS proxy URL, and URL list are remembered.
- If no saved URL list exists, default URLs are loaded from `url_list.txt`.
- PWA support with service worker and basic offline asset caching.

## How to Use (Quick Start)

- Choose a mode:
  - Use **URL Auto Merge (Experimental)** if you want to merge from links.
  - Use **Local PDF Merge (Recommended)** if you already have PDF files.
- In URL mode, paste Google Slides URLs (one per line), confirm your proxy URL, then click **Auto Download and Merge**.
- If URL mode fails, use the generated direct download links, download the PDFs manually, and switch to local mode.
- In local mode, drag and drop or select multiple PDFs, check the order, then click **Start Local Merge**.
- Adjust output filename and page-trimming rules as needed, then download the merged result.

## GAS Proxy Setup (`gas_proxy/gas_proxy.gs`)

1. Open [Google Apps Script](https://script.google.com/) and create a new project.
2. Copy the content from `gas_proxy/gas_proxy.gs` in this repository, then paste it into the script editor (replace default code).
3. Save the project, then run `dummyAuthorizationTrigger` once to grant required Drive access permissions.
4. Deploy the script as a **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the deployed Web App URL and paste it into the **GAS Proxy URL** field in this app.
   - URL format example: `https://script.google.com/macros/s/AKfyc.....ihB/exec`
6. Test with a publicly accessible Google Slides URL in URL mode.

If you update the script later, redeploy the Web App and use the new deployment URL if Google Apps Script generates one.

## Access Limitations

- In **URL Auto Merge (GAS proxy)** mode, only publicly accessible files can be exported.
- This tool does not manage sign-in authorization, so proxy-based access to private/restricted files is not supported.
- If access is denied, URL mode may fail. Use the generated direct download links, download files manually, then switch to **Local PDF Merge**.

## Tech Stack

- **Google Apps Script (GAS) Proxy**: fetches target PDF content and returns Base64 JSON payload for URL mode.
- **pdf-lib**: client-side PDF parsing and merging.
- **HTML5 + Vanilla JavaScript**: lightweight UI, mode switching, persistence, and merge workflow.
- **PWA (Service Worker + Web App Manifest)**: installable experience and basic caching.

## Repository

- [GitHub Repository](https://github.com/pulipulichen/HTML-GDrive-PDF-Merge.git)
