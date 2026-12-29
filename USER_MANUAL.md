# SummerView 使用說明書（User Manual）

適用版本：**SummerView v4.7.4（Public Beta）**  
執行檔：`Win10ImageViewer.exe`（對外品牌統一為 **SummerView**）

> **快速導覽**：[安裝與設定](#1-安裝與啟動) · [主頁與虛擬相簿](#2-主頁與虛擬相簿) · [照片牆](#3-照片牆gridview) · [單圖檢視](#4-單圖瀏覽與專業工具) · [快捷鍵速查](#5-快捷鍵速查表) · [隱私與移除](#6-資料位置隱私與移除) · [常見問題](#7-常見問題-faq) · [English Summary](#english-summary)

---

## 1. 安裝與啟動

### 安裝版（推薦）
1. 下載 **`SummerView_Setup_4.7.4.exe`** 並執行（**免系統管理員權限**，預設安裝至 `%LOCALAPPDATA%\Programs\SummerView`）。
2. 安裝精靈可勾選：建立桌面捷徑、註冊為 Windows 預設相片檢視器候選與檔案總管 RAW/HEIC/AVIF 縮圖（不會偽造系統預設值）。
3. 安裝版的設定、快取與虛擬相簿（`homehub.bin`）統一存放於 `%LOCALAPPDATA%\Win10ImageViewer\`，未來升級覆蓋安裝不會遺失相簿資料。

### 免安裝攜帶版
1. 解壓縮 `SummerView-4.7.4-win-x64-portable.zip` 到**可寫入**的資料夾（例如 `D:\Apps\SummerView\`，避免放在需要系統管理員權限的 `Program Files`）。
2. 保持 `codecs\` 資料夾與 `Win10ImageViewer.exe` 在同一層，否則 HEIC / AVIF / RAW / JXL / WebP 等格式解碼器將無法載入。
3. 雙擊 `Win10ImageViewer.exe` 啟動，或直接將圖片／資料夾／`.zip`／`.cbz` 拖進視窗。

> **關於攜帶模式（`portable.flag`）**：若執行檔同層存在 `portable.flag` 檔案，所有設定、快取、歷史紀錄與虛擬相簿都會保存在該資料夾下的 `data\` 中；若不存在，則保存在 `%LOCALAPPDATA%\Win10ImageViewer\`。

### 設為預設看圖軟體 & 檔案總管縮圖（選配）
- **方法一（視窗內註冊）**：在程式主頁左下角點擊「設為預設程式」，或執行 `Win10ImageViewer.exe --register-file-assoc`，再至 **Windows 設定 → 應用程式 → 預設應用程式 → 相片檢視器** 選取 **SummerView**。
- **方法二（含檔案總管 RAW/HEIC/AVIF 縮圖）**：使用內附的 `register_win10_viewer.ps1`：
  ```powershell
  # 註冊（僅目前使用者，不需要管理員）
  powershell -NoProfile -ExecutionPolicy Bypass -File .\register_win10_viewer.ps1
  # 解除註冊並還原原有縮圖處理器
  powershell -NoProfile -ExecutionPolicy Bypass -File .\register_win10_viewer.ps1 -Unregister
  ```

---

## 2. 主頁與虛擬相簿

啟動程式（未指定圖片）會進入 **主頁（HomeHub）**，包含 5 個分頁：
- **主頁總覽**：快速開啟檔案／資料夾與最近項目。
- **最近資料夾**：列出歷史瀏覽資料夾（支援釘選與離線磁碟標示）。
- **最近開啟**：列出近期看過的照片（支援愛心收藏）。
- **收藏照片**：快速檢視所有標星收藏。
- **相簿（虛擬相簿）**：跨資料夾整理精選照片的**無損虛擬集合**。

> **安全保證**：虛擬相簿**不會複製磁碟原檔**，從相簿「移除」或「刪除相簿」也**絕對不會刪除硬碟上的原始照片**。

### 建立與管理虛擬相簿
1. 切換至「**相簿**」分頁（視窗窄於 `760 DIP` 時會自動切換為雙排頂列，確保全部 5 個分頁永遠可見）。
2. 點擊 **`+ 新建相簿`** 卡片（或空白處按右鍵 →「新建虛擬相簿…」），在置中輸入視窗填寫名稱後按 `Enter` 或「OK」（支援繁／簡中文輸入法組字）。
3. 點擊上方 **`+ 分類`** 可建立相簿分類資料夾；對分類膠囊按右鍵可重新命名或刪除（刪除分類時，底下的相簿會自動退回「未分類」，不會遺失）。
4. 對相簿卡片按右鍵可執行：**開啟相簿、重新命名、釘選／取消釘選、歸類至資料夾、刪除虛擬相簿（不刪原圖）**。

### 加入、移動與移除照片
- **照片牆單張／批次操作**：
  - 對任意照片卡片按**右鍵**：
    - 一般資料夾：**加入虛擬相簿**（可選現有相簿或新建）。
    - 虛擬相簿內：**移動至其他相簿**、**加入其他相簿**、**設為此相簿封面**、**從此相簿移除（不刪原圖）**。
  - 點右上 **`選取`** 按鈕（或 `Ctrl+左鍵`／`Shift+左鍵` 連選）進入多選模式，畫面底部會浮出批次操作列：**`+ 加入相簿`、`⇄ 移至相簿`、`✕ 移出`、`★ 設封面`、`取消`**。
- **單圖檢視**：在虛擬相簿瀏覽單圖時，按右鍵亦可直接**移動至其他相簿**或**加入其他相簿**。
- **即時存檔**：所有相簿／分類／成員異動皆立即原子寫入 `data\homehub.bin`。

---

## 3. 照片牆（GridView）

- **開啟／返回**：單圖檢視按 `Shift+G` 或點擊工具列網格圖示；點擊左上 **`← 主頁`** 返回主頁，按 `Esc` 關閉或取消多選。
- **縮放密度**：`Ctrl + 滑鼠滾輪` 或觸控板雙指縮放，多段密度自動切換，支援顯示檔名。
- **排序與分組**：右上可切換排序方式（名稱／日期／大小／隨機／類型／拍攝日期；虛擬相簿額外支援手動順序）與升／降冪。於 `F5` 設定內可切換「**跟隨 Windows 檔案總管排序**」或「**記住照片牆排序**」。
- **鍵盤導覽**：方向鍵 `← → ↑ ↓`、`Home` / `End`、`Page Up` / `Page Down` 移動，`Enter` 開啟照片。

---

## 4. 單圖瀏覽與專業工具

### 縮放、平移與 `1:1` 置中按鈕
- **滑鼠滾輪**：依游標位置平滑縮放（可在 `F5` 設定切換為滾輪切圖）。
- **左鍵拖曳**：放大狀態下 1:1 跟手平移；在適應視窗狀態下往下拉至底緣或拖出視窗可直接觸發拖曳分享（OLE Drag-Out）。
- **底部 `1:1` 按鈕（三段式置中邏輯）**：
  1. 目前不是 `1:1`：縮放至 **`1:1` 實際像素並自動置中**。
  2. 已在 `1:1` 但畫面被拖偏：先**重新置中於 `1:1`**（不會直接跳回 Fit）。
  3. 已在 `1:1` 且已置中：切換回置中 **Fit（適應視窗）**。
- **雙擊畫面**：以游標所在位置切換 `1:1` / `Fit`。

### EXIF 資訊抽屜與色彩檢查
- **資訊抽屜（底部 `i` 按鈕或按 `I`）**：開圖時背景會預先讀取輕量 EXIF 標頭，**第一次按下即完整顯示快門、光圈、ISO、焦距、尺寸、縮放倍率、解碼器、色彩空間、相機與鏡頭型號**，並提供複製路徑與在檔案總管中顯示。
- **專業工具**：
  - `H`：直方圖
  - `L`：4x 放大鏡
  - `C`：色頻切換（RGB / R / G / B / Alpha / Luma）
  - `T`：背景樣式切換
  - `[` / `]` / `\`：曝光補償 `-0.5` / `+0.5` / 重設 `0.0 EV`
  - `M`：像素量尺（拖曳量測）
  - `A`：紅框標註（`Ctrl+Z` 復原、`Shift+A` 清除）
  - `Ctrl+O`：Windows 10 離線 OCR 文字辨識並複製
  - `R` / `Shift+R`：即時 GPU 旋轉 90°；`Ctrl+S`：JPEG 無損 EXIF 旋轉儲存
  - `Ctrl+Shift+H`：循環切換 SwapChain（8-bit / 10-bit / P3 / HDR10 / scRGB）
  - `Ctrl+Shift+S`：匯出圖片（PNG / JPG / BMP / TIFF）
  - `Ctrl+Shift+E`：去除 EXIF（保留 ICC）
  - `W` / `D`：條漫適寬閱讀 / 雙頁並排（`Alt+D` 切換左右翻頁）
  - `Ctrl+K`：開啟命令面板搜尋全部功能

### 語言設定
- 支援**繁體中文、簡體中文與英文**，預設自動跟隨 Windows 系統語言；可透過頂部選單、`F5` 設定或 `Ctrl+K` 即時切換。

---

## 5. 快捷鍵速查表

| 功能 | 快捷鍵 |
| :--- | :--- |
| 上一張 / 下一張 | `←` / `→` / `Space` / `PgUp` / `PgDn` |
| 適應視窗 / 實際 `1:1` | `0` 或 `F` / `1` |
| 全螢幕切換 | `F11` / `Esc` |
| 照片牆 / 膠片條 | `Shift+G` / `G` |
| 資訊抽屜 / 直方圖 | `I` / `H` |
| 放大鏡 / 縮圖導覽 | `L` / `N` |
| 旋轉 90° / 無損存檔 | `R` / `Shift+R` / `Ctrl+S` |
| 曝光微調 / 歸零 | `[` / `]` / `\` |
| 複製圖片 / 複製色碼 | `Ctrl+C` / `Shift+C` |
| 離線 OCR | `Ctrl+O` |
| 匯出 / 去 EXIF | `Ctrl+Shift+S` / `Ctrl+Shift+E` |
| 偏好設定 / 說明 | `F5` / `F1` |
| 命令面板 | `Ctrl+K` |
| 幻燈片（3 秒，防休眠） | `Ctrl+F5` |
| 視窗置頂 / 點擊穿透 | `Ctrl+T` / `Ctrl+Shift+T` |
| 重新命名 / 移除（資源回收筒或移出相簿） | `F2` / `Delete` |
| 在檔案總管顯示 | `Ctrl+Shift+O` |

---

## 6. 資料位置、隱私與移除

- **本地資料目錄**：
  - 攜帶模式（有 `portable.flag`）：`<程式資料夾>\data\`
  - 一般模式：`%LOCALAPPDATA%\Win10ImageViewer\`
- **虛擬相簿與歷史紀錄**：保存於 `data\homehub.bin`。升級版本時**請勿刪除或覆蓋此檔案**，直接覆蓋執行檔與 `codecs\` 即可保留所有相簿與設定。
- **隱私聲明**：零遙測、零廣告、預設不自動連網（僅在你主動點擊檢查更新時才會發出單次 HTTPS 查詢，並設有逾時保護）。
- **完整移除**：
  1. 若曾註冊縮圖，先執行 `.\register_win10_viewer.ps1 -Unregister`。
  2. 關閉程式後，刪除解壓縮資料夾（若非攜帶模式，另視需要刪除 `%LOCALAPPDATA%\Win10ImageViewer\`）。

---

## 7. 常見問題 FAQ

- **Q：Windows Defender / SmartScreen 跳出「Windows 已保護您的電腦」怎麼辦？**  
  A：目前 Public Beta 尚未購買商業 OV/EV 程式碼簽章憑證，因此系統可能提示未知發行者。請先依 [`SECURITY.md`](SECURITY.md) 比對 `SHA256SUMS.txt` 確認檔案完整無竄改後，再點選「其他資訊 → 仍要執行」。
- **Q：為什麼 RAW / HEIC 無法正常顯示或變成黑圖？**  
  A：請確認 `codecs\` 資料夾與 `Win10ImageViewer.exe` 位於同一層，且未遭到防毒軟體隔離任何 DLL。HEIC 硬體加速失敗時會自動回退至 `libde265` 軟體解碼。
- **Q：把照片從虛擬相簿移出，會刪掉我的照片嗎？**  
  A：不會。虛擬相簿僅記錄檔案路徑引用；在虛擬相簿內按 `Delete`、右鍵移除或刪除整個相簿，原始檔案都會完整保留在硬碟上。
- **Q：開圖後點右下／底部 `i` 按鈕，可以立刻看到光圈快門嗎？**  
  A：可以。`v4.7.4` 會在開圖時於背景預先讀取輕量 EXIF 標頭，首次點擊 `i` 或按 `I` 即立即顯示。
- **Q：如何回報問題？**  
  A：請前往 GitHub [**Issues**](https://github.com/edcyhned-web/SummerView/issues) 提供作業系統版本、圖片格式、解析度與重現步驟。

---

<a name="english-summary"></a>

## English Summary

1. **Portable Setup**: Extract `SummerView-4.7.4-win-x64-portable.zip` to any writable folder and run `Win10ImageViewer.exe` with the `codecs\` folder alongside it. Add an empty `portable.flag` file beside the EXE to keep all settings, caches, and `homehub.bin` strictly inside `data\`.
2. **Virtual Albums**: Open **HomeHub → Albums** (in compact windows `< 760 DIP`, all 5 tabs appear in a two-row header). Click **`+ New Album`** to create albums via a native modal dialog. From Photo Wall (`Shift+G`), right-click any card or click **Select** for bulk **Add / Move / Set Cover / Remove**. Removing or deleting albums **never deletes original files on disk**.
3. **Viewer Controls**: Use the mouse wheel to zoom, left-drag to pan (or pull down past the bottom edge in Fit mode to drag-share). The bottom **`1:1`** button zooms/centers at 1:1, re-centers if panned off-center at 1:1, or toggles back to centered Fit when already centered. Clicking **`i`** (or pressing **`I`**) shows aperture, shutter speed, ISO, focal length, camera, and lens on the very first click.
4. **Shortcuts**: `F1` Help, `F5` Settings, `Ctrl+K` Command Palette, `Shift+G` Photo Wall, `H` Histogram, `L` 4x Loupe, `Ctrl+O` Offline OCR, `Ctrl+S` Lossless JPEG rotation, `Ctrl+Shift+S` Export, `Ctrl+Shift+E` Strip EXIF.
5. **Privacy & Removal**: Zero telemetry and no automatic background network calls. Close the app and delete its folder (run `register_win10_viewer.ps1 -Unregister` first if you registered shell thumbnails).
