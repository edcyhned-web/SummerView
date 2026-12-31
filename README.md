# SummerView 官方網站

純靜態、零框架、零追蹤的 SummerView 產品官網（與 `D:\dev\Win10ImageViewer` C++ 原始碼完全隔離）。

## 檔案說明

- `index.html`：首頁（介紹怎麼好用、三步上手、互動式介面預覽、下載區）
- `privacy.html`：獨立隱私權政策頁（供 Microsoft Store 上架填寫網址使用）
- `site-config.js`：**集中設定檔**（版本保底資訊、GitHub 連結、國內網盤鏡像、支援信箱）
- `styles.css`：深色／亮色雙主題樣式
- `app.js`：4 語系切換（繁中／簡中／English／日本語）、互動式預覽、GitHub 最新版自動查詢與網盤渲染
- `assets/`：品牌圖示（`app.ico` / `icon.png`）

## 如何新增國內網盤下載連結

打開 `site-config.js`，找到 `mirrors: []`，填入真實網址與選填的提取碼：

```js
mirrors: [
  {
    name: "123雲盤",
    url: "https://www.123pan.com/s/你的連結",
    code: "abcd",
    note: "免登錄"
  },
  {
    name: "夸克網盤",
    url: "https://pan.quark.cn/s/你的連結",
    code: "",
    note: ""
  }
]
```

存檔後網站會自動在「下載區」顯示備用網盤卡片與提取碼複製按鈕，並在首屏顯示「國內網盤備用下載」連結。

## 如何換成實拍截圖

目前首頁使用無隱私風險的互動式介面示意（避免舊截圖包含私人工作列、GPS 與舊標題）。之後若用最新版拍好乾淨無工作列的截圖，可放進 `assets/` 並視需要替換 `index.html` 預覽區。

## 本地預覽

- 直接雙擊 `index.html`，或執行：
  ```powershell
  python -m http.server 8080 --directory D:\dev\SummerView-Site
  ```
  然後打開 `http://localhost:8080/`。

## 部署建議

- **GitHub Pages**：開一個新倉庫（例如 `edcyhned-web.github.io` 或 `summerview-site`），只推這個資料夾裡的靜態檔上去，開啟 Pages 即可上線（**切勿把 C++ 原始碼推上去**）。
- **Cloudflare Pages / 國內靜態託管**：日後想讓國內訪問更快或綁自訂網域，直接將同一包檔案上傳即可。
