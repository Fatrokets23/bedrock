---
date: 2026-12-25T01:20:00+07:00
feat: 
  file: "cover.jpg"
  desc: "cover.jpg"
  capt: "caption data"
meta:
  file: "network-banner.webp"
  desc: "Radova Network & Firewall Workshop Banner"
  capt: "Networking basics with Radova"
draft: false
title: "Getting to Know Pacman: A Practical Way to Manage Applications on Radova OS"
issue:
  - "linux"
  - "comand"
  - "pacman"
terms: "package manager"
owner: "Rakha Herlambang"
description: "A practical beginner's guide on how to search, install, update, and remove applications using pacman on Linux (including Radova OS) quickly and cleanly right from the terminal."
---

# Getting to Know Pacman: A Practical Way to Manage Applications on Radova OS

As a Linux user, there is one thing I almost certainly encounter from day one: managing applications with **pacman**. Unlike other operating systems that rely on graphical app stores or installer files that have to be downloaded one by one, here I can handle installing, updating, and removing software directly from the terminal.

At first glance, it might look technical and perhaps a bit intimidating. However, once I understood the pattern behind its basic commands, the way `pacman` works actually felt far more logical, faster, and easier to remember than having to click through numerous menus.

## One Command to Install and Update

The first command that most frequently accompanies my daily workflow is the `-S` flag (short for *Sync*). Its function is simple: downloading and installing packages directly from the official repositories.

```bash
sudo pacman -S package_name
```

In addition to installing new applications, `-S` is also the backbone when I want to keep my system up to date. By combining it with the `-y` flag (refreshing the package database) and `-u` (updating the system), I can synchronize the repositories and update all installed applications to their latest versions at once.

```bash
sudo pacman -Syu
```

Getting into the habit of running `pacman -Syu` before installing a new package is a small but important step. That way, my system stays consistent and free from dependency version mismatch issues.

## Cleaning Up Applications Without Leaving Leftovers

Just like installing, removing applications that are no longer used can also be done quickly using the `-R` flag (short for *Remove*).

```bash
sudo pacman -R package_name
```

Although practical, the basic command above only removes the main package itself. Often, there are additional dependencies that were installed alongside the application and are no longer needed by any other program. To remove them cleanly as well, I simply add the `-s` flag:

```bash
sudo pacman -Rs package_name
```

If I want an even cleaner removal—including deleting system configuration files left behind by the application—I can use the `-ns` combination:

```bash
sudo pacman -Rns package_name
```

With just these two basic patterns, `-S` and `-R`, most of my daily software management needs are already covered. It is simple, efficient, and gives me full control over what is installed on the system.

## Searching and Checking Packages with `pacman -Q` and `-Ss`

Before installing an application, I sometimes forget the exact name of the package in the repository. To search for it on the repository server, I use the `-Ss` command:

```bash
pacman -Ss keyword
```

Meanwhile, to manage or check applications that are **already installed** on my computer, I use the `-Q` flag (short for *Query*). For example, to view the complete list of installed packages:

```bash
pacman -Q
```

Or if I want to see which packages are actually "orphan" packages—that is, old dependencies that are no longer required by any application:

```bash
pacman -Qdt
```

If a list shows up from that command, I can clean them all up at once to keep my storage space free.

## Clearing Package Cache with `pacman -Sc`

Every time I download and install an application, `pacman` stores the installer files (cache) on the system. This is useful if I ever need to *downgrade* an application's version, but over time its size can bloat.

To clear the cache of packages that are no longer installed on the system, I use:

```bash
sudo pacman -Sc
```

## A Streamlined Experience on Radova OS

At first, typing commands like `-Syu`, `-Rns`, or `-Ss` might feel a bit unfamiliar. However, once I got used to it, the workflow of using `pacman` actually felt very efficient and gave me full control over what goes into and out of the operating system.

Every Linux distribution certainly has its own strengths and approaches suited to different user preferences. For me personally, however, using **Radova OS** makes the experience of managing applications and maintaining the system feel much easier and more practical. Everything runs neatly and lightly, and without needing to open multiple windows, I can finish all system maintenance in a matter of seconds.
