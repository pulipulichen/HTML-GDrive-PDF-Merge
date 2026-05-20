# HTML GDrive PDF Merge

[English](./README.md) | [繁體中文](./README_zh_tw.md)

HTML GDrive PDF Merge 是一個以瀏覽器為核心的 PDF 合併工具，主要用於 Google Slides 工作流程。它可透過 Google Apps Script (GAS) Proxy 下載投影片 PDF，再依規則於前端完成合併。

## Demo

- [線上展示](https://pulipulichen.github.io/HTML-GDrive-PDF-Merge/)
- [Demo 用公開 Google Drive 資料夾（示範投影片）](https://drive.google.com/drive/folders/17y7T0lHtHPQ-PTzyFacbtIWMIizZ6RTV?usp=sharing)

## 主要功能

- 兩種工作模式：
  - **網址自動合併（實驗性）**：將 Google Slides 網址轉為匯出 PDF 網址，透過 GAS Proxy 下載後在瀏覽器合併。
  - **本地檔案合併（推薦）**：直接選取本地 PDF 檔，於瀏覽器端完成合併。
- 為每個輸入網址自動產生「直接下載 PDF」連結，當 Proxy 下載失敗時可手動下載後改用本地模式。
- 依檔案位置套用不同頁面裁切規則：
  - 第一份、中間份、最後一份可設定不同起訖規則。
  - 起始頁為 0-based；結尾採偏移值（例如 `-2`）。
- 使用 localStorage 保存輸入：
  - 輸出檔名、GAS Proxy 網址、網址清單。
- 若沒有既有網址清單，會自動從 `url_list.txt` 載入預設網址。
- 具備 PWA 能力（Service Worker + Manifest）與基本離線快取。

## 使用方式（快速上手）

- 選擇工作模式：
  - 想直接輸入連結就用「網址自動合併（實驗性）」。
  - 已經有 PDF 檔就用「本地檔案合併（推薦）」。
- 在網址模式下，將多個 Google Slides 網址一行一個貼上，確認 Proxy 網址後按下「自動下載並合併」。
- 若網址模式失敗，可使用頁面提供的直接下載連結，手動下載 PDF 後切換到本地模式合併。
- 在本地模式下，拖曳或選取多個 PDF，確認順序後按「開始合併本地檔案」。
- 依需求調整輸出檔名與頁面裁切規則，完成後下載合併結果。

## GAS Proxy 設定（`gas_proxy/gas_proxy.gs`）

1. 開啟 [Google Apps Script](https://script.google.com/)，建立新專案。
2. 將本專案的 `gas_proxy/gas_proxy.gs` 內容完整複製，貼到 Script Editor（覆蓋預設程式碼）。
3. 儲存專案後，先執行一次 `dummyAuthorizationTrigger`，完成所需的 Drive 權限授權。
4. 將腳本部署為 **Web App**：
   - Execute as：**Me**
   - Who has access：**Anyone**
5. 複製部署後的 Web App URL，貼到本工具介面的 **GAS Proxy URL** 欄位。
   - URL 格式範例：`https://script.google.com/macros/s/AKfyc.....ihB/exec`
6. 回到網址模式，使用可公開存取的 Google Slides 連結進行測試。

若後續更新腳本內容，請重新部署 Web App；若系統產生新的部署網址，記得同步更新前端設定。

## 存取權限限制

- 在「網址自動合併（GAS Proxy）」模式下，只能匯出「公開授權可存取」的檔案。
- 本工具本身不代管登入授權，因此無法透過 Proxy 存取私人或受限權限檔案。
- 若檔案權限不足，網址模式可能失敗；可改用頁面提供的直接下載連結手動下載，再切換到「本地檔案合併」。

## 技術架構

- **Google Apps Script (GAS) Proxy**：在網址模式中抓取目標 PDF，並以 Base64 JSON 回傳給前端。
- **pdf-lib**：在前端執行 PDF 解析與合併。
- **HTML5 + Vanilla JavaScript**：建構輕量介面、模式切換、狀態保存與合併流程。
- **PWA（Service Worker + Web App Manifest）**：提供可安裝體驗與基本快取能力。

## 專案連結

- [GitHub Repository](https://github.com/pulipulichen/HTML-GDrive-PDF-Merge.git)
