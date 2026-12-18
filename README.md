# TV Focus Lab · 返回時，還在原來的位置嗎？

A browser exercise built with Codex. Find a navigation bug that hides when you test only the first tile.

Extract the ZIP and open index.html in Chrome. 解壓後以 Chrome 開啟 index.html。練習本身不需網路或安裝套件。

## Try it · 動手測

1. 用方向鍵選第 6 項，按 Enter 開啟、Esc 返回。預期「開啟 6 → 返回 6」。
2. 勾選「模擬返回錯位」。從第 1 項返回，看似正常。從第 6 項再試，這次會回到第 1 項。
3. 取消勾選，重新開啟第 6 項。把瀏覽器從三欄縮到兩欄再返回。焦點仍在第 6 項，按上鍵應移到第 4 項。

Open index.html in Chrome. Arrow keys move between tiles. Enter opens a dialog and Escape closes it. Enable the checkbox to simulate an interface that always returns to tile 1. Compare starting from tile 1 with starting from tile 6. Disable the checkbox and resize the window with a dialog open. Tile 6 should keep focus on return.

| Browser width | Columns | Up from 6 |
|---|---|---|
| 680 CSS px or less | 2 | 4 |
| 681 CSS px or more | 3 | 3 |

## Reuse the exercise · 給 Codex 的任務

> Keep the six tiles in the same order. Reproduce the bug from two starting points. Check the active element after closing the dialog. Keep both layout tests and report where the Up key lands after a resize.

開啟詳情時記錄項目位置。關閉後檢查 document.activeElement，避免只看畫面上的選取文字。此範例的排列固定。若項目會增刪或排序，應改用穩定的項目識別碼。

## Automated tests · 自動驗收

Use Node.js 22 and installed Google Chrome. From the extracted directory run:

    npm install --no-save playwright-core@1.66.1
    node test.mjs

[Results](RESULTS.txt) cover six viewport sizes. Each run checks 24 arrow transitions, six normal returns, six deliberate fault-mode returns, a layout switch and the next Up key. Overflow checks cover page width and button content dimensions.

All market graphics are simulated. This is a browser prototype. It does not launch apps, connect to markets, change a TV launcher or handle the operating system Home button. No physical TV or remote was tested.

這是瀏覽器教學原型，走勢為虛構資料。尚未測試實體電視盒與遙控器，未修改系統 Home 鍵。
