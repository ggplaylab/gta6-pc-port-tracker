#!/usr/bin/env node
/**
 * Generate bilingual README.md (English primary) & README.zh.md (Simplified Chinese) for a public
 * GitHub GTA 6 (GTA VI) PC Port Tracker & Navigation repository backed by GGPlayLab.
 *
 * Usage:
 *   node scripts/generate_github_tracker_readme.mjs --out docs/github-tracker-template
 *   node scripts/generate_github_tracker_readme.mjs --snapshot .runtime/edge-mission-log.cZ4TGz/published.json --out docs/github-tracker-template
 *   node scripts/generate_github_tracker_readme.mjs --base-url https://gtavi.ggplaylab.com --out docs/github-tracker-template
 */
import fs from "node:fs";
import path from "node:path";

const SITE_ROOT = "https://gtavi.ggplaylab.com";
const PORTAL_ROOT = "https://ggplaylab.com";
const DOSSIER_ALIASES = {
  "ReTerryDavis__ReVIctory": "/projects/revictory",
  "avatarmanz__VIctory-7900XTX": "/projects/victory-7900xtx",
  "fablinoo__kelvaroq": "/projects/kelvaroq",
  "trustno1-coder__VIctory-NVIDIA": "/projects/victory-nvidia",
  "LooperSalty__AnyXboxX": "/projects/anyxboxx",
};
const REPO_ID_RE = /^[A-Za-z0-9_-][A-Za-z0-9_.-]*__[A-Za-z0-9_-][A-Za-z0-9_.-]*$/;

const STARTUP_PROFILES = [
  { id: "ReTerryDavis__ReVIctory", label: "ReVIctory", zh: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 最低 32 GB 内存（推荐 64 GB）", en: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 32 GB RAM min (64 GB rec)" },
  { id: "trustno1-coder__VIctory-NVIDIA", label: "VIctory-NVIDIA", zh: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · NVIDIA RTX · 最低 32 GB 内存 · SSD", en: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · NVIDIA RTX · 32 GB RAM min · SSD" },
  { id: "LooperSalty__AnyXboxX", label: "AnyXboxX", zh: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 推荐 32 GB 内存 · 30 GB 可用空间", en: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders · 32 GB RAM rec · 30 GB free" },
  { id: "ProjectLeonidaL__leonida", label: "Leonida", zh: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders", en: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders" },
  { id: "Linox-IDK__LNX-victory", label: "LNX-victory", zh: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders", en: "Windows 10/11 x64 · AVX2 · DX12 Mesh Shaders" },
  { id: "realblastex__flamingo", label: "flamingo", zh: "Windows 11 x64", en: "Windows 11 x64" },
];

function parseArgs(argv) {
  const args = { out: "docs/github-tracker-template", snapshot: "", baseUrl: SITE_ROOT };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out" && argv[i + 1]) args.out = argv[++i];
    else if (argv[i] === "--snapshot" && argv[i + 1]) args.snapshot = argv[++i];
    else if (argv[i] === "--base-url" && argv[i + 1]) args.baseUrl = argv[++i].replace(/\/+$/, "");
  }
  return args;
}

function dossierPath(id) {
  if (!id) return "";
  if (DOSSIER_ALIASES[id]) return DOSSIER_ALIASES[id];
  if (REPO_ID_RE.test(id)) return `/projects/${id}`;
  return "";
}

function formatBeijing(iso) {
  if (!iso) return new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const bj = new Date(d.getTime() + 8 * 3600 * 1000);
  return bj.toISOString().slice(0, 16).replace("T", " ") + " UTC+8";
}

function mdCell(v) {
  return String(v ?? "—").replace(/\|/g, "\\|").replace(/\n/g, " ").trim() || "—";
}

async function loadCatalogs({ snapshot, baseUrl }) {
  if (snapshot) {
    const doc = JSON.parse(fs.readFileSync(snapshot, "utf8"));
    return {
      syncedAt: doc.syncedAt || doc.slot || "",
      zh: JSON.parse(doc.pages?.zh?.["/api/catalog"] || "{}"),
      en: JSON.parse(doc.pages?.en?.["/api/catalog"] || "{}"),
    };
  }
  const [zhRes, enRes] = await Promise.all([
    fetch(`${baseUrl}/api/catalog?lang=zh`),
    fetch(`${baseUrl}/api/catalog?lang=en`),
  ]);
  if (!zhRes.ok || !enRes.ok) {
    throw new Error(`Failed to fetch catalog: zh=${zhRes.status} en=${enRes.status}`);
  }
  const [zh, en] = await Promise.all([zhRes.json(), enRes.json()]);
  return {
    syncedAt: zh.portwatch?.lab?.updated || zh.syncedAt || new Date().toISOString(),
    zh,
    en,
  };
}

