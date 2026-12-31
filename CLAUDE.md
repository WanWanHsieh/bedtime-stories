# Bedtime Stories 睡前英文童書

## 用途與對象
- 給 6 歲以上兒童的睡前英文繪本朗讀網頁，家長陪讀或孩子自己聽。
- 每頁一張插畫 + 1~3 句簡單英文，可切換中文翻譯。

## 技術決定
- 純靜態網頁，不用任何套件或建置工具，直接用瀏覽器開 `index.html`。唯一例外是立體插圖用的 `vendor/three-lite.js`（使用者 2026-12-27 同意）。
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
- 故事結尾不一定要睡覺或晚安，照故事自然的結局收尾（使用者 11/11 再次提醒：不要每篇都用晚安結尾）
- 改了插畫後，除了 `preview.js` 總覽圖，也要在網站閱讀頁實際截圖確認（3.4 版曾因漸層 id 重複，封面正常但故事頁天空變透明成夜色）。SVG 裡的 id 每張圖都要不同

## 每日新故事（使用者選的方案：一次寫好一批、每天自動解鎖，不每天花 token）
- 故事加 `release: 'YYYY-MM-DD'`，到那天（裝置當地日期）才出現在書架；最近 7 天上架的會出現在書架最上面的「最新故事」，3 天內的有 NEW 標籤
- 網址加 `?preview=all` 可以提前看到還沒上架的故事（檢查用）
- 網址加 `?debug=1` 會在畫面下方列出語音回報的時間與位置，用來診斷手機上跟讀對不上；⚙「標亮：整句」是對不準時的保底方案
- 一批的篇數照使用者指定（最近幾批 5 篇，2026-12-16 那批 10 篇），用 `stories-aj.js` 這類新檔＋對應的 `dict-aj.js`，兩個都要加進 `index.html` 和 `sw.js` 的 `ASSETS`；快用完時再寫下一批（每批寫完照流程檢查，push 前問使用者）
- 開始寫之前，先告訴使用者預估時間和篇數，等確認（10 篇約 1 小時以上，token 主要花在故事插圖 SVG 和逐字檢查注音）

## 新增故事
在 `stories.js` 的 `STORIES` 陣列加一筆；插畫優先重用 `art.js` 元件。
故事裡出現的新單字都要補進 `dict.js`（含過去式、複數等變化形）。
同一個字在某篇故事裡意思不一樣時（例如〈灰姑娘〉的 ball 是舞會、〈狼與七隻小羊〉的 kids 是小羊），在那篇故事加 `senses: { ball: '舞會' }`，單字卡和暖身練習會用這個意思，改完要 `npm run zhuyin`。
每個新故事都要在 `stickers.js` 加一張貼紙（主角＋中文名稱），`node check.js` 會檢查漏掉的。
每個新故事也要在 `keywords.js` 挑 5 個重點單字（故事裡實際出現的字形、要在 DICT 裡，挑對理解故事最重要的名詞/動詞/形容詞，不挑人名），`node check.js` 會檢查。

