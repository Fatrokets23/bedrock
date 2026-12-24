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
title: "Cara Menggunakan Noctalia Plugins"
issue:
  - "noctalia"
  - "plugins"
terms: "dekstop"
owner: "rakha-herlambang"
description: "Panduan praktis untuk mencari, memasang, mengaktifkan, hingga mengelola pembaruan plugin di Noctalia, baik melalui menu pengaturan maupun perintah terminal, agar pengalaman memakai Radova OS tetap rapi dan aman."
---

# Cara Menggunakan Noctalia Plugins

Setelah kemarin saya sempat bercerita soal konsep dasar plugin di Noctalia, kali ini saya mau berbagi pengalaman bagaimana cara menggunakannya sehari hari. Tenang saja, prosesnya tidak serumit yang dibayangkan. Semuanya bisa diatur lewat tampilan menu biasa, tanpa perlu pusing menghafal hal teknis.

## Mencari Plugin yang Cocok

Sebelum mulai memasang, saya biasanya mencari tahu dulu plugin apa saja yang tersedia. Ada dua cara gampang untuk melakukan ini:

* Langsung lewat menu **Pengaturan → Plugin → Toko Plugin** di dalam desktop.
* Melihat daftar lengkapnya lewat browser di [https://noctalia.dev/plugins](https://noctalia.dev/plugins).

Di toko plugin bawaan, pilihannya diurutkan dari yang paling banyak direkomendasikan. Kita juga bisa melihat tab **Trending** untuk mencari plugin yang sedang ramai dipakai, atau mengurutkannya berdasarkan nama dan yang paling baru ditambahkan. Kalau ada plugin yang menurut kita berguna, kita cukup klik tombol jempol ke atas untuk ikut merekomendasikannya tanpa perlu bikin akun.

## Memasang dan Mengaktifkan Plugin

Ada satu hal penting yang selalu saya ingat saat memakai Noctalia: plugin yang sudah terpasang belum tentu langsung aktif. Semuanya tetap diam sampai kita benar benar menyalakannya.

Untuk mengaktifkannya lewat tampilan grafis:

1. Buka **Pengaturan → Plugin**.
2. Cari plugin yang diinginkan, lalu geser tombol aktifkan di samping namanya. Noctalia akan otomatis mengunduh dan menyalakannya.
3. Kalau nanti sudah tidak terpakai, cukup geser lagi tombolnya untuk menonaktifkan.

Jika ada plugin yang punya pengaturan tambahan, akan muncul ikon roda gigi di barisnya. Saya tinggal mengklik ikon tersebut untuk menyesuaikan pilihan sesuai kebutuhan, misalnya mengatur kualitas dan folder penyimpanan pada perekam layar.

Kalau suatu saat saya ingin menambah sumber plugin lain di luar sumber resmi dan komunitas bawaan, saya tinggal menekan tombol **Tambah sumber**, lalu memasukkan alamat repositori git atau lokasi folder di komputer.

## Mengatur Lewat Terminal

Bagi yang lebih suka cara cepat lewat terminal, Noctalia juga menyediakan perintah yang sangat mudah diingat. Misalnya, untuk melihat daftar semua plugin beserta statusnya:

```bash
noctalia msg plugins list
```

Untuk mengaktifkan atau mematikan plugin tertentu (contohnya perekam layar):

```bash
noctalia msg plugins enable noctalia/screen_recorder
noctalia msg plugins disable noctalia/screen_recorder
```

Dan untuk memperbarui plugin dari sumber resmi sekaligus memuat ulang otomatis tanpa perlu restart desktop:

```bash
noctalia msg plugins update official
```

## Soal Pembaruan dan Kecocokan

Menariknya, saya tidak perlu repot mengecek pembaruan satu per satu. Secara bawaan, Noctalia akan memperbarui semua sumber plugin di latar belakang saat komputer menyala dan setiap 6 jam sekali. Kalau ada plugin baru yang ternyata belum cocok dengan versi Noctalia yang sedang berjalan, sistem tidak akan memaksanya rusak, melainkan memberi label peringatan dan tetap menyimpan versi lama yang masih berjalan lancar.

Setiap sistem tentu punya caranya masing masing dalam mengatur tampilan dan fitur tambahan. Namun dari pengalaman saya memakai **Radova OS**, alur memasang dan mengatur plugin di Noctalia terasa sangat rapi, aman, dan ramah bahkan untuk pengguna baru sekalipun.
