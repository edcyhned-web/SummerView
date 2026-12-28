# SummerView Changelog

All notable public changes to SummerView (binary: `Win10ImageViewer.exe`) are documented in this file.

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
