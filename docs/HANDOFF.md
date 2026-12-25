# 專案交接（nature-heuristics）

## 目標與使用情境
- **產品定位**：「自然演算法」（Nature Heuristics），沿用 `world-words` 極簡紙卡母版並換上自然礦物灰綠標本紙色（`#e7ece8` / `#f4f6f3` / `#2c4a3e`），收錄 **120 則**經查核的演化生物學、自然界低耗能策略與複雜系統法則（8 大領域各 15 則）。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部等寬編號（`001 / 120`）＋領域標籤＋極簡書籤按鈕；底部單手三鍵：「抽下一則」（整副洗牌不重複＋可開關木石輕響音效）、「Google 深挖 ↗」（每則獨立精準搜尋關鍵字開新分頁）、「分享這一則」（URL hash `#id` 鎖定該卡）；本機書籤與偏好收進「？」。

## 使用者已確認的偏好、專案例外及原因
- 首版由總控全權授權直接開工、驗收、本機提交、發布 GitHub Pages、投遞公開目錄佇列並收尾。
- 標記為 `v001 · Beta`（`version.js` 保持 `const RELEASE = 'v001';`，畫面版號旁低調顯示 `· Beta`）。
- 內文語系分工：120 則法則標題、正文與科學註記以 `zh-TW` 與 `en` 精編撰寫；其餘 16 語系完整翻譯操作按鈕、書籤管理、偏好設定、說明、分享／安裝與意見箱外殼，卡片內容優雅回退英文（已在 `？` 內誠實標註）。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，因此將「分享這一則」置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：標本紙卡主畫面、礦物灰綠 CSS Design Tokens、洗牌與書籤互動邏輯、快捷鍵與錯誤逃生條。
- `heuristics.js`：120 則真實可考條目（獨特 kebab-case `id`、中英標題、學名／機制名稱、領域、8 大分類標籤、1–2 句精煉現象與底層啟發、學界補充與迷思澄清註記、精準 Google 查詢詞）。
- `locales.js`：18 語系完整介面字典與 `matchLanguage` / `detectLanguage`。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：沿用 `webapp-kit` 標準手動／瀏覽器雙快取隔離、GoatCounter（`/nature-heuristics/`）與歷史版本按需載入架構。
- `localStorage`：單一鍵 `nature-heuristics:state:v1`（`schemaVersion: 1`），儲存 `{ schemaVersion, lang, sound, bilingual, deck, cursor, bookmarks }`，全包 `try/catch`。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生，內嵌 CSS、JS、`heuristics.js` 與 MIT `LICENSE`，保留 `#feedback` 與 `#otherApps` 兩個官方連結，零外部執行期 CDN。
- `tools/history.mjs` 嚴格限制 `localStorage.(getItem|setItem|removeItem)(` 直接呼叫並加入 CSP 沙盒。
- 授權與權利細節見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 開工查核（2026-12-25）：已讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit\AGENTS.md`、`webapp-kit\START.md`、`webapp-kit\docs\TASTE.md` 與母版 `world-words`。
- 適用項目已全數於首版一次納入（R034、R042 純文字 `by TaiOne` + 其他應用程式連結、統一意見許願箱連結、18 語系、`viewport-fit=cover` + `--top-gap`、零外部 CDN、穩定性底線）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- GitHub 公開目錄投遞箱：已透過 `node ../webapp-kit/tools/publish-app.mjs nature-heuristics --sync --queue` 排入投遞佇列（`directory_queue` `id: 51`，`status: pending`，`v001`，`https://peterkuo.github.io/nature-heuristics/`），待 `webApps` 專屬視窗執行 `flush` 合併公告。
- Local 清單（`catalog.local`）：待後續清單刷新時核對同步狀態。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs nature-heuristics --strict
node ../webapp-kit/tools/stability-smoke.mjs nature-heuristics
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/nature-heuristics`（公開，分支 `main`）
- Pages 來源：`main` 分支根目錄 `/`，`https_enforced: true`
- 正式網址：`https://peterkuo.github.io/nature-heuristics/`
- 首次發布提交：`e72b514acf4fe616fd9065e623f4dd005e5b9d5c`（`v001 · Beta`）
- GitHub Pages 部署：`pages build and deployment`（`51783287585`）**success**（build 5s / deploy 9s / report-build-status 3s）
- GitHub Actions 驗證：`Verify Web App`（`51783294454`）**success**（36s，含靜態與離線驗證、Playwright 桌機＋手機煙霧測試、以及雲端 `Post-deploy Pages smoke check`）

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-25）：
  - `node --test tools/verify.mjs`：**15/15 PASS**（含 120 則唯一性與欄位驗證、18 語系完整度、離線單檔一致性、SW 預快取、`preview.mjs` 放行清單、GoatCounter 隱私隔離、歷史封存拒絕連網／未授權檔、無孤兒互動控件）。
  - `node ../webapp-kit/tools/stability-lint.mjs nature-heuristics --strict`：**PASS（0 error, 0 warn）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs nature-heuristics`：**PASS（5/5 gates）**。
  - 無頭 Edge CDP 深度驗收：`#slime-mold-tokyo-rail` / `#yellowstone-wolves-rivers` / `#fibonacci-phyllotaxis` hash 直達、120 張整副洗牌不重複、書籤新增／列表跳轉／移除／復原、雙語切換、音效開關、`zh-TW`/`en`/`de`/`ar`（RTL）/`844×390` 橫向零溢位、主按鈕全 ≥ 44×44px、`file://offline.html` 零錯誤、桌機與手機截圖抽檢。
  - 繁體字形快篩：`heuristics.js` 與 `locales.js (zh-TW)` 誤混常見簡體字 0 筆。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面預填名稱、實體木石輕響音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 法則內容目前提供 `zh-TW` 與 `en`（其他 16 語系外殼完整，內容回退英文）。
- 轉正式版（移除 `Beta` 標記）前，依規範須先執行 5 角色黑盒假人驗貨（Persona QA）。
