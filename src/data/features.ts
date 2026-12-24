export interface Feature {
  /** Chinese display name. */
  title: string;
  /** Latin / protocol name shown as the small lead-in. */
  kicker: string;
  /** One sentence, plain language, no marketing fluff. */
  body: string;
  /** Visual treatment so the cards keep their identity in a uniform grid. */
  treatment: "grid" | "glow" | "dots" | "flat" | "rail" | "corner" | "stripes";
}

export const features: readonly Feature[] = [
  {
    kicker: "Chat components",
    title: "聊天组件",
    body: "从一套能用的聊天界面开始，用插槽替换需要的部分，或者完全走 Headless UI。",
    treatment: "grid",
  },
  {
    kicker: "Generative UI",
    title: "生成式 UI",
    body: "agent 渲染真实界面：从你自己的组件，到 A2UI 规格，再到沙箱里的 MCP Apps。",
    treatment: "glow",
  },
  {
    kicker: "Shared state",
    title: "共享状态",
    body: "一个状态层，agent 与你的界面都实时读写，不需要额外的同步通道。",
    treatment: "dots",
  },
  {
    kicker: "Human-in-the-loop",
    title: "人机协同",
    body: "agent 在行动之前暂停，等待输入、确认或修改。",
    treatment: "flat",
  },
  {
    kicker: "Frontend tools",
    title: "前端工具",
    body: "让 agent 在你的应用里执行操作，具体工作由你的代码完成。",
    treatment: "corner",
  },
  {
    kicker: "AG-UI Streams",
    title: "对话流",
    body: "对话跨越刷新、设备与会话留存，其中的生成式 UI 完好保留。",
    treatment: "stripes",
  },
  {
    kicker: "Voice & WebMCP",
    title: "语音与 WebMCP",
    body: "和 agent 直接对话，并把应用的操作暴露给浏览器里的 agent。",
    treatment: "rail",
  },
  {
    kicker: "Inspector",
    title: "检视面板",
    body: "本地开发时的浮层，随时查看线程、agent 与学习过程。",
    treatment: "grid",
  },
];
