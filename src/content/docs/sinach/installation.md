---
title: Installation Guide
description: System requirements, installation steps, SmartScreen notes, and checksum verification for SINACH Studio.
---

## System Requirements
* **OS:** Windows 10 (64-bit) or Windows 11 (64-bit)
* **Runtime:** Microsoft Edge WebView2 (pre-installed on Windows 11 and most up-to-date Windows 10 systems)
* **Disk Space:** ~50 MB

## Installing on Windows
1. Download `SINACH_0.1.0_x64-setup.exe` (or the `.msi` package).
2. Double-click the installer to run setup.
3. Launch **SINACH — API Security Studio** from the Start Menu or Desktop shortcut.

## Windows SmartScreen Notice
Because initial releases are not yet signed with a commercial EV/OV code-signing certificate, Windows may display *"Windows protected your PC"*.

1. Click **More info**.
2. Confirm the filename matches the official release.
3. Click **Run anyway**.

## Verify File Integrity (SHA-256)
You can verify your download in PowerShell before running it:

```powershell
Get-FileHash .\SINACH_0.1.0_x64-setup.exe -Algorithm SHA256
```

Compare the output hash against the checksum published on the GitHub Release page.

> **Windows SmartScreen notice:** Because `v0.1.0` is an early unsigned build, Windows may show **"Windows protected your PC"**. Click **More info → Run anyway** to proceed with installation.
