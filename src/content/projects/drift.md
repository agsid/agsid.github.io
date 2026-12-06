---
title: "Drift"
summary: "My own web browser — a floating Zen/Arc-style sidebar, built-in ad and tracker blocking, and dev tools for testing sites on phone and tablet sizes."
tags: ["Electron", "JavaScript", "React", "Chromium"]
github: "https://github.com/agsid/drift-browser"
color: "#f472b6"
featured: false
order: 0
date: 2026-12-05
---

<div class="not-prose mb-8 flex flex-wrap items-center gap-3">
  <a href="https://github.com/agsid/drift-browser/releases/latest/download/Drift-Setup.exe" class="rounded-full bg-[color:var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white">Download for Windows ↓</a>
  <a href="https://github.com/agsid/drift-browser/releases/latest/download/Drift.AppImage" class="rounded-full border-2 border-black/80 px-5 py-2.5 text-sm font-semibold dark:border-white/70">Download for Linux ↓</a>
</div>

## Overview

Drift is a web browser I built on Chromium (through Electron). It started from wanting Zen Browser's look with Brave's privacy, then grew into the browser I use every day.

## What it does

- **Floating sidebar** with vertical tabs, pinned apps, workspaces with emoji icons, and Media / Downloads / History panels. It shrinks to a strip of site icons and expands when you hover it.
- **Shields** block ads, trackers and cookie banners, remove tracking parameters from links, and block third-party cookies.
- **Ctrl+T** opens a search box over a blurred page, with your open tabs, top sites and history.
- **Island**: a black pill at the top of the page shows what's playing, with play/pause on hover. Notifications grow out of it.
- **Screenshots**: drag an area to copy it to the clipboard.
- **Dev tools**: Ctrl+D shows phone and tablet views and a docked console. Localhost pages get an orange glow so you always know you're on a dev build.
- **Chrome extensions** install straight from the Chrome Web Store.

## Install

- **Windows**: run `Drift-Setup.exe`. It installs Drift for your user (no admin needed) and opens it. The app isn't code-signed yet, so Windows may warn you first: click *More info → Run anyway*.
- **Linux**: make the AppImage executable (`chmod +x Drift.AppImage`) and open it.

After that Drift keeps itself up to date: new versions download in the background and install the next time you close it.
