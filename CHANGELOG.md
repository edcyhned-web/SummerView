# SummerView Changelog

All notable public changes to SummerView (binary: `Win10ImageViewer.exe`) are documented in this file.

## [4.7.4] - 2026-12-29 (Public Beta Release Candidate)

### Added & Improved
- **Unified SummerView Branding (Scheme A+)**: Unified all user-visible brand names (window title bar, HomeHub sidebar, tray tooltip, version resources, manifest description, file association labels, installer name, `SHORTCUTS.txt`, and desktop shortcut `SummerView.lnk`) while retaining `Win10ImageViewer.exe` and existing data paths for seamless compatibility.
- **Virtual Albums & Categories (`WHUB` v3)**: Full non-destructive album/category CRUD, pinning, filtering, Explorer-style Photo Wall multi-select (`Select` pill + floating bulk action bar), dedicated GridView card right-click menu (add/move/set cover/remove keeping disk originals), single-image move submenu, and CJK IME-safe native modal prompt dialog.
- **Explorer Shell Thumbnails & Format Coverage**: Extended `wiv_heic_thumb.dll` with `.raf`/`.rw2`/`.orf`/`.cr3` preview extraction and JPEG fast-path; expanded extension support to include `.gpr` (`51` file-association / `53` index extensions).
- **Security & Release Hardening**: ChaCha20-encrypted embedded HLSL shaders, `bcrypt` ECDSA P-256 `RCDATA 200` integrity manifest sealing (`seal_release.ps1`), `/GS /sdl` + `/DEPENDENTLOADFLAG:0xA00` hardening, and automated `release_gate.ps1` + real-window GUI E2E suite (`tools/e2e_ux_verify.ps1`).
- **Large-Image & Color Pipeline**: Unified 64 MiB streaming strip upload ring, exact 10-bit YCbCr shader decoding, `tile_present` HDR/3D-LUT parity, off-thread oversized downsampling, and shared header-seek EXIF/DateTaken parser.

### Fixed
- Fixed empty virtual album rendering blank black screen (`ov.showWelcome` guard).
- Fixed HomeHub compact mode (`< 760 DIP`, e.g., `1280px @ 175% DPI`) hiding the Favorites and Albums tabs by adopting a two-row layout.
- Fixed `+ New Album` empty-state card being covered or left-aligned, and replaced bare floating `EDIT` prompt to prevent accidental `WM_KILLFOCUS` dismissal.
- Fixed EXIF Info Drawer failing to display aperture/shutter/ISO/focal on first toolbar click by wiring `RefreshSidecarPanels`, prefetching lightweight header-seek EXIF, aligning blur dimensions (`324x400`), and adding ellipsis trimming to the color row.
- Fixed toolbar `1:1` button centering with 3-way behavior (zoom/center `1:1` → re-center at `1:1` when panned → toggle centered `Fit`).
- Fixed `SettingsModalLayout` compact mode clipping on small high-DPI screens.

## [4.7.3] - 2026-12-29
- Localization polish (Traditional Chinese / Simplified Chinese / English with live Windows language follow) and optional Explorer sort synchronization (`IFolderView2` STA) vs remembered Photo Wall sort.
- Drag-to-share UX polish, grouped Photo Wall section headers (Date/Type/Size with exact extension labels), and permanent desktop filenames.

## [4.7.2] - 2026-12-28
- Multi-format switching smoothness optimization, unified RAW embedded-preview vs full-decode consistency, and UploadRing/direction-matrix polish.

## [4.7.1] - 2026-12-28 (Public Beta Final Hardening)

### Fixed & Hardened
- **L3 Blob Cache (`WIX4`)**:
  - Reopened the `OVERLAPPED` read handle immediately after capacity-overflow reset so cache lookups continue working without restart.
  - Added exclusive `SRWLOCK` protection to `Close()` and `FlushIndex()`, and switched internal `Put()` flushes to `FlushIndexUnlocked()` to eliminate race conditions and deadlock risks.
  - Replaced raw `thread_local HANDLE` events with RAII `TlsEvent` so exiting worker threads no longer leak kernel event handles.
- **Async UI & Responsiveness**:
  - Moved `OpenFolderIntoViewer`, welcome-screen folder open (`VK_RETURN`), and thumbnail cache warm-up off the UI thread with bounded batch sizes (`256` per warm-up batch).
  - Eliminated idle per-frame `DirectManipulation` COM updates when no touch/touchpad gesture is active, and enabled touchpad pinch density switching in GridView.
- **Cancelable Camera RAW Decode**:
  - Wired navigation epoch cancellation through `DecodeImageFileCancelableW` to `codec_raw.dll` (LibRaw 0.22.3) for responsive rapid browsing of large RAW files.
- **Manual Update Check Hardening**:
  - Added explicit WinHTTP timeouts (`5s/5s/5s/8s`), HTTP `200` status validation, and escape-safe JSON string parsing.
- **Packaging & Notices**:
  - Excluded `pgort140.dll` explicitly when packaging from PGO builds.
  - Aligned `LICENSE`, WinGet manifest license field, and `THIRD_PARTY_NOTICES.txt` with exact locally verified dependency versions (removed unused OpenEXR entry).

### Added
- `WIX4` SIEVE L3 disk cache with `Contains()` zero-disk-I/O existence checks, atomic rename-aside corruption recovery, and folded 64-bit integrity hashes.
- Fixed-width lazy EXIF quick header parsing (`FileEntry`) rejecting invalid `"0000:00:00 00:00:00"` timestamps.
- Expanded extension recognition across folder index, RAW preview, and file association helpers.
- WIC FP16 HDR direct decode path (`64bppPRGBAHalf` -> `LinearRgba16F`) and CICP DCI-P3 (`CP=11`) Bradford matrix support.
- `IMFDXGIDeviceManager`-backed Motion Photo playback foundation (isolated private video device) and zero-telemetry manual update check module.
- Automated multi-threaded `BlobCacheStore` concurrency stress test, poison-input decoder tests, and 650-switch leak verification.

## [4.7.0] - 2026-12-28
- Upgraded directory watching to `ReadDirectoryChangesExW` (NTFS 256 KB buffer with `FileId` guard and exFAT/SMB 64 KB fallback).
- Added `kThumbDenseMax = 128` thumbnail tier alongside canonical `LOD1 = 2048 px`.

## [4.6.0] - 2026-12-28
- Added `WHUB` v2 virtual albums, `SortMode::FileType` + ascending/descending sort, and `FindFirstFileExW` timestamp fixes.
- Added GridView density detents (`{2, 3, 5, 8, 12}`), `Ctrl+Wheel` cursor-anchored zoom, and real `DirectManipulation` touchpad integration.
- Added ISO 21496-1 three-channel Gain Map compute shader and MPF Gain Map scanning.

## [4.5.0] - 2026-12-27
- Added streaming PSD/PSB decoding (`O(1)` handle streaming) and expanded RAW codec plugin integration.

## [4.3.0] - 2026-12-27
- Redesigned Home Hub, GridView-to-Viewer transitions, drag-out sharing, and keyboard shortcuts (`F5` Settings, `Ctrl+F5` Slideshow).
