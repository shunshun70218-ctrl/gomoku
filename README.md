# ♟️ 秀朗 415 五子棋大對決 · Gomoku

15×15 經典五子棋，與 **打地鼠 v2** 同一群同學 + 老師同款風格。
支援**同機雙人**、**對電腦**、以及 **🆕 跨手機連線對戰**（Firebase 即時同步）。

**🎮 線上玩**：https://shunshun70218-ctrl.github.io/gomoku/
**📱 投影掃碼頁**：https://shunshun70218-ctrl.github.io/gomoku/qr.html
**💖 小美女合照**：https://shunshun70218-ctrl.github.io/gomoku/all.html

---

## 對戰模式

| 模式 | 說明 |
|------|------|
| 🤝 雙人對戰 | 同一台手機/電腦輪流下 |
| 🤖 對電腦（你執黑，先手） | 你黑棋先下，電腦執白 |
| 🤖 對電腦（你執白，後手） | 電腦先手執黑 |
| 📡 **連線對戰**（🆕） | 兩支手機透過房號連線、即時對下 |

## 🆕 連線對戰怎麼玩

1. 雙方都打開 https://shunshun70218-ctrl.github.io/gomoku/
2. 點上方「📡 連線對戰」
3. 輸入學號（同學就是 15~27，老師輸入 0）
4. **房主**：按「🏠 建立房間」，畫面會跳出 4 碼房號（例如 `4271`），把房號或邀請連結傳給對方
5. **對方**：在輸入框打房號，按「🚪 加入」
6. 兩邊棋盤即時同步，房主執黑先手
7. 結束後可按「🔄 再來一局」重開
8. 隨時可「🚪 離開房間」

> 邀請連結會自動帶 `?room=4271`，對方點連結 → 輸入學號 → 直接進房，免打房號。

## 啟動畫面（同打地鼠 v2 風格）

- 同一片藍天 + 太陽 + 雲 + 蝴蝶動畫
- 同樣 14 位人物（老師 face-01、學號 15~27 對應 face-02~face-14）
- 一進來就要輸入學號，下棋時 HUD 會顯示你的頭像 + 對手的頭像

## AI 引擎

採用 **1-ply heuristic** 啟發式評分：

對每個空點同時評估「自己下這裡」與「對手下這裡」會形成的線型價值，加權後挑最高分。線型評分：

| 線型 | 分數 |
|------|------|
| 五連 | 100,000（必勝直接拿） |
| 活四（兩端皆空） | 10,000 |
| 衝四（一端被封） | 1,000 |
| 活三 | 1,000 |
| 衝三 | 100 |
| 活二 | 100 |
| 衝二 | 10 |

候選只考慮已有棋子周圍 2 格內的空點。同分時隨機選一個，避免每次開局都下同一處。

## 連線對戰技術細節

- **後端**：Firebase Firestore（沿用 `whack-a-mole-v2-shun` 專案），collection 為 `gomoku_rooms`
- **同步機制**：每次落子寫一筆 `update`（更新整個 `moves` 陣列 + `turn` + `winner`），所有 client 用 `onSnapshot` 即時收聽
- **安全性**：Firestore Security Rules（見 `firestore.rules`）：
  - 任何人都可建房 / 加房 / 下棋（前端對戰小遊戲，沒有帳號系統）
  - 不可修改房主 ID、初始欄位、`createdAt`
  - `moves` 陣列只能變長或清空（重開新局），不能亂改
- **離開行為**：房主關閉分頁/按離開房間 → 自動刪除 Firestore 房間文件

## 部署 Firestore Rules

```bash
cd gomoku
firebase deploy --only firestore:rules
```

（`.firebaserc` 已預設指向 `whack-a-mole-v2-shun` 專案。）

## 怎麼本機開發

```bash
cd gomoku
python3 -m http.server 8000
# 開 http://localhost:8000
```

要測連線對戰，需要兩個瀏覽器（或 incognito + 一般視窗）才能模擬兩個人。

## 檔案結構

```
gomoku/
├── index.html              # 遊戲主程式（含連線對戰）
├── all.html                # 小美女合照
├── qr.html / qr.png        # 投影掃碼頁
├── students.js             # 學號 → 頭像對應
├── firebase-config.js      # Firebase Web SDK 設定
├── firebase.json           # Firebase CLI 設定
├── firestore.rules         # Firestore 安全規則
├── firestore.indexes.json  # Firestore 索引（目前空）
├── .firebaserc             # Firebase 專案 alias
├── face-01.jpg ~ face-14.jpg  # 14 位人物頭像
├── face-default.svg        # 找不到學號時的預設頭像
└── README.md
```

---

Made with [Claude Code](https://claude.com/claude-code) × GitHub Pages
