# Bedtime Stories 睡前英文童書

## 用途與對象
- 給 6 歲以上兒童的睡前英文繪本朗讀網頁，家長陪讀或孩子自己聽。
- 每頁一張插畫 + 1~3 句簡單英文，可切換中文翻譯。

## 技術決定
- 純靜態網頁，不用任何套件或建置工具，直接用瀏覽器開 `index.html`。
- 插畫：手寫 SVG（`art.js` 的角色/場景函式組合），不用 AI 生圖，不花錢。
- 朗讀：瀏覽器內建 `speechSynthesis`，逐字高亮靠 `onboundary`（部分線上語音不觸發，屬正常）。

## 檔案
- `index.html` 頁面骨架
- `styles.css` 樣式（夜晚暖色調）
- `art.js` SVG 插畫元件（fox、owl、star、scene…）
- `art-people.js` 人物（person：小紅帽、公主、美人魚…可用參數組合）、經典故事的動物與場景（wolf、pig、lion、castle、candyHouse、cottage…）
- `stories.js` 故事資料：每頁 `en`、`zh`、`art`；`stories-a~d.js` 原創故事、`stories-e~g.js` 經典故事（`STORIES.push(...)`）
- `categories.js` 書架分類（使用者要求所有故事都要分類）：原創故事在這裡依 id 指定；新故事在資料裡寫 `category`。`check.js` 會檢查每本都有分類
- `dict.js` 單字卡詞典：`小寫原形字: [KK音標, 中文意思]`（音標用台灣學校的 KK）；`dict-a~d.js` 各批故事補的字（`Object.assign(DICT, ...)`）
- `zhuyin.js`（產生檔，勿手改）：故事中文和單字卡中文意思的注音。改了任何中文（zh / zhTitle / dict 的意思）就要 `npm run zhuyin` 重產；只檢查單字卡破音字用 `node zhuyin-build.js --review-dict`
  - `zhuyin-build.js` 用 pinyin-pro（devDependency，只在本機用）轉注音；破音字錯了改檔內 `TW`（單字預設讀音）或 `FIX`（詞語）
  - 新增故事後先 `node zhuyin-build.js --review` 列出所有破音字逐一檢查；注音採台灣國小課本標法：一、不 標實際變調（一個 ㄧˊ˙ㄍㄜ、一天 ㄧˋ、不要 ㄅㄨˊ），由 zhuyin-build.js 的 sandhi() 處理；量詞「個」標輕聲（使用者確認）
  - 顯示方式：注音直排在字右邊、聲調在旁邊中間、輕聲點在上（使用者指定的課本格式，不要改成橫排或放在字上方）
- `say.js`：中文語音會唸錯的破音字（露→ㄌㄡˋ 等），朗讀前依注音換成同音字（`SAY_ZH`，逐字）；只在某個詞會唸錯的用 `SAY_ZH_WORDS`（整詞，例如 好吃）。只影響聲音，畫面不變
  - `node voice-check.js`（Windows）：讓 Windows 台灣中文語音 Hanhan 回報它打算怎麼唸，跟 zhuyin.js 比對，列出唸錯的字；把錯的加進 `SAY_ZH`
  - 改了中文或注音後都要跑一次；剩下的關係/什麼/熄/滴答 是可接受的口語差異
- `check.js`：`node check.js` 檢查故事 id 不重複、每個字都在詞典、沒有彎引號
- `preview.js`：`node preview.js out.png <story-id|parts>` 用 Edge headless 把插畫截成一張圖檢查
- `app.js` 書架、翻頁、朗讀、逐字高亮、點字發音＋單字卡
- `manifest.webmanifest`、`icons/`、`sw.js` 手機「加入主畫面」用（圖示＋離線快取，做法同多益單字 App）
  - 新增檔案要加進 `sw.js` 的 `ASSETS`；改了內容要把 `CACHE` 版本號 +1，並更新 `index.html` 設定裡的「版本」文字（使用者靠它確認拿到新版）
  - 圖示原圖 `icons/icon.svg`，PNG 是用 Edge headless 截 512 再縮成 192/180
- `build.js` 打包成單一檔 `bedtime-stories.html`（發布用）：`node build.js`

## 插畫風格（使用者要求）
- 背景依故事情節設計，不要每篇都是夜空：`scene(content, { sky })` 可選 day / dusk / night / indoor / underwater / snow（`node preview.js out.png skies` 可看樣子）
- 白天用亮色：`ground(y, C.grassDay)`、`tree(x, y, s, C.treeDay)`；只有故事真的發生在晚上才用 night
- 故事結尾不一定要睡覺或晚安，照故事自然的結局收尾
- 改了插畫後，除了 `preview.js` 總覽圖，也要在網站閱讀頁實際截圖確認（3.4 版曾因漸層 id 重複，封面正常但故事頁天空變透明成夜色）。SVG 裡的 id 每張圖都要不同

