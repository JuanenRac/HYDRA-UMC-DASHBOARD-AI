<!-- =============================================================================
HYDRA-UMC-DASHBOARD-AI - Statistical summaries and anomaly highlights for the STUDIO web dashboard
Copyright (C) JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>
GPL-3.0-or-later - see LICENSE
============================================================================= -->

<p align="center">
  <img src="images/HYDRA_UMC_BANNER.svg" alt="HYDRA-UMC-DASHBOARD-AI banner" width="100%">
</p>

# 🧠 HYDRA-UMC-DASHBOARD-AI

<p align="center"><a href="README.md">🇺🇸 English</a> | <a href="README_spa.md">🇪🇸 Español</a> | <a href="README_fra.md">🇫🇷 Français</a> | <a href="README_ita.md">🇮🇹 Italiano</a> | <a href="README_deu.md">🇩🇪 Deutsch</a> | 🇨🇳 <b>简体中文</b> | <a href="README_jpn.md">🇯🇵 日本語</a> | <a href="README_por.md">🇵🇹 Português</a></p>

### 📈 面向 STUDIO 网页仪表盘的统计摘要与异常高亮(不使用语言模型)

<p align="center">
  <img src="https://img.shields.io/badge/License-GPL%203.0--or--later-blue.svg" alt="GPL 3.0 or later">
  <img src="https://img.shields.io/badge/Stack-React%20%2F%20Vite%20%2F%20TypeScript-61DAFB.svg" alt="Stack">
  <img src="https://img.shields.io/badge/Feature-AI%20Insights-blueviolet.svg" alt="Feature">
  <img src="https://img.shields.io/badge/Tests-317%20passing-2ea44f.svg" alt="Tests">
  <img src="https://img.shields.io/badge/Version-0.3.0-0f6cbd.svg" alt="Version">
  <img src="https://img.shields.io/badge/Maturity-functional-0F6CBD.svg" alt="Maturity">
</p>

---

> **诚实检查——今天真正可运行的部分：** 趋势摘要统计（`lib/summary.ts`）、AI 提供方门控及其诚实的统计回退（`lib/aiProvider.ts`）、外部契约守卫、真实的 HTTP 客户端（`api/datalakeClient.ts`、`api/anomalyClient.ts`），以及按面板隔离渲染失败（`components/ErrorBoundary.tsx`——某个面板渲染时的崩溃只会被限制在该面板自己的卡片内，而不会卸载整个应用）都是真实的，并由 317 个通过的 Vitest 测试覆盖（`npm test` —— `summary.test.ts`、`aiProvider.test.ts`、`anomalyClient.test.ts`、`datalakeClient.test.ts`、`TrendSummaryPanel.test.tsx`、`ErrorBoundary.test.tsx`）；面向 CM5 的静态文件服务器（`scripts/serve_static.py`）有自己的 11 个通过的 `unittest` 测试（不列目录、加固响应头、空闲连接超时、无路径穿越）。本仓库中没有任何真正基于 LLM 的 AI 提供方——`aiProvider.ts` 的门控是真实的，但今天展示的每一段叙述都只是 `NO_PROVIDER_CONFIGURED` 统计回退，并明确标注为这一点。趋势预测是带 95 % 范围的短期直线拟合（`lib/forecast.ts`），而不是机器的模型；优化建议完全是愿景性的——目前还没有任何代码。异常高亮功能只会检查 HYDRA-UMC-ANOMALY-DETECTOR 自身已经拟合好的基线；它本身从不进行拟合。目前具体已交付的内容见 `CHANGELOG.md`。

---

> **安全与安防现状:**本生态系统不是经认证的安全系统。目前尚无硬件 E-STOP 通路,没有由固件强制执行的限位或联锁;运动指令仅在一台 3D 打印机和一台贴片机上驱动过真实机器(未在 CNC 或激光机上),这里的任何停止都不是安全功能;固件映像使用 CRC-32 和 Ed25519 签名校验,发布构建会拒绝已公开的开发密钥(中继之后的 URTC 引导程序不再使用共享密钥:主板用公钥表校验 Ed25519 记录,扩展板只有在主板确认了该确切映像之后才会安装它);TLS 与双向 TLS 均为可选项,默认关闭;自制电路板尚未组装或测试。在依赖此处任何说法来保障人身安全之前,请先阅读[安全基线](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/SECURITY_BASELINE.md)和[威胁模型](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/THREAT_MODEL.md)。

---

## 📋 速览

| | |
|---|---|
| 版本 | `0.3.0` |
| 成熟度 | 可用 |
| 测试 | 317 (`npm test`) |
| 技术栈 | TypeScript/React / Vite |
| 目标 | HYDRA-UMC 工作单元的 Raspberry Pi CM5 |
| 真实硬件 | 不适用：这里的内容不在硬件上运行 |

