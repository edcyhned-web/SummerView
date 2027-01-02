# SummerView 雙版本與元件授權合規清單（v5.5.0）

> 本文件供使用者、企業評估與商店審核查閱，清楚說明 **官網完整版（Desktop）** 與 **Microsoft Store 商店版（MSIX）** 的差異、內含第三方元件授權與專利處理方式。  
> *註：以下為工程與實務合規紀錄，不構成正式法律意見。*

---

## 一、雙版本差異總覽

| 項目 | 官網完整版（Setup / Portable ZIP） | Microsoft Store 商店版（MSIX） |
|---|---|---|
| **建置開關** | `WIV_STORE_BUILD=OFF` | `WIV_STORE_BUILD=ON` |
| **適用對象** | 攝影師、進階用戶、免安裝攜帶需求 | 一般大眾、偏好商店一鍵安裝與自動更新 |
| **核心格式支援** | JPG / PNG / GIF / APNG / WebP / AVIF / JXL / BMP / TIFF / PSD / SVG / HDR / ZIP / CBZ | **完全相同** |
| **相機 RAW（`LibRaw`）** | ✅ 完整支援（`codecs\codec_raw.dll` + `raw_r.dll`） | ✅ 預設保留（獨立動態 DLL，可透過 `-ExcludeRaw` 選用排除） |
| **HEIC / HEVC 解碼** | **三層全開**：Windows WIC / GPU 硬解（NVDEC/DXVA）→ `libheif` + `libde265` 軟解保底 | **零軟解專利**：僅走 Windows WIC / Media Foundation 與 GPU 硬解（**完全排除** `codec_heic.dll`、`heif.dll`、`libde265.dll`） |
| **無 HEVC 擴充時的行為** | 仍可透過 `libde265` 軟解開啟 | 顯示清楚提示，引導至 Microsoft Store 安裝微軟官方 **HEVC Video Extensions** |
| **自動更新與簽章** | 保留輕量更新檢查（預設不連網；可選未來加 Authenticode 憑證） | 由 Microsoft Store 自動簽章與派送更新（已移除 `update_check.cpp`，零 `winhttp.dll` 匯入） |
| **隱私與遙測** | 零廣告、零遙測、設定與相簿全存本機（詳見 `PRIVACY.md`） | **完全相同** |
| **包體大小** | 約 `15.2 MB`（`62` 檔，含 24 個獨立 Codec 與 20 份授權/Patch） | 約 `5.6 MB`（MSIX 壓縮後，`51` 檔，含 14 份授權全文） |

---

## 二、第三方元件授權與專利風險分層清單

