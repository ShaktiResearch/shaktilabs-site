---
kind: preprint
title: 'True 4-Bit Quantized Convolutional Neural Network Training on CPU: Achieving Full-Precision Parity'
summary: Trains a VGG-style CNN from scratch at 4-bit weight precision on commodity CPUs using standard PyTorch operations.
area: Low-precision training
authors: [Shivnath Tathe]
date: '2026-03-14'
archive: arXiv
identifier: 'arXiv:2603.13931'
doi: '10.48550/arXiv.2603.13931'
record: https://arxiv.org/abs/2603.13931
pdf: https://arxiv.org/pdf/2603.13931
repo: https://github.com/shivnathtathe/vgg4bit-and-simpleresnet4bit
tags: [4-bit quantization, Quantization-aware training, CPU training, CIFAR-10, CIFAR-100]
---

Low-precision neural network training has emerged as a promising direction for reducing computational costs and democratizing access to deep learning research. However, existing 4-bit quantization methods either rely on expensive GPU infrastructure or suffer from significant accuracy degradation. In this work, we present a practical method for training convolutional neural networks at true 4-bit precision using standard PyTorch operations on commodity CPUs. We introduce a novel tanh-based soft weight clipping technique that, combined with symmetric quantization, dynamic per-layer scaling, and straight-through estimators, achieves stable convergence and competitive accuracy. Training a VGG-style architecture with 3.25 million parameters from scratch on CIFAR-10, our method achieves 92.34% test accuracy on Google Colab's free CPU tier -- matching full-precision baseline performance (92.5%) with only a 0.16% gap. We further validate on CIFAR-100, achieving 70.94% test accuracy across 100 classes with the same architecture and training procedure, demonstrating that 4-bit training from scratch generalizes to harder classification tasks. Both experiments achieve 8x memory compression over FP32 while maintaining exactly 15 unique weight values per layer throughout training. We additionally validate hardware independence by demonstrating rapid convergence on a consumer mobile device (OnePlus 9R), achieving 83.16% accuracy in only 6 epochs. To the best of our knowledge, no prior work has demonstrated 4-bit quantization-aware training achieving full-precision parity on standard CPU hardware without specialized kernels or post-training quantization.
