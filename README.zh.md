# GTA 6 (GTA VI) PC 移植进度追踪 · 中文导航与实测榜

> [English README](./README.md) · 实时交互版与电脑配置检测请访问 **[GGPlayLab (gtavi.ggplaylab.com)](https://gtavi.ggplaylab.com/?lang=zh&utm_source=github&utm_medium=readme)**

本仓库每日自动同步 **GGPlayLab** 公开观测数据，汇总《GTA 6 (GTA VI)》社区 PC 移植项目的最新进度评分、玩家众测帧率、独立项目档案与 Windows 启动硬性要求。

- **最近同步时间**：2026-12-29 14:37 UTC+8
- **当前收录项目**：206 个社区仓库/构建
- **在线工具与客户端直达**：
  - **[GGPlayLab 桌面启动器（Windows x64 官方下载）](https://ggplaylab.com/launcher?lang=zh&utm_source=github&utm_medium=readme)**
  - [实时进度榜与任务路线](https://gtavi.ggplaylab.com/?lang=zh&utm_source=github&utm_medium=readme)
  - [我的电脑能跑吗？（在线硬件配置检测）](https://gtavi.ggplaylab.com/can-i-run?lang=zh&utm_source=github&utm_medium=readme)
  - [全部项目档案与 7 天提交活跃度](https://gtavi.ggplaylab.com/porting?lang=zh&utm_source=github&utm_medium=readme)
  - [每日榜单日报与双语技术资讯](https://gtavi.ggplaylab.com/news?lang=zh&utm_source=github&utm_medium=readme)

---

## GGPlayLab 桌面客户端（Windows x64）

一款面向《GTA 6 (GTA VI)》社区 PC 移植构建的轻量级安全启动与硬件检测客户端：

- **零信任安全分发**：Ed25519 / Minisign 签名强校验更新、下载文件 SHA-256 校验、远端坏包自动撤回保护，不暗中执行未审核脚本或未校验 DLL。
- **真 DirectX 12 底层硬件体检**：调用 `ID3D12Device::CheckFeatureSupport` 检测 SM 6.6 / Mesh Shaders / DXR / Wave32，遵守多显卡单卡原则并核验 AVX2 / x86-64-v3。
- **轻量安装与弱网友好**：Tauri v2 原生轻量壳、HTTP `Range` 断点续传、限速与慢源自动切换、官方及多镜像线路加速。
- **零侵入游戏目录与事务级存档保护**：不修改或复制 200GB+ 游戏本体、支持跨盘安装、异常自动恢复的本地存档库与一键回滚。
- **原生中英双语与观察站生态**：直连 GGPlayLab 实时榜单、双语快讯、交互地图与可选玩家账号。

> 合规与隐私说明：客户端**不含任何《GTA VI》游戏文件**；玩家账号完全可选；匿名统计与实测上报仅在用户主动授权并预览后发送。  
> 👉 前往 **[官方下载页（Windows x64）](https://ggplaylab.com/launcher?lang=zh&utm_source=github&utm_medium=readme)**

---

## 一、最新 GTA 6 PC 移植排行榜（Top 12）

| 排名 | 项目 / 构建 | 玩家众测分 | 光追模式 | 参考机估算帧率 | 当前阶段 |
| --- | --- | --- | --- | --- | --- |
| #1 | [**Suspect**](https://gtavi.ggplaylab.com/projects/DKSus17__Suspect?lang=zh&utm_source=github&utm_medium=readme) | 96.2% | 开光追 | 28.8 FPS | playable |
| #2 | [**PengVIn**](https://gtavi.ggplaylab.com/projects/radicle.network__z2K8fticzSEZb5PF9YDFk2GHY3V3b?lang=zh&utm_source=github&utm_medium=readme) | 96.0% | 开光追 | 37.7 FPS | playable |
| #3 | [**vodka-continued**](https://gtavi.ggplaylab.com/projects/codefloe.com__ClemEsBot1__vodka-continued?lang=zh&utm_source=github&utm_medium=readme) | 95.7% | 开光追 | 29.9 FPS | playable |
| #4 | [**larp-more-better**](https://gtavi.ggplaylab.com/projects/larp-more-better__larp-more-better?lang=zh&utm_source=github&utm_medium=readme) | 95.4% | 开光追 | 28.8 FPS | playable |
| #5 | [**mandy**](https://gtavi.ggplaylab.com/projects/MandyFR__mandy?lang=zh&utm_source=github&utm_medium=readme) | 94.5% | 开光追 | 30.9 FPS | playable |
| #6 | [**coroq**](https://gtavi.ggplaylab.com/projects/radicle.network__z4UZCHMaBaq3yLXwHoG1q5DXVQL5U?lang=zh&utm_source=github&utm_medium=readme) | 93.7% | 开光追 | 28.8 FPS | playable |
| #7 | [**victory-bogdy**](https://gtavi.ggplaylab.com/projects/radicle.network__zAcnoYcDAjaT2pVwiEwrtdHZ2DRk?lang=zh&utm_source=github&utm_medium=readme) | 93.4% | 开光追 | 31.2 FPS | playable |
| #8 | [**Darner**](https://gtavi.ggplaylab.com/projects/radicle.network__z3ULDktgDAGeQZNxJa1e6gfoNzFzt?lang=zh&utm_source=github&utm_medium=readme) | 92.9% | 开光追 | 30.1 FPS | playable |
| #9 | [**vcrr**](https://gtavi.ggplaylab.com/projects/sh4rron__vcrr?lang=zh&utm_source=github&utm_medium=readme) | 90.3% | 开光追 | 27.4 FPS | playable |
| #10 | **vodka-rdna** | 89.4% | 开光追 | 31.9 FPS | playable |
| #11 | [**Palmline**](https://gtavi.ggplaylab.com/projects/DismalWraps__Palmline?lang=zh&utm_source=github&utm_medium=readme) | 89.0% | 开光追 | 24.9 FPS | playable |
| #12 | **larpcity** | 86.5% | 开光追 | 21.8 FPS | playable |

> 查看完整榜单、历史每日趋势曲线与样本明细，请访问 [GGPlayLab 首页](https://gtavi.ggplaylab.com/?lang=zh&utm_source=github&utm_medium=readme#labRankings)。

---

## 二、已核实的 Windows 启动硬性要求速查

绝大多数已核实的 GTA 6 社区 PC 移植构建要求 **64 位 Windows 10/11**、**AVX2 处理器** 与 **DirectX 12 Mesh Shaders 显卡**（RTX 20 系 / RX 6000 系 / Intel Arc 及以上；GTX 16 系虽支持 Mesh Shaders 但缺少硬件光追与 DLSS），建议 **32–64 GB 内存 + NVMe SSD**。**GTX 10 系、RX 500 系老卡、原生 macOS（含 Apple Silicon）及 Windows on ARM 无法通过显卡或系统门槛。**

| 项目 | 已核实启动要求 |
| --- | --- |
| ReVIctory | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 最低 32 GB 内存（推荐 64 GB） |
| [VIctory-NVIDIA](https://gtavi.ggplaylab.com/projects/victory-nvidia?lang=zh&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · NVIDIA RTX · 最低 32 GB 内存 · SSD |
| [AnyXboxX](https://gtavi.ggplaylab.com/projects/anyxboxx?lang=zh&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 推荐 32 GB 内存 · 30 GB 可用空间 |
| [Leonida](https://gtavi.ggplaylab.com/projects/ProjectLeonidaL__leonida?lang=zh&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders |
| [LNX-victory](https://gtavi.ggplaylab.com/projects/Linox-IDK__LNX-victory?lang=zh&utm_source=github&utm_medium=readme) | Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders |
| [flamingo](https://gtavi.ggplaylab.com/projects/realblastex__flamingo?lang=zh&utm_source=github&utm_medium=readme) | Windows 11 x64 |

👉 不确定自己的显卡和 CPU 是否达标？直接打开 **[在线配置检测工具](https://gtavi.ggplaylab.com/can-i-run?lang=zh&utm_source=github&utm_medium=readme)**，或查看热门显卡/掌机实测专题：

- [RTX 4060 8GB 能玩 GTA 6 吗？](https://gtavi.ggplaylab.com/can-i-run/rtx-4060?lang=zh&utm_source=github&utm_medium=readme) · [RTX 3060 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-3060-12gb?lang=zh&utm_source=github&utm_medium=readme) · [RTX 4070 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-4070?lang=zh&utm_source=github&utm_medium=readme) · [RTX 5070 12GB](https://gtavi.ggplaylab.com/can-i-run/rtx-5070?lang=zh&utm_source=github&utm_medium=readme)
- [RX 7800 XT 16GB](https://gtavi.ggplaylab.com/can-i-run/rx-7800-xt?lang=zh&utm_source=github&utm_medium=readme) · [GTX 1660 Super](https://gtavi.ggplaylab.com/can-i-run/gtx-1660-super?lang=zh&utm_source=github&utm_medium=readme) · [GTX 1060 6GB](https://gtavi.ggplaylab.com/can-i-run/gtx-1060-6gb?lang=zh&utm_source=github&utm_medium=readme) · [RX 580 8GB](https://gtavi.ggplaylab.com/can-i-run/rx-580-8gb?lang=zh&utm_source=github&utm_medium=readme)
- [Steam Deck 掌机评估](https://gtavi.ggplaylab.com/can-i-run/steam-deck?lang=zh&utm_source=github&utm_medium=readme) · [ROG Ally / Radeon 780M](https://gtavi.ggplaylab.com/can-i-run/rog-ally-780m?lang=zh&utm_source=github&utm_medium=readme)

---

## 三、数据引用与常见问题（FAQ）

> 如需在评测文章、视频或开源列表引用本站实时硬件与众测数据，可直接附注：  
> `数据来源：[GGPlayLab](https://gtavi.ggplaylab.com/?lang=zh)（在线配置检测：https://gtavi.ggplaylab.com/can-i-run?lang=zh）`

1. **《GTA 6》官方 PC 版出了吗？**  
   Rockstar Games 尚未公布《GTA 6》官方 PC 版发售日期。本仓库追踪的均为社区民间技术实验与兼容层项目。
2. **现在能完整通关吗？**  
   目前领先项目已能进入游戏并加载部分地图，但仍普遍存在画面瑕疵、显存/内存开销大与随机崩溃问题，尚非稳定的完整通关版本。
3. **本仓库提供游戏本体或下载链接吗？**  
   **不提供。** 本仓库与 GGPlayLab 仅做公开技术进度观测、实测数据整理与硬件兼容性说明，与 Rockstar Games、Take-Two Interactive 无任何隶属或合作关系。请支持官方正版发行。