### 一批新故事的流程（2026-12-16 整理）
1. **先查重複題材**：列出所有故事的中文名 `grep -ho "zhTitle: '[^']*'" stories*.js`（英文 title 有單、雙引號兩種寫法，只抓單引號會漏）。不只看名稱，也要看情節：那批原本寫了「刺蝟想要擁抱、朋友用毯子解決」，跟已有的〈刺蝟哈蒂的擁抱〉幾乎一樣，臨時換掉。經典故事也要查 id（〈放羊的孩子〉早就有了）。
2. **寫故事**：新檔的插圖函式用批次前綴（`aj…`），每張圖的 `seed` 都不同（接著上一批最大的 seed 往上編）。優先用既有元件，`grep -ho "^function [a-zA-Z]*([^)]*)" stories-*.js art*.js` 可列出全部。
3. **補配套**：`node check.js` 會列出缺的單字、貼紙、重點字、小插圖（每篇 3 張），照著補到全部 0 problem。字在故事裡意思不同時要加 `senses`（例如 pick＝選、hide＝藏起來）。
4. **注音**：`npm run zhuyin` 後，逐字印出新故事的注音來檢查（只看新文字，比 `--review` 全部列快）。2026-12-16 這批新增的 FIX：找東西（西 輕聲）、擁抱（擁 ㄩㄥˇ）、教我們（教 ㄐㄧㄠ）、到處（處 ㄔㄨˋ）、斗笠（斗 ㄉㄡˇ）。2026-12-17 那批新增 FIX：長滿（長 ㄓㄤˇ）、有東西（西 輕聲，連帶改了 4 篇舊故事的「東西」）。專案刻意保留的讀音不要改：熟 ㄕㄡˊ、數數 ㄕㄨˇ ㄕㄨˋ。新增 FIX 可能連帶改到舊故事的注音，要用 `git diff zhuyin.js` 看有沒有動到舊故事，並告訴使用者。
5. **語音**：`node voice-check.js` 很慢（約 5 分鐘）。只處理新出現的差異；那批把鞠、擁加進 `SAY_ZH`。 語音會把「卡在」的卡唸成 ㄑㄧㄚˇ，2026-12-17 那批改寫成「黏在」避開。
6. **插圖**：每篇截圖看過（見下面 preview 注意事項），再用 Edge 截一張網站閱讀頁 `index.html?preview=all#<id>` 確認。
7. **收尾**：`index.html` 版本號＋日期、`sw.js` 的 `CACHE` +1、`node check.js` 0 problem → commit → 問使用者後才 push。
8. **確認上線**：push 後抓正式網站的 `index.html`（看「版本 x.xx」和新檔名）、`sw.js`（看 CACHE），新故事檔也要回 200。用 PowerShell `Invoke-WebRequest`，Git Bash 的 curl 在這台會出錯（exit 43）。

### preview.js 截圖注意事項
- Edge 已經開著時，headless 會把工作交給開著的 Edge，**不報錯也不產生圖**；要加 `--user-data-dir=<另一個資料夾>`。
- Edge 是背景寫檔，指令回來時圖還沒好，每張要等約 5 秒再讀。
- Bash 沙箱裡跑不出圖，要用 PowerShell 跑。
- 截圖的暫存檔放在專案裡的暫存資料夾，做完就刪；不要放系統 temp（讀圖工具找不到）。

## 重點單字暖身（使用者要求）
- 第一次打開某個故事，先跳出暖身：5 張字卡（單字、KK、中文含注音、發音、故事裡的例句）→ 聽發音選意思的三選一小測驗 → 「開始聽故事」直接開始朗讀
- 可以按「跳過，直接聽故事」；練過的故事（localStorage `warmed`）下次不再自動跳出，閱讀頁圖下方一排的「Aa 單字」按鈕可以重練
- 測驗選項不顯示詞性備註（例如「（jump 的過去式）」），字卡上才顯示

## 單字尋寶（使用者要求，讓孩子主動記單字）
- 故事英文裡的 5 個重點字會發亮，點到就收進寶箱（閱讀頁圖下方「💎 寶物 n / 5」，點它可看已找到的字；找齊顯示「5 / 5 ✓」），找齊跳出「5 個寶物都找到了！」
- 清單打開時找到新字會即時更新（不必關掉再打開）
- 找到時「叮」一聲（Web Audio 現場產生，不用音效檔），寶石從單字飛進寶箱；找齊時播一小段音樂
- 朗讀中點寶物只收集、不打斷朗讀；沒在朗讀時點，照常顯示單字卡
- 每次打開故事重新開始，可以重玩；只顯示英文的模式才有（「中文」模式隱藏寶物，圖下方左邊的「Aa 單字」「譯 全文」兩顆仍在）
- 找齊 5 個寶物 → 那篇的貼紙變「閃亮金色」（localStorage `shiny`）：金底、發光外框、閃爍星芒，疊在原本的英文/中文聽完狀態上；貼紙簿標題顯示「閃亮 n」

