---
kind: in-progress
title: DiskLLM
summary: Local language-model inference with an SSD-backed KV cache and bounded in-memory working set.
area: Memory-efficient inference
status: Under arXiv review
repo: https://github.com/shivnathtathe/diskllm
order: 2
---

DiskLLM uses a memory-mapped SSD cache and a bounded active window to reduce private process memory during local language-model inference. The [public repository](https://github.com/shivnathtathe/diskllm) describes the implementation, benchmark hardware, and measured trade-offs. The reported private memory figures do not include all RAM occupied by mapped pages, and the comparisons do not establish equivalent full-history attention at the configured context lengths.
