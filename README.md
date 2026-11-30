# Crown Album Astro

森林綠主題的個人相簿網站，使用 Astro 建構，支援相簿篩選、排序、分頁、燈箱檢視、影片與 PDF 媒體展示，以及本機點閱統計。

## 專案特色

- 沉浸式首頁與相簿總覽 UI（RWD）
- 多條件篩選：關鍵字、分類、年份
- 多種排序模式：最新優先、熱門優先
- 分頁瀏覽與每頁顯示筆數切換
- 相簿詳細頁與照片牆
- 燈箱檢視：
	- 支援圖片、影片、PDF
	- 支援鍵盤操作（Esc、左右方向鍵）
- 點閱統計儲存在 localStorage（相簿與照片分開記錄）
- 馬拉松相簿可由文字清單批次載入遠端媒體 URL

## 技術棧

- 框架：Astro 4
- 語言：JavaScript、HTML、CSS
- 媒體來源：Unsplash、Picsum、自有 CDN（img.crownchung.tw）
- 資料層：前端程式內建資料 + public 下文字清單

## 快速開始

### 環境需求

- Node.js >= 18.17.0
- npm（建議搭配 Node LTS）

### 安裝與啟動

```bash
npm install
npm run dev
```

啟動後預設網址：

- http://localhost:4321

### 建構與預覽

```bash
npm run build
npm run preview
```

## 常用指令

| 指令 | 說明 |
| :--- | :--- |
| npm run dev | 啟動本機開發伺服器 |
| npm run build | 建構正式版輸出到 dist |
| npm run preview | 本機預覽建構成果 |
| npm run astro -- --help | 顯示 Astro CLI 說明 |

## 功能說明

### 首頁與相簿列表

- 顯示相簿總數、照片總數、年份跨度
- 即時篩選與排序
- 分頁切換
- 無結果狀態提示與一鍵重設

### 相簿詳細頁

- 顯示封面、年份、分類、描述
- 顯示照片數、相簿點閱統計
- 顯示照片牆與標籤

### 燈箱檢視

- 開啟後鎖定背景捲動
- 支援上一張/下一張
- 支援 Esc 關閉
- 支援影片播放與 PDF 內嵌預覽

### 點閱統計

- 儲存位置：瀏覽器 localStorage
- Key：
	- memory_album_views_v1
	- memory_photo_views_v1
- 重新整理後會保留本機統計

## 媒體與資料來源

本專案同時採用兩種資料來源：

- 內建相簿資料：在 public/script.js 內的 rawAlbums 定義
- 檔案清單載入：
	- public/osaka-list.txt
	- public/kyoto-list.txt

程式會嘗試讀取上述清單；若讀取失敗，會自動套用備援圖片資料，確保頁面可正常展示。

## 專案結構

```text
.
├─ public/
│  ├─ kyoto-list.txt
│  ├─ list.html
│  ├─ osaka-list.txt
│  ├─ script.js
│  └─ style.css
├─ src/
│  ├─ assets/
│  ├─ components/
│  ├─ layouts/
│  │  └─ Layout.astro
│  └─ pages/
│     └─ index.astro
├─ astro.config.mjs
├─ package.json
└─ tsconfig.json
```

## 設計與互動重點

- 色彩以森林綠與淺米色為主軸
- 使用卡片式資訊層次，提升可讀性
- 針對桌機、平板、手機版型進行 RWD 佈局
- 使用 reveal 動畫與平滑滾動提升瀏覽體驗

## 部署建議

此專案為靜態網站，可部署到任一靜態託管平台：

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

標準流程：

1. 執行 npm run build
2. 上傳 dist 目錄到託管平台
3. 設定網域與快取策略（選用）

## 已知限制

- 點閱統計僅保存在使用者本機，不會跨裝置同步
- 外部媒體來源若失效，對應項目會顯示異常或改用備援
- 目前相簿資料以前端靜態資料為主，尚未串接後端 API

## 未來規劃

- 串接後端資料 API 與管理後台
- 新增登入與私密相簿權限
- 新增 EXIF 資訊顯示（拍攝器材、鏡頭、快門）
- 支援多語系切換
- 增加 Lighthouse 與前端測試流程

## 貢獻方式

1. Fork 本專案
2. 建立功能分支
3. 提交變更（建議採 Conventional Commits）
4. 發送 Pull Request

## 授權

尚未指定授權條款。若要對外開源，建議新增 LICENSE（例如 MIT）。

## 參考資源

- Astro 官方文件：https://docs.astro.build
- Conventional Commits：https://www.conventionalcommits.org
