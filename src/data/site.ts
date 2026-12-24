export const site = {
  name: "CopilotKit",
  nameZh: "CopilotKit",
  tagline: "把 AI agent 交到真实用户手里的开源技术栈",
  description:
    "CopilotKit 是把 AI agent 交到真实用户手里的开源技术栈，为 React、Angular、Vue、React Native、Slack 与 Microsoft Teams 补上聊天、生成式 UI、共享状态与人机协同。",
  locale: "zh_CN",
  url: "https://copilotkit.ndjp.net",
  license: "MIT",
} as const;

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  description: string;
}

export const navLinks: readonly NavLink[] = [
  { label: "快速开始", href: "/quickstart", description: "三条路径接入你的项目" },
  { label: "Intelligence", href: "/intelligence", description: "持续学习、记忆与对话流" },
  { label: "渠道", href: "/channels", description: "把 agent 投放到聊天应用" },
];

export const externalLinks = {
  docs: "https://docs.copilotkit.ai",
  github: "https://github.com/CopilotKit/CopilotKit",
  discord: "https://discord.gg/6dffbvGU3D",
  npm: "https://www.npmjs.com/package/@copilotkit/react-core",
  agui: "https://github.com/ag-ui-protocol/ag-ui",
  examples: "https://www.copilotkit.ai/examples",
  intelligence: "https://www.copilotkit.ai/copilotkit-intelligence",
  openbot: "https://open.bot",
  openbotBusiness: "https://open.bot/business",
  whatsNew: "https://docs.copilotkit.ai/whats-new",
  license: "https://github.com/CopilotKit/CopilotKit/blob/main/LICENSE",
} as const;

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

export const footerColumns: readonly FooterColumn[] = [
  {
    title: "产品",
    links: [
      { label: "快速开始", href: "/quickstart", description: "接入 CopilotKit" },
      { label: "Intelligence", href: "/intelligence", description: "让 agent 继续变好" },
      { label: "渠道", href: "/channels", description: "Slack、Teams 等聊天应用" },
      { label: "OpenBot", href: externalLinks.openbot, external: true, description: "开源 AI 同事工作台" },
    ],
  },
  {
    title: "开发者",
    links: [
      { label: "官方文档", href: externalLinks.docs, external: true, description: "docs.copilotkit.ai" },
      { label: "示例仓库", href: externalLinks.examples, external: true, description: "可运行的完整案例" },
      { label: "AG-UI 协议", href: externalLinks.agui, external: true, description: "Agent–User 交互协议" },
      { label: "最新动态", href: externalLinks.whatsNew, external: true, description: "版本更新与变更" },
    ],
  },
  {
    title: "社区",
    links: [
      { label: "GitHub", href: externalLinks.github, external: true, description: "源码与贡献" },
      { label: "Discord", href: externalLinks.discord, external: true, description: "提问与交流" },
      { label: "npm 包", href: externalLinks.npm, external: true, description: "@copilotkit/react-core" },
    ],
  },
];
