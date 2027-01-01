---
repo: self-host-digital-photo-frame
title: Self-Hosted Digital Photo Frame
summary: Lightweight Go media streaming API paired with MagicMirror² on a Raspberry Pi 3B to stream photos and videos seamlessly.
featured: true
order: 1
tags: [go, raspberry-pi, magicmirror, self-hosted, media]
---

## Overview

A lightweight, self-hosted digital photo and video frame built for a **Raspberry Pi 3B**. Instead of relying on cloud-locked frames, a small Go service handles media indexing and streaming while MagicMirror² drives the display layer.

## Architecture

```mermaid
flowchart LR
    Storage[("Local / NAS Media")] --> API["Go Media Stream API"]
    API -->|HTTP Stream / Slideshow| MM["MagicMirror² Client"]
    MM --> Display["Raspberry Pi 3B HDMI Display"]
```

## Key Highlights

- Low memory footprint tuned for Raspberry Pi 3B hardware.
- Supports both still photography and video playback over a local network.
- Zero external cloud subscription dependencies.
