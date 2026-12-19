---
title: "Radova Linux Adopts Niri: A Scrollable-Tiling Desktop with Instant Keyboard Launching"
author: "Muhammad Rafly"
date: "2026-12-11"
location: "Bambu Apus, Pamulang, Tangerang Selatan, Banten, Indonesia"
media:
    filename: [niri-scrollable-tiling.png]
    caption: "Niri menata jendela dalam kolom pada strip tak terbatas yang membentang ke kanan."
    credit: "https://github.com/niri-wm/niri"
sources: [https://github.com/niri-wm/niri, https://radova.org/latest/news/packer-mirror-network-expansion/]
keywords: [technology, linux, desktop, wayland, niri]
status: draft
---
 
# Radova Linux Adopts Niri: A Scrollable-Tiling Desktop with Instant Keyboard Launching
 
SOUTH TANGERANG, Dec 11 (Radova) — Radova Linux now uses Niri as its desktop environment. Niri is a scrollable-tiling Wayland compositor written in Rust, chosen for its speed and for a window workflow that stays predictable as more applications are opened.
 
## What changes for desktop users
 
- **Scrollable Tiling Layout**: Windows are arranged in columns on an infinite strip that extends to the right. Opening a new window never resizes the existing ones, so work in progress keeps its shape. Each monitor has its own separate strip, and workspaces are dynamic and arranged vertically.
- **Fast and Lightweight Session**: Radova selected Niri because it feels faster in daily use than Hyprland. Niri was designed with performance in mind, and its developer notes it has been used on hardware as old as a 2008 Eee PC 900, which suits Radova's goal of running well on libraries and campus archive machines.
- **Keyboard Shortcuts for Launching Applications**: Radova ships preset keybindings for opening applications directly from the keyboard. Niri's configuration reloads live, so shortcuts can be customized and take effect without restarting the session.
 
Niri also includes a built-in screenshot UI, an Overview that zooms out across workspaces and windows, touchpad and mouse gestures, window tabs, and support for multiple monitors with mixed DPI. Xwayland applications are supported through xwayland-satellite.
 
Niri is open source under the GPL-3.0 license. Its source code and documentation are available at [github.com/niri-wm/niri](https://github.com/niri-wm/niri).
 
