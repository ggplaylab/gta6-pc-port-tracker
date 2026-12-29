# GTA 6 (GTA VI) PC Port Tracker & Compatibility Guide

> [简体中文 README](./README.zh.md) · Live interactive tracker & PC checker: **[GGPlayLab (gtavi.ggplaylab.com)](https://gtavi.ggplaylab.com/?lang=en&utm_source=github&utm_medium=readme)**

An automatically updated index of GTA 6 (GTA VI) community PC port progress, player benchmark rankings, project dossiers, and verified Windows startup requirements powered by **GGPlayLab**.

- **Last synced**: 2026-12-29 14:37 UTC+8
- **Tracked projects**: 206 community repositories & builds
- **Quick Links & Launcher**:
  - **[GGPlayLab Desktop Launcher (Windows x64 Download)](https://ggplaylab.com/launcher?lang=en&utm_source=github&utm_medium=readme)**
  - [Live Mission Route & Player Rankings](https://gtavi.ggplaylab.com/?lang=en&utm_source=github&utm_medium=readme)
  - [Can I Run It? (PC Compatibility Checker)](https://gtavi.ggplaylab.com/can-i-run?lang=en&utm_source=github&utm_medium=readme)
  - [Full Project Workbench & 7-Day Activity](https://gtavi.ggplaylab.com/porting?lang=en&utm_source=github&utm_medium=readme)
  - [Daily Ranking Reports & Bilingual News](https://gtavi.ggplaylab.com/news?lang=en&utm_source=github&utm_medium=readme)

---

## GGPlayLab Desktop Launcher (Windows x64)

A lightweight, security-first Windows desktop launcher and hardware compatibility radar for community GTA 6 (GTA VI) PC port builds:

- **Zero-trust verified distribution**: Ed25519 / Minisign signed updates, mandatory SHA-256 verification, withdrawal-aware protection, and zero unverified script or DLL execution.
- **True DirectX 12 hardware inspection**: Direct `ID3D12Device::CheckFeatureSupport` checks for SM 6.6, Mesh Shaders, DXR, and Wave32 under a strict single-adapter rule, plus AVX2 / x86-64-v3 CPU verification.
- **Lightweight & resilient downloads**: Compact Tauri v2 installer, HTTP `Range` resumable downloads, bandwidth cap, slow-mirror failover, and multi-mirror routing.
- **Zero-intrusion game folder handoff & transactional saves**: Never modifies or duplicates your game files, works across drives, and includes rollback plus crash-safe local save backups.
- **Native bilingual (`zh-Hans` / `en`) UI**: Integrated with GGPlayLab rankings, bilingual news, interactive map, and optional player accounts.

> Privacy & compliance: Contains **no GTA VI game files**; player accounts are strictly optional; anonymous telemetry and playtest reports require explicit opt-in and preview.  
> 👉 Go to **[Official Download Page (Windows x64)](https://ggplaylab.com/launcher?lang=en&utm_source=github&utm_medium=readme)**

---

## 1. Latest GTA 6 PC Port Leaderboard (Top 12)

| Rank | Project / Build | Player Score | Ray Tracing | Est. Reference FPS | Milestone |
| --- | --- | --- | --- | --- | --- |
| #1 | [**Suspect**](https://gtavi.ggplaylab.com/projects/DKSus17__Suspect?lang=en&utm_source=github&utm_medium=readme) | 96.2% | RT on | 28.8 FPS | playable |
| #2 | [**PengVIn**](https://gtavi.ggplaylab.com/projects/radicle.network__z2K8fticzSEZb5PF9YDFk2GHY3V3b?lang=en&utm_source=github&utm_medium=readme) | 96.0% | RT on | 37.7 FPS | playable |
| #3 | [**vodka-continued**](https://gtavi.ggplaylab.com/projects/codefloe.com__ClemEsBot1__vodka-continued?lang=en&utm_source=github&utm_medium=readme) | 95.7% | RT on | 29.9 FPS | playable |
| #4 | [**larp-more-better**](https://gtavi.ggplaylab.com/projects/larp-more-better__larp-more-better?lang=en&utm_source=github&utm_medium=readme) | 95.4% | RT on | 28.8 FPS | playable |
| #5 | [**mandy**](https://gtavi.ggplaylab.com/projects/MandyFR__mandy?lang=en&utm_source=github&utm_medium=readme) | 94.5% | RT on | 30.9 FPS | playable |
| #6 | [**coroq**](https://gtavi.ggplaylab.com/projects/radicle.network__z4UZCHMaBaq3yLXwHoG1q5DXVQL5U?lang=en&utm_source=github&utm_medium=readme) | 93.7% | RT on | 28.8 FPS | playable |
| #7 | [**victory-bogdy**](https://gtavi.ggplaylab.com/projects/radicle.network__zAcnoYcDAjaT2pVwiEwrtdHZ2DRk?lang=en&utm_source=github&utm_medium=readme) | 93.4% | RT on | 31.2 FPS | playable |
| #8 | [**Darner**](https://gtavi.ggplaylab.com/projects/radicle.network__z3ULDktgDAGeQZNxJa1e6gfoNzFzt?lang=en&utm_source=github&utm_medium=readme) | 92.9% | RT on | 30.1 FPS | playable |
| #9 | [**vcrr**](https://gtavi.ggplaylab.com/projects/sh4rron__vcrr?lang=en&utm_source=github&utm_medium=readme) | 90.3% | RT on | 27.4 FPS | playable |
| #10 | **vodka-rdna** | 89.4% | RT on | 31.9 FPS | playable |
| #11 | [**Palmline**](https://gtavi.ggplaylab.com/projects/DismalWraps__Palmline?lang=en&utm_source=github&utm_medium=readme) | 89.0% | RT on | 24.9 FPS | playable |
| #12 | **larpcity** | 86.5% | RT on | 21.8 FPS | playable |

---

## 2. Verified Windows Startup Requirements

Verified community PC builds target **64-bit Windows 10/11** and generally require an **AVX2 CPU**, a **DirectX 12 Mesh Shaders GPU** (GeForce RTX 20-series / Radeon RX 6000-series / Intel Arc or newer; Turing GTX 16 supports Mesh Shaders but lacks hardware RT/DLSS), **32–64 GB RAM**, and an **NVMe SSD**. Native macOS (including Apple Silicon), Windows on ARM, and pre-Mesh-Shader GPUs (Pascal GTX 10-series, Polaris RX 500-series) are not supported.

| Project | Verified Startup Requirements |
| --- | --- |
| ReVIctory | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 32 GB RAM min (64 GB rec) |
| [VIctory-NVIDIA](https://gtavi.ggplaylab.com/projects/victory-nvidia?lang=en&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · NVIDIA RTX · 32 GB RAM min · SSD |
| [AnyXboxX](https://gtavi.ggplaylab.com/projects/anyxboxx?lang=en&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 32 GB RAM rec · 30 GB free |
| [Leonida](https://gtavi.ggplaylab.com/projects/ProjectLeonidaL__leonida?lang=en&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders |
| [LNX-victory](https://gtavi.ggplaylab.com/projects/Linox-IDK__LNX-victory?lang=en&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders |
| [flamingo](https://gtavi.ggplaylab.com/projects/realblastex__flamingo?lang=en&utm_source=github&utm_medium=readme) | Windows 11 x64 |

👉 Test your exact GPU/CPU/RAM against community test logs at **[gtavi.ggplaylab.com/can-i-run](https://gtavi.ggplaylab.com/can-i-run?lang=en&utm_source=github&utm_medium=readme)**, or jump straight to a GPU breakdown:

- [Can RTX 4060 Run GTA 6?](https://gtavi.ggplaylab.com/can-i-run/rtx-4060?lang=en&utm_source=github&utm_medium=readme) · [RTX 3060 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-3060-12gb?lang=en&utm_source=github&utm_medium=readme) · [RTX 4070 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-4070?lang=en&utm_source=github&utm_medium=readme) · [RTX 5070 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-5070?lang=en&utm_source=github&utm_medium=readme)
- [RX 7800 XT 16GB](https://gtavi.ggplaylab.com/can-i-run/rx-7800-xt?lang=en&utm_source=github&utm_medium=readme) · [GTX 1660 Super](https://gtavi.ggplaylab.com/can-i-run/gtx-1660-super?lang=en&utm_source=github&utm_medium=readme) · [GTX 1060 6GB](https://gtavi.ggplaylab.com/can-i-run/gtx-1060-6gb?lang=en&utm_source=github&utm_medium=readme) · [RX 580 8GB](https://gtavi.ggplaylab.com/can-i-run/rx-580-8gb?lang=en&utm_source=github&utm_medium=readme)
- [Steam Deck Assessment](https://gtavi.ggplaylab.com/can-i-run/steam-deck?lang=en&utm_source=github&utm_medium=readme) · [ROG Ally / Radeon 780M](https://gtavi.ggplaylab.com/can-i-run/rog-ally-780m?lang=en&utm_source=github&utm_medium=readme)

---

## 3. Citing This Tracker

> Hardware compatibility & benchmark data via [GGPlayLab](https://gtavi.ggplaylab.com/can-i-run?lang=en) ([Live Port Tracker](https://gtavi.ggplaylab.com/porting?lang=en))

---

## Disclaimer

This repository and GGPlayLab are independent community tracking resources with **no affiliation with Rockstar Games or Take-Two Interactive**. No copyrighted game files, builds, or pirated downloads are hosted here.
