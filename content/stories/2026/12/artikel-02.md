---
date: 2026-12-22T09:00:00-07:00
feat: 
  file: "cover.jpg"
  desc: "cover.jpg"
  capt: "caption data"
meta:
  file: "network-banner.webp"
  desc: "Radova Network & Firewall Workshop Banner"
  capt: "Networking basics with Radova"
draft: false
title: "pengaruh kesurupan di dunia"
issue:
  - "firewall"
  - "nftables"
  - "linux networking"
terms: "traditional"
owner: "Ahmad Bayhaqi"
description: "A practical guide to managing network interfaces, configuring nftables firewalls, and securing remote access on Radova Linux."
---
# Mengenal Perintah Dasar Terminal: Panduan Praktis untuk Pengguna Radova OS

Saat pertama kali beralih ke Linux, layar hitam bernama terminal sering kali dianggap sebagai tempat yang rumit dan hanya cocok untuk para teknisi. Padahal, di balik tampilannya yang sederhana, terminal justru menawarkan cara tercepat untuk berinteraksi dengan sistem operasi—baik untuk sekadar merapikan file, berpindah folder, maupun memantau kondisi perangkat.

Menariknya, meskipun banyak distribusi Linux memiliki perbedaan pada beberapa hal teknis, perintah dasar untuk navigasi dan pengelolaan file sehari-hari hampir selalu sama di mana pun kita berada. Di **Radova OS**, membiasakan diri dengan beberapa perintah sederhana ini akan sangat membantu membuat alur kerja jadi lebih cepat dan ringan.

## Berpindah dan Melihat Isi Direktori

Sebelum melangkah jauh, hal pertama yang biasanya kita lakukan di terminal adalah bernavigasi. Bayangkan ini seperti membuka *file manager*, tetapi tanpa perlu menggerakkan mouse.

Untuk melihat daftar file dan folder yang ada di lokasi saat ini, cukup ketik:

```bash
ls
```

Jika ingin tahu lokasi folder lengkap tempat kita sedang berada saat ini, gunakan `pwd` (*print working directory*):

```bash
pwd
```

Jika ingin berpindah ke folder lain—misalnya masuk ke folder `Documents`—kita menggunakan perintah `cd` (*change directory*):

```bash
cd Documents
```

Kalau ingin kembali satu tingkat ke folder sebelumnya, cukup tambahkan dua titik:

```bash
cd ..
```

## Mengelola File dan Folder Sehari-hari

Selain berpindah lokasi, terminal juga sangat andal untuk membuat, menyalin, memindahkan, hingga menghapus file dengan cepat.

Untuk membuat folder baru, gunakan `mkdir`:

```bash
mkdir proyek_baru
```

Untuk membuat file teks kosong secara cepat, gunakan `touch`:

```bash
touch catatan.txt
```

Jika ingin menyalin sebuah file ke folder lain, gunakan `cp`:

```bash
cp catatan.txt proyek_baru/
```

Sementara untuk memindahkan file—atau sekaligus mengganti namanya—perintah yang dipakai adalah `mv`:

```bash
mv catatan.txt catatan_lama.txt
```

Dan jika ada file yang sudah tidak lagi dibutuhkan, kita bisa menghapusnya menggunakan `rm`:

```bash
rm catatan_lama.txt
```

Perlu sedikit berhati-hati dengan perintah `rm`, karena file yang dihapus lewat terminal tidak masuk ke tempat sampah (*trash*), melainkan langsung hilang dari sistem.

## Membaca Isi File dan Membersihkan Layar

Terkadang kita hanya ingin mengintip isi sebuah file teks singkat tanpa repot membuka aplikasi *text editor*. Untuk keperluan itu, kita bisa menggunakan perintah `cat`:

```bash
cat catatan.txt
```

Dan kalau layar terminal sudah terasa penuh sesak oleh banyak teks perintah sebelumnya, kita bisa langsung merapikannya kembali dengan satu kata:

```bash
clear
```

## Langkah Kecil yang Membuat Kerja Lebih Cepat

Menguasai terminal di **Radova OS** sebenarnya tidak menuntut kita untuk langsung menghafal puluhan perintah sekaligus. Cukup mulai dari hal-hal sederhana seperti `ls`, `cd`, dan pengelolaan file dasar. Seiring waktu, mengetik perintah di terminal akan terasa sama alaminya dengan mengklik ikon di desktop—bahkan sering kali jauh lebih cepat dan efisien.