## 每日複習（間隔複習）
- 暖身做完、或尋寶找到的字算「學過」（localStorage `learned`：{ 字: { story, stage, due } }），第 1、3、7 天後各複習一次，三次都第一次答對就算記住
- 書架上方大卡「📅 今日複習」（有待複習才顯示；做完當天改顯示一行「✅ 今天複習完成」），一天最多 5 題；題型輪流：聽發音選中文、看中文選英文；每題顯示該字所屬故事的主角貼紙和故事名（沒有逐字配圖，太花額度）
- 答錯的字隔天再出現；每天複習完累積「🔥 連續 n 天」（`streak`），中斷一天就重來

## 單字寶箱＋偵探等級（使用者要求）
- 書架「💎 單字寶箱」按鈕 → `#words` 頁：列出 `learned` 裡所有單字（依故事分組、點了會念），複習 3 次答對的加 ⭐。
- 偵探等級依寶箱單字數：`LEVELS`（app.js）0 見習偵探、5 單字小偵探、15 單字偵探、30 大偵探、60 名偵探、100 單字王；升級時跳出 `#level-pop` 並播放樂曲。
- 不另外存資料，全部從 `learned` 算，所以改版不會讓等級消失。

## 遊戲區＋小插圖收藏（使用者要求：遊戲放同一個入口，完成有小驚喜）
- 書架「🎮 遊戲區」→ `#games`：找找看（每日地點）、對對碰、拼字、聽音選字四個遊戲，下面是「🖼️ 小插圖收藏」
- 遊戲卡 `.game-card`（`gameCard()`）：大圖示＋名稱＋一行說明＋小驚喜標籤；寬螢幕 2×2，手機一張一列；還能拿小驚喜的加黃框
- 每個遊戲每天第一次玩完，抽一張故事小插圖（`minis.js` 的 `MINIS`：故事的道具/配角，用現有插圖元件畫；只抽已上架的故事，優先已聽過的故事）。存 localStorage `minis`、`gifts`（{date, games}）
- 每篇故事至少 3 張小插圖（使用者嫌太少、太快收集完；11/17 全部 125 篇都補到 3 張以上，共 379 張）。新故事也要加到 3 張以上（道具、配角、主角都可以）；小插圖名稱不要重複

## 對對碰（翻牌配對，使用者要求，複習讀過的單字）
- 遊戲區「🃏 對對碰」（寶箱有 4 個字以上才能玩）：最多 6 對，英文牌配中文意思牌，翻到會念；中文牌一定要有注音，有圖示（HOME_WORDS）的字也加圖示（使用者要求）；優先出還沒學會（沒 ⭐）的字，意思相同的字不會同時出現
- 只是練習，不影響每日複習的進度
- 只有剛翻開的那張牌有翻牌動畫（`match.fresh`），已配對成功的牌不會跟著再翻（使用者回報的 bug）

## 拼字小遊戲（使用者要求）
- 遊戲區「🔤 拼字小遊戲」（3～8 個字母的單字有 3 個以上才能玩）：一輪 5 個字，先出已拿到 ⭐ 的字；看圖示（沒有就用故事貼紙）、中文（一定有注音）、聽發音，按打散的字母拼出來
- 拼錯會保留對的字母、退回錯的；「💡 提示」補下一個字母；點已填的格子可以退回。只是練習，不影響每日複習

