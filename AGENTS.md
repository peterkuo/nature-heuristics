# `nature-heuristics` 專案規範

- 顯示名稱：繁體中文「自然演算法」、英文「Nature Heuristics」。
- 定位：【沿用 `world-words` 極簡紙卡母版，自然礦物灰綠紙色】收錄 1,000 則經查核的演化生物學、仿生工程、自然界低耗能策略與複雜系統法則（`zh-TW` / `en` 精編內容，外殼與說明支援 18 語系）。
- 當前版本：`v002 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v002';`，畫面版號旁低調顯示 `· Beta`；`v001` 已封存於 `history/v001.html`）。
- 嚴守 `../webapp-kit/docs/TASTE.md`：礦物灰綠標本紙卡質感（`#e7ece8` / `#f4f6f3` / `#2c4a3e`）、零廉價雞湯與說教、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、書籤、語言、音效、雙語顯示偏好）僅存本機 `localStorage`（鍵名 `nature-heuristics:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `feedback` 與 `otherApps` 官方連結白名單，Google 搜尋連結由 `app.js` 動態透過 `setAttribute('href', ...)` 設定，離線靜態頁零外部資源請求。
- 發布流程：透過 `../webapp-kit/tools/publish-app.mjs nature-heuristics --publish --auto-queue` 發布並投遞公開目錄佇列；建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。
