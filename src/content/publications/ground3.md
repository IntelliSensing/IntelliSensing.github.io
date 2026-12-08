---
title: "Ground3: Large Multimodal Model for Grounded Detection across Optical, SAR, and Text Modalities"
description: "We propose multimodal reference-guided grounding across optical, SAR and text references in remote sensing, build Ground3-Bench and Ground3-160K, and train Ground3 with contrastive alignment via modality experts and modality-aware GRPO."
pubDate: 2026-12-01
venue: "AAAI 2027"
authors:
  - "Ruiqing Yu"
  - "Jiancheng Pan"
  - "Yanxing Liu"
  - "Jiuniu Wang"
  - "Wenjia Xu"
tags:
  - "AAAI 2027"
  - "Multimodal LLMs"
  - "Remote Sensing"
  - "SAR"
  - "Visual Grounding"
researchAreas:
  - "multimodal-llms"
  - "eo-applications"

image: /assets/pub/ground3.jpg
paperSite: ground3
paperUrl: "https://arxiv.org/abs/2612.11050"
codeUrl: "https://github.com/IntelliSensing/Ground3"
links:
  - label: "Model (HuggingFace)"
    url: "https://huggingface.co/BenQing2002/Ground3"
  - label: "Ground3-Train"
    url: "https://huggingface.co/datasets/BenQing2002/Ground3-Train"
  - label: "Ground3-Bench"
    url: "https://huggingface.co/datasets/BenQing2002/Ground3-Bench"
draft: false
---

## Abstract

Multimodal large language models (MLLMs) are increasingly applied to remote-sensing grounding, but existing approaches remain confined to text reference-guided grounding. We propose Multimodal Reference-Guided Grounding, unifying visual- and text-reference-guided grounding across optical (OPT), SAR, and text. We construct Ground3-Bench, a manually verified benchmark covering six reference–target settings, and Ground3-160K, a large-scale training dataset with both visual and text references. Ground3 is trained with a three-stage pipeline (reference-guided grounding warmup, Contrastive Alignment via Modality Experts, and Modality-Aware GRPO) and reaches 76.9%/75.6% overall F1 under visual/text references, exceeding the strongest fine-tuned baseline by 9.3/9.5 points. A training-free Reference Token Compression strategy cuts LLM computation by 48.4% while matching the full-token F1.