## 聽音選字（使用者要求，練認字）
- 遊戲區「👂 聽音選字」（寶箱有 3 個字以上才能玩，遊戲代號 `listen`）：一輪 5 題，自動念一個寶箱單字（大 🔊 可重聽），從 3 張只寫英文的卡選出聽到的字。暖身已有「聽發音選中文」，這個刻意練「聽發音選英文拼法」，不要改成選中文
- 選錯：那張變暗、可再選，不扣分、不顯示負面文字。選對：顯示 KK、中文（一定有注音，有 HOME_WORDS 圖示就加）、先念單字再念該字在故事裡的例句，按「下一題」
- 先出沒 ⭐ 的字；干擾選項不放意思相同的字。只是練習，不影響每日複習；晚安模式關掉晃動／淡入動畫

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
- 貼紙簿頁上方說明是三步驟圖示列表 `.stk-steps`（🎧英文聽完→亮一半、🎧中文聽完→全彩、💎5 寶物→閃亮金），不再是一長段 `.stk-tip`
- 每個故事一張主角貼紙：每一頁都用英文聽完 → 亮一半；中文也聽完 → 全彩＋星星（「英中」「中英」模式一次算兩種）。要真的播放朗讀聽完那一頁才算，手動翻頁不算
- 紀錄只存在裝置瀏覽器（localStorage `heard`），不用登入，換裝置不會同步
- 紀錄用故事 `id` 對應：已上架故事的 id 不能改名，頁數也不要減少，不然孩子收集的貼紙會不見
- 書架上方「貼紙簿 n/N」按鈕，網址 `#stickers`；依書架分類排列，還沒聽的是剪影＋「？？？」；每日解鎖的新故事自動多一格（只列已上架的）
- 徽章：集滿 5/10/20/30/50 張（`STICKER_BADGES`），以及某分類全收集
- 貼紙畫在任何位置都可以，畫面會自動裁切置中；畫完用 `?preview=all#stickers` 檢查（可在 console 把 `heard` 設成全部聽完再 `renderStickers()`）