function formatHost(baseUrl) {
  try {
    return new URL(baseUrl).host;
  } catch {
    return String(baseUrl).replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

function extractRows(catalog, lang, baseUrl) {
  const projectsById = new Map((catalog.projects || []).map(p => [p.id, p]));
  const standings = catalog.labLeaderboard || catalog.portwatch?.lab?.leaderboard || [];
  if (Array.isArray(standings) && standings.length > 0) {
    return {
      mode: "lab",
      updated: catalog.portwatch?.lab?.updated || "",
      rows: standings.slice(0, 12).map((b, i) => {
        const dp = dossierPath(b.projectId);
        const url = dp ? `${baseUrl}${dp}?lang=${lang}&utm_source=github&utm_medium=readme` : "";
        const rt = b.rt === "on" ? (lang === "zh" ? "开光追" : "RT on") : (b.rt === "off" ? (lang === "zh" ? "关光追" : "RT off") : "—");
        const fps = Number.isFinite(b.fps) ? `${Number(b.fps).toFixed(1)} FPS` : "—";
        const score = Number.isFinite(b.score) ? `${Number(b.score).toFixed(1)}%` : "—";
        const stage = b.stageLabel || b.stage || projectsById.get(b.projectId)?.stage || "—";
        return { rank: i + 1, name: b.name || b.buildId || "—", score, rt, fps, stage, url };
      }),
    };
  }
  const scored = (catalog.projects || []).filter(p => Number.isFinite(p.score)).slice(0, 12);
  return {
    mode: "progress",
    updated: "",
    rows: scored.map((p, i) => {
      const dp = dossierPath(p.id);
      const url = dp ? `${baseUrl}${dp}?lang=${lang}&utm_source=github&utm_medium=readme` : "";
      const fps = p.runSummary || (Number.isFinite(p.fps) ? `${p.fps} FPS` : "—");
      return { rank: i + 1, name: p.title || p.id, score: `${Number(p.score).toFixed(1)}%`, rt: "—", fps, stage: p.stage || "—", url };
    }),
  };
}

function renderZH(catalog, syncedAt, baseUrl = SITE_ROOT) {
  const siteHost = formatHost(baseUrl);
  const projects = catalog.projects || [];
  const projectsById = new Map(projects.map(p => [p.id, p]));
  const totalProjects = projects.length;
  const board = extractRows(catalog, "zh", baseUrl);
  const when = formatBeijing(board.updated || syncedAt);
  const tableLines = board.rows.map(r => {
    const nameCell = r.url ? `[**${mdCell(r.name)}**](${r.url})` : `**${mdCell(r.name)}**`;
    return `| #${r.rank} | ${nameCell} | ${mdCell(r.score)} | ${mdCell(r.rt)} | ${mdCell(r.fps)} | ${mdCell(r.stage)} |`;
  });
  const reqLines = STARTUP_PROFILES.map(sp => {
    const dp = dossierPath(sp.id);
    const label = dp && projectsById.has(sp.id)
      ? `[${sp.label}](${baseUrl}${dp}?lang=zh&utm_source=github&utm_medium=readme)`
      : sp.label;
    return `| ${label} | ${sp.zh} |`;
  });

  return `# GTA 6 (GTA VI) PC 移植进度追踪 · 中文导航与实测榜

> [English README](./README.md) · 实时交互版与电脑配置检测请访问 **[GGPlayLab (${siteHost})](${baseUrl}/?lang=zh&utm_source=github&utm_medium=readme)**

本仓库每日自动同步 **GGPlayLab** 公开观测数据，汇总《GTA 6 (GTA VI)》社区 PC 移植项目的最新进度评分、玩家众测帧率、独立项目档案与 Windows 启动硬性要求。

- **最近同步时间**：${when}
- **当前收录项目**：${totalProjects} 个社区仓库/构建
- **在线工具与客户端直达**：
  - **[GGPlayLab 桌面启动器（Windows x64 官方下载）](${PORTAL_ROOT}/launcher?lang=zh&utm_source=github&utm_medium=readme)**
  - [实时进度榜与任务路线](${baseUrl}/?lang=zh&utm_source=github&utm_medium=readme)
  - [我的电脑能跑吗？（在线硬件配置检测）](${baseUrl}/can-i-run?lang=zh&utm_source=github&utm_medium=readme)
  - [全部项目档案与 7 天提交活跃度](${baseUrl}/porting?lang=zh&utm_source=github&utm_medium=readme)
  - [每日榜单日报与双语技术资讯](${baseUrl}/news?lang=zh&utm_source=github&utm_medium=readme)

---

## GGPlayLab 桌面客户端（Windows x64）

一款面向《GTA 6 (GTA VI)》社区 PC 移植构建的轻量级安全启动与硬件检测客户端：

- **零信任安全分发**：Ed25519 / Minisign 签名强校验更新、下载文件 SHA-256 校验、远端坏包自动撤回保护，不暗中执行未审核脚本或未校验 DLL。
- **真 DirectX 12 底层硬件体检**：调用 \`ID3D12Device::CheckFeatureSupport\` 检测 SM 6.6 / Mesh Shaders / DXR / Wave32，遵守多显卡单卡原则并核验 AVX2 / x86-64-v3。
- **轻量安装与弱网友好**：Tauri v2 原生轻量壳、HTTP \`Range\` 断点续传、限速与慢源自动切换、官方及多镜像线路加速。
- **零侵入游戏目录与事务级存档保护**：不修改或复制 200GB+ 游戏本体、支持跨盘安装、异常自动恢复的本地存档库与一键回滚。
- **原生中英双语与观察站生态**：直连 GGPlayLab 实时榜单、双语快讯、交互地图与可选玩家账号。

> 合规与隐私说明：客户端**不含任何《GTA VI》游戏文件**；玩家账号完全可选；匿名统计与实测上报仅在用户主动授权并预览后发送。  
> 👉 前往 **[官方下载页（Windows x64）](${PORTAL_ROOT}/launcher?lang=zh&utm_source=github&utm_medium=readme)**

---

## 一、最新 GTA 6 PC 移植排行榜（Top ${board.rows.length}）

| 排名 | 项目 / 构建 | ${board.mode === "lab" ? "玩家众测分" : "进展分"} | 光追模式 | 参考机估算帧率 | 当前阶段 |
| --- | --- | --- | --- | --- | --- |
${tableLines.join("\n")}

> 查看完整榜单、历史每日趋势曲线与样本明细，请访问 [GGPlayLab 首页](${baseUrl}/?lang=zh&utm_source=github&utm_medium=readme#labRankings)。

---

## 二、已核实的 Windows 启动硬性要求速查

绝大多数已核实的 GTA 6 社区 PC 移植构建要求 **64 位 Windows 10/11**、**AVX2 处理器** 与 **DirectX 12 Mesh Shaders 显卡**（RTX 20 系 / RX 6000 系 / Intel Arc 及以上；GTX 16 系虽支持 Mesh Shaders 但缺少硬件光追与 DLSS），建议 **32–64 GB 内存 + NVMe SSD**。**GTX 10 系、RX 500 系老卡、原生 macOS（含 Apple Silicon）及 Windows on ARM 无法通过显卡或系统门槛。**

| 项目 | 已核实启动要求 |
| --- | --- |
${reqLines.join("\n")}

👉 不确定自己的显卡和 CPU 是否达标？直接打开 **[在线配置检测工具](${baseUrl}/can-i-run?lang=zh&utm_source=github&utm_medium=readme)**，或查看热门显卡/掌机实测专题：

- [RTX 4060 8GB 能玩 GTA 6 吗？](${baseUrl}/can-i-run/rtx-4060?lang=zh&utm_source=github&utm_medium=readme) · [RTX 3060 12GB](${baseUrl}/can-i-run/rtx-3060-12gb?lang=zh&utm_source=github&utm_medium=readme) · [RTX 4070 12GB](${baseUrl}/can-i-run/rtx-4070?lang=zh&utm_source=github&utm_medium=readme) · [RTX 5070 12GB](${baseUrl}/can-i-run/rtx-5070?lang=zh&utm_source=github&utm_medium=readme)
- [RX 7800 XT 16GB](${baseUrl}/can-i-run/rx-7800-xt?lang=zh&utm_source=github&utm_medium=readme) · [GTX 1660 Super](${baseUrl}/can-i-run/gtx-1660-super?lang=zh&utm_source=github&utm_medium=readme) · [GTX 1060 6GB](${baseUrl}/can-i-run/gtx-1060-6gb?lang=zh&utm_source=github&utm_medium=readme) · [RX 580 8GB](${baseUrl}/can-i-run/rx-580-8gb?lang=zh&utm_source=github&utm_medium=readme)
- [Steam Deck 掌机评估](${baseUrl}/can-i-run/steam-deck?lang=zh&utm_source=github&utm_medium=readme) · [ROG Ally / Radeon 780M](${baseUrl}/can-i-run/rog-ally-780m?lang=zh&utm_source=github&utm_medium=readme)

---

## 三、数据引用与常见问题（FAQ）

> 如需在评测文章、视频或开源列表引用本站实时硬件与众测数据，可直接附注：  
> \`数据来源：[GGPlayLab](${baseUrl}/?lang=zh)（在线配置检测：${baseUrl}/can-i-run?lang=zh）\`

1. **《GTA 6》官方 PC 版出了吗？**  
   Rockstar Games 尚未公布《GTA 6》官方 PC 版发售日期。本仓库追踪的均为社区民间技术实验与兼容层项目。
2. **现在能完整通关吗？**  
   目前领先项目已能进入游戏并加载部分地图，但仍普遍存在画面瑕疵、显存/内存开销大与随机崩溃问题，尚非稳定的完整通关版本。
3. **本仓库提供游戏本体或下载链接吗？**  
   **不提供。** 本仓库与 GGPlayLab 仅做公开技术进度观测、实测数据整理与硬件兼容性说明，与 Rockstar Games、Take-Two Interactive 无任何隶属或合作关系。请支持官方正版发行。
`;
}

function renderEN(catalog, syncedAt, baseUrl = SITE_ROOT) {
  const siteHost = formatHost(baseUrl);
  const projects = catalog.projects || [];
  const projectsById = new Map(projects.map(p => [p.id, p]));
  const totalProjects = projects.length;
  const board = extractRows(catalog, "en", baseUrl);
  const when = formatBeijing(board.updated || syncedAt);
  const tableLines = board.rows.map(r => {
    const nameCell = r.url ? `[**${mdCell(r.name)}**](${r.url})` : `**${mdCell(r.name)}**`;
    return `| #${r.rank} | ${nameCell} | ${mdCell(r.score)} | ${mdCell(r.rt)} | ${mdCell(r.fps)} | ${mdCell(r.stage)} |`;
  });
  const reqLines = STARTUP_PROFILES.map(sp => {
    const dp = dossierPath(sp.id);
    const label = dp && projectsById.has(sp.id)
      ? `[${sp.label}](${baseUrl}${dp}?lang=en&utm_source=github&utm_medium=readme)`
      : sp.label;
    return `| ${label} | ${sp.en} |`;
  });

  return `# GTA 6 (GTA VI) PC Port Tracker & Compatibility Guide

> [简体中文 README](./README.zh.md) · Live interactive tracker & PC checker: **[GGPlayLab (${siteHost})](${baseUrl}/?lang=en&utm_source=github&utm_medium=readme)**

An automatically updated index of GTA 6 (GTA VI) community PC port progress, player benchmark rankings, project dossiers, and verified Windows startup requirements powered by **GGPlayLab**.

- **Last synced**: ${when}
- **Tracked projects**: ${totalProjects} community repositories & builds
- **Quick Links & Launcher**:
  - **[GGPlayLab Desktop Launcher (Windows x64 Download)](${PORTAL_ROOT}/launcher?lang=en&utm_source=github&utm_medium=readme)**
  - [Live Mission Route & Player Rankings](${baseUrl}/?lang=en&utm_source=github&utm_medium=readme)
  - [Can I Run It? (PC Compatibility Checker)](${baseUrl}/can-i-run?lang=en&utm_source=github&utm_medium=readme)
  - [Full Project Workbench & 7-Day Activity](${baseUrl}/porting?lang=en&utm_source=github&utm_medium=readme)
  - [Daily Ranking Reports & Bilingual News](${baseUrl}/news?lang=en&utm_source=github&utm_medium=readme)

---

## GGPlayLab Desktop Launcher (Windows x64)

A lightweight, security-first Windows desktop launcher and hardware compatibility radar for community GTA 6 (GTA VI) PC port builds:

- **Zero-trust verified distribution**: Ed25519 / Minisign signed updates, mandatory SHA-256 verification, withdrawal-aware protection, and zero unverified script or DLL execution.
- **True DirectX 12 hardware inspection**: Direct \`ID3D12Device::CheckFeatureSupport\` checks for SM 6.6, Mesh Shaders, DXR, and Wave32 under a strict single-adapter rule, plus AVX2 / x86-64-v3 CPU verification.
- **Lightweight & resilient downloads**: Compact Tauri v2 installer, HTTP \`Range\` resumable downloads, bandwidth cap, slow-mirror failover, and multi-mirror routing.
- **Zero-intrusion game folder handoff & transactional saves**: Never modifies or duplicates your game files, works across drives, and includes rollback plus crash-safe local save backups.
- **Native bilingual (\`zh-Hans\` / \`en\`) UI**: Integrated with GGPlayLab rankings, bilingual news, interactive map, and optional player accounts.

> Privacy & compliance: Contains **no GTA VI game files**; player accounts are strictly optional; anonymous telemetry and playtest reports require explicit opt-in and preview.  
> 👉 Go to **[Official Download Page (Windows x64)](${PORTAL_ROOT}/launcher?lang=en&utm_source=github&utm_medium=readme)**

---

## 1. Latest GTA 6 PC Port Leaderboard (Top ${board.rows.length})

| Rank | Project / Build | ${board.mode === "lab" ? "Player Score" : "Progress"} | Ray Tracing | Est. Reference FPS | Milestone |
| --- | --- | --- | --- | --- | --- |
${tableLines.join("\n")}

---

## 2. Verified Windows Startup Requirements

Verified community PC builds target **64-bit Windows 10/11** and generally require an **AVX2 CPU**, a **DirectX 12 Mesh Shaders GPU** (GeForce RTX 20-series / Radeon RX 6000-series / Intel Arc or newer; Turing GTX 16 supports Mesh Shaders but lacks hardware RT/DLSS), **32–64 GB RAM**, and an **NVMe SSD**. Native macOS (including Apple Silicon), Windows on ARM, and pre-Mesh-Shader GPUs (Pascal GTX 10-series, Polaris RX 500-series) are not supported.

| Project | Verified Startup Requirements |
| --- | --- |
${reqLines.join("\n")}

👉 Test your exact GPU/CPU/RAM against community test logs at **[${siteHost}/can-i-run](${baseUrl}/can-i-run?lang=en&utm_source=github&utm_medium=readme)**, or jump straight to a GPU breakdown:

- [Can RTX 4060 Run GTA 6?](${baseUrl}/can-i-run/rtx-4060?lang=en&utm_source=github&utm_medium=readme) · [RTX 3060 12GB](${baseUrl}/can-i-run/rtx-3060-12gb?lang=en&utm_source=github&utm_medium=readme) · [RTX 4070 12GB](${baseUrl}/can-i-run/rtx-4070?lang=en&utm_source=github&utm_medium=readme) · [RTX 5070 12GB](${baseUrl}/can-i-run/rtx-5070?lang=en&utm_source=github&utm_medium=readme)
- [RX 7800 XT 16GB](${baseUrl}/can-i-run/rx-7800-xt?lang=en&utm_source=github&utm_medium=readme) · [GTX 1660 Super](${baseUrl}/can-i-run/gtx-1660-super?lang=en&utm_source=github&utm_medium=readme) · [GTX 1060 6GB](${baseUrl}/can-i-run/gtx-1060-6gb?lang=en&utm_source=github&utm_medium=readme) · [RX 580 8GB](${baseUrl}/can-i-run/rx-580-8gb?lang=en&utm_source=github&utm_medium=readme)
- [Steam Deck Assessment](${baseUrl}/can-i-run/steam-deck?lang=en&utm_source=github&utm_medium=readme) · [ROG Ally / Radeon 780M](${baseUrl}/can-i-run/rog-ally-780m?lang=en&utm_source=github&utm_medium=readme)

---

## 3. Citing This Tracker

> Hardware compatibility & benchmark data via [GGPlayLab](${baseUrl}/can-i-run?lang=en) ([Live Port Tracker](${baseUrl}/porting?lang=en))

---

## Disclaimer

This repository and GGPlayLab are independent community tracking resources with **no affiliation with Rockstar Games or Take-Two Interactive**. No copyrighted game files, builds, or pirated downloads are hosted here.
`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { syncedAt, zh, en } = await loadCatalogs(args);
  fs.mkdirSync(args.out, { recursive: true });
  fs.writeFileSync(path.join(args.out, "README.md"), renderEN(en, syncedAt, args.baseUrl), "utf8");
  fs.writeFileSync(path.join(args.out, "README.zh.md"), renderZH(zh, syncedAt, args.baseUrl), "utf8");
  console.log(`Generated ${path.join(args.out, "README.md")} and README.zh.md (syncedAt=${syncedAt}, baseUrl=${args.baseUrl})`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
