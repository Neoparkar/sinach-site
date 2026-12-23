---
title: Quickstart & Operation
description: Importing collections, using environments, sending requests, and updating SINACH Studio.
---

## 1. Choose or Import a Collection
* Expand one of the built-in collections (**Qualys VMDR**, **Rapid7 InsightVM**, or **Tenable**) in the left sidebar.
* To bring your own, click **Import Postman (.json)** at the top of the Collections pane.

## 2. Configure an Environment
1. Click **Envs** (or **Environments** in the left rail).
2. Set variables such as `base_url` and API credentials.
3. Reference them in any URL, header, or body using double braces: `{{base_url}}/api/v1/assets`.

## 3. Send & Inspect Requests
* Choose your HTTP method, enter the path, and click **Send**.
* Use **Import cURL** to paste commands from docs or browser DevTools.
* Click **Copy Raw** or **Code** to export the request.
* Inspect results across **Response Body**, **Headers**, and the **Security** tab.

## 4. Check for Updates
Click **Check Updates** in the top bar. SINACH downloads signed updates and prompts you to restart once verified.