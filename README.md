# SummerView (Public Beta)

> **繁體中文** | [English](#english)

**SummerView** 是一款輕快、安靜、專注於看圖與整理照片的 Windows 桌面相片檢視器。免裝額外執行環境、零廣告、零遙測，打開即用。

> 下載請前往 [**Releases**](https://github.com/edcyhned-web/SummerView/releases)（本倉庫僅提供安裝版／攜帶版與使用說明，不公開原始碼）。

## 文件導覽

- [**使用說明書 (`USER_MANUAL.md`)**](USER_MANUAL.md) — 安裝、虛擬相簿、照片牆、常用快捷鍵與常見問題
- [**更新日誌 (`CHANGELOG.md`)**](CHANGELOG.md) — 各版本功能與改進
- [**下載驗證與安全說明 (`SECURITY.md`)**](SECURITY.md) — 檔案校驗與問題回報
- [**授權聲明 (`LICENSE`)**](LICENSE) ｜ [**第三方元件聲明 (`THIRD_PARTY_NOTICES.txt`)**](THIRD_PARTY_NOTICES.txt) ｜ [**雙版本與合規清單 (`RELEASE_COMPLIANCE_MATRIX.md`)**](RELEASE_COMPLIANCE_MATRIX.md) ｜ [**隱私權說明 (`PRIVACY.md`)**](PRIVACY.md)

## 系統需求

- **Windows 10（22H2 / 19045 以上）或 Windows 11**，64 位元（x64）
- x64（SSE2）處理器與 Direct3D 11 顯示卡（支援 AVX2 的電腦將自動啟用硬體加速）
- **不需要**安裝 Python、Node.js 或 .NET

## 特色亮點

- **秒開、輕量、不佔資源**：主程式僅約 **1.8 MB**（含 24 個獨立 Codec 與授權全文整包約 **15.2 MB**），待機幾乎零負載、不吵不卡。
- **幾乎所有常見與專業格式都能直接看**：JPG、PNG、GIF、APNG、WebP、AVIF、HEIC/HEIF、JXL、BMP、TIFF、PSD/PSB、SVG、HDR、ZIP/CBZ 漫畫包，以及 Sony / Canon / Nikon / Fujifilm / DJI 等多種相機 RAW 檔。
- **色彩準確、高畫質縮放**：支援螢幕色彩管理與 HDR 照片顯示，大圖縮放滑順清晰。
- **照片牆與虛擬相簿**：用滑鼠滾輪輕鬆調整縮圖大小、快速篩選與批次整理；虛擬相簿**不複製原圖、移除也不會誤刪照片**。
- **隱私優先**：預設不自動連網，所有設定、紀錄與相簿都保存在你自己的電腦裡。

## 快速下載與開始

1. **安裝版（推薦）**：下載 `SummerView_Setup_5.5.0.exe` 直接執行（免系統管理員權限），可一併註冊為 Windows 預設相片檢視器選項與檔案總管縮圖。
2. **免安裝攜帶版**：下載 `SummerView-5.5.0-win-x64-portable.zip`，解壓縮至任意資料夾後執行 `Win10ImageViewer.exe`（請保留同層 `codecs\` 與 `licenses\` 資料夾）。
3. 常用快捷鍵：`F1` 說明、`F5` 設定、`Ctrl+K` 搜尋功能、`Shift+G` 照片牆、`I` 拍攝資訊、`1` 實際大小 `1:1`。

---

<a name="english"></a>

# SummerView (Public Beta)

**SummerView** is a fast, lightweight, quiet Windows photo viewer focused on smooth browsing and effortless photo organization. Zero ads, zero telemetry, no extra runtime required.

This repository hosts **ready-to-use releases and documentation only** (source code is not published).

## Quick Links

- [**User Manual (`USER_MANUAL.md`)**](USER_MANUAL.md) · [**Changelog (`CHANGELOG.md`)**](CHANGELOG.md) · [**Security & Verification (`SECURITY.md`)**](SECURITY.md)
- [**License (`LICENSE`)**](LICENSE) · [**Third-Party Notices (`THIRD_PARTY_NOTICES.txt`)**](THIRD_PARTY_NOTICES.txt) · [**Edition & Compliance Matrix (`RELEASE_COMPLIANCE_MATRIX.md`)**](RELEASE_COMPLIANCE_MATRIX.md) · [**Privacy (`PRIVACY.md`)**](PRIVACY.md)

## System Requirements

- Windows 10 (22H2 / Build 19045+) or Windows 11 (x64, SSE2 baseline with automatic AVX2 runtime acceleration) and Direct3D 11 GPU.

## Highlights

- **Tiny & Fast**: ~1.8 MB native app (~15.2 MB complete package with 24 codecs & full licenses) with near-zero idle usage.
- **Wide Format Support**: JPG, PNG, GIF/APNG, WebP, AVIF, HEIC/HEIF, JXL, BMP, TIFF, PSD/PSB, SVG, HDR, ZIP/CBZ, and major camera RAW formats (Sony, Canon, Nikon, Fujifilm, DJI, etc.).
- **Color-Accurate & HDR-Ready**: Built-in color management and crisp high-resolution scaling.
- **Photo Wall & Virtual Albums**: Smooth density zoom, grouping, multi-select, and non-destructive virtual albums that never copy or delete your original files.
- **Private by Default**: No automatic background network connections; all settings and albums stay on your PC.

## Quick Start

1. **Installer (Recommended)**: Run `SummerView_Setup_5.5.0.exe` from [**Releases**](https://github.com/edcyhned-web/SummerView/releases) (no admin required).
2. **Portable**: Extract `SummerView-5.5.0-win-x64-portable.zip` to any folder and launch `Win10ImageViewer.exe` (keep `codecs\` and `licenses\` alongside it).
