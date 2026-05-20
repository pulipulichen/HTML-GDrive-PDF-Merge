# HTML GDrive PDF Merge

English | [繁體中文](./README_zh_tw.md)

HTML GDrive PDF Merge is a browser-based PDF merger designed for Google Slides workflows. It can fetch slide PDFs through a Google Apps Script (GAS) proxy and merge them with custom page-trimming rules.

## Demo

- [Live Demo](https://pulipulichen.github.io/HTML-GDrive-PDF-Merge/)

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

## Current Flow (Important)

- This project currently **does not directly call Google Drive API** from the frontend.
- The project itself **does not implement a Google OAuth authorization flow**.
- In URL mode, the app calls your GAS proxy endpoint with `?url=<slides_export_pdf_url>`.
- The proxy is expected to return JSON like:
  - `success: true|false`
  - `base64: "<pdf base64 data>"`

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
