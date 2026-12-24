---
date: 2026-12-25T09:00:00+07:00
sorts: 1
feat: 
  file: "cover.jpg"
  desc: "cover.jpg"
  capt: "caption data"
meta:
  file: "image.webp"
  desc: "Welcome to Radova Workshop Banner"
  capt: "caption data"
draft: false
title: "Tutorial Instalasi Radova Single Boot"
terms: "Installation"
owner: "Gibran Zizzami"
description: "Modul ini akan menjelaskan panduan cara instalasi penuh Linux Radova tanpa ada sistem operasi lain"
---

## Persiapan
Untuk download iso Linux Radova anda bisa mengakses ke website [radova](https://radova.org/) lalu klik tombol download.
![link download](link-download.jpeg)

Tahapan selanjutnya adalah membuat free space atau lokasi penyimpanan. Tahapan ini akan membuat ruang penyimpanan yang akan digunakan untuk instalasi Linux Radova. Ketik "Disk Management" di menu start dan pilih opsi "Create and format hard disk partitions".
![disk management](ketik-disk-management.jpg)

tampilan saat sudah masuk ke disk management seperti gambar di bawah.
![tampilan awal](tampilan-awal-disk-management.jpg)

Jika windows anda menggunakan bitlocker, dimatikan terlebih dahulu. Setelah itu, klik kanan pada partisi atau lokasi penyimpanan yang anda pilih lalu klik opsi "shrink volume".
![shrink volume](shrink-volume.jpg)

akan muncul tampilan seperti ini
![tampilan shrink volume](tampilan-shrink-volume.jpg)

Lalu anda isi jumlah partisi atau penyimpanan yang anda inginkan pada bagian "enter the amount of space to shrink in MB", total minimum partisi atau penyimpanan Linux Radova ini adalah 20GB. Total partisi atau penyimpanan ini yang nanti akan anda gunakan untuk Linux Radova anda.
![contoh total partisi](contoh-total-partisi.jpg)

Hasil dari shrink volume anda akan muncul seperti ini. Bagian unallocated itu adalah hasil dari shrink yang anda buat
![selesai shrink volume](tampilan-selesai-shrink-volume.jpg)

## Langkah pertama
Masuk ke instalasi radova dengan memilih menu Radova install menu (X86_64, UEFI) seperti gambar di bawah
![tampilan awal](tampilan-awal.jpg)

Ini adalah tampilan saat sudah masuk ke instalasi seperti gambar di bawah ini
![tampilan saat masuk](tampilan-saat-masuk-ke-instalasi.jpg)

## Langkah kedua
Lalu setelah masuk instalasi, ketik "radova-install" untuk memulai penginstalan
![ketik radova install](ketik-radova-install.jpg)

## Langkah ketiga
Setelah anda mengetik "radova-install" anda akan diminta penyimpanan pc atau laptop yang akan anda gunakan untuk instalasi Radova. karena anda hanya akan menginstall tanpa ada sistem operasi lain, Klik bagian "Yes, install"
![pemilihan free space](pemilihan-free-space-single-boot.jpg)

## Langkah keempat
Setelah itu, anda mengisi username untuk Linux Radova anda
![input username](input-username.jpg)

contoh penginputannya seperti ini
![contoh input username](contoh-input-username.jpg)

## Langkah kelima
Setelah anda mengisi username, anda membuat password untuk Linux Radova anda. Saat mengisi password, memang tidak muncul apa-apa, jadi itu bukanlah error
![input password](input-password.jpg)

## Langkah keenam 
Setelah anda membuat password, anda akan membuat hostname yang berfungsi untuk memberi nama laptop atau PC anda. Anda dibebaskan membuat hostname sesuai dengan kenyamanan anda
![input hostname](input-hostname.jpg)

contoh mengisi hostname seperti berikut
![contoh input hostname](contoh-input-hostname.jpg)

## Langkah ketujuh
Langkah selanjutnya adalah anda memilih layout keyboard yang akan digunakan di Linux Radova anda. Anda bisa scroll kebawah untuk mencari layout keyboard yang cocok dengan anda
![pemilihan country](pemilihan-country.jpg)

## Langkah ke delapan
Langkah selanjutnya adalah anda memilih region sesuai dengan negara atau benua anda berada. Scroll kebawah untuk mencari negara atau benua anda
![pemilihan region](pemilihan-region.jpg)

## Langkah ke sembilan
Langkah selanjutnya adalah anda memilih kota tempat anda berada
![pemilihan kota](pemilihan-kota.jpg)

## Langkah ke sepuluh
Setelah semua data terisi, akan muncul hasil data yang anda isi. Anda memvalidasi hasil isian data anda, jika ada data yang tidak sesuai anda bisa mengetik "no", jika sudah sesuai anda ketik "yes" sesuai instruksi pada gambar berikut
![konfirmasi data](konfirmasi-data.jpg)

lalu setelah itu, anda bisa menunggu proses instalasi sampai selesai. Jika proses instalasi sudah selesai, tampilannya akan seperti berikut
![tampilan selesai install](tampilan-jika-sudah-selesai-install.jpg)

Ternyata semudah itu. Ayo lakukan sendiri dan mulai gunakan Linux Radova sebagai sistem operasi anda

---