## 每日新故事（使用者選的方案：一次寫好一批、每天自動解鎖，不每天花 token）
- 故事加 `release: 'YYYY-MM-DD'`，到那天（裝置當地日期）才出現在書架；最近 7 天上架的會出現在書架最上面的「最新故事」，3 天內的有 NEW 標籤
- 網址加 `?preview=all` 可以提前看到還沒上架的故事（檢查用）
- 網址加 `?debug=1` 會在畫面下方列出語音回報的時間與位置，用來診斷手機上跟讀對不上；⚙「標亮：整句」是對不準時的保底方案
- 一批 7 篇，用 `stories-h.js` 這類新檔；快用完時再寫下一批（每批寫完照流程檢查，push 前問使用者）

## 新增故事
在 `stories.js` 的 `STORIES` 陣列加一筆；插畫優先重用 `art.js` 元件。
故事裡出現的新單字都要補進 `dict.js`（含過去式、複數等變化形）。
同一個字在某篇故事裡意思不一樣時（例如〈灰姑娘〉的 ball 是舞會、〈狼與七隻小羊〉的 kids 是小羊），在那篇故事加 `senses: { ball: '舞會' }`，單字卡和暖身練習會用這個意思，改完要 `npm run zhuyin`。
每個新故事都要在 `stickers.js` 加一張貼紙（主角＋中文名稱），`node check.js` 會檢查漏掉的。
每個新故事也要在 `keywords.js` 挑 5 個重點單字（故事裡實際出現的字形、要在 DICT 裡，挑對理解故事最重要的名詞/動詞/形容詞，不挑人名），`node check.js` 會檢查。

## 重點單字暖身（使用者要求）
- 第一次打開某個故事，先跳出暖身：5 張字卡（單字、KK、中文含注音、發音、故事裡的例句）→ 聽發音選意思的三選一小測驗 → 「開始聽故事」直接開始朗讀
- 可以按「跳過，直接聽故事」；練過的故事（localStorage `warmed`）下次不再自動跳出，閱讀頁上方 Aa 按鈕可以重練
- 測驗選項不顯示詞性備註（例如「（jump 的過去式）」），字卡上才顯示

## 單字尋寶（使用者要求，讓孩子主動記單字）
- 故事英文裡的 5 個重點字會發亮，點到就收進寶箱（閱讀頁圖下方「💎 寶物 n / 5」，點它可看已找到的字），找齊跳出「5 個寶物都找到了！」
- 找到時「叮」一聲（Web Audio 現場產生，不用音效檔），寶石從單字飛進寶箱；找齊時播一小段音樂
- 朗讀中點寶物只收集、不打斷朗讀；沒在朗讀時點，照常顯示單字卡
- 每次打開故事重新開始，可以重玩；只顯示英文的模式才有（「中文」模式隱藏）
- 找齊 5 個寶物 → 那篇的貼紙變「閃亮金色」（localStorage `shiny`）：金底、發光外框、閃爍星芒，疊在原本的英文/中文聽完狀態上；貼紙簿標題顯示「閃亮 n」

## 每日複習（間隔複習）
- 暖身做完、或尋寶找到的字算「學過」（localStorage `learned`：{ 字: { story, stage, due } }），第 1、3、7 天後各複習一次，三次都第一次答對就算記住
- 書架上方「📅 今日複習：n 個單字」，一天最多 5 題；題型輪流：聽發音選中文、看中文選英文；每題顯示該字所屬故事的主角貼紙和故事名（沒有逐字配圖，太花額度）
- 答錯的字隔天再出現；每天複習完累積「🔥 連續 n 天」（`streak`），中斷一天就重來

## 單字寶箱＋偵探等級（使用者要求）
- 書架「💎 單字寶箱」按鈕 → `#words` 頁：列出 `learned` 裡所有單字（依故事分組、點了會念），複習 3 次答對的加 ⭐。
- 偵探等級依寶箱單字數：`LEVELS`（app.js）0 見習偵探、5 單字小偵探、15 單字偵探、30 大偵探、60 名偵探、100 單字王；升級時跳出 `#level-pop` 並播放樂曲。
- 不另外存資料，全部從 `learned` 算，所以改版不會讓等級消失。

