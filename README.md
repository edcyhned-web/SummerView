# SummerView (Public Beta) — v4.7.4

> **繁體中文** | [English](#english)

**SummerView**（執行檔名稱保留為 `Win10ImageViewer.exe`）是一款以純原生 **C++17 + Win32 + Direct3D 11 / HLSL SM 5.0 + DirectComposition + Direct2D/DirectWrite** 打造的 Windows 高速專業看圖軟體。零 Electron、零 WebView、零 FFmpeg、零遙測。

> [!NOTE]
> 本倉庫僅提供**可直接使用的正式封裝二進位發行版與說明文件**，不公開原始碼。下載請前往 [**Releases**](https://github.com/edcyhned-web/SummerView/releases)。

## 文件導覽

- [**使用說明書 (`USER_MANUAL.md`)**](USER_MANUAL.md)：安裝、主頁與虛擬相簿、照片牆、單圖檢視、完整快捷鍵與 FAQ
- [**更新日誌 (`CHANGELOG.md`)**](CHANGELOG.md)：各版本新增功能與修復紀錄
- [**安全性與完整性驗證 (`SECURITY.md`)**](SECURITY.md)：雜湊驗證、密封保護與 SmartScreen 說明
- [**授權聲明 (`LICENSE`)**](LICENSE) ｜ [**第三方開源元件 (`THIRD_PARTY_NOTICES.txt`)**](THIRD_PARTY_NOTICES.txt)

## 系統需求

| 項目 | 需求 |
| :--- | :--- |
| 作業系統 | Windows 10 22H2（Build **19045** 或更新）或 Windows 11（**x64**） |
| 處理器 | 支援 **AVX2** 指令集之 x86-64 CPU（Intel Haswell / AMD Zen 或更新） |
| 顯示卡 | Direct3D 11（Feature Level 11_0+）；HEIC 硬體加速選配支援 NVDEC / Windows HEVC 擴充 |
| 執行環境 | **無須**預裝 Python、Node.js 或 .NET |

## 核心特色

- **極輕量與安靜待機**：Hardened PGO 並經密封之主程式約 **1.25 MB**（`1,279.5 KB`），待機 **0.0% GPU** 與 **0 ms CPU** 佔用。
- **廣泛格式支援**：JPEG、PNG/APNG、GIF、BMP、WebP、AVIF、HEIC/HEIF/HIF、JXL、JXR/WDP、SVG、QOI、TGA、ICO、TIFF、PSD/PSB（串流讀取）、DDS、HDR/EXR（FP16）、CBZ/ZIP，以及多種相機 RAW（DNG、ARW、CR2/CR3、NEF、RAF、RW2、ORF、PEF、SRW、GPR 等）。
- **精準色彩與 HDR**：ICC 3D LUT、CICP（sRGB / Display P3 / DCI-P3 / BT.2020）、ISO 21496-1 / MPF Gain Map HDR 管線與軟打樣。
- **照片牆與虛擬相簿**：多段縮圖密度（`Ctrl+滾輪`／雙指縮放）、分組檢視、批次多選、虛擬相簿分類與移動（絕不複製或誤刪磁碟原檔）、SIEVE L3 磁碟快取。
- **隱私與完整性保護**：預設零自動連網；12 支 HLSL Shader 以 ChaCha20 加密內嵌，搭配 `RCDATA 200` ECDSA P-256 完整性密封與 `SHA256SUMS.txt` 校驗。

## 快速開始

### 方式一：安裝版（推薦，自動支援系統關聯與縮圖）
1. 從 [**Releases**](https://github.com/edcyhned-web/SummerView/releases) 下載 **`SummerView_Setup_4.7.4.exe`**。
2. 執行安裝（**不需管理員權限**），可選擇建立桌面捷徑並註冊為 Windows 預設相片檢視器候選與檔案總管 RAW/HEIC/AVIF 縮圖。

### 方式二：免安裝攜帶版
1. 從 [**Releases**](https://github.com/edcyhned-web/SummerView/releases) 下載 **`SummerView-4.7.4-win-x64-portable.zip`**。
2. 建議先比對 `SHA256SUMS.txt`（指令見 [`SECURITY.md`](SECURITY.md)）。
3. 解壓縮至任意可寫資料夾，雙擊 `Win10ImageViewer.exe`（或拖曳圖片／資料夾進視窗）即可開始使用。
4. 常用快捷鍵：`F1` 快捷鍵說明、`F5` 偏好設定、`Ctrl+K` 命令面板、`Shift+G` 照片牆、`I` 資訊抽屜、`1` 實際大小 `1:1`。

## 授權聲明

- 本軟體二進位發行版採專有免費檢視授權，詳見 [`LICENSE`](LICENSE)。
- 動態載入於 `codecs\` 的開源元件（含 LGPL 動態連結庫）版號與條款詳見 [`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt)。

---

<a name="english"></a>

# SummerView (Public Beta) — v4.7.4

**SummerView** (binary name retained internally as `Win10ImageViewer.exe`) is a fast, closed-source native **C++17 + Win32 + Direct3D 11 / HLSL SM 5.0 + DirectComposition + Direct2D/DirectWrite** image viewer for Windows. Zero Electron, zero WebView, zero FFmpeg, and zero telemetry.

This repository hosts **ready-to-use binary releases and user documentation only** (source code is not published).

## Documentation

- [**User Manual (`USER_MANUAL.md`)**](USER_MANUAL.md) — Setup, Virtual Albums, Photo Wall, viewer controls, shortcuts & FAQ
- [**Changelog (`CHANGELOG.md`)**](CHANGELOG.md) — Release history and fixes
- [**Security & Verification (`SECURITY.md`)**](SECURITY.md) — Integrity seal, SHA-256 verification, and SmartScreen notes
- [**License (`LICENSE`)**](LICENSE) | [**Third-Party Notices (`THIRD_PARTY_NOTICES.txt`)**](THIRD_PARTY_NOTICES.txt)

## System Requirements

- **OS**: Windows 10 22H2 (Build **19045**+) or Windows 11 (**x64**)
- **CPU**: x86-64 with **AVX2** (Intel Haswell / AMD Zen or newer)
- **GPU**: Direct3D 11 (Feature Level 11_0+); optional NVDEC / Windows HEVC for hardware HEIC acceleration
- **Runtime**: No Python, Node.js, or .NET required

## Quick Start

1. **Installer (Recommended)**: Download `SummerView_Setup_4.7.4.exe` from [**Releases**](https://github.com/edcyhned-web/SummerView/releases) (per-user, no admin required, registers Windows Default Apps option & shell thumbnails).
2. **Portable**: Download `SummerView-4.7.4-win-x64-portable.zip`, verify against `SHA256SUMS.txt` (see [`SECURITY.md`](SECURITY.md)), extract to any writable directory, and run `Win10ImageViewer.exe` (keep `codecs\` alongside it).
3. Press `F1` for shortcuts, `F5` for settings, `Ctrl+K` for the command palette, `Shift+G` for Photo Wall, and `I` for the EXIF info drawer.
