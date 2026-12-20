---
title: "Radova Linux Mengadopsi Niri: Desktop Scrollable-Tiling dengan Peluncuran Aplikasi Lewat Shortcut"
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
 
# Radova Linux Mengadopsi Niri: Desktop Scrollable-Tiling dengan Peluncuran Aplikasi Lewat Shortcut

TANGERANG SELATAN, 11 Des (Radova) — Radova Linux kini menggunakan Niri sebagai desktop environment. Niri adalah *scrollable-tiling Wayland compositor* yang ditulis dengan Rust. Radova memilihnya karena kecepatannya dan alur kerja jendela yang tetap rapi meski banyak aplikasi dibuka.
 
## Apa yang berubah bagi pengguna desktop
 
- **Tata letak scrollable tiling**: Jendela disusun dalam kolom pada strip tak terbatas yang membentang ke kanan. Membuka jendela baru tidak mengubah ukuran jendela yang sudah ada. Setiap monitor punya strip sendiri, dan workspace bersifat dinamis serta tersusun vertikal.
- **Sesi desktop yang cepat dan ringan**: Radova memilih Niri karena terasa lebih kencang daripada Hyprland dalam pemakaian sehari-hari. Pengembang Niri mengaku memperhatikan performa, dan Niri pernah dipakai di perangkat lawas seperti Eee PC 900 keluaran 2008. Hal ini sejalan dengan target Radova untuk perpustakaan dan arsip kampus.
- **Shortcut untuk membuka aplikasi**: Radova menyediakan *keybinding* bawaan untuk membuka aplikasi langsung dari keyboard. Konfigurasi Niri dimuat ulang secara langsung, sehingga shortcut bisa diubah tanpa restart sesi.
 
Niri juga punya antarmuka screenshot bawaan, Overview untuk melihat seluruh workspace dan jendela, gestur touchpad dan mouse, tab jendela, serta dukungan multi-monitor dengan DPI campuran. Aplikasi X11 didukung lewat xwayland-satellite.
 
Niri bersifat open source dengan lisensi GPL-3.0. Kode sumber dan dokumentasinya ada di [github.com/niri-wm/niri](https://github.com/niri-wm/niri).
 
