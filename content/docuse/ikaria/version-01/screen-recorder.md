---
title: "Panduan Merekam Layar di Linux Radova"
heros:
    lead_bold: Learn by Doing,
    lead_base: Not Just Watching
    feat:
        darks: guides-light.png
        light: guides-light.png
    action_1:
        name: Konten
        icon: ph-rocket-launch
        link: https://test.com
    action_2:
        name: Pengelola
        icon: ph-users
        link: https://test.com 
    init: init 5
    peel: Baca dan diskusikan
    desc: Panduan praktis yang mudah diikuti, mulai dari pengaturan dasar hingga tips penggunaan harian di Radova Linux.
description: "Daftar rilis resmi Radova Linux berbasis chapter kepulauan Jepang dengan dukungan LTS dan pembaruan keamanan bulanan."
---

## Menggunakan Kontrol Klik

| Tombol Mouse | Fungsi pada Widget Bar | Tombol Mouse |
| ----------- | ----------- | ------- |
| Klik Kiri | Mulai merekam (saat idle), atau menghentikan rekaman/replay yang sedang berjalan | Sama dengan widget bar (Mulai / Stop rekaman). |
| Klik Kanan | Memulai replay buffer, menghentikan replay yang tertunda, atau menyimpan replay yang aktif. | Mengaktifkan / mematikan mode replay buffer (toggle). |
| Klik tengah | Menyimpan klip replay buffer yang sedang aktif. | - |

(Catatan: Kontrol fitur Replay Buffer seperti Instant Replay hanya berfungsi jika opsi replay_enabled sudah diaktifkan di pengaturan plugin).

## Menggunakan Perintah Terminal / Keybind (IPC)
1. Mulai / Stop otomatis (Toggle): noctalia msg plugin noctalia/screen_recorder:service all toggle
2. Rekam layar yang sedang fokus: noctalia msg plugin noctalia/screen_recorder:service all start focused
3. Rekam area pilihan (Region): noctalia msg plugin noctalia/screen_recorder:service all start region
4. Hentikan rekaman: noctalia msg plugin noctalia/screen_recorder:service all stop
5. Simpan klip Replay: noctalia msg plugin noctalia/screen_recorder:service all replay-save 
