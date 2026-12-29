# 專案交接（nature-heuristics）

## 目標與使用情境
- **產品定位**：「自然演算法」（Nature Heuristics），沿用 `world-words` 極簡紙卡母版並換上自然礦物灰綠標本紙色（`#e7ece8` / `#f4f6f3` / `#2c4a3e`），收錄 **1,000 則**經查核的演化生物學、仿生工程、群體智慧、生態策略、韌性與複雜系統法則（保留首版 120 則原 ID 與順序，再擴充 880 則至 1,000 則：`networks` 126、`geometry` 125、`energy` 125、`collective` 125、`ecology` 125、`evolution` 124、`resilience` 125、`physics` 125）。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部 4 位數等寬編號（`0001 / 1000`，`flex-shrink: 0` 防擠壓換行）＋領域標籤＋極簡書籤按鈕；底部單手三鍵：「抽下一則」（整副洗牌不重複＋可開關木石輕響音效）、「Google 深挖 ↗」（每則獨立精準搜尋關鍵字開新分頁）、「分享這一則」（URL hash `#id` 鎖定該卡）；本機書籤與偏好收進「？」。

## 使用者已確認的偏好、專案例外及原因
- 首版由總控全權授權直接開工、驗收、本機提交、發布 GitHub Pages、投遞公開目錄佇列並收尾。
- 當前版本標記為 `v003 · Beta`（`version.js` 保持 `const RELEASE = 'v003';`，畫面版號旁低調顯示 `· Beta`；`v001` 封存於 `history/v001.html` 供歷史版本查閱）。
- 內文語系分工：1,000 則法則標題、正文與科學註記以 `zh-TW` 與 `en` 精編撰寫；其餘 16 語系完整翻譯操作按鈕、書籤管理、偏好設定、說明、分享／安裝與意見箱外殼，卡片內容優雅回退英文（已在 `？` 內誠實標註）。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，因此將「分享這一則」置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：標本紙卡主畫面、礦物灰綠 CSS Design Tokens、洗牌與書籤互動邏輯、快捷鍵與錯誤逃生條。
- `heuristics.js`：1,000 則真實可考條目（保留既有 120 則原 ID 與順序，往後追加 880 則；獨特 kebab-case `id`、中英標題、學名／機制名稱、領域、8 大分類標籤、1–2 句精煉現象與底層啟發、學界補充與迷思澄清註記、精準 Google 查詢詞）。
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
- GitHub 公開目錄投遞箱：`v001` 曾以 `id: 51` 排入佇列；`v002` 將透過 `node ../webapp-kit/tools/publish-app.mjs nature-heuristics --publish --auto-queue` 更新投遞佇列（待 `webApps` 專屬視窗 `flush` 合併公告）。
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
- 歷史封存：`history/v001.html`（封存自 `d59edfb8568d0ce40d56a42e8fdfe3214626f3c2`，已登記 `history/index.json`）
- 本輪發布：`v003 · Beta`（依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕，詳見最新 `git log -1`）

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-26，v003 · Beta — Wave4B-CardDeck）：
  - **依 `docs/REVIEW.md` Top 3 修繕**：
    1. **上一張歷史堆疊與防誤跳**：`app.js` 新增 20 步 `historyStack`、支援 `←` / `P` 與 `#cardIndex` 左側低調回看鈕 `#prevBtn`；透過 `#id` 分享連結進站時不再覆寫使用者原本牌堆 `state.cursor`，按下一則可無縫續接原進度。
    2. **v002 長標題清洗與錯置 ID 修正**：將 `heuristics.js` 全部 426 筆超過 16 字的 `title.zh` 收斂為 6–16 字標本名牌（0 問號、0 重複、順修「適度幹擾」→「適度干擾」）；修正 `ant-solar-polar-rain-drop` → `mosquito-raindrop-momentum`（並在 `app.js` 保留 `ID_ALIASES` 兼容舊 hash 與書籤）；同步更新 `docs/RIGHTS.md`（120→1,000 則）與 `tools/verify.mjs` 長度防迴歸斷言。
    3. **桌機複製分享文案升級與視覺微調**：`shareCurrentCard()` 剪貼簿回退改輸出完整「標題（學名）＋正文＋`#id` 連結」，同步更新 18 語系 `prevCard` / `copied` / `guideShortcuts`；`#cardTag` 移除假按鈕膠囊框改為靜態標本分類標記，`.bookmark-jump strong` 單行省略不撐爆，`#toast` 補上 `popover="manual"`（R098）。
  - 單檔離線版：`node tools/offline.mjs` 重建 `offline.html` 同步至 `v003`。
  - `node --test tools/verify.mjs`：**15/15 PASS**（283ms）。
  - `node ../webapp-kit/tools/stability-lint.mjs nature-heuristics --strict`：**PASS（0 error, 0 warn）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs nature-heuristics`：**PASS（5/5 gates）**。
- 自動化測試（2026-12-25，v002 · Beta）：
  - 語料品質稽核：保留首版 120 則原 ID 與順序，追加 880 則至 **1,000 則**（`networks` 126、`geometry` 125、`energy` 125、`collective` 125、`ecology` 125、`evolution` 124、`resilience` 125、`physics` 125）；0 筆重複 ID、0 筆重複中英標題、0 筆重複中英主文、0 筆禁用關鍵字、0 筆誤混常見簡體字。
  - `node --test tools/verify.mjs`：**15/15 PASS**（294ms，含 1,000 則唯一性／欄位／首尾原 ID 鎖定驗證、18 語系完整度、離線單檔一致性、SW 預快取、`preview.mjs` 放行清單、歷史封存檢驗、無孤兒互動控件）。
  - `node ../webapp-kit/tools/stability-lint.mjs nature-heuristics --strict`：**PASS（0 error, 0 warn）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs nature-heuristics`：**PASS（5/5 gates）**。
  - 無頭 Edge CDP 專項驗收：`1280×800`、`390×844`、`844×390` 下 `0042 / 1000` 與 `1000 / 1000` 均為 `90.16px`（零寬度抖動、單行無換行、零水平溢位）；`v001`（120 張）`localStorage` 升級自動遷移至 1,000 張並保留書籤／語言／音效偏好；`#yellowstone-wolves-rivers`／`#praying-mantis-3d-stereo-vision`／`#water-strider-marangoni-gap` hash 直達；`de`／`ar`（RTL）／`bn`（`১,০০০`）零溢位；1,000 則洗牌唯一且耗時 `0.30ms`；`file://offline.html` 顯示 `v002 · Beta` 與 `0001 / 1000` 零錯誤。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面預填名稱、實體木石輕響音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 法則內容目前提供 `zh-TW` 與 `en`（其他 16 語系外殼完整，內容回退英文）。
- 轉正式版（移除 `Beta` 標記）前，依規範須先執行 5 角色黑盒假人驗貨（Persona QA）。

- 2026-12-27 (v004): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v005 回歸檢查

讓窄螢幕的長標題、工具列及操作文字可換行，避免英文字型較寬時水平溢位。
