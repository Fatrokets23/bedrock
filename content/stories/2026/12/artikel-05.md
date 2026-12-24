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
title: "How to Use Noctalia Plugins"
issue:
  - "noctalia"
  - "plugins"
terms: "dekstop"
owner: "rakha-herlambang"
description: "A practical guide on how to find, install, enable, and manage plugin updates in Noctalia—both through the settings menu and terminal commands—to keep your Radova OS experience neat and safe."
---

# How to Use Noctalia Plugins

After briefly talking about the basic concept of plugins in Noctalia yesterday, this time I want to share my experience on how to use them day to day. Don't worry, the process isn't as complicated as it sounds. Everything can be managed through regular menus, without having to stress about memorizing technical details.

## Finding the Right Plugin

Before installing anything, I usually look around to see what plugins are available. There are two easy ways to do this:

* Directly through the **Settings → Plugins → Plugin Store** menu on the desktop.
* Browsing the full list in a web browser at [https://noctalia.dev/plugins](https://noctalia.dev/plugins).

In the built-in plugin store, options are sorted by the most recommended. We can also check the **Trending** tab to see what's currently popular, or sort them by name and most recently added. If we find a plugin useful, we just click the thumbs-up button to recommend it—no account needed.

## Installing and Enabling Plugins

There's one important thing I always keep in mind when using Noctalia: installed plugins aren't necessarily active right away. Everything stays off until we actually turn it on.

To enable them through the graphical interface:

1. Open **Settings → Plugins**.
2. Find the plugin you want, then flip the toggle next to its name. Noctalia will automatically download and enable it.
3. When you no longer need it, just flip the toggle again to disable it.

If a plugin has extra settings, a gear icon will appear on its row. I just click that icon to tweak the options as needed, such as adjusting the quality and save folder on the screen recorder.

If I ever want to add another plugin source beyond the built-in official and community sources, I just click the **Add source** button and enter a git repository URL or a local folder path on the computer.

## Managing via the Terminal

For those who prefer the quick route via the terminal, Noctalia also provides very easy-to-remember commands. For example, to see a list of all plugins along with their status:

```bash
noctalia msg plugins list
```

To enable or disable a specific plugin (for example, the screen recorder):

```bash
noctalia msg plugins enable noctalia/screen_recorder
noctalia msg plugins disable noctalia/screen_recorder
```

And to update plugins from the official source while automatically reloading them without needing to restart the desktop:

```bash
noctalia msg plugins update official
```

## On Updates and Compatibility

Interestingly, I don't have to bother checking for updates one by one. By default, Noctalia updates all plugin sources in the background at startup and every 6 hours. If a new plugin version turns out to be incompatible with the running version of Noctalia, the system won't force it to break; instead, it shows a warning label and keeps the older version that still works smoothly.

Every system certainly has its own way of managing appearances and extra features. However, from my experience using **Radova OS**, the workflow of installing and managing plugins in Noctalia feels very neat, safe, and welcoming even for brand-new users.
