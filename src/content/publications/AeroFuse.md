---
title: "AeroFuse: A Robust and Lightweight HSI–LiDAR Fusion Framework for Onboard Remote Sensing"
description: "AeroFuse proposes a robust and lightweight HSI-LiDAR fusion framework for resource-constrained onboard remote sensing, addressing spectral degradation, cross-modal spatial misalignment, and limited computational resources. It introduces geometry-anchored spectral encoding (Anchor-Enc), gated bidirectional cross-modal attention (Bridge-Attn), and LiDAR tokenization to improve fusion robustness and computational efficiency, achieving competitive performance across five benchmarks with approximately 0.7 million parameters and 0.1 GFLOPs per forward pass."
pubDate: 2026-11-11
venue: "TGRS 2026"

authors:
  - "Siyuan Wan"
  - "Jiuniu Wang"
  - "Mugen Peng"
  - "Yuanben Zhang"
  - "Wenjia Xu"


tags:
  - "TGRS 2026"
  - "Multimodal Fusion"
  - "HSI"
  - "LiDAR"

researchAreas:
  - "eo-applications"


image: "/assets/pub/AeroFuse.png"

paperSite: https://ieeexplore.ieee.org/document/11793208

paperUrl: "https://ieeexplore.ieee.org/document/11793208"
codeUrl: "https://github.com/SiyuanWan99/AeroFuse"

draft: false
---

## Abstract

Artificial intelligence and onboard computing are moving remote sensing from the traditional “acquire-then-downlink” mode toward real-time interpretation directly on airborne platforms. Since the joint data volume of hyperspectral imagery (HSI) and light detection and ranging (LiDAR) often exceeds the downlink budget, HSI–LiDAR fusion is increasingly expected to run onboard. Onboard fusion, however, faces three practical issues: spectral degradation caused by noise and radiometric disturbances, cross-modal spatial misalignment, and tight limits on computation, power, and latency. We present AeroFuse, a robust and lightweight fusion framework that handles each issue with a dedicated design. A geometry-anchored spectral encoder (Anchor-Enc) uses the stable LiDAR-derived geometry as a structural reference to stabilize degraded spectral features. A bidirectional bridge attention module (Bidirectional Bridge-Attn) with gated residual fusion builds feature-level cross-modal correspondence without an explicit registration module, improving tolerance to moderate spatial offsets. LiDAR Tokenization compresses the LiDAR stream into a few tokens to bound the cost of cross-modal interaction, and a lightweight conformer-based classifier operates on the resulting compact token set. Experiments on five HSI–LiDAR/DSM benchmarks (Houston, Trento, MUUFL, Houston2018, and Augsburg) show that AeroFuse achieves accuracy competitive with or better than recent fusion networks, e.g., 93.13% overall accuracy (OA) on Houston, with about 0.7 M parameters and 0.1 GFLOPs per forward pass. Additional evaluations further verify its generalization across different airborne sensing conditions. Deployment tests on an embedded NVIDIA Jetson AGX Orin module demonstrate the efficiency of AeroFuse for onboard HSI–LiDAR interpretation.

## Method

Read the paper yourself.

## Experiments

Read the paper yourself.