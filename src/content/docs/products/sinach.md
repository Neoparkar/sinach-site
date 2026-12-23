---
title: SINACH Studio
description: API Security Studio for Windows — built on Tauri v2, Rust, and React.
---

**SINACH Studio** is a fast, local-first Windows desktop application for testing, inspecting, and auditing security APIs.

## Current Release: v0.1.0 (Windows x64)

| Installer | Format | Notes |
| --- | --- | --- |
| **SINACH_0.1.0_x64-setup.exe** | NSIS (`.exe`) | Recommended for standard user installs |
| **SINACH_0.1.0_x64_en-US.msi** | Windows Installer (`.msi`) | Recommended for enterprise / managed rollouts |

* **Windows (x64, MSI):** [Download SINACH Studio v0.1.0](https://github.com/Neoparkar/sinach-releases/releases/download/v0.1.0/SINACH_0.1.0_x64_en-US.msi)
* **All Releases:** [github.com/Neoparkar/sinach-releases](https://github.com/Neoparkar/sinach-releases/releases)

## Key Features
* **Pre-built Security Collections:** Includes collections for Qualys VMDR & PA, Rapid7 InsightVM API v3, and Tenable Vulnerability Management.
* **Fast Request Builder:** Full support for `GET`/`POST`/`PUT`/`DELETE`, params, headers, auth, bodies, and environment variables (`{{base_url}}`).
* **Developer Utilities:** One-click **Import Postman (.json)**, **Import cURL**, **Copy Raw**, and generated code snippets.
* **Security Tab:** Built-in response inspection focused on security testing workflows.
* **Signed Auto-Updates:** Ed25519-signed release bundles checked directly from the top bar.
* **Secure Local Licensing:** Pro license keys are stored in the **Windows Credential Manager**, not plaintext files.

## Next Steps
* [Install SINACH Studio →](/sinach/installation/)
* [Quickstart & How to Operate →](/sinach/quickstart/)
* [Compare Free vs. Pro →](/pricing/)

> **Windows SmartScreen notice:** Because `v0.1.0` is an early unsigned build, Windows may show **"Windows protected your PC"**. Click **More info → Run anyway** to proceed with installation.
