# SummerView Privacy Policy

Effective Date: 2027-01-01
Applies to: SummerView (`Win10ImageViewer.exe`) Desktop, Portable, and Microsoft Store (MSIX) editions.

## Zero Data Collection & 100% Offline Operation

- **No Telemetry or Analytics**: SummerView does not collect, transmit, store, or share usage telemetry, crash analytics, IP addresses, device identifiers, or personal information.
- **No Network Access in Store Edition**: The Microsoft Store (MSIX) build is compiled with `WIV_STORE_BUILD=ON` and excludes network update-checking code (`winhttp.dll` / `wininet.dll` are not imported).
- **Local Processing Only**: All image decoding, color management (ICC / LUT), thumbnail caching, EXIF/XMP reading, and virtual albums remain strictly on your local device.
  - Installed / Store data directory: `%LOCALAPPDATA%\Win10ImageViewer\`
  - Portable data directory: `<app>\data\` (only when `portable.flag` is present in non-Store builds)
- **Cloud Placeholders**: Online-only cloud files (e.g., OneDrive Files On-Demand) are skipped during thumbnail browsing to avoid unwanted downloads.
- **Optional Diagnostics**: Crash dumps are only written locally when explicitly enabled by the user (non-Store builds) and are never uploaded automatically.

## Contact

For questions or privacy inquiries, please open an issue at:
https://github.com/edcyhned-web/SummerView/issues
