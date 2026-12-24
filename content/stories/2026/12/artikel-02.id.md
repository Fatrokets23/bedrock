---
date: 2026-12-25T01:00:00+07:00
feat: 
  file: "cover.jpg"
  desc: "cover.jpg"
  capt: "caption data"
meta:
  file: "network-banner.webp"
  desc: "Radova Network & Firewall Workshop Banner"
  capt: "Networking basics with Radova"
draft: false
title: "Mengenal Perintah Dasar Terminal: Panduan Praktis untuk Pengguna Radova OS"
issue:
  - "comand"
  - "linux"
terms: "linux"
owner: "Rakha Herlambang"
description: "Panduan praktis untuk pemula tentang perintah-perintah dasar terminal di Linux (termasuk Radova OS), mulai dari berpindah direktori hingga mengelola file sehari-hari dengan cepat dan efisien."
---
# Mengenal Perintah Dasar Terminal: Panduan Praktis untuk Pengguna Radova OS

Saat pertama kali beralih ke Linux, layar hitam bernama terminal sering kali saya anggap sebagai tempat yang rumit dan hanya cocok untuk para teknisi. Padahal, di balik tampilannya yang sederhana, terminal justru menawarkan cara tercepat bagi saya untuk berinteraksi dengan sistem operasi baik untuk sekadar merapikan file, berpindah folder, maupun memantau kondisi perangkat.

Menariknya, meskipun banyak distribusi Linux memiliki perbedaan pada beberapa hal teknis, perintah dasar untuk navigasi dan pengelolaan file sehari-hari hampir selalu sama di mana pun saya berada. Di **Radova OS**, membiasakan diri dengan beberapa perintah sederhana ini sangat membantu membuat alur kerja saya jadi lebih cepat dan ringan.

## Berpindah dan Melihat Isi Direktori

Sebelum melangkah jauh, hal pertama yang biasanya saya lakukan di terminal adalah bernavigasi. Saya membayangkan ini seperti membuka *file manager*, tetapi tanpa perlu menggerakkan mouse.

Untuk melihat daftar file dan folder yang ada di lokasi saat ini, saya cukup mengetik:

```bash
ls
```

Jika saya ingin tahu lokasi folder lengkap tempat saya sedang berada saat ini, saya menggunakan `pwd` (*print working directory*):

```bash
pwd
```

Jika saya ingin berpindah ke folder lain, misalnya masuk ke folder `Documents`saya menggunakan perintah `cd` (*change directory*):

```bash
cd Documents
```

Kalau saya ingin kembali satu tingkat ke folder sebelumnya, saya cukup menambahkan dua titik:

```bash
cd ..
```

## Mengelola File dan Folder Sehari-hari

Selain berpindah lokasi, terminal juga sangat andal untuk membantu saya membuat, menyalin, memindahkan, hingga menghapus file dengan cepat.

Untuk membuat folder baru, saya menggunakan `mkdir`:

```bash
mkdir proyek_baru
```

Untuk membuat file teks kosong secara cepat, saya menggunakan `touch`:

```bash
touch catatan.txt
```

Jika saya ingin menyalin sebuah file ke folder lain, saya menggunakan `cp`:

```bash
cp catatan.txt proyek_baru/
```

Sementara untuk memindahkan file atau sekaligus mengganti namanya perintah yang saya pakai adalah `mv`:

```bash
mv catatan.txt catatan_lama.txt
```

Dan jika ada file yang sudah tidak lagi saya butuhkan, saya bisa menghapusnya menggunakan `rm`:

```bash
rm catatan_lama.txt
```

Saya perlu sedikit berhati-hati dengan perintah `rm`, karena file yang dihapus lewat terminal tidak masuk ke tempat sampah (*trash*), melainkan langsung hilang dari sistem.

## Membaca Isi File dan Membersihkan Layar

Terkadang saya hanya ingin mengintip isi sebuah file teks singkat tanpa repot membuka aplikasi *text editor*. Untuk keperluan itu, saya bisa menggunakan perintah `cat`:

```bash
cat catatan.txt
```

Dan kalau layar terminal sudah terasa penuh sesak oleh banyak teks perintah sebelumnya, saya bisa langsung merapikannya kembali dengan satu kata:

```bash
clear
```

## Langkah Kecil yang Membuat Kerja Lebih Cepat

Menguasai terminal di **Radova OS** sebenarnya tidak menuntut saya untuk langsung menghafal puluhan perintah sekaligus. Saya cukup mulai dari hal-hal sederhana seperti `ls`, `cd`, dan pengelolaan file dasar. Seiring waktu, mengetik perintah di terminal akan terasa sama alaminya dengan mengklik ikon di desktop, bahkan sering kali jauh lebih cepat dan efisien.