## 立體插圖（使用者要求：全部故事分批改成完整 3D，不做紙雕／2.5D）
- 閱讀頁圖片左上角「平面／立體」切換（`#view3d`），只有 `app.js` 的 `STORIES_3D` 列出的故事才出現；選擇存 localStorage `view3d`，預設平面
- 書架「全部」旁邊的「立體故事」書脊（使用者要求，女兒想先看）：自動列出 `STORIES_3D` 裡已上架的故事，最新做好的排最前面；從這裡點進故事會直接切到立體。它不是真的分類（不在 `CATEGORIES`），故事仍留在原本的分類，「全部」不重複列出
- 已完成：luna-lost-star、quiet-game、owl-night-job、luna-says-sorry、milo-cheese-moon、moon-blanket、bear-honey-dream、hattie-hug、mouse-new-bed、pip-night-garden、five-little-stars、shy-little-star、fox-and-grapes、fox-and-crow、fox-and-stork、hare-and-hedgehog、tilly-slow-walk、sleepy-cloud、crow-and-pitcher、moon-boat、daisy-bath-time、tortoise-and-hare、firefly-light、first-snow、duck-turtle-picnic、little-whale-song、benny-cant-sleep、good-night-forest、kiki-missing-sock、frog-and-ox、lion-and-mouse、rainy-night-fort、peter-rabbit、north-wind-and-sun、town-and-country-mouse、belling-the-cat、ant-and-dove、dog-and-reflection、dog-in-manger、milkmaid-and-pail、bundle-of-sticks、androcles-and-lion、goose-golden-eggs、boy-who-cried-wolf、wolf-in-sheeps-clothing、miller-son-donkey、ant-and-grasshopper、little-red-riding-hood、wolf-and-crane、enormous-turnip、bear-stumpy-tail、three-billy-goats-gruff、lion-and-hare（以 `STORIES_3D` 為準）
- `art3d.js`：舞台（鏡頭、天空、拖曳、點擊）和共用零件 `kit`；`scenes3d/<故事 id>.js`：每篇一檔，`Art3D.add(id, (kit) => [每頁一個函式])`，讀到那篇才下載
- 可重用角色：fox（pose：sit／walk／sleep／lift）、starKid（`sleep`、`sad` 0–1；一頁很多顆時 `lit` 傳 false，不放燈比較省）、owl（`sleep`、`fly`、`look`）、bear、bunny、mouse、hedgehog（都有 `sleep` 0–1、`look`、`face`、`droop`、`reach` 舉手、`open` 張開手）、moonKid（圓月亮：`cold`、`warm`、`sleep`）、cloudKid（有臉的雲，要給點擊名稱）、crow（`fly`、`sing` 張嘴、`proud`、`droop`、`hold` 嘴尖叼東西）、stork（`dip` 長脖子低頭）、turtle（四腳走路：`step(t, 速度, 0–1)`；`sleep`、`look`、`face`）、goose（白鵝：用法和 duck 相同，脖子較長）、duck（`step`、`open` 拍翅膀、`jaw.rotation.x` 張嘴、`tuck` 把頭埋進翅膀）、frog（坐著的青蛙）、fireflyKid（有臉的螢火蟲：`lit` 尾巴亮度、`sad`、`sleep`、`fly`；`lamp: true` 會真的照亮四周，一頁只給主角用）、whale（浮在水面的鯨魚：`sing`、`look`、`spout`、`sleep`、`swim`）、sheep（四腳綿羊：`step`，要給點擊名稱）、cat（坐著的灰貓，最後一個參數是腳上襪子的顏色）、prowler（四腳走路的貓、狗或狼（`'wolf'`），第一個參數 `'cat'`／`'dog'`：`step`、`low` 壓低身體、狗的 `bark` 張嘴）、catHead（只有貓頭）、ant（螞蟻：`walk`、`crumb` 背的麵包屑）、dove（白鴿，用法同 crow）、lion（pose：lie／walk；`roar` 張嘴、`arms` 前腳、`step`）、donkey（四腳驢子：`step`、`dip` 低頭、`bray` 張嘴叫；`legs`、`neck` 可以自己彎）、ox（四腳牛：`dip` 低頭喝水、`step`；最後一個參數可換毛色，乳牛用這個做）、person（人物，`cross(true)` 變成生氣的嘴，要給點擊名稱；選項有 `skin`、`hair`、`style: 'braids'` 辮子、`beard`、`hat`、`top`、`legs`、`dress`；`sit` 坐下、`step` 走路、`hold` 指定左右手的位置，`grip(人物, x, y, z)` 把場景裡的位置換算成 `hold` 用的位置；`ride` 0–1 兩腳跨開，騎在動物背上；小孩把大小調成約 0.8–1）。彼得的外套和鞋子在 `scenes3d/peter-rabbit.js`，有臉的太陽、北風和可以打開的外套在 `scenes3d/north-wind-and-sun.js`。熊媽媽在 `scenes3d/benny-cant-sleep.js`，小魚和水手帽在 `scenes3d/little-whale-song.js`。bunny 最後一個參數可換毛色（〈龜兔賽跑〉的咖啡色兔子）。同一頁有兩隻同種動物時用 `rename()` 分開點擊。新的坐姿動物用 `sitter()` 做，要會走路、會用手拿東西再加 `walker()`。站著走路的螞蟻和蚱蜢、小提琴（`fiddle` 拉琴）、蟻巢在 `scenes3d/ant-and-grasshopper.js`
- 可重用景物：island、meadow（p 松樹、f 花、m 蘑菇、g 草、s 石頭）、bigTree（貓頭鷹樹枝）、bloom、log、fireflies、zzz、room（圓形房間，`day: true` 是白天）、bed、slab（圓角方塊，做家具用）、honeyPot、cheese、thought（夢境／想法泡泡）、yawner（打哈欠的嘴）、heart、tear（眼淚）、burst（碰撞火花）、digging（挖土）、wateringCan、bigLeaf、puffs（沒有臉的雲）、farWorld（天上的頁面用的遠方小島）、grumble（肚子咕嚕叫的波紋）、cottage（小屋）、barn（紅色穀倉）、sweat（流汗）、streaks（跑很快的白線）、snowfall（整座島下雪）、sea（會動的圓形海面，取代 island：`draw(t)`、`level(x, z, t)`）、sailboat＋ride（小帆船跟著浪搖）、notes（飄出來的音符）、sign（永遠面向我們的數字或字母）、pond（池塘，四周的地要自己壓平）、ripples（水波）、oak（白天的圓樹）；繩網在 `scenes3d/lion-and-mouse.js`，裝著老鼠的襪子和門在 `scenes3d/kiki-missing-sock.js`；下雨、閃電、毯子城堡、手電筒在 `scenes3d/rainy-night-fort.js`；island 最後兩個參數可換地面顏色（雪地）；雪人、積雪的樹和屋頂在 `scenes3d/first-snow.js`，會飄的格子野餐墊、籃子在 `scenes3d/duck-turtle-picnic.js`；河流和捕蟲網在 `scenes3d/ant-and-dove.js`，城市街道、餐桌食物、老鼠揮手（`wave`）在 `scenes3d/town-and-country-mouse.js`，鈴鐺、老爺鐘、老鼠洞在 `scenes3d/belling-the-cat.js`；真的會倒影的河（把橋和狗上下顛倒再做一份放在水面下）、拱橋、骨頭在 `scenes3d/dog-and-reflection.js`，馬槽和乾草在 `scenes3d/dog-in-manger.js`，牛奶桶、小雞、母雞在 `scenes3d/milkmaid-and-pail.js`，風車、大路、木橋在 `scenes3d/miller-son-donkey.js`；紅斗篷（`cloak`）、睡帽、奶奶、可打開的衣櫃、躺在床上的狼（`inBed`）在 `scenes3d/little-red-riding-hood.js`；鶴（由 stork 換色）和骨頭在 `scenes3d/wolf-and-crane.js`；一排人互相拉著（`reach` 算出手要抓的位置）、可以放大的蘿蔔、湯鍋和壁爐在 `scenes3d/enormous-turnip.js`；會動的蓬鬆尾巴（`bushy`）、結冰的湖和冰洞、小魚在 `scenes3d/bear-stumpy-tail.js`；山羊（`goat`）、山怪（`troll`）、拱橋和一邊乾一邊綠的河岸在 `scenes3d/three-billy-goats-gruff.js`；可以看進去的井、井裡的倒影、獅子洞在 `scenes3d/lion-and-hare.js`；天空：預設夜晚，`sky: 'dusk'` 黃昏，`day` 白天（有太陽和雲）、`gold` 金色夢境、`dark` 很暗的森林，`snow` 下雪的灰藍白天，`rain` 下雨的晚上（沒有星星），`noSun: true` 白天不要背景太陽（太陽是角色時），`moonRise: true` 月亮升起，`noMoon: true` 不要背景月亮（月亮是角色、或會被泡泡擋到時）。之後需要海底時加進 `SKIES` 和 `LIGHT`
- 新增一篇：寫 `scenes3d/<id>.js` → 加進 `STORIES_3D` → 版本號與 `CACHE` +1 → `npm test`（會真的跑每一頁場景，並檢查頁數和 Three.js 零件）→ 逐頁截圖
- 一頁用 `play(角色們, before, after)`：`before(t)` 依秒數設定心情和位置，角色自己呼吸、眨眼、被點會跳
- 用到新的 Three.js 功能時，要先加進 `vendor/three-lite.entry.mjs` 重新打包（做法見 `vendor/README.md`）
- 首頁上方的立體小島（使用者要求）：`scenes3d/home.js`，不是故事，不列進 `STORIES_3D`；`app.js` 的 `showHome()`。預設立體（瀏覽器開省流量時預設平面），左上角可切換，存 localStorage `home3d`，和故事的 `view3d` 分開。平面圖一直在底下，載入中或打不開時就看到它。點小屋會打開「立體故事」；3 天內有新故事時小屋發光。故事封面不做立體（首頁封面太多，手機會卡）
- 首頁和閱讀頁共用同一個畫布（一次只有一個 WebGL）；場景可用 `view(寬高比)` 自訂鏡頭，捲出畫面會停止繪製
- 3D 檔案故意不放進 `sw.js` 的 `ASSETS`：首頁載入後（或切到立體時）才下載，之後由 fetch 快取，改版時 `keep3d()` 會搬到新快取
- 打不開（不支援 WebGL、載入失敗、中途斷掉）一律退回平面圖；`node build.js` 的單檔版也只有平面
- 立體時左右拖曳是轉動場景，不翻頁。畫面左上角有切換鈕，重要角色不要放在那裡（手機會被擋住）
- 本機測試要擋掉 `stats.js`，否則會算進正式的讀者人數
- 截圖檢查動畫：瀏覽器面板被隱藏時每秒只畫 1 格，要覆寫 `requestAnimationFrame`、自己推進時間再截圖，不要乾等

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
- 這只是參考用的小記錄，使用者決定不做防灌人數（11/18），之後不用再提

