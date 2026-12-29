# 下載驗證與安全性說明（Security）

SummerView 為閉源免費發行版，零廣告、零遙測，預設不會自動連網。所有圖片、設定與虛擬相簿都只保存在你的本機電腦中。

## 1. 驗證下載檔案（SHA-256）

下載後建議在 PowerShell 比對官方雜湊值，確認檔案完整且未被竄改：

```powershell
Get-FileHash .\SummerView_Setup_4.7.4.exe -Algorithm SHA256
Get-FileHash .\SummerView-4.7.4-win-x64-portable.zip -Algorithm SHA256
```

**最新版本（`v4.7.4`）校驗碼**：
- `SummerView_Setup_4.7.4.exe`（`6.06 MB`）：`0CD4B1C534A9EEAA8DDD13B15486DBA324F0F0E24BF51F9F8AC1BF7D8E188355`
- `SummerView-4.7.4-win-x64-portable.zip`（`5.67 MB`）：`36AEE03B21D86AE0008FC2E509B1D08594407DCCD41D95EBDFFA5B712706473C`

完整檔案清單的雜湊請見 Release 頁面附上的 `SHA256SUMS.txt`。主程式與隨附元件亦內建完整性保護，若檔案遭任意替換或竄改將會提示並停止載入。

## 2. Windows SmartScreen 提示說明

目前 Public Beta 尚未附加商業程式碼簽章憑證，首次執行時 Windows SmartScreen 可能會顯示「未知的發行者」。請先核對上方 `SHA-256` 校驗碼確認無誤後，再點選「其他資訊 → 仍要執行」。

## 3. 問題回報

若發現當機、異常圖片導致閃退或安全性問題，請透過 [**GitHub Issues**](https://github.com/edcyhned-web/SummerView/issues) 回報問題描述、Windows 版本與圖片格式（請勿上傳個人隱私照片）。

---

## English

SummerView is distributed as ready-to-use binaries with zero ads, zero telemetry, and no automatic background network activity. All files, settings, and virtual albums stay local on your PC.

- Verify downloads with PowerShell `Get-FileHash <file> -Algorithm SHA256` against the hashes above or `SHA256SUMS.txt`.
- Because Public Beta builds are not yet commercially code-signed, Windows SmartScreen may show an "Unknown publisher" prompt on first launch; verify the checksum before running.
- Report crashes or security issues via [**GitHub Issues**](https://github.com/edcyhned-web/SummerView/issues) without attaching sensitive personal photos.
