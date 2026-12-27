# vendor

- `three-lite.js`：Three.js 0.188.0（MIT，授權見 `three-LICENSE.txt`）的精簡打包，只含 `art3d.js` 用到的部分，全域變數 `THREE`。產生檔，勿手改。
- `three-lite.entry.mjs`：要打包哪些部分的清單。`art3d.js` 需要新的 Three.js 功能時，先加進這裡再重新打包。

重新打包（在有安裝 `three` 和 `rolldown` 的專案裡，把 entry 複製過去執行）：

```bash
npx rolldown three-lite.entry.mjs --format iife --name THREE --minify --file three-lite.js
```