## 沒聽完標示、暫停接續（使用者要求）
- 閱讀頁標題下的頁碼旁有每頁一個小圓點：沒聽過＝暗、只聽過英文或中文＝亮一半、英中都聽過＝全亮，目前這頁有白框；點圓點可以跳到那一頁（`renderDots()`，class 用 pg- 開頭，避免撞到既有的 .zh/.en 樣式）
- 書架卡片右上角「🎧 還沒聽完 n / 總頁數」：有聽過頁、但沒有任何一種語言整篇聽完（`partHeard`，從 `heard` 算）。
- 播放鍵暫停 = `pause()`：記住正在唸的句子（`state.resume`），再按 ▶ 從那一句繼續；換頁、換語言就從頭唸。
- 暖身小測驗的選項同時顯示英文單字和中文意思。

## 關於本站（書架最下面，使用者要求）
- `index.html` 的 `<footer class="about">`：非官方、故事來源（含「故事文字由 AI 協助撰寫，家長逐篇審閱」）、注音音標可能有誤、插圖字型語音授權、隱私（紀錄只存在裝置、匿名人數統計）。作者署名用暱稱 olive，不放真名和公司信箱。
- 底下的版本日期由 app.js 從設定裡的 `.version` 複製，改版只要改一處。
- 新增會蒐集資料或用到新授權素材的功能時，要同步更新這裡的說明。

