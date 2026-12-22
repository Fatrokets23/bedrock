---
date: 2026-01-09T07:00:00-07:00
title: "Vaadin Flow does not enforce configured upload limits on non-multipart requests "
cveid: CVE-2026-1234
feat: 
  file: "cover.jpg"
  desc: "cover.jpg"
  capt: "caption data"
meta:
  file: "image.webp"
  desc: "Welcome to Radova Workshop Banner"
  capt: "caption data"
draft: false
terms: "security"
owner: "Achmad Baihaqi"
levels: critical
scores: 8.8
general:
  vendor: Google
  target: chrome
  vector: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H/E:F/RL:O/RC:C
  submit: 2026-01-09T07:00:00-07:00
  update: 2026-01-09T07:00:00-07:00
  affect:
    - ">= 10.0.22, <= 10.0.26"
    - ">= 14.9.7, <= 14.9.8"
  patched:
    - 2.13.11
    - 2.13.12
    - 2.13.13
    - 2.13.14
    - 2.13.15
exploit:
  vector: network
  complexity: low
  requirement: present
  privileges: none
  interaction: none
impacts:
  integrity: none
  confidentiality: none
  availability: high
references:
  - url: "https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_10.html"
  - url: "https://issues.chromium.org/issues/479242793"
description: "Inappropriate implementation in WebGPU in Google Chrome prior to 145.0.7632.45 allowed a remote attacker to potentially perform out of bounds memory access via a crafted HTML page. (Chromium security severity: High)"
---

# Summary

# Impact

# Not affected

# Workarounds