## 看圖找東西（使用者要求：看一張房間圖，在圖裡找東西）
- 原本做成「去真實家裡找」，使用者覺得無聊，她要的是「一張圖讓小孩找物件」，已改掉。
- 書架「🔍 今日找找看：臥室」卡 → `#home-task` 視窗：上方念「Find the sock!」＋中文，孩子在房間圖裡點；找對叮一聲並收進寶箱，點錯會念出點到的東西。一輪 5 樣。
- 房間在 `scenes.js` 的 `ROOMS`（臥室、廚房、浴室、客廳，每天輪一間，可以換房間再玩）：`svg` 是 400×300 的背景，`big` 是畫在背景裡可點的家具（`<g data-w>`），`items` 是用表情符號擺進 `slots` 的小東西（每輪打散），`fixed` 是固定位置的。
- 單字和中文、圖示在 `home.js` 的 `HOME_WORDS`；找到的字用 `learnWord(w, HOME_STORY)` 進寶箱〈看圖找到的〉和每日複習。完成紀錄存 `homeDone`，玩過的天數 `homeDays`（3／7／30 天徽章）。
- slots 之間至少隔 50、位置要在 x 30～370、y 30～270 內，否則表情符號會重疊或被裁掉。新增東西後跑 `npm run zhuyin` 和 `node check.js`。
- 除了 4 個房間，還有戶外地點（農場、森林、海邊、公園）和**故事場景**（使用者要求：場景要跟學到的單字搭配）。戶外和故事場景裡的東西都只用故事裡出現過的字。
- 故事場景：`ROOMS` 裡有 `story`、`page`（用該故事第幾頁的插圖當背景），聽過該故事才解鎖；故事結尾卡有「🔍 去〈故事〉裡找找看」。插圖裡已經畫出來的東西不要放進 items（點畫的部分沒有反應）。
- 每天的地點固定一整天（`homeDone.pick`）：優先最近聽完的故事（`recent`），否則輪流。出題優先已學過、複習階段最低的字。
- **之後新增故事時，可以順便加它的故事場景**（挑一頁空間多的插圖，放 5～10 個故事裡的東西，在瀏覽器看過不重疊）。
- 注意：HTML id 不能重複（閱讀頁返回鍵已經叫 `home`）。

## 貼紙簿（使用者要求的收集活動）
- 每個故事一張主角貼紙：每一頁都用英文聽完 → 亮一半；中文也聽完 → 全彩＋星星（「英中」「中英」模式一次算兩種）。要真的播放朗讀聽完那一頁才算，手動翻頁不算
- 紀錄只存在裝置瀏覽器（localStorage `heard`），不用登入，換裝置不會同步
- 紀錄用故事 `id` 對應：已上架故事的 id 不能改名，頁數也不要減少，不然孩子收集的貼紙會不見
- 書架上方「我的貼紙簿 n / N」按鈕，網址 `#stickers`；依書架分類排列，還沒聽的是剪影＋「？？？」；每日解鎖的新故事自動多一格（只列已上架的）
- 徽章：集滿 5/10/20/30/50 張（`STICKER_BADGES`），以及某分類全收集
- 貼紙畫在任何位置都可以，畫面會自動裁切置中；畫完用 `?preview=all#stickers` 檢查（可在 console 把 `heard` 設成全部聽完再 `renderStickers()`）

## 發布
- 正式網址：https://bedtime-stories-6qhd.onrender.com （Render Static Site，Blueprint `render.yaml`；push 到 GitHub `WanWanHsieh/bedtime-stories` main 就自動部署，push 前先問使用者）
- 舊的 claude.ai 預覽版：https://claude.ai/artifact/AEGNnaJBFqCngwtMBD82Gj（上方有 claude.ai 工具列拿不掉，使用者不想要；要更新它才需 `node build.js` 再發布 `bedtime-stories.html`）
- 網址錨點只能用簡單字（`#luna-lost-star`），不能用 `#story/...`。

## 怎樣算完成
- 書架可選書；翻頁、朗讀、暫停、語速、自動翻頁、點單字發音、中文切換都正常。
- 手機直式與桌機都好讀，無水平捲動。

## 讀者人數（書架下方「目前 N 人在看故事 · 累積 M 位小讀者」）
- 共用 K線研究室的 Supabase 專案（免費方案已滿 2 個專案）：資料表 `bedtime_visits`、`bedtime_presence`，函式 `bedtime_ping(v, new_visit)`；資料表開 RLS 不給權限，只能透過函式
- `stats.js` 放專案網址和 publishable 公開金鑰（本來就是給瀏覽器用的）；不要放 service_role / secret key
- 只送匿名隨機編號（存在瀏覽器），每分鐘回報一次；在線 = 2 分鐘內有回報；同一人 30 分鐘內重開不重複算