**跳转：** [概述](#-概述) · [架构](#-架构) · [安全与防护](#-安全与防护) · [接口](#-接口) · [配置](#-配置) · [快速开始](#-快速开始) · [测试](#-测试) · [故障排除](#-故障排除) · [仓库结构](#-仓库结构) · [相关项目](#-相关项目)

## 🚦 项目状态

每一行是本仓库的一个部分，灯号表示它今天做到了哪一步。内容依据仓库能够展示的证据（测试、构建、运行），而不是计划。

🟢 已完成并验证 · 🟡 可用，有已知限制 · 🟠 部分完成或尚未验证 · 🔴 未完成或不可用 · ⚪ 不适用

| 领域 | 状态 | 在这里的含义 |
|---|---|---|
| 软件 | 🟡 | 主要用途可用；本 README 中的诚实性检查列出了仍然缺少的内容 |
| 测试 | 🟢 | 317 项自动测试，每次变更都会运行 |
| 真实硬件 | ⚪ | 不适用：这里的内容不在硬件上运行 |
| 接口与协议 | 🟡 | 提供的路由或消息已有文档，并用客户端测试过；尚未被所有客户端使用 |
| 集成 | 🟡 | 在 CM5 测试台上与其他服务一起运行，其消息遵循 SDK 的共享契约 |
| 安全性 | 🟡 | 访问控制、输入限制或签名已实现并在计算机上测试；项目之外无人审查过 |
| 部署 | 🟡 | 作为服务安装在 CM5 测试台上，带有安装脚本和单元；每次更新都会重启 |
| 更新 | 🟡 | 通过 HYDRA-UMC-UPDATER 更新（签名的发布列车、备份和回滚已在计算机上测试） |
| 语言与无障碍 | 🟡 | 界面及其帮助有八种语言；键盘和屏幕阅读器的使用尚未测试 |
| 文档 | 🟢 | 八种语言的 README，每次变更都会与清单核对 |

## 🎯 概述

**HYDRA-UMC-DASHBOARD-AI** 是 STUDIO 网页界面的分析插件。它基于已存储的历史数据计算摘要(最小值、最大值、平均值、最新值和趋势方向),并根据异常检测器的统计结果高亮异常。目前尚未使用语言模型,也没有预测功能。

它的目标是把原始遥测数据转换为可直接在浏览器中查看的集群性能和能耗模式摘要(计划中:预测性维护警报和 AI 生成的洞察)。它复用 HYDRA-UMC-STUDIO 自己的技术栈(React 19 + Vite + TypeScript),而不是引入新的技术栈,因此以后可以作为面板嵌入 STUDIO 本身。

### 关键特性：
* 🧠 **智能摘要（v0）** —— 根据 HYDRA-UMC-DATALAKE 的真实历史数据计算的真实最小值/最大值/平均值/最新值/趋势统计，其中最小值/最大值/最新值都各自关联到产生它的真实观测时间戳。*（已实现为真实统计数据，尚非 AI 生成的摘要——见下方"构建与发布"）*
* 🔒 **AI 提供方关卡（v0）** —— 为未来基于 LLM 的叙述真实校验输入/输出模式，加上一个真实的、诚实标注的统计回退方案，在没有配置 AI 提供方，或提供方失败/返回非结构化输出时始终使用。*（今天已实现并接入了趋势摘要面板；真正基于 LLM 的提供方本身仍在计划中）*
* 🛡️ **外部契约防护（v0）** —— 在面板计算或显示之前校验每个 Datalake 和异常服务响应；格式错误的数值、标志、过长标识符和不安全控制字符都会被拒绝。*（已实现；参见 [`docs/SECURITY.md`](docs/SECURITY.md)）*
* 📈 **趋势预测** —— 根据序列的最小二乘直线给出短期预测，向前推进所查询时间窗口的四分之一，并附 95 % 范围；时间窗口过短或数据过少时不给出预测。*（已按直线拟合实现；更进一步的模型在计划中）*
* 🚨 **异常高亮（v0）：** 将最新的真实样本与 HYDRA-UMC-ANOMALY-DETECTOR 已拟合的真实基线进行对比检查。*（已实现为真实的文字面板；在 STUDIO 自身的 3D 视图中叠加显示尚在计划中）*
* 🛠️ **优化建议：** 提出改进周期时间或电机寿命的参数变更建议。*（计划中）*
* ⏳ **剩余使用寿命（v0，默认关闭）** — 一张向 HYDRA-UMC-ANOMALY-DETECTOR 询问异常分数趋势到达上限还需多少天的卡片，带范围、明确状态（数据不足、不上升、已到上限）、小图表和可配置的警告；已用模拟的数据湖和检测器测试。*（已实现；参见 [`docs/REMAINING_USEFUL_LIFE.md`](docs/REMAINING_USEFUL_LIFE.md)）* 服务器关闭该选项时，只有管理员会看到提示：该卡片已被服务器关闭。
* ✅ **工具链骨架** —— 一个真实的 React/Vite/TypeScript 应用，能够通过 `tsc --noEmit` 干净地构建，并使用 Vite 进行服务。*（已实现——见下方"构建与发布"）*
* 🧯 **按面板隔离渲染失败** —— 每个面板都被包裹在自己的 `ErrorBoundary` 中；某个面板渲染时抛出的异常只会显示一个被限制在该面板内的回退卡片，而不会卸载整个仪表盘。*（已实现——见 `components/ErrorBoundary.tsx`）*

## 🧩 在 HYDRA-UMC 中的角色

**HYDRA-UMC-DASHBOARD-AI** 是 STUDIO 旁边的只读面板：它把 HYDRA-UMC-DATALAKE 中保存的真实历史整理成趋势摘要（最小值、最大值、平均值、最新值和方向，每项都链接到产生它的样本），并把最新样本与 HYDRA-UMC-ANOMALY-DETECTOR 的基线对比。它没有自己的语言模型：未配置 AI 提供方时显示统计文字并明确说明。

> **平台：** 本 README 中的 CM5 指的是目前正在运行的试验台；HYDRA-UMC 的目标平台是 NVIDIA Jetson Orin NX 16 GB，这是尚未制造或测试的设计。

## 🏛️ 架构

<p align="center">
  <img src="images/architecture.svg" alt="HYDRA-UMC-DASHBOARD-AI architecture" width="100%">
</p>

<details>
<summary>图表的文本版本（Mermaid）</summary>

```mermaid
flowchart LR
    STUDIO["HYDRA-UMC-STUDIO"] --> DASH_AI["DASHBOARD-AI (Plugin)"]
    LAKE["HYDRA-UMC-DATALAKE"] --> ANALY["AI Analysis Engine"]
    ANALY --> DASH_AI
    DASH_AI --> INSIGHTS["Smart Widgets & Alerts"]
    INSIGHTS --> OPERATOR["Web Browser View"]
```

</details>

### 架构与设计决策

* **为何本项目是 Node/TS 项目，而非像其他 AI 相邻项目那样使用 Python。** 它是 HYDRA-UMC-STUDIO 自身 React/Vite 前端的直接扩展，而非一个独立的 AI 服务——与 STUDIO 自身的技术栈保持一致（而非采用 HYDRA-UMC-COGNITIVE-NODE 的 Python 技术栈），正是使其日后能够真正作为一个真实的 STUDIO 面板挂载，而非一个用户需要单独切换过去的独立应用的原因。
* **为何它是 STUDIO 的兄弟项目，而非其内部的一个文件夹。** 将其保持为独立的仓库/构建，使 AI 仪表盘层能够独立于 STUDIO 自身的机器人控制发布节奏进行版本管理和交付，这与最初将 HYDRA-UMC-SERVER 从 STUDIO 中拆分出来的理由相同。
* **为何入口点今天只打印身份/版本/角色。** 处于脚手架（scaffolding）阶段：证明该包能够干净地构建，先于真正的仪表盘面板。
* **这如何融入生态系统的其余部分。** 为 HYDRA-UMC-STUDIO 扩展了统计摘要和异常高亮;由 HYDRA-UMC-COGNITIVE-NODE 提供的语言模型后端属于计划中,目前尚未连接。
* **为何异常检查面板在提供任何评分之前先检查 `/stats`。** HYDRA-UMC-ANOMALY-DETECTOR 自身的检测器是一个共享的、在内存中拟合的单一基线（参见该项目自身的 `api.py`）——本仪表盘刻意不管理其拟合过程（从一个以读取为导向的仪表盘修改共享检测器状态将是一种真实的、不应有的耦合）。真实的"尚未拟合"状态会被准确地显示为该状态本身，而不会被并入一个通用错误中。
* **为何趋势摘要报告的是"方向"，而非预测。** 一个真实的首末增量符号（带有一个小的相对噪声阈值，以避免平坦信号在"上升"/"下降"之间闪烁）如实反映了 v0 实际计算的内容——真实的预测模型是独立的、真正的未来工作，而不是用伪装成"预测"的线性外推来假装实现的东西。
* **为何 `safeGenerateNarrative()` 会校验请求，但从不因一个糟糕的响应而抛出异常。** 一个格式错误的请求是这份代码里真实的接线错误——没有摘要可以诚实地回退到，因此允许它抛出异常。而提供方返回*格式错误/非结构化*的响应，对任何真实的外部 API 来说都是常态——那条路径总会降级到真实的统计回退，而不是让面板崩溃，因为调用方已经拥有说出真话所需的一切（真实的摘要）。
* **为何 `NO_PROVIDER_CONFIGURED` 复用 `summary.ts`，而不是一个独立的回退实现。** 第二份独立的"回退叙述"公式会与面板已经信任、并已经以数字形式展示的真实统计数据产生偏差——复用相同的 `TrendSummary` 数值，能让回退叙述与旁边的数字保持可证明的一致。

## 🖼️ 屏幕截图

在测试台上使用虚构的示例数据截取，背后没有真实的安装。

<p align="center">
  <img src="images/screenshots/dashboard.png" alt="两个面板" width="100%">
</p>

<p align="center"><em>两个面板：从数据湖读取的振动序列的趋势摘要，以及将其最新窗口与已拟合基线进行评分的异常检查。</em></p>

## 🔒 安全与防护

| 威胁 | 防御 | 位置 |
|---|---|---|
| 静态服务器转发了不该转发的内容 | 只转发 `/api/datalake` 和 `/api/anomaly`；带令牌时只允许 `TOKEN_ALLOWED_CALLS` 中的调用；请求体上限 4 MiB | `scripts/serve_static.py` |
| 服务令牌暴露在网络上 | 配置了服务令牌时，除非明确要求，服务器拒绝在非回环地址上启动；含控制字符的令牌会被拒绝 | `scripts/serve_static.py` |
| 页面加载不该加载的脚本或访问不该访问的主机 | 每个响应都带 Content-Security-Policy：脚本只能来自页面本身，禁止嵌入框架，只连接自身来源；额外来源用 `--connect-src` 逐个添加，且必须是简单来源 | `scripts/serve_static.py` |
| AI 提供方的文字含控制字符或双向字符，或应答格式错误 | 文字上限 2000 个字符，危险字符被丢弃；格式错误的应答会退回统计文字，而不是弄坏面板 | `src/lib/aiProvider.ts` |
| 服务挂起导致页面卡死 | 每个请求限时 5 秒，一次查询每个窗口最多取 5000 个样本、最多尝试 12 个窗口；某个面板崩溃时只显示局部卡片，另一个继续工作 | `src/api/fetchWithTimeout.ts`, `src/api/datalakeClient.ts`, `src/components/ErrorBoundary.tsx` |

**它绝不做的事：** 写入历史存储、拟合异常基线或操作机器人。它只是读取面板。

## 🔌 接口

| 主题或路由 | 内容 |
|---|---|
| `/api/datalake/*` | 转发到 `127.0.0.1:8095` 的 HYDRA-UMC-DATALAKE（使用令牌时仅限读取调用） |
| `/api/anomaly/*` | 转发到 `127.0.0.1:8097` 的 HYDRA-UMC-ANOMALY-DETECTOR |
| `/dashboard-ai`, `/api/ai/datalake`, `/api/ai/anomaly-detector` | 在 HYDRA-UMC-SERVER 之后，页面位于 `/dashboard-ai`，通过该服务器的中继并使用 STUDIO 会话的访问令牌读取 |
| `/api/anomaly/rul` | 仅在开启“剩余使用寿命”卡片时：页面发送最新的异常分数，读取到上限的天数，并附带范围和明确状态；检测器必须以 `--rul` 运行 |
| `/api/rul/config` | 仅在构建允许“剩余使用寿命”卡片时：打开页面时用 STUDIO 的会话读取一次，以确认服务器是否开启该选项及其适用的上限；除明确的“开启”外的任何响应（关闭、无此路由、会话被拒、出错、无响应）都不会显示卡片 |

## ⚙️ 配置

| 变量 | 默认值 | 设置内容 |
|---|---|---|
| `--dir` | `dist/` | 要提供的已构建页面 |
| `--addr`, `--port` | `127.0.0.1`, `8115` | 监听位置 |
| `--datalake`, `--anomaly` | `http://127.0.0.1:8095`, `http://127.0.0.1:8097` | 两个服务所在位置 |
| `--connect-src` | 无 | 页面可调用的额外来源，用于带 `VITE_DATALAKE_URL` / `VITE_ANOMALY_URL` 的构建；每个来源重复一次 |
| `--csp`, `HYDRA_DASHBOARD_CSP` | `default` | `default`，或自定义的完整策略 |
| `HYDRA_UMC_DATALAKE_READ_TOKEN`, `HYDRA_UMC_DATALAKE_TOKEN`, `HYDRA_UMC_ANOMALY_TOKEN` | 无令牌 | 服务器向每个服务出示的令牌；`_FILE` 变体从文件读取 |
| `VITE_DATALAKE_URL`, `VITE_ANOMALY_URL` | `/api/datalake`, `/api/anomaly` | 构建时设置、浏览器可见的服务地址；绝不要放入凭据 |
| `VITE_RUL_ENABLED` | `false` | `true`（必须完全一致）允许“剩余使用寿命”卡片，且只有在运行中的服务器开启了该选项时才会显示（`GET /api/rul/config`）；其他任何值都不会有卡片，也不会向检测器或服务器发请求 |
| `VITE_RUL_URL`, `VITE_RUL_SOURCE_ID`, `VITE_RUL_KIND`, `VITE_RUL_FIELD`, `VITE_RUL_LIMIT`, `VITE_RUL_POINTS` | the anomaly URL, `robot-1`, `anomaly_score`, `value`, `1`, `200` | 响应 `POST /rul` 的检测器、从数据湖读取的异常分数序列、被视为上限的分数，以及发送的最新样本数量（1 到 1000） |
| `VITE_RUL_WARN_DAYS`, `VITE_RUL_CRITICAL_DAYS`, `VITE_RUL_TIMEOUT_MS` | `30`, `7`, `5000` | 最早的合理日期落在该天数内时发出警告，落在第二个数（不会大于第一个）内时变为严重；请求的超时时间（毫秒） |
| `--allowed-host HOST:PORT` (`scripts/serve_static.py`, repeatable) | 一个地址、`localhost` 或本机名称 | 来自其他 `Host` 或带有其他页面 `Origin` 的转发调用会被拒绝；只转发仪表板自身发出的调用。启用后，只有 `Host` 头属于所给值（浏览器发送的 `host:port`）时才会应答转发的调用，通过 DNS 重绑定访问该端口的页面会被拒绝；请列出浏览器打开仪表板所用的每个名称。 |
| `--log-proxy` (`scripts/serve_static.py`) | 关闭 | 为每个转发的调用在 stderr 写一行：方法、不含查询的路径、状态和毫秒数，绝不写入令牌或正文 |

## 🚀 快速开始

需要 Node.js 20 或更高版本及 npm；静态服务器需要 Python 3.10 或更高版本。

```bash
./dev.sh                                    # installs the dependencies and starts the Vite dev server on port 5174 (dev.bat on Windows)
./build.sh                                  # runs the tests, type-checks and builds dist/ (build.bat on Windows)
python scripts/serve_static.py --port 8115  # serves dist/ and forwards /api/datalake and /api/anomaly
```

## 🧪 测试

运行 `npm test` 会执行 317 个自动测试。 静态服务器在 `scripts/test_serve_static.py` 中有自己的 Python 测试。不需要硬件，也不需要正在运行的服务。

CI 运行 `HYDRA_UMC_CI=1 python tools/ci_validate.py`，检查清单、文档、八个 README 和图片。

## 🏗️ 构建与发布

需要 Node.js >= 20。

```bash
# Linux/macOS
./dev.sh      # 安装依赖，在 :5174 启动 Vite 开发服务器
./build.sh    # 安装依赖，运行真实测试套件，进行类型检查，构建 dist/

# Windows
dev.bat
build.bat
```

`npm run build` 会依次执行 `tsc --noEmit && vite build`——它不会更改版本号，因此损坏的构建永远不会发布一个已递增的版本号。
`npm run dev` 在端口 `5174` 上启动 Vite（与 HYDRA-UMC-STUDIO 自身的
`5173` 端口区分开，以便两者可以同时并行运行）。`npm test` 直接运行真实的
Vitest 测试套件。

默认情况下，两个真实面板调用同源路径 `/api/datalake` 和 `/api/anomaly`，
由 `scripts/serve_static.py`（以及 Vite 开发服务器）转发到 `127.0.0.1:8095`
上的 HYDRA-UMC-DATALAKE 和 `127.0.0.1:8097` 上的 HYDRA-UMC-ANOMALY-DETECTOR
（两个服务都不发送 CORS 头，浏览器无法直接调用）——可通过 `VITE_DATALAKE_URL`/
`VITE_ANOMALY_URL`（在 `vite build`/`vite dev` 之前设置，Vite 会在构建
时内联它们）覆盖，以指向不同的部署环境。

在 HYDRA-UMC-SERVER 之后，该页面在 `/dashboard-ai` 提供（当本仓库与 HYDRA-UMC-SERVER 并列检出时，其 `build-frontend` 会构建并复制它）。在那里，页面通过该服务器的中继 `/api/ai/datalake`（只读）和 `/api/ai/anomaly-detector` 读取，使用在同一浏览器中登录 HYDRA-UMC-STUDIO 的用户的访问令牌（令牌只会发送到同源地址），因此适用服务器的角色，而各服务的 Bearer 令牌只保留在服务器上。被拒绝的会话会在面板上提示（请通过 STUDIO 登录；需要管理员或操作员）。仪表板放在那里后，HYDRA-UMC-ANOMALY-DETECTOR 就可以用 `HYDRA_UMC_ANOMALY_PROTECT_READS=1` 启动。

`scripts/serve_static.py` 会在每个响应中发送 Content-Security-Policy:脚本只能来自页面自身(不允许内联脚本和插件),不允许被嵌入框架,连接只限页面自身的源。使用 `VITE_DATALAKE_URL`/`VITE_ANOMALY_URL` 的构建可用 `--connect-src 源`(可重复)添加它所调用的源;`--csp off`(或 `HYDRA_DASHBOARD_CSP=off`)不发送任何策略,适用于由前端代理设置策略的情况,`--csp` 的其他取值会被当作完整策略原样使用。`npm run lint` 运行 ESLint(推荐规则、typescript-eslint 和 React hooks 规则);CI 会与类型检查和测试一起运行它。 在独立模式下,同一脚本会出示需要令牌的服务的 Bearer 令牌(`HYDRA_UMC_DATALAKE_READ_TOKEN`,否则 `HYDRA_UMC_DATALAKE_TOKEN`,以及 `HYDRA_UMC_ANOMALY_TOKEN`,每个也可写成 `..._FILE`,即首行为令牌的文件),因此页面从不持有它。令牌只随仪表板发出的调用发送(数据湖的读取、检测器的状态以及对一个窗口的评分);拟合基线、写入数据湖或其保留策略则不带令牌发出,并被服务拒绝。绑定到非回环地址的服务器在带有令牌时拒绝启动,除非指定 `--allow-tokens-off-loopback`。

在配置这些浏览器可见的 URL 或连接真实 AI 提供方之前，请阅读
[`docs/SECURITY.md`](docs/SECURITY.md)。其中定义了响应校验、内容安全、失败行为以及不含秘密信息的规则。

每一次真实的趋势摘要请求也都会运行真实的 AI 提供方关卡。在没有配置真实
提供方的情况下（v0 诚实的默认状态），面板会显示真实的、清楚标注的统计
回退：

```ts
import { safeGenerateNarrative, NO_PROVIDER_CONFIGURED } from './lib/aiProvider'

const narrative = await safeGenerateNarrative(NO_PROVIDER_CONFIGURED, { sourceId, kind, field, summary })
// { narrative: "robot-1/motor_temp/value: 4 sample(s), ranging 10.00 to 50.00,
//    averaging 29.00, latest 36.00 (rising).", generatedBy: 'statistical-fallback' }
```

一个抛出异常、或返回缺失/格式错误 `narrative` 字段的响应的提供方，会降级
到这个真实的回退方案，而不是让面板崩溃或什么都不显示。

## 🩺 故障排除

| 你看到 | 原因 | 处理 |
|---|---|---|
| 面板为空，控制台提示请求失败 | 静态服务器未运行，或 DATALAKE / 异常服务不在给定地址 | 启动 `scripts/serve_static.py` 并检查 `--datalake` 和 `--anomaly` |
| 带令牌时服务器拒绝启动 | 设置了服务令牌，但 `--addr` 不是回环地址 | 绑定到 `127.0.0.1`，或把页面放到 HYDRA-UMC-SERVER 之后 |
| 摘要显示“统计回退” | 未配置 AI 提供方，或其应答未通过验证 | 这是预期的默认行为；数字是真实的 |
| 同时运行很多测试时会超时 | 机器负载高，Vitest 工作进程未及时响应 | 运行 `npx vitest run --pool=threads`，或在没有其他构建时运行 |

## 📂 仓库结构

<p align="center">
  <img src="images/repository-structure.svg" alt="Repository structure of HYDRA-UMC-DASHBOARD-AI" width="100%">
</p>

<details>
<summary>目录树的文本版本</summary>

```text
HYDRA-UMC-DASHBOARD-AI/
├── src/                                                     源代码
│   ├── api/                                                 真实的 HTTP 客户端：datalakeClient.ts、anomalyClient.ts、rulClient.ts
│   ├── lib/                                                 统计、AI 提供方闸门、会话和端点、剩余使用寿命的解读和文本
│   ├── components/                                          面板（其中一个默认关闭）、图表、错误边界
│   ├── main.tsx                                             应用程序入口点
│   ├── App.tsx                                              根组件——挂载两个真实面板
│   ├── index.css                                            基础样式表
│   └── vite-env.d.ts                                        VITE_DATALAKE_URL / VITE_ANOMALY_URL / VITE_RUL_* 的类型定义
├── tests/                                                   真实测试：HTTP 往返 + 组件测试
├── e2e/                                                     固定版本 Chromium 的浏览器测试
├── scripts/                                                 静态服务器及其测试
├── systemd/                                                 服务单元
├── tools/                                                   项目工具和 CI 检查
├── docs/                                                    项目文档
├── images/                                                  README 横幅和截图
├── .github/                                                 CI 工作流和 Issue 模板
├── index.html                                               Vite 入口 HTML
├── vite.config.ts                                           Vite 打包器 + Vitest 配置
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json   TypeScript 配置（应用和 node）
├── bump_manifest_version.py                                 将 hydra-umc.project.json 的版本与 package.json 同步(--sync)
├── dev.sh / dev.bat                                         真实开发服务器：安装依赖 + vite
├── build.sh / build.bat                                     真实构建：安装依赖 + 真实测试套件 + tsc + vite build
├── package.json                                             包的元数据和脚本
├── CHANGELOG.md                                             每个版本的变更
├── build-test.sh                                            不修改内容的构建检查
├── hydra-umc.project.json                                   清单：版本、成熟度、系列
└── test.sh                                                  运行测试
```

</details>

## 🗺️ 路线图与已知限制

**目前已知的限制**

* **计划中：** 真正的预测（趋势预测）、优化建议、闸门之后的 AI 提供方（预期后端是 HYDRA-UMC-COGNITIVE-NODE，目前未连接），以及在 STUDIO 的 3D 视图上叠加异常判定。
* 摘要是统计量（最小值、最大值、平均值、最新值和方向），不是预测。
* 在计算机上对真实的同级服务试过；从未用真实工厂的数据试过。

## 🌍 语言

本 README 和仓库文档提供八种语言：英语、西班牙语、德语、法语、意大利语、日语、中文和葡萄牙语（葡萄牙）。它们同时编写，并由 CI 检查八个文件拥有相同的章节和相同的链接。

## 🔗 相关项目

本项目是同一作者(JuanenRac / Electro Hobby 3D)打造的 HYDRA-UMC 机器人生态系统的一部分。值得了解,因为某个请求实际上可能是关于这些项目之一,而非本仓库本身。

**直接相关**
- **[HYDRA-UMC-STUDIO](https://github.com/JuanenRac/HYDRA-UMC-STUDIO)** — 具有实时多机器人 3D 可视化的网页控制面板 —— 本项目直接扩展的仪表板。
- **[HYDRA-UMC-COGNITIVE-NODE](https://github.com/JuanenRac/HYDRA-UMC-COGNITIVE-NODE)** — 面向 Hailo-10 认知流水线(LLM/VLA/语音编排)的集成中枢 —— 为本仪表板提供数据的 AI 后端。
- **[HYDRA-UMC-DATALAKE](https://github.com/JuanenRac/HYDRA-UMC-DATALAKE)** — 具备真实数据摄入/查询 HTTP API 的真实 sqlite3 时序数据存储 —— 智能摘要面板据以计算统计数据的真实历史记录。
- **[HYDRA-UMC-ANOMALY-DETECTOR](https://github.com/JuanenRac/HYDRA-UMC-ANOMALY-DETECTOR)** — 具备漂移监测能力的真实 FFT + 统计基线异常检测器 —— 异常高亮面板据以为近期样本评分的拟合基线。

**生态系统中的其他项目**

*核心硬件与平台*
- **[HYDRA-UMC](https://github.com/JuanenRac/HYDRA-UMC)** — 机器人手臂主板设计——NVIDIA Jetson Orin NX 主机 + 双核 STM32H757(CM5 保留为试验台),目标是通过 CAN-OTA/SPI-OTA 协调最多 8 条工具臂(固件处于早期阶段,尚无已组装的电路板)。
- **[HYDRA-UMC-OS](https://github.com/JuanenRac/HYDRA-UMC-OS)** — 面向 CM5 的可复现 Raspberry Pi OS 产品层——只读代理、经过验证的配置/配置文件、WiFi 首次配网。
- **[HYDRA-UMC-SDK](https://github.com/JuanenRac/HYDRA-UMC-SDK)** — 每个桥接都据此校验自身指令的共享 JSON-Schema 契约与软件作业门限边界(并非经认证的安全功能)。
- **[HYDRA-UMC-CONNECTOR-HUB](https://github.com/JuanenRac/HYDRA-UMC-CONNECTOR-HUB)** — 面向外部机器连接器的声明式适配器清单注册与校验工具；把 SDK 自身的契约理念扩展到外部机器，而不取代工业网关类项目。

*核心后端与客户端*
- **[HYDRA-UMC-SERVER](https://github.com/JuanenRac/HYDRA-UMC-SERVER)** — 每个控制客户端真正通信的真实无头后端(REST/WebSocket)。
- **[HYDRA-UMC-SUITE](https://github.com/JuanenRac/HYDRA-UMC-SUITE)** — 面向多台服务器的桌面(PySide6)集群指挥中心，打包为独立可执行文件。
- **[HYDRA-UMC-ANDROID-CONTROL](https://github.com/JuanenRac/HYDRA-UMC-ANDROID-CONTROL)** — 具有生物识别登录和配对 Wear OS 伴侣应用的原生 Android 控制应用。
- **[HYDRA-UMC-IOS-CONTROL](https://github.com/JuanenRac/HYDRA-UMC-IOS-CONTROL)** — 具有实时 WebSocket 同步的 iOS/iPadOS 控制应用(SwiftUI)。
- **[HYDRA-UMC-DSI](https://github.com/JuanenRac/HYDRA-UMC-DSI)** — 面向机载 7 英寸 DSI 触摸屏的原生触控界面，直接嵌入 CM5 本体。
- **[HYDRA-UMC-EDITOR-URDF](https://github.com/JuanenRac/HYDRA-UMC-EDITOR-URDF)** — 将完成的模型推送到 STUDIO 自身目录的桌面版图形化 URDF 创建/编辑工具。
- **[HYDRA-UMC-EDITOR-STL](https://github.com/JuanenRac/HYDRA-UMC-EDITOR-STL)** — 桌面 STL 模型编辑器，在 HYDRA-UMC-EDITOR-URDF 编辑的同一模型目录中变换/替换/移除/添加真实部件。
- **[HYDRA-UMC-BRIDGE-AMR](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-AMR)** — 通过 VDA 5050 MQTT 发布者为 AGV/AMR 车队提供的协调边界(仅针对仿真车队测试)。
- **[HYDRA-UMC-BRIDGE-CNC](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-CNC)** — 具备 GRBL 状态/控制字节访问能力的高层 CNC 单元协调器(仅针对模拟器测试)。
- **[HYDRA-UMC-BRIDGE-DROIDS](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-DROIDS)** — 面向足式/人形机器人的协调边界,带有 Boston Dynamics Spot 指令发送器(仅针对模拟器测试)。
- **[HYDRA-UMC-BRIDGE-LASER](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-LASER)** — 读取 3 路钥匙/外壳/联锁 GPIO 信号的激光单元协调器(仅针对模拟芯片测试;无法使激光器上膛或发射)。
- **[HYDRA-UMC-BRIDGE-OPENPNP](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-OPENPNP)** — 面向 OpenPnP 贴片机板级流程的安全高层协调器。
- **[HYDRA-UMC-BRIDGE-PRINTER3D](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-PRINTER3D)** — 面向 Moonraker/Klipper 3D 打印机的安全协调边界，具备真实的受控作业指令。
- **[HYDRA-UMC-BRIDGE-ROS2](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-ROS2)** — 带有惰性导入 rclpy ROS 2 传输层的协调器(尚未在 ROS 2 环境中运行)。
- **[HYDRA-UMC-BRIDGE-UAV](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-UAV)** — 面向搭载摄像头的无人机的协调边界,带有 MAVLink 指令发送器(仅针对模拟器测试)。

*URTC 工具平台*
- **[URTC](https://github.com/JuanenRac/URTC)** — 面向实体 Universal Robot Tool Controller 板卡的固件，通过 CAN 总线支持 25 种以上工具配置。
- **[URTC-FLASHER](https://github.com/JuanenRac/URTC-FLASHER)** — 面向 URTC 板卡的桌面图形烧录工具，支持 CAN-OTA 以及全芯片 SWD/JTAG。
- **[URTC-TESTER](https://github.com/JuanenRac/URTC-TESTER)** — 面向 URTC 板卡的桌面实时 CAN 总线诊断工具，每种工具配置对应一个面板。
- **[URTC-WEB-STUDIO](https://github.com/JuanenRac/URTC-WEB-STUDIO)** — 通过 Web Serial API 实现的浏览器版 URTC-TESTER 替代方案，无需本地安装。
- **[URTC-GATEWAY](https://github.com/JuanenRac/URTC-GATEWAY)** — URTC CAN 总线前的网关：允许的标识符列表、速率限制和会话密钥；软件已在计算机上测试，尚未在真实总线上测试。

*视觉 AI 节点(Hailo-8)*
- **[HYDRA-UMC-VISION-NODE](https://github.com/JuanenRac/HYDRA-UMC-VISION-NODE)** — 面向 Hailo-8 视觉流水线的集成中枢，具备逐阶段的真实硬件就绪检测。
- **[HYDRA-UMC-DETECTION-HEF](https://github.com/JuanenRac/HYDRA-UMC-DETECTION-HEF)** — 具备 Hailo 架构/校验和安全加载验证的真实编译模型注册表。
- **[HYDRA-UMC-VISION-STREAMER](https://github.com/JuanenRac/HYDRA-UMC-VISION-STREAMER)** — 具备真实 HailoRT 集成边界的真实 GStreamer 流水线 + MediaMTX 配置生成器。
- **[HYDRA-UMC-VISUAL-SERVOING-API](https://github.com/JuanenRac/HYDRA-UMC-VISUAL-SERVOING-API)** — 以区域状态为授权条件的 Position-Based Visual Servoing 修正律;尚无摄像头位姿估计。
- **[HYDRA-UMC-SAFETY-ZONES](https://github.com/JuanenRac/HYDRA-UMC-SAFETY-ZONES)** — 从文件读取物体位置的 v0 区域入侵、校准新鲜度与 E-STOP 请求逻辑;没有检测器为其供数,也尚未连接任何物理 E-STOP。

*认知 AI 节点(Hailo-10)*
- **[HYDRA-UMC-VLA-ENGINE](https://github.com/JuanenRac/HYDRA-UMC-VLA-ENGINE)** — 面向 Vision-Language-Action 模型的真实动作 token 编解码与轨迹生成。
- **[HYDRA-UMC-VOICE-UI](https://github.com/JuanenRac/HYDRA-UMC-VOICE-UI)** — 具备受限、需确认的 Watch 中继的真实语音前端(VAD + 意图解析)。
- **[HYDRA-UMC-SEMANTIC-PLANNER](https://github.com/JuanenRac/HYDRA-UMC-SEMANTIC-PLANNER)** — 基于真实规则的任务分解，以及针对 MCU 错误码的语义化错误恢复。
- **[HYDRA-UMC-DOCS-QA](https://github.com/JuanenRac/HYDRA-UMC-DOCS-QA)** — 面向本生态系统自身 Markdown 文档的真实纯标准库 TF-IDF 文档检索。
- **[HYDRA-UMC-LOCAL-TECHNICIAN](https://github.com/JuanenRac/HYDRA-UMC-LOCAL-TECHNICIAN)** — 面向生态系统自身的本地、按策略门控的 AI 维护技师——观察、诊断并提出修复建议;两个最高风险等级目前特意尚未实现。

*编排与集群*
- **[HYDRA-UMC-ORCHESTRATOR](https://github.com/JuanenRac/HYDRA-UMC-ORCHESTRATOR)** — 具备真实 gRPC/Protobuf 健康报告契约与任务状态机的集成中枢。
- **[HYDRA-UMC-JOB-DISPATCHER](https://github.com/JuanenRac/HYDRA-UMC-JOB-DISPATCHER)** — 基于真实 HTTP API 的真实优先级任务队列，支持去重。
- **[HYDRA-UMC-NODE-HEALING](https://github.com/JuanenRac/HYDRA-UMC-NODE-HEALING)** — 具备重试/退避与身份不匹配检测的真实基于 gRPC 的车队健康看门狗。
- **[HYDRA-UMC-PATH-PLANNER-3D](https://github.com/JuanenRac/HYDRA-UMC-PATH-PLANNER-3D)** — 具备真实障碍物/工作空间碰撞校验的真实基于 RRT 的三维路径规划器。
- **[HYDRA-UMC-SWARM-SYNC](https://github.com/JuanenRac/HYDRA-UMC-SWARM-SYNC)** — 经过多单元收敛属性测试的真实 CRDT LWW-Element-Map 状态同步。

*数字孪生与仿真*
- **[HYDRA-UMC-TWIN](https://github.com/JuanenRac/HYDRA-UMC-TWIN)** — 面向数字孪生引擎的集成中枢，具备真实的版本兼容性同步契约。
- **[HYDRA-UMC-HIL-BRIDGE](https://github.com/JuanenRac/HYDRA-UMC-HIL-BRIDGE)** — 在仿真与真实硬件之间带有软件碰撞联锁的硬件在环路由器(未在真实硬件上测试)。
- **[HYDRA-UMC-PHYSICS-REPLICA](https://github.com/JuanenRac/HYDRA-UMC-PHYSICS-REPLICA)** — 面向真实 URDF 子集的真实正向运动学与关节限位校验。
- **[HYDRA-UMC-SYNTHETIC-DATA-GEN](https://github.com/JuanenRac/HYDRA-UMC-SYNTHETIC-DATA-GEN)** — 具备 YOLO/COCO 标注导出功能的真实程序化 2D 场景生成器。

*数据与分析*
- **[HYDRA-UMC-PRODUCTION-REPORTS](https://github.com/JuanenRac/HYDRA-UMC-PRODUCTION-REPORTS)** — 基于 DATALAKE 历史数据的真实 OEE/可用率计算，支持可复现的 CSV 导出。
- **[HYDRA-UMC-TELEMETRY-COLLECTOR](https://github.com/JuanenRac/HYDRA-UMC-TELEMETRY-COLLECTOR)** — 面向 DATALAKE 的真实 CAN/WebSocket 数据摄入管道，支持序列去重。

*工业网关*
- **[HYDRA-UMC-GATEWAY-INDUSTRIAL](https://github.com/JuanenRac/HYDRA-UMC-GATEWAY-INDUSTRIAL)** — 中继至工业协议的集成中枢，具备真实的指令白名单/背压控制层。
- **[HYDRA-UMC-OPCUA-SERVER](https://github.com/JuanenRac/HYDRA-UMC-OPCUA-SERVER)** — 经真实二进制协议客户端会话验证的真实 OPC-UA 地址空间。
- **[HYDRA-UMC-MQTT-BROKER](https://github.com/JuanenRac/HYDRA-UMC-MQTT-BROKER)** — 具备可选按客户端认证与主题 ACL 的真实 MQTT 代理。
- **[HYDRA-UMC-MTCONNECT-ADAPTER](https://github.com/JuanenRac/HYDRA-UMC-MTCONNECT-ADAPTER)** — 具备降级模式输出的真实 MTConnect `/probe` 与 `/current` XML 端点。

*辅助工具与生态系统运维*
- **[HYDRA-UMC-TOOL-CLI](https://github.com/JuanenRac/HYDRA-UMC-TOOL-CLI)** — 具备真实、稳定退出码契约的车队 CLI，是 HYDRA-UMC-SERVER 自身 API 的真实在线客户端。
- **[HYDRA-UMC-WATCH](https://github.com/JuanenRac/HYDRA-UMC-WATCH)** — 带有触觉提醒模式与配对手机语音中继的 WearOS 伴侣应用(尚未在实体手表上运行)。
- **[URTC-SMART-RACK](https://github.com/JuanenRac/URTC-SMART-RACK)** — 面向板卡安装机架的固件，具备真实的工具 ID 解码与 Smart Idle 预热逻辑。
- **[URTC-VISION-TOOL](https://github.com/JuanenRac/URTC-VISION-TOOL)** — 面向热成像/RGB 检测工具头的固件及真实 Python 视觉伴侣程序。
- **[HYDRA-UMC-UPDATER](https://github.com/JuanenRac/HYDRA-UMC-UPDATER)** — 发现、克隆并更新本生态系统中每个仓库的管理类桌面工具。
- **[HYDRA-UMC-OS-REBUILDER](https://github.com/JuanenRac/HYDRA-UMC-OS-REBUILDER)** —— 构建即刻可烧录、预装生态系统最新版本的 CM5 镜像的 Windows/Linux 桌面工具,具备类似 Raspberry Pi Imager 风格的首次启动 Wi-Fi/用户/SSH 配置。
- **[HYDRA-UMC-OPS-AGENT](https://github.com/JuanenRac/HYDRA-UMC-OPS-AGENT)** — 维护事件协调器：一个低权限的边缘角色采集经过脱敏的库存/健康快照，一个控制面角色以只读方式渲染它，并请求某个 AI 提供方给出诊断建议——从不应用补丁，也从不部署任何内容。
- **[HYDRA-UMC-DEV-SERVER](https://github.com/JuanenRac/HYDRA-UMC-DEV-SERVER)** — 可复现的开发主机（Raspberry Pi 5 / CM5），保存整个生态系统的源代码，并在持久队列下运行有界的构建/测试任务；这是专用的开发角色，明确区别于运行中的 CM5。

## 📚 文档

更多阅读：

* [生态系统的安全基线](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/SECURITY_BASELINE.md)
* [生态系统的威胁模型](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/THREAT_MODEL.md)
* [本仓库的更新日志](CHANGELOG.md)
* [本仓库的许可证](LICENSE.md)

## 🤝 参与贡献与社区

* 提交 pull request 之前，请运行 `HYDRA_UMC_CI=1 py -3 tools/ci_validate.py`（或 `HYDRA_UMC_CI=1 python3 tools/ci_validate.py`）：它必须输出 `CI_VALIDATION=PASS`。此检查不要运行 `build.sh` 或 `build.bat`；构建不是检查。
* 八个 README 由 HYDRA-UMC-DOCS 中的同一个源生成；请勿手工编辑。修改源文件，再用 `tools/make_readmes.py` 重新生成。
* 不要在 README 中声称尚未运行过的内容：属实时请写“仅模拟”或“尚未在硬件上试过”。
* 请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)、[行为准则](CODE_OF_CONDUCT.md)、[SECURITY.md](SECURITY.md) 和 [SUPPORT.md](SUPPORT.md)。

## 👤 作者

**JuanenRac (Electro Hobby 3D)** · electrohobby3d@gmail.com

## 📜 许可证

GPL-3.0-or-later - [LICENSE](LICENSE).
