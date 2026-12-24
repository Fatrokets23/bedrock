---
date: 2026-12-11T07:00:00
feat:
  file: "niri-scrollable-tiling.png"
  desc: "Thumbnail Niri scrollable-tiling di Radova OS"
meta:
  file: "niri-scrollable-tiling.png"
  desc: "Banner Niri, desktop scrollable-tiling di Radova OS"
draft: true
title: "Radova Linux mengadopsi Niri sebagai desktop environment"
terms: "Desktop"
issue:
  - "niri"
  - "wayland"
  - "scrollable tiling"
  - "desktop environment"
owner: "Muhammad Rafly"
modified: 2026-12-11T07:00:00
published: 2026-12-11T07:00:00
description: "Niri dipilih karena lebih kencang daripada Hyprland, menata jendela ke samping, dan menyediakan shortcut untuk membuka aplikasi."
---
 
# Radova Linux mengadopsi Niri sebagai desktop environment
 
*Niri dipilih karena lebih kencang daripada Hyprland, menata jendela ke samping, dan menyediakan shortcut untuk membuka aplikasi.*
 
Radova Linux kini menggunakan Niri sebagai desktop environment, kata Sultan Fajar dalam wawancara dengan Radova.
 
Niri adalah *scrollable-tiling Wayland compositor* yang ditulis dengan bahasa Rust dan dikembangkan secara terbuka di [GitHub](https://github.com/niri-wm/niri) dengan lisensi GPL-3.0. Berbeda dengan tiling konvensional yang membagi layar menjadi petak-petak, Niri menyusun jendela dalam kolom pada sebuah strip tak terbatas yang membentang ke kanan. Layar hanya menampilkan sebagian strip tersebut, dan pengguna menggulirnya untuk berpindah antar jendela.
 
Sultan Fajar mengatakan alasan utama pemilihan Niri adalah kecepatannya. “Niri kami pilih karena lebih kencang dibandingkan Hyprland,” katanya.
 
Hyprland adalah compositor Wayland lain yang juga banyak dipakai pengguna Linux. Pengembang Niri sendiri menyebut performa menjadi perhatian dalam perancangannya, dan Niri disebut pernah dijalankan di perangkat lawas seperti Eee PC 900 keluaran 2008.
 
Selain soal kecepatan, Sultan Fajar menyoroti cara Niri menata tampilan desktop. “Sistemnya scrollable tiling, jadi desktop-nya terbuka ke samping,” ujarnya.
 
Pada Niri, membuka jendela baru tidak mengubah ukuran jendela yang sudah ada. Setiap monitor memiliki strip sendiri, sedangkan workspace bersifat dinamis dan tersusun secara vertikal. Niri juga membawa antarmuka screenshot bawaan, tampilan Overview untuk melihat seluruh workspace dan jendela, gestur touchpad dan mouse, tab jendela, serta dukungan multi-monitor dengan DPI campuran. Aplikasi X11 tetap dapat dijalankan melalui xwayland-satellite.
 
Konfigurasi Niri dimuat ulang secara langsung, sehingga perubahan pengaturan, termasuk shortcut, dapat berlaku tanpa memulai ulang sesi.
 
Menurut Sultan Fajar, hal lain yang membuat Niri nyaman dipakai sehari-hari adalah shortcut untuk membuka aplikasi. “Ada shortcut untuk membuka aplikasi, jadi pengguna bisa langsung meluncurkannya dari keyboard,” katanya.
 