## 單字練習卷（使用者要求，參考別人網站的「匯出練習卷」）
- 故事結尾卡「🖨️ 列印單字練習卷」和閱讀頁設定 ⚙ 裡的「🖨️ 列印這篇的單字練習卷」（不用聽完也能印；不放上方工具列，手機會擠到標題）用該篇 5 個重點字；單字寶箱頁（3 個字以上）挑最多 8 個字，先出沒 ⭐ 的
- 四種題型：描一描寫一寫、連連看、填填看（故事裡的句子挖空，太短的句子會連前一句、引號不切斷）、看圖寫單字；中文一定有注音，有 HOME_WORDS 圖示就加；答案在最後另起一頁
- `#sheet` 全螢幕白紙預覽，按「列印」用瀏覽器列印（A4）；@media print 只印練習卷

## 書架上方：大卡＋一排三小卡（使用者要求整理排版）
- 今日複習是整排寬的大卡 `.hub-big`（有待複習才顯示，含「🔥 n 天」）；沒有待複習就隱藏，當天複習完改顯示一行小字。下面一排三張 `.hub-card`：貼紙簿、單字寶箱、遊戲區（圖示＋標題＋一行小字），有小驚喜時加 `.hot` 黃框
- 小字很短（貼紙簿 `n/N`、寶箱 `n 字`、遊戲 `🎁 n`），手機不折行；寶箱等級在寶箱頁看

## 晚安模式（使用者要求，睡前用）
- 閱讀頁設定 ⚙ 的「🌙 晚安模式」開關，存 localStorage `night`（'1'/'0'），切換 `html.night`：色彩調暗偏暖、插圖降亮度
- 書架右上角 🌙 按鈕（`#night-btn`，`aria-pressed`、開啟時黃底）也能切換，與設定的 `#night` 同步；兩者共用 app.js 的 `applyNight()`
- 設定面板分組：常用（語速、模式、注音、晚安模式、列印練習卷）一直顯示；進階（家長）收在 `<details class="settings-more">`，預設收起，放標亮、英文/中文聲音、自動翻頁、聲音說明、版本文字
- `night.js` 在 `<head>` 最前面載入（外部檔，不用 inline script，因為 CSP），先加上 `html.night` 避免重新整理閃一下亮色；新增檔案已加進 `sw.js` 的 `ASSETS`
- 晚安模式關掉閃爍動畫（星星、貼紙星芒、寶物字閃光等），寶物字改成點狀底線
- 不要用 `body` 的 `filter` 調暗：會讓 `position: fixed` 的浮層（練習卷、單字卡）壞掉；練習卷白紙不受影響
