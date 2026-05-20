# Changelog

All notable changes to this project will be documented in this file.

## [0.0.1] - 2026-05-20

### Added

- Initialize changelog with the first release entry.
- Complete `index.html` as a full-featured Google Slides PDF merger with URL/local input modes, page-trimming rules, processing logs, and merged file download support.
- Add `url_list.txt` as an editable source of default shared Google Slides URLs.
- Add a GitHub Actions workflow for automated E2E testing via Docker Compose, including failure artifact uploads for Playwright reports and videos.
- Add `.jslintrc` with browser/module ES11 defaults, project globals (`PDFLib`, `self`, `caches`), and vendor script exclusions to standardize JSHint checks.
- Add project skill `.cursor/skills/readme-bilingual-sync/SKILL.md` to enforce bilingual README maintenance rules.
- Add `gas_proxy/gas_proxy.gs` as a Google Apps Script web-app proxy that fetches export files and returns Base64 JSON payloads for URL merge mode.

### Changed

- Update startup behavior to load URLs from `url_list.txt` when `pdfMerger_urls` is not present in localStorage.
- Change the default output filename to `merged_pdf_demo.pdf`.
- Replace remote `pdf-lib` CDN usage with a locally vendored `scripts/vendor/pdf-lib.min.js` and update service worker cache entries/version for offline-friendly loading.
- Refactor URL input bootstrap flow so persisted values are restored first, then fallback defaults are loaded asynchronously from `url_list.txt` only when needed.
- Increase Playwright test, navigation, action, and assertion timeouts to reduce flaky failures during slow page loads and long-running downloads.
- Update the E2E page-title assertion to match the current app title (`Google Slides PDF 合併器`).
- Revise both README files to focus on user-facing operations, clarify URL-mode access limitations for public files, and keep English/Traditional Chinese content synchronized.
- Add bidirectional language switch links in both `README.md` and `README_zh_tw.md`.
- Expand both README files with a dedicated GAS proxy setup section, including deployment steps, authorization flow, and script URL format example.
- Add the public Google Drive demo folder link to both README Demo sections for shared sample slide files.
- Refactor the app for bilingual i18n support (English and Traditional Chinese) with browser-language detection, user-selectable language switching, and persisted language preference in localStorage.
- Split translation resources into dedicated locale files under `scripts/modules/i18n/` (`en.js` and `zh-TW.js`) and keep `i18n.js` focused on runtime language orchestration.
- Localize dynamic runtime content across URL/local processing flows, logs, error messages, and metadata updates (`title`, `meta description`, and `html[lang]`) to stay consistent with selected language.
- Strengthen Playwright E2E coverage for i18n behavior, including initial localized rendering, manual language switch, and persistence after reload.
- Adjust Dockerized Playwright output handling to avoid report artifact path conflicts and keep test outputs stable in container runs.
