# PoMa 傷害計算器

《Pokémon Masters EX》的繁體中文傷害計算工具，可比較不同拍組配置的傷害並保存常用隊伍。

## 功能

- **[傷害計算](index.html)**：選擇拍組與招式，調整寶數、石盤、能力階級、場地與對手條件，查看各命中目標的傷害範圍與倍率明細。
- **[我的隊伍](teams.html)**：編輯最多三組拍組的隊伍，將配置儲存在目前的瀏覽器。可匯出隊伍代碼，也可貼上隊伍代碼或 PoMaTools 分享連結匯入已收錄的拍組。

拍組與招式效果以專案已收錄的資料為準。

## 在本機使用

專案使用 HTML、CSS 和原生 JavaScript，無需安裝套件或建置。若已安裝 Python 3，在儲存庫根目錄執行：

```sh
python3 -m http.server 8000
```

開啟 [http://localhost:8000/](http://localhost:8000/) 使用傷害計算器。也可直接開啟 [我的隊伍](http://localhost:8000/teams.html)。

## 開發

| 路徑 | 用途 |
| --- | --- |
| [`engine.js`](engine.js) | 共用傷害計算引擎 |
| [`calc-model.js`](calc-model.js) | 傷害計算頁的計算層 |
| [`team-io.js`](team-io.js) | 隊伍代碼與 PoMaTools 分享連結處理 |
| [`data/gym5.js`](data/gym5.js) | 第 5 次帕希歐道館對戰資料 |
| [`data/pairs/`](data/pairs/) | 拍組數值、招式、被動與石盤資料 |

新增拍組時，請參考[新增拍組指南](data/pairs/ADDING-A-PAIR.md)與[資料格式](data/pairs/FORMAT.md)。

使用 Node.js 執行測試：

```sh
node --test test/*.test.js
```
