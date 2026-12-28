# SummerView (Public Beta)

> **繁體中文** | [English](#english)

**SummerView**（內部執行檔保留為 `Win10ImageViewer.exe`）是以純原生 **C++17 + Win32 + Direct3D 11 / HLSL SM 5.0 + DirectComposition + Direct2D/DirectWrite** 打造的高速專業圖片檢視器。零 Electron、零 WebView、零 FFmpeg、零遙測，專注於極速開啟、精準色彩管理與大圖庫流暢瀏覽。

## 系統需求

- **作業系統**：Windows 10 22H2（Build **19045** 或更新）或 Windows 11（**x64**）
- **處理器**：支援 **AVX2** 指令集之 x86-64 CPU（Intel Haswell / AMD Zen 或更新）
- **顯示卡**：支援 Direct3D 11（Feature Level 11_0+）；HEIC 硬體加速選配支援 NVDEC / Windows HEVC 擴充
- **執行環境**：不需要預裝 Python、Node.js 或 .NET

## 核心特色

- **極速啟動與低資源佔用**：PGO 最佳化主程式約 **1.06 MB**，待機 **0.0% GPU** 與 **0 ms CPU** 消耗。
- **廣泛格式支援**：JPEG、PNG、WebP、AVIF、HEIC/HEIF、JXL、GIF/APNG、BMP、TGA、QOI、TIFF、PSD/PSB（串流讀取）、SVG、ICO、DDS、HDR/FP16 及多種相機 RAW（ARW / CR3 / NEF / DNG 等，經由獨立 `codec_raw.dll` / LibRaw）。
- **色彩管理與 HDR**：ICC 3D LUT、CICP（含 sRGB / Display P3 / DCI-P3 / BT.2020）、ISO 21496-1 / MPF Gain Map HDR 管線與軟打樣。
- **照片牆與虛擬相簿**：多段縮圖密度（`Ctrl+滾輪` 與觸控板雙指縮放）、異步資料夾掃描、自訂虛擬相簿、高速 SIEVE L3 磁碟快取（`WIX4` + `SRWLOCK` + `OVERLAPPED`）。
- **隱私與安全**：預設零自動連網、所有檔案與快取留存本地；LGPL 解碼器以獨立動態 DLL 置於 `codecs\`（不含 `libx265.dll`），並內建 SEH 防護與檔案大小/炸彈檢查。

## 使用方式（攜帶版）

1. 解壓縮發布壓縮檔至任意可寫資料夾。
2. 直接執行 `Win10ImageViewer.exe`，或將圖片 / 資料夾拖曳至視窗內。
3. 常用快捷鍵：`F1` 快捷鍵說明、`F5` 偏好設定、`Ctrl+K` 命令面板、`Ctrl+F5` 幻燈片、`Alt+O` 開啟檔案。
4. 如需檢視或驗證檔案完整性，請比對 `SHA256SUMS.txt`；所有使用者設定與快取均存放於本地 `data\` 目錄，移除資料夾即可完整解除安裝。

## 授權聲明

- 本程式二進位發行版採專有免費檢視授權，詳見 [`LICENSE`](LICENSE)。
- 動態載入之開源元件與版號清單詳見 [`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt)。

---

<a name="english"></a>

# SummerView (Public Beta)

**SummerView** (binary name retained internally as `Win10ImageViewer.exe`) is a fast, native **C++17 + Win32 + Direct3D 11 / HLSL SM 5.0 + DirectComposition + Direct2D/DirectWrite** image viewer for Windows. Zero Electron, zero WebView, zero FFmpeg, and zero telemetry.

## System Requirements

- **OS**: Windows 10 22H2 (Build **19045** or later) or Windows 11 (**x64**)
- **CPU**: x86-64 processor with **AVX2** support (Intel Haswell / AMD Zen or newer)
- **GPU**: Direct3D 11 capable GPU (Feature Level 11_0+); optional NVDEC / Windows HEVC support for hardware HEIC acceleration
- **Runtime**: No Python, Node.js, or .NET runtime required

## Highlights

- **Tiny & Quiet**: PGO-optimized executable (~**1.06 MB**), **0.0% idle GPU** and **0 ms idle CPU**.
- **Broad Format Support**: JPEG, PNG, WebP, AVIF, HEIC/HEIF, JXL, GIF/APNG, BMP, TGA, QOI, TIFF, streaming PSD/PSB, SVG, ICO, DDS, HDR/FP16, and camera RAW (ARW / CR3 / NEF / DNG via standalone `codec_raw.dll` / LibRaw).
- **Color Management & HDR**: ICC 3D LUTs, CICP (sRGB / Display P3 / DCI-P3 / BT.2020), ISO 21496-1 / MPF Gain Map HDR compute pipeline, and soft proofing.
- **Photo Wall & Virtual Albums**: Multi-detent thumbnail density (`Ctrl+Wheel` and touchpad pinch), async folder enumeration, zero-copy virtual albums, and SIEVE L3 disk cache (`WIX4` + `SRWLOCK` + `OVERLAPPED`).
- **Privacy & Safety**: Zero automatic network activity; dynamic LGPL codec DLLs under `codecs\` (`libx265.dll` excluded); SEH guards and decompression bomb protection.

## Quick Start (Portable)

1. Extract the release ZIP into any writable directory.
2. Run `Win10ImageViewer.exe`, or drag images/folders onto the window.
3. Common shortcuts: `F1` Help, `F5` Settings, `Ctrl+K` Command Palette, `Ctrl+F5` Slideshow, `Alt+O` Open.
4. Verify downloads against `SHA256SUMS.txt`. All user data and caches stay inside the local `data\` folder.

## Licensing

- Binary distribution terms: see [`LICENSE`](LICENSE).
- Dynamically loaded third-party open-source libraries and exact versions: see [`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt).