所有授權全文均隨發佈包附在 `licenses\` 目錄下；明細同步紀錄於 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。

### 1. 寬鬆授權元件（MIT / BSD / Apache-2.0 / zlib）— 商用閉源友善

| 元件 | 版本 | 授權 | 隨附全文 | 上游原始碼 | 商店版 | 官網版 |
|---|---|---|---|---|---|---|
| `mimalloc` | 3.6.1 | MIT | `licenses\mimalloc.txt` | https://github.com/microsoft/mimalloc | ✅ | ✅ |
| `lcms2` | 2.19.1 | MIT | `licenses\lcms2.txt` | https://github.com/mm2/Little-CMS | ✅ | ✅ |
| `libjpeg-turbo` | 3.2.1 | IJG / BSD-3 / zlib | `licenses\libjpeg-turbo.txt` | https://github.com/libjpeg-turbo/libjpeg-turbo | ✅ | ✅ |
| `libspng` | 0.7.4 | BSD-2-Clause | `licenses\libspng.txt` | https://github.com/randy408/libspng | ✅ | ✅ |
| `zlib` | 1.4 | zlib | `licenses\zlib.txt` | https://github.com/madler/zlib | ✅ | ✅ |
| `libavif` | 1.4.2 | BSD-2-Clause | `licenses\libavif.txt` | https://github.com/AOMediaCodec/libavif | ✅ | ✅ |
| `dav1d` | 1.5.5 | BSD-2-Clause | `licenses\dav1d.txt` | https://code.videolan.org/videolan/dav1d | ✅ | ✅ |
| `libwebp` | 1.6.0 | BSD-3-Clause | `licenses\libwebp.txt` | https://github.com/webmproject/libwebp | ✅ | ✅ |
| `libjxl` | 0.13.0 | BSD-3-Clause | `licenses\libjxl.txt` | https://github.com/libjxl/libjxl | ✅ | ✅ |
| `brotli` | 1.2.1 | MIT | `licenses\brotli.txt` | https://github.com/google/brotli | ✅ | ✅ |
| `highway` (`hwy`) | 1.4.0 | Apache-2.0 | `licenses\highway.txt` | https://github.com/google/highway | ✅ | ✅ |
| `jasper` | 4.2.9 | JasPer 2.0 | `licenses\jasper.txt` | https://github.com/jasper-software/jasper | ✅ | ✅ |
| `libyuv` | 1989 | BSD-3-Clause | `licenses\libyuv.txt` | https://chromium.googlesource.com/libyuv/libyuv | ✅ | ✅ |

> AV1（`dav1d`）、WebP、JPEG XL、JPEG、PNG 均無軟體解碼專利池限制。

### 2. LGPL 動態連結元件（獨立置於 `codecs\`，可由使用者自行替換）

| 元件 | 版本 | 授權 | 隨附全文 / 修改紀錄 | 官網版 | 商店版 | 備註 |
|---|---|---|---|---|---|---|
| `LibRaw` (`raw_r.dll`) | 0.22.3 | LGPL-2.1 / CDDL-1.0 | `licenses\libraw-LGPL-2.1-CDDL.txt` | ✅ | ✅（支援 `-ExcludeRaw` 備案） | 動態載入，無 H.265 類專利池風險 |
| `libheif` (`heif.dll`) | 1.23.7 | LGPL-3.0 | `licenses\libheif-LGPL-3.0.txt` | ✅ | ❌ **已排除** | 硬依賴 `libde265.dll`，商店版一併排除 |
| `libde265` (`libde265.dll`) | 1.1.3 | LGPL-3.0 | `licenses\libde265-LGPL-3.0.txt`<br/>`licenses\patches\libde265\`（含 `enable-msvc-avx2.patch`、`fix-linkage.patch`、`portfile.cmake`、`vcpkg.json`） | ✅ | ❌ **已排除** | 已排除 `libx265`；發佈包附完整修改 patch 符合 LGPL-3.0 §4 |

### 3. 專利風險重點說明（HEVC / H.265）
- **開源授權 ≠ 專利授權**：`libde265` 雖為開源免費，但 H.265/HEVC 標準本身涉及第三方專利池。
- **處置方式**：
  - **Microsoft Store 商店版**：已透過 `WIV_STORE_BUILD=ON` 與 `package_msix.ps1` fail-closed 檢查徹底排除 `libde265.dll`、`heif.dll`、`codec_heic.dll`、`libx265.dll`。
  - **官網桌面版**：保留 `libde265.dll` 作為個人測試/相容性保底，並附完整授權全文與本地修改 patch；若未來轉為大規模商業收費發行，建議改採與商店版相同的「引導安裝微軟官方 HEVC Video Extensions」策略或評估商業授權。

---

## 三、外部發佈檢核表（上線前最後打勾）

### 官網版
- [x] `licenses\`（20 檔含 `libde265` 修改 patch）已隨包發佈
- [x] `README.md`、`CHANGELOG.md`、`THIRD_PARTY_NOTICES.txt`、`PRIVACY.md` 已對齊 `v5.5.0`
- [x] `release_gate.ps1` 與 CTest `2/2` 通過
- [ ] 上傳 `SummerView_Setup_5.5.0.exe`、`SummerView-5.5.0-win-x64-portable.zip`、`SHA256SUMS.txt`
- [ ] 乾淨 Windows 10/11 機器／Sandbox 煙霧測試
- [ ] （可選）申請 Authenticode 程式碼簽章消除 SmartScreen 警告
- [ ] （可選）確認開放後建立 `v5.5.0` Git Tag 並推送公開 Release

### Microsoft Store 商店版
- [x] `WIV_STORE_BUILD=ON` 編譯零錯誤通過（排除 `update_check.cpp` 與 `codec_heic.dll` 軟解路徑）
- [x] `package_msix.ps1` Fail-Closed 排除 `libde265.dll`、`heif.dll`、`codec_heic.dll`、`libx265.dll`（並預備 `-ExcludeRaw` 備案）
- [x] `wiv_heic_thumb.dll` 無 `codec_heic.dll` 時安全回退 GPU 硬解 / WIC
- [x] Unsigned 預檢包 `SummerView-5.5.0-x64.msix` 已打包驗證
- [ ] 替換 `packaging\msix\AppxManifest.xml` 中 `PLACEHOLDER-PARTNER-CENTER-ID` 為正式 Partner Center Publisher ID
- [ ] 重包 `.msix` 並通過 Windows App Certification Kit (WACK)
- [ ] 上傳 1080p 截圖、四語商店簡介、公開隱私權網址與 `runFullTrust` 審核說明
