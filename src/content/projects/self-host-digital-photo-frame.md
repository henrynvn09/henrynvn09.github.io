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

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/self-host-digital-photo-frame-light.svg" alt="Self-Hosted Digital Photo Frame diagram" width="1051" height="106" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/self-host-digital-photo-frame-dark.svg" alt="Self-Hosted Digital Photo Frame diagram" width="1051" height="106" loading="lazy" decoding="async" />
</figure>

## Key Highlights

- Low memory footprint tuned for Raspberry Pi 3B hardware.
- Supports both still photography and video playback over a local network.
- Zero external cloud subscription dependencies.
