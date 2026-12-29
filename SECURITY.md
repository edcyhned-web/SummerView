# Security & Integrity Verification (`SummerView`)

SummerView distributes **ready-to-use, hardened Windows x64 binaries only** (closed source). This document explains how to verify downloads and what security protections are built into every release.

## 1. Verify Download Checksums (Recommended)

After downloading `SummerView-4.7.4-win-x64-portable.zip` and `SHA256SUMS.txt` from [**Releases**](https://github.com/edcyhned-web/SummerView/releases), run in PowerShell:

```powershell
Get-FileHash .\SummerView-4.7.4-win-x64-portable.zip -Algorithm SHA256
```

Compare the output hash with the release notes. After extracting the archive, you can also verify individual files against `SHA256SUMS.txt`.

**Current Release (`v4.7.4`)**:
- `SummerView_Setup_4.7.4.exe` (per-user installer, `6.06 MB`): `0CD4B1C534A9EEAA8DDD13B15486DBA324F0F0E24BF51F9F8AC1BF7D8E188355`
- `SummerView-4.7.4-win-x64-portable.zip` (`5.67 MB`): `36AEE03B21D86AE0008FC2E509B1D08594407DCCD41D95EBDFFA5B712706473C`
- `Win10ImageViewer.exe` (sealed PGO, `1,279.5 KB`): `FE7BEEC1494AE104ED5E0F21876A1AC736F2F790453E46F40C6329733D8ECCB2`

## 2. Built-in Hardening & Integrity Guarantees

- **Encrypted Embedded Shaders**: All 12 HLSL/DXBC shaders (`RCDATA 101..112`) are encrypted using RFC 8439 ChaCha20 with per-resource nonces and wiped from memory via `SecureZeroMemory` immediately after D3D11 shader creation.
- **ECDSA P-256 Integrity Seal (`RCDATA 200`)**: Each release EXE carries a signed manifest covering immutable PE `.text`/`.rdata` sections, shader resources, and all 32 shipped DLLs (root + `codecs\`).
- **Compiler & Loader Protections**: Built with MSVC `/GS /sdl /guard:cf /cetcompat /DYNAMICBASE /HIGHENTROPYVA /NXCOMPAT /Brepro`, `/DEPENDENTLOADFLAG:0xA00` on the main EXE (`0x800` on `wiv_heic_thumb.dll` and `codec_heic_nvdec.dll`), and `SetDefaultDllDirectories` hardening to prevent DLL sideloading.
- **Clean Distribution**: Zero UPX/whole-binary packers, zero raw PEB tricks, zero telemetry, and private `.pdb` symbols are excluded from release archives.
- **Memory & Parser Safety**: Image decoders enforce dimension/allocation bomb limits and SEH guards; all LGPL codec libraries (`libheif`, `libde265`, `LibRaw`) run as replaceable dynamic DLLs under `codecs\` (`libx265.dll` excluded).

## 3. Windows SmartScreen Notice

Public Beta builds are currently **not** signed with a commercial OV/EV Authenticode certificate. Windows SmartScreen may display an "Unknown publisher" warning on first launch. Verify the `SHA256` hash above (and optionally check VirusTotal) before proceeding.

## 4. Reporting Security Issues

If you discover a crash, malformed-file parser bug, or security issue, please open a report via [**GitHub Issues**](https://github.com/edcyhned-web/SummerView/issues) **without** uploading sensitive personal photos (describe the format, file size, and reproduction steps).
