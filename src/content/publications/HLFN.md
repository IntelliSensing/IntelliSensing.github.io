---
title: "HLFN: A Hyperspectral-LiDAR Fusion Network with LiDAR-guided Channel-wise Adaptation"
description: "HLFN proposes a lightweight hyperspectral-LiDAR fusion network that leverages LiDAR-derived global structural information to adaptively recalibrate hyperspectral feature channels through a novel LiDAR-guided Channel-wise Adaptation (LCA) mechanism. By combining multi-scale spectral-spatial feature extraction, compact token representations, and Swin Transformer-based fusion, HLFN achieves strong land-cover classification performance on the Houston, Trento, and MUUFL datasets."
pubDate: 2026-10-21
venue: "IGARSS 2026"

authors:
  - "Siyuan Wan"
  - "Mugen Peng"
  - "Hongyu Wang"
  - "Yuanben Zhang"
  - "Conghao Li"
  - "Wenjia Xu"


tags:
  - "IGARSS 2026"
  - "Multimodal Fusion"
  - "HSI"
  - "LiDAR"

researchAreas:
  - "eo-applications"

image: "/assets/pub/HLFN.png"

paperSite: https://ieeexplore.ieee.org/document/11730578

paperUrl: "https://ieeexplore.ieee.org/document/11730578"

draft: false
---

## Abstract
Hyperspectral imagery (HSI) and LiDAR data provide complementary information for land-cover classification, combining rich spectral characteristics with robust structural information. However, effectively modeling cross-modal interactions under compact token representations remains challenging, as token-level mixing may lead to unstable optimization. To address this issue, we propose a Hyperspectral–LiDAR Fusion Network (HLFN) with a LiDAR-guided channel-wise adaptation mechanism. The proposed framework consists of four modules: (1) a hyperspectral feature extraction module that captures spectral–spatial correlations; (2) a LiDAR feature extraction module that constructs structure-aware tokens to capture complementary elevation patterns across spatial regions; (3) a LiDAR-guided channel-wise adaptation module that aggregates LiDAR tokens to derive global structural information and adaptively weights hyperspectral feature channels; (4) a Swin Transformer-based fusion module that further integrates the multimodal tokens for efficient and robust feature interaction, directly facilitating accurate classification. Experimental results on the widely used Houston, Trento, and MUUFL datasets show that our method achieves an overall classification accuracy of 98.86%. This superior performance surpasses existing CNN-based and Transformer-based methods, confirming the efficacy of the proposed dynamic token-wise fusion strategy.

## Method

Read the paper yourself.

## Experiments

Read the paper yourself.