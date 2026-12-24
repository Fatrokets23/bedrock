---
title: "Panduan instalasi office di Linux Radova"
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

## Libreoffice
LibreOffice adalah aplikasi perkantoran sumber terbuka (open-source) yang populer untuk membuat dan mengedit berbagai jenis dokumen, mulai dari tulisan (Writer), lembar kerja atau tabel (Calc), hingga slide presentasi (Impress).

Untuk versi yang sudah stabil, gunakan perintah:
```
sudo pacman -S libreoffice-still 
```

Untuk versi yang selalu mendapatkan pembaruan fitur paling anyar lebih cepat dibandingkan versi stabil. Cocok bagi Anda yang ingin mencoba fitur-fitur terbaru LibreOffice
```
sudo pacman -S libreoffice-fresh
```

## WPS Office
WPS Office untuk Linux merupakan alternatif berpemilik (proprietary) untuk Microsoft Office dengan antarmuka pengguna modern yang mendukung transfer berkas lintas perangkat serta pencadangan ke cloud. Paket perangkat lunak ini mencakup Writer, Presentation, dan Spreadsheets.

Untuk instalasi WPS Office, gunakan perintah:
```
yay -S wps-office
```

## OnlyOffice
OnlyOffice adalah paket aplikasi perkantoran (office suite) gratis dan sumber terbuka (open-source) yang dirancang untuk membuat, mengedit, dan berkolaborasi pada dokumen teks, spreadsheet, presentasi, serta file PDF.

Untuk instalasi OnlyOffice, gunakan perintah:
```
yay -S onlyoffice-bin
```