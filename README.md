# Bedtime Stories 睡前英文童書

給 6 歲以上兒童的**睡前英文繪本朗讀網站**：每頁一張插畫加 1～3 句簡單英文，可以聽朗讀、點單字看意思，並用貼紙、尋寶、小遊戲讓孩子主動記單字。

**線上使用：<https://bedtime-stories-6qhd.onrender.com>**（純靜態網站，手機可加入主畫面當 App 用）

> 🎡 更多作品都在 **[小丸童樂園](https://wanwanhsieh.github.io/xiaowantong-park/)**

![書架：分類、最新故事、貼紙簿／單字寶箱／遊戲區入口](docs/images/shelf.png)

## 規模

| 項目 | 數量 |
|---|---|
| 故事 | 收錄 180 篇（原創＋格林、安徒生、伊索、民間故事等經典改寫），每天解鎖 |
| 故事頁數 | 1,221 頁，每頁一張手寫 SVG 插畫 |
| 單字卡詞典 | 1,996 字（KK 音標＋中文＋注音） |
| 收集用小插圖 | 550 多張 |
| 開發期間 | 2026/10～，100 多個 commit |

## 功能

**閱讀與朗讀**

- 英文朗讀並**逐字高亮**，可調語速、暫停後從同一句接續、自動翻頁
- 英文／中文／英中／中英四種模式；中文附**注音**（台灣國小課本格式，直排在字右邊）
- 點任何單字：發音＋單字卡（KK 音標、中文、注音）
- 頁碼小圓點顯示每頁聽過英文／中文的狀態，可點了跳頁
- 首頁上方是可以轉動、點角色的立體小島，可切回平面
- 立體插圖（分批製作中，做好的故事會出現切換鈕）：可切換平面／立體，拖曳轉動、點角色有反應
- 晚安模式：整體調暗偏暖、關閉閃爍動畫

**讓孩子主動記單字**

- **暖身**：第一次打開故事，先認識 5 個重點單字，再做聽發音選意思的小測驗
- **單字尋寶**：故事裡的 5 個重點字會發亮，點到就收進寶箱，找齊貼紙變成閃亮金色
- **每日複習**：學過的字在第 1、3、7 天後各複習一次，累積連續天數
- **單字寶箱＋偵探等級**：依學會的單字數升級
- **貼紙簿**：每篇故事一張主角貼紙，聽完英文亮一半、再聽完中文變全彩
- **遊戲區**：看圖找東西（房間、戶外、故事場景）、翻牌配對、拼字、聽音選字；每個遊戲每天第一次玩完抽一張故事小插圖
- **列印練習卷**：描寫、連連看、填空、看圖寫單字四種題型，答案另起一頁（A4）

<p>
  <img src="docs/images/story.png" alt="閱讀頁：開始前的重點單字暖身" width="49%">
  <img src="docs/images/games.png" alt="遊戲區與小插圖收藏" width="49%">
</p>

## 技術重點

- **零依賴、零建置**：原生 JavaScript＋CSS，直接用瀏覽器開 `index.html` 就能跑；正式站用 Render 靜態網站，push 到 main 自動部署。
- **插畫全部用程式畫**：`art.js`、`art-people.js` 是可組合的 SVG 元件（角色、動物、場景、天空），1,221 頁插畫由這些元件拼出來，不用 AI 生圖、沒有圖片檔。
- **語音**：用瀏覽器內建的 `speechSynthesis` 朗讀，靠 `onboundary` 事件做逐字高亮；手機語音對不準時有「整句標亮」的保底模式。音效用 Web Audio 即時產生，沒有音檔。
- **中文注音與破音字**：`zhuyin-build.js` 用 pinyin-pro 產生注音，再依台灣國小標法處理「一、不」變調和破音字；`voice-check.js` 讓 Windows 中文語音回報它打算怎麼念，和注音比對，找出會念錯的字，再由 `say.js` 在朗讀前換成同音字。
- **每日自動上架**：故事預先寫好並標上 `release` 日期，到了當天（裝置當地日期）才出現在書架，不需要排程工作。
- **資料檢查**：`node check.js` 檢查故事 id 不重複、故事裡每個字都在詞典裡、每篇都有分類／貼紙／5 個重點字。
- **離線與安裝**：service worker 快取所有檔案，有 manifest 和圖示，可加入主畫面。
- **安全標頭**：`render.yaml` 設定 Content-Security-Policy（程式碼刻意不用 inline script）、X-Frame-Options、Referrer-Policy、Permissions-Policy 等。
- **隱私**：學習紀錄只存在裝置的 `localStorage`，不需註冊；書架下方的讀者人數只送匿名隨機編號，資料表開 RLS，只能透過資料庫函式寫入。

## 在電腦上執行

直接用瀏覽器開 `index.html`，或：

```bash
python -m http.server 8000
```

開啟 <http://localhost:8000>。網址加 `?preview=all` 可以提前看到還沒上架的故事。

開發用指令（需要 Node.js）：

```bash
npm install          # 只有 pinyin-pro，用來產生注音
node check.js        # 檢查故事與詞典
npm test             # app.js 主要功能的自動測試（Node 內建 node:test，不需安裝套件）
npm run zhuyin       # 改了中文後重新產生注音
node preview.js out.png luna-lost-star   # 用 Edge headless 把插畫截成圖檢查
```

## 檔案結構

| 檔案 | 用途 |
|---|---|
| `index.html`、`styles.css` | 頁面骨架與樣式 |
| `app.js` | 書架、翻頁、朗讀、逐字高亮、單字卡、暖身、尋寶、複習、遊戲 |
| `art.js`、`art-people.js` | SVG 插畫元件 |
| `art3d.js`、`scenes3d/`、`vendor/` | 立體插圖的角色與舞台、每篇故事的場景、精簡版 Three.js（首頁顯示後或切到立體才載入） |
| `stories*.js` | 故事資料（每頁英文、中文、插畫） |
| `dict*.js` | 單字卡詞典 |
| `categories.js`、`keywords.js`、`stickers.js`、`minis.js`、`scenes.js`、`home.js` | 分類、重點字、貼紙、小插圖、找東西的場景與物品 |
| `zhuyin.js`（產生檔）、`zhuyin-build.js`、`say.js`、`voice-check.js` | 注音產生、破音字朗讀修正 |
| `check.js`、`preview.js` | 資料檢查、插畫預覽截圖 |
| `stats.js` | 匿名讀者人數 |
| `sw.js`、`manifest.webmanifest`、`icons/` | 離線快取與加入主畫面 |
| `render.yaml` | Render 部署設定與安全標頭 |

## 已知限制

- 學習紀錄只存在目前這台裝置的瀏覽器，換裝置不會同步。
- 朗讀品質依裝置內建語音而定，部分線上語音不會觸發逐字高亮事件。
- 注音由程式產生，破音字已逐一檢查，但仍可能有誤。
- 故事文字由 AI 協助撰寫，經人工逐篇審閱。
