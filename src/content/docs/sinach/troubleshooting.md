---
title: Troubleshooting
description: Fixes for common installation, licensing, updater, and network issues in SINACH Studio.
---

## Installer Blocked by SmartScreen or Antivirus
* Verify the installer SHA-256 hash matches the release page.
* On SmartScreen, click **More info → Run anyway**.

## "Seat limit reached" During Activation
Each Pro key allows 2 active devices. Deactivate SINACH on your older machine from **Upgrade / License → Deactivate**, or contact support to reset seats.

## "License key not found" or Invalid Key
* Confirm there are no extra spaces or missing characters (`SINACH-XXXX-XXXX-XXXX`).
* Check that your system clock is accurate and outbound HTTPS requests are allowed.

## Auto-Updater Fails to Check or Download
Corporate proxies or firewalls may block outbound update requests. Ensure your network allows HTTPS access to the release endpoint and retry **Check Updates**.

## App Fails to Open on Windows 10
Ensure the **Microsoft Edge WebView2 Runtime** is installed and up to date.