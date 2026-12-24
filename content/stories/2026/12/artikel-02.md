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
title: "Getting to Know Basic Terminal Commands A Practical Guide for Radova OS Users"
issue:
  - "comand"
  - "linux"
terms: "linux"
owner: "rakha-herlambang"
description: "A practical beginner's guide to basic terminal commands on Linux (including Radova OS), covering everything from navigating directories to managing daily files quickly and efficiently."
---
# Getting to Know Basic Terminal Commands A Practical Guide for Radova OS Users

When I first switched to Linux, I often saw the black screen called the terminal as a complicated place meant only for technicians. In reality, behind its simple appearance, the terminal actually offers the fastest way for me to interact with the operating system—whether just to organize files, switch folders, or monitor device status.

Interestingly, even though many Linux distributions differ in several technical details, the basic commands for daily navigation and file management are almost always the same wherever I go. On **Radova OS**, getting used to a few of these simple commands really helps make my workflow faster and lighter.

## Navigating and Viewing Directory Contents

Before going far, the first thing I usually do in the terminal is navigate. I think of it like opening a *file manager*, just without needing to move a mouse.

To view the list of files and folders in the current location, I simply type:

```bash
ls
```

If I want to know the full path of the folder I am currently in, I use `pwd` (*print working directory*):

```bash
pwd
```

If I want to move to another folder—for example, entering the `Documents` folder—I use the `cd` (*change directory*) command:

```bash
cd Documents
```

If I want to go back one level to the previous folder, I just add two dots:

```bash
cd ..
```

## Managing Daily Files and Folders

Besides changing locations, the terminal is also very reliable for helping me create, copy, move, and delete files quickly.

To create a new folder, I use `mkdir`:

```bash
mkdir new_project
```

To quickly create an empty text file, I use `touch`:

```bash
touch notes.txt
```

If I want to copy a file to another folder, I use `cp`:

```bash
cp notes.txt new_project/
```

Meanwhile, to move a file or rename it at the same time, the command I use is `mv`:

```bash
mv notes.txt old_notes.txt
```

And if there is a file I no longer need, I can delete it using `rm`:

```bash
rm old_notes.txt
```

I need to be a bit careful with the `rm` command, because files deleted through the terminal do not go to the *trash*, but are immediately gone from the system.

## Reading File Contents and Clearing the Screen

Sometimes I just want to peek at the contents of a short text file without the hassle of opening a *text editor* app. For that, I can use the `cat` command:

```bash
cat notes.txt
```

And if the terminal screen starts feeling cluttered with lots of previous command output, I can tidy it right back up with a single word:

```bash
clear
```

## Small Steps That Make Work Faster

Mastering the terminal on **Radova OS** doesn't actually require me to memorize dozens of commands all at once. I just need to start with simple things like `ls`, `cd`, and basic file management. Over time, typing commands in the terminal will feel just as natural as clicking icons on the desktop—and often much faster and more efficient.
