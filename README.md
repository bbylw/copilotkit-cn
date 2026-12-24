<div align="center">

<br />

<img alt="CopilotKit" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/logo-light.svg#gh-light-mode-only" width="400">
<img alt="CopilotKit" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/logo-dark.svg#gh-dark-mode-only" width="400">

<br />

**[文档](https://docs.copilotkit.ai/?ref=github_readme)** ·
**[示例](https://www.copilotkit.ai/examples?ref=github_readme)** ·
**[Intelligence](https://www.copilotkit.ai/copilotkit-intelligence?ref=github_readme)** ·
**[OpenBot](https://open.bot/?ref=github_readme)** ·
**[Discord](https://discord.gg/6dffbvGU3D?ref=github_readme)**

<br />

<a href="https://www.copilotkit.ai/talk-to-an-engineer?ref=github_readme"><img src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/talk-to-an-engineer.svg" alt="与工程师聊聊" width="232" height="44"></a>

<br />

<a href="https://www.npmjs.com/package/@copilotkit/react-core"><img src="https://img.shields.io/npm/v/%40copilotkit%2Freact-core?logo=npm&logoColor=white&label=npm&color=6666fc" alt="npm 版本"></a>
<a href="https://github.com/CopilotKit/CopilotKit/stargazers"><img src="https://img.shields.io/github/stars/CopilotKit/CopilotKit?style=flat&logo=github&logoColor=white&label=stars&color=6666fc" alt="GitHub stars"></a>
<a href="https://discord.gg/6dffbvGU3D"><img src="https://img.shields.io/discord/1122926057641742418?logo=discord&logoColor=white&label=discord&color=6666fc" alt="Discord"></a>
<a href="https://github.com/CopilotKit/CopilotKit/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-6666fc" alt="License: MIT"></a>

<br />

<a href="https://trendshift.io/repositories/5730"><img src="https://trendshift.io/api/badge/repositories/5730" alt="CopilotKit/CopilotKit on Trendshift" width="250" height="55"></a>

</div>

<br />

**CopilotKit 是把 AI agent 交到真实用户手里的开源技术栈。** 把你已经构建好的 agent 接进来，不限框架，在 React、Angular、Vue、React Native、Slack 与 Microsoft Teams 里为它补上聊天、生成式 UI、共享状态与人机协同。

上线生产环境时，再接入 **CopilotKit Intelligence**,agent 会持续变好：对话能从用户上次离开的地方继续，跨会话保留记忆，并由 **Continual Learning（持续学习）**把真实使用转化为由你评审、发布的 Skills。

我们也是 **[AG-UI](https://github.com/ag-ui-protocol/ag-ui)** 背后的团队 —— 这个开放的 Agent–User 交互协议已被 Google、Microsoft、AWS、LangChain、Mastra、PydanticAI 等采用。

## 最新动态

| 动态                                                                                                                                                                       | 内容                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 🪁 **[OpenBot for Business](https://open.bot/business?ref=github_readme)**                                                                                                 | 公司自有、跑在自己基础设施上的 AI 同事。**[早期访问已开放](https://open.bot/business?ref=github_readme)**             |
| 🔁 **[Continual Learning（持续学习）](https://www.copilotkit.ai/clif?ref=github_readme)**                                                                                  | agent 从完整的全栈轨迹中学习 —— agent 做了什么，以及你的用户做了什么 —— 这些轨迹经 AG-UI 采集。                       |
| 🤖 **[OpenBot](https://open.bot/?ref=github_readme)**                                                                                                                      | 开源的 AI 同事，每个都有自己的电脑。MIT 许可。[源码在 GitHub](https://github.com/CopilotKit/OpenBot)。                |
| 🧩 **[AG-UI 1.0](https://docs.copilotkit.ai/agentic-protocols/ag-ui?ref=github_readme)** + **[A2UI 1.0](https://docs.copilotkit.ai/generative-ui/a2ui?ref=github_readme)** | CopilotKit 现已支持 AG-UI 1.0 协议，以及用于声明式生成式 UI 的 A2UI 1.0 规格。                                        |
| 💬 **[Channels](https://docs.copilotkit.ai/slack?ref=github_readme)**                                                                                                      | 只写一次 Channels JSX,在 Slack 渲染原生 Block Kit,在 Microsoft Teams 渲染 Adaptive Cards。                           |

完整的更新日志见 **[最新动态](https://docs.copilotkit.ai/whats-new?ref=github_readme)**。

## 快速开始

**交给你的编程 agent 来做。** 把下面这段提示词粘贴到 Claude Code、Cursor、Codex,或任何在你项目里运行的编程 agent。它会检查你的应用，并带你完成接入。

```text
Help me get started with CopilotKit. From the root of my project, run this
command and follow the instructions:

npx --yes copilotkit@latest onboard start
```

**新建一个项目。** 在独立目录里搭一个全新的应用，不会碰你已有的项目。

```bash
npx copilotkit@latest create
```

**给你的编程 agent 装上 CopilotKit 技能。** 接入完成后，它就能帮你构建功能、排查问题([了解更多](https://docs.copilotkit.ai/build-with-agents?ref=github_readme))。

```bash
npx copilotkit@latest skills install
```

<details>
<summary><b>更想手动接？下面是一个三文件的 Next.js 应用。</b></summary>

<br />

```bash
npm install @copilotkit/react-core @copilotkit/runtime
```

```bash
# .env.local
OPENAI_API_KEY=your_openai_api_key
```

```ts
// app/api/copilotkit/[[...slug]]/route.ts
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  BuiltInAgent,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai:gpt-6-luna" }) },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});
export { handler as GET, handler as POST, handler as PATCH, handler as DELETE };
```

```tsx
// app/page.tsx
"use client";
import { CopilotKitProvider, CopilotSidebar } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit">
      <main>
        <h1>Your App</h1>
        <CopilotSidebar />
      </main>
    </CopilotKitProvider>
  );
}
```

已经在跑 LangGraph、CrewAI、Mastra 或其他框架？把 Built-in Agent 换成你的框架，按对应框架的[快速开始](https://docs.copilotkit.ai/quickstart?ref=github_readme)接入。

</details>

https://github.com/user-attachments/assets/4af4c22a-1638-4328-add7-ede088afea64

## 工作原理

<img alt="你的用户在 React、Angular、Vue、React Native、Slack 与 Teams 上，经 CopilotKit 的前端 SDK 与 Copilot Runtime,通过 AG-UI 连接到你在 LangGraph、CrewAI、Mastra、Google ADK、PydanticAI 等框架上的 agent。CopilotKit Intelligence 在生产环境中托底。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/architecture-light.svg#gh-light-mode-only" width="880">
<img alt="你的用户在 React、Angular、Vue、React Native、Slack 与 Teams 上，经 CopilotKit 的前端 SDK 与 Copilot Runtime,通过 AG-UI 连接到你在 LangGraph、CrewAI、Mastra、Google ADK、PydanticAI 等框架上的 agent。CopilotKit Intelligence 在生产环境中托底。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/architecture-dark.svg#gh-dark-mode-only" width="880">

你的 agent 负责推理与执行，CopilotKit 把它的工作变成产品体验。事件通过 **AG-UI** 流式输出，所以 agent 可以在做事的同时展示过程、读取用户正在看的内容、调用能渲染界面的工具，并在下一步之前停下来等人批准。你的 agent 逻辑在每个界面上都保持不变。

## 你能构建什么

https://github.com/user-attachments/assets/72b7b4f3-b6e7-460c-a932-5746fe3c8db3

| 能力                                                                                                                                      | 作用                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **[聊天组件](https://docs.copilotkit.ai/prebuilt-components?ref=github_readme)**                                                          | 从一套能用的聊天开始，用插槽替换需要的部分，或者完全走 Headless UI。                            |
| **[生成式 UI](https://docs.copilotkit.ai/concepts/generative-ui-overview?ref=github_readme)**                                            | agent 渲染真实界面，从你自己的组件到 A2UI 规格，再到沙箱里的 MCP Apps。                          |
| **[共享状态](https://docs.copilotkit.ai/shared-state?ref=github_readme)**                                                                 | 一个状态层，agent 与你的 UI 都实时读写。                                                        |
| **[人机协同](https://docs.copilotkit.ai/human-in-the-loop?ref=github_readme)**                                                            | agent 在行动前暂停，等待输入、确认或修改。                                                      |
| **[前端工具](https://docs.copilotkit.ai/frontend-tools?ref=github_readme)**                                                              | 让 agent 在你的应用里执行操作，具体工作由你的代码完成。                                          |
| **[AG-UI Streams](https://docs.copilotkit.ai/threads?ref=github_readme)**                                                                 | 对话跨越刷新、设备与会话，生成式 UI 完好保留。                                                  |
| **[语音](https://docs.copilotkit.ai/voice?ref=github_readme)** 与 **[WebMCP](https://docs.copilotkit.ai/webmcp?ref=github_readme)**        | 和 agent 直接对话，并把应用的操作暴露给浏览器里的 agent。                                        |
| **[Inspector](https://docs.copilotkit.ai/inspector?ref=github_readme)**                                                                   | 一个本地浮层，开发时随时查看线程、agent 与学习过程。                                            |

### 用 `useAgent` 拿到完整控制

每个组件都构建在你可以直接使用的钩子之上。`useAgent` 直接坐落在 AG-UI 之上，让你以编程方式控制 agent 连接。

```tsx
import { useAgent } from "@copilotkit/react-core/v2";

function CityPicker() {
  const { agent } = useAgent({ agentId: "my_agent" });

  return (
    <div>
      <h1>{agent.state.city}</h1>
      <button onClick={() => agent.setState({ city: "NYC" })}>Set city</button>
    </div>
  );
}
```

更多内容见[编程控制文档](https://docs.copilotkit.ai/programmatic-control?ref=github_readme)。

### 生成式 UI 的三种做法

https://github.com/user-attachments/assets/3cfacac0-4ffd-457a-96f9-d7951e4ab7b6

| 类型                                                                                          | agent 做什么                                    | 构建在                     |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------- | -------------------------- |
| **[受控](https://docs.copilotkit.ai/concepts/generative-ui-overview?ref=github_readme)**      | 从你注册的组件里挑选                            | AG-UI 工具调用与状态       |
| **[声明式](https://docs.copilotkit.ai/generative-ui/a2ui?ref=github_readme)**                 | 用结构化规格描述界面，由你的应用渲染             | A2UI                       |
| **[开放式](https://docs.copilotkit.ai/generative-ui/mcp-apps?ref=github_readme)**             | 交付一个完整界面，在沙箱里运行                   | MCP Apps                   |

想看得更深？[生成式 UI 教学仓库](https://github.com/CopilotKit/CopilotKit/tree/main/examples/showcases/generative-ui)把三种做法都走了一遍。

## 适配你的技术栈

一个 agent 后端，每一个前端。

| 界面                            | 状态                                       | 快速上手                                                                                                                  |
| ------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| ⚛️ React / Next.js              | ✅ 正式可用（GA）                          | [快速开始](https://docs.copilotkit.ai/quickstart?ref=github_readme)                                                       |
| 🅰️ Angular                      | ✅ 已支持                                  | [快速开始](https://docs.copilotkit.ai/angular?ref=github_readme)                                                          |
| 💚 Vue                          | ✅ 已支持                                  | [快速开始](https://docs.copilotkit.ai/vue?ref=github_readme)                                                              |
| 📱 React Native                 | ✅ 已支持                                  | [快速开始](https://docs.copilotkit.ai/react-native?ref=github_readme)                                                     |
| 💬 Slack / Microsoft Teams      | ✅ 在托管 Intelligence 上正式可用          | [Slack](https://docs.copilotkit.ai/slack?ref=github_readme) · [Teams](https://docs.copilotkit.ai/teams?ref=github_readme) |
| 💬 Discord / WhatsApp           | ✅ Channels SDK 适配器                     | [渠道](https://www.copilotkit.ai/channels?ref=github_readme)                                                              |
| 🔜 Google Chat / iMessage / SMS | 🟡 已在路线图中                            | [渠道](https://www.copilotkit.ai/channels?ref=github_readme)                                                              |
| 🪁 OpenBot for Business         | ✨ 早期访问                                | [申请早期访问](https://open.bot/business?ref=github_readme)                                                               |

**Agent 框架。** [LangGraph](https://docs.copilotkit.ai/langgraph-python?ref=github_readme) · [Deep Agents](https://docs.copilotkit.ai/deepagents?ref=github_readme) · [CrewAI](https://docs.copilotkit.ai/crewai-crews?ref=github_readme) · [Mastra](https://docs.copilotkit.ai/mastra?ref=github_readme) · [Google ADK](https://docs.copilotkit.ai/google-adk?ref=github_readme) · [PydanticAI](https://docs.copilotkit.ai/pydantic-ai?ref=github_readme) · [Microsoft Agent Framework](https://docs.copilotkit.ai/ms-agent-python?ref=github_readme) · [AWS Strands](https://docs.copilotkit.ai/strands?ref=github_readme) · [Claude Agent SDK](https://docs.copilotkit.ai/claude-sdk-python?ref=github_readme) · [LlamaIndex](https://docs.copilotkit.ai/llamaindex?ref=github_readme) · [Agno](https://docs.copilotkit.ai/agno?ref=github_readme) · [AG2](https://docs.copilotkit.ai/ag2?ref=github_readme) · [A2A](https://docs.copilotkit.ai/a2a?ref=github_readme) · 或者 CopilotKit 的 [Built-in Agent](https://docs.copilotkit.ai/quickstart?ref=github_readme)。

## CopilotKit Intelligence

<img alt="Continual Learning 的闭环：用户与 agent 协同工作，全栈轨迹经 AG-UI 采集，变成有据可循的洞察，你评审并发布 Skills，这些 Skills 在下一次任务时回到 agent。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/learning-loop-light.svg#gh-light-mode-only" width="880">
<img alt="Continual Learning 的闭环：用户与 agent 协同工作，全栈轨迹经 AG-UI 采集，变成有据可循的洞察，你评审并发布 Skills，这些 Skills 在下一次任务时回到 agent。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/learning-loop-dark.svg#gh-dark-mode-only" width="880">

大多数 agent 停在发布时的水平上。**CopilotKit Intelligence** 是让它们继续变好的生产层。它兼容你已经在跑的 CopilotKit 应用与 agent 框架，可以托管，也可以自托管在你自己的基础设施上。

- **[Continual Learning（持续学习）](https://docs.copilotkit.ai/learning?ref=github_readme)**：真实使用变成有据可循的洞察，再变成由你评审、发布的 Skills。每一条学到的行为都能追溯到来源。
- **[AG-UI Streams](https://docs.copilotkit.ai/threads?ref=github_readme)**：对话从用户上次离开的地方继续，消息、生成式 UI 与运行记录都原样恢复。
- **[用户记忆](https://docs.copilotkit.ai/intelligence/memories?ref=github_readme)**：跨对话保留的事实与偏好，按语义召回。
- **[产品分析](https://docs.copilotkit.ai/intelligence/analytics?ref=github_readme)**：看清用户要什么、agent 做了什么、价值出现在哪里。
- **[Channels](https://docs.copilotkit.ai/intelligence/channels?ref=github_readme)**：为你已经构建好的 agent 提供 Slack 与 Microsoft Teams 基础设施。
- **[自托管](https://docs.copilotkit.ai/intelligence/self-hosting?ref=github_readme)**：同一套平台，运行在你的 Kubernetes 集群、VPC 或隔离环境里。

Developer 套餐免费。**[5 分钟接入 Intelligence](https://docs.copilotkit.ai/intelligence/quickstart?ref=github_readme)** · [对比开源版与 Intelligence](https://docs.copilotkit.ai/concepts/oss-vs-enterprise?ref=github_readme)

## 建立在 CopilotKit 之上的 AI 同事

<img alt="agent 产品栈，自下而上是：AG-UI 协议、开源 CopilotKit SDK、CopilotKit Intelligence，最上层是 OpenBot（MIT）与 OpenBot for Business（商业版）。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/stack-light.svg#gh-light-mode-only" width="880">
<img alt="agent 产品栈，自下而上是：AG-UI 协议、开源 CopilotKit SDK、CopilotKit Intelligence，最上层是 OpenBot（MIT）与 OpenBot for Business（商业版）。" src="https://github.com/CopilotKit/CopilotKit/raw/main/assets/readme/stack-dark.svg#gh-dark-mode-only" width="880">

我们在这个技术栈上做真实产品，并把它们开源。

**[OpenBot](https://open.bot/?ref=github_readme)** 是给员工的开源 agent 工作台。每个 AI 同事都有自己的电脑，带浏览器、文件与工具；每个动作在执行前被判定，执行后被记录。接入任意 AG-UI agent 与任意模型。源码在 [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot)。

**[OpenBot for Business](https://open.bot/business?ref=github_readme)** 把这个工作台带到整个公司。它的 AI 同事在你公司的工具里工作，从一起共事的人那里学习新任务，并运行在你自己的基础设施上。先和我们的工程师一起做一个概念验证，再推广到更多团队。

OpenBot for Business 现已开放早期访问。**[申请早期访问](https://open.bot/business?ref=github_readme)**

<table>
  <tr>
    <td width="25%" valign="top"><b><a href="https://open.bot/?ref=github_readme">OpenBot</a></b><br /><sub>AI 同事，每个都有自己的电脑。</sub><br /><br /><a href="https://github.com/CopilotKit/OpenBot"><img src="https://img.shields.io/github/stars/CopilotKit/OpenBot?style=flat&color=6666fc&label=%E2%98%85" alt="OpenBot stars"></a></td>
    <td width="25%" valign="top"><b><a href="https://github.com/CopilotKit/OpenDots">OpenDots</a></b><br /><sub>常驻的同事，覆盖文本、通话与 Slack。</sub><br /><br /><img src="https://img.shields.io/github/stars/CopilotKit/OpenDots?style=flat&color=6666fc&label=%E2%98%85" alt="OpenDots stars"></td>
    <td width="25%" valign="top"><b><a href="https://github.com/CopilotKit/openfuse">OpenFuse</a></b><br /><sub>面向 iOS、Android 与 Web 的个人 agent。</sub><br /><br /><img src="https://img.shields.io/github/stars/CopilotKit/openfuse?style=flat&color=6666fc&label=%E2%98%85" alt="OpenFuse stars"></td>
    <td width="25%" valign="top"><b><a href="https://github.com/CopilotKit/OpenTag">OpenTag</a></b><br /><sub>面向 Slack 与 Teams 的值班分诊机器人。</sub><br /><br /><img src="https://img.shields.io/github/stars/CopilotKit/OpenTag?style=flat&color=6666fc&label=%E2%98%85" alt="OpenTag stars"></td>
  </tr>
</table>

## AG-UI:Agent–User 交互协议

AG-UI 是把 agent 连接到使用它的人的开放、基于事件的协议。MCP 把 agent 连接到工具，A2A 把 agent 彼此连接，AG-UI 把它们连接到你的用户。CopilotKit 构建在它之上，并与 LangChain、CrewAI、Mastra、PydanticAI、Google ADK、AWS、Microsoft 等有原生（1st-party）集成。

```bash
npx create-ag-ui-app my-agent-app
```

**[在 GitHub 上了解 AG-UI](https://github.com/ag-ui-protocol/ag-ui)**

## 社区

**[Discord](https://discord.gg/6dffbvGU3D?ref=github_readme)** · **[文档](https://docs.copilotkit.ai/?ref=github_readme)** · **[X](https://x.com/copilotkit)** · **[LinkedIn](https://www.linkedin.com/company/copilotkit/)** · **[博客](https://www.copilotkit.ai/blog?ref=github_readme)**

## 贡献

感谢你有兴趣为 CopilotKit 做出贡献！💜 我们珍视每一份贡献，无论是代码、文档、演示应用，还是帮忙传播。

- **代码：** 从 [CONTRIBUTING.md](./CONTRIBUTING.md) 开始。
- **文档：** 参阅[文档贡献指南](https://docs.copilotkit.ai/contributing/docs-contributions?ref=github_readme)。
- **不知从哪入手？** [加入我们的 Discord](https://discord.gg/6dffbvGU3D),我们会帮你找到合适的事做。

## 许可证

本仓库的源代码以 [MIT 许可证](./LICENSE) 提供。
