import { externalLinks } from "./site";

export type PlatformStatus = "ga" | "supported" | "adapter" | "roadmap" | "early";

export interface Platform {
  platform: string;
  status: PlatformStatus;
  statusLabel: string;
  /** Short form used on narrow screens. */
  statusLabelCompact: string;
  action: string;
  href: string;
  external: boolean;
}

export const statusMeta: Record<PlatformStatus, { dot: string; ring: string; text: string }> = {
  ga: {
    dot: "bg-brand-400",
    ring: "ring-brand-500/30",
    text: "text-brand-300",
  },
  supported: {
    dot: "bg-mist-200",
    ring: "ring-mist-50/25",
    text: "text-mist-200",
  },
  adapter: {
    dot: "bg-mist-400",
    ring: "ring-mist-50/15",
    text: "text-mist-400",
  },
  roadmap: {
    dot: "border border-dashed border-mist-600 bg-transparent",
    ring: "ring-mist-50/10",
    text: "text-mist-400",
  },
  early: {
    dot: "bg-brand-300",
    ring: "ring-brand-500/25",
    text: "text-brand-200",
  },
};

export const platforms: readonly Platform[] = [
  {
    platform: "React / Next.js",
    status: "ga",
    statusLabel: "正式可用",
    statusLabelCompact: "GA",
    action: "快速开始",
    href: "https://docs.copilotkit.ai/quickstart",
    external: true,
  },
  {
    platform: "Angular",
    status: "supported",
    statusLabel: "已支持",
    statusLabelCompact: "已支持",
    action: "快速开始",
    href: "https://docs.copilotkit.ai/angular",
    external: true,
  },
  {
    platform: "Vue",
    status: "supported",
    statusLabel: "已支持",
    statusLabelCompact: "已支持",
    action: "快速开始",
    href: "https://docs.copilotkit.ai/vue",
    external: true,
  },
  {
    platform: "React Native",
    status: "supported",
    statusLabel: "已支持",
    statusLabelCompact: "已支持",
    action: "快速开始",
    href: "https://docs.copilotkit.ai/react-native",
    external: true,
  },
  {
    platform: "Slack / Microsoft Teams",
    status: "ga",
    statusLabel: "托管 Intelligence 上正式可用",
    statusLabelCompact: "正式可用",
    action: "Slack 与 Teams 文档",
    href: "https://docs.copilotkit.ai/slack",
    external: true,
  },
  {
    platform: "Discord / WhatsApp",
    status: "adapter",
    statusLabel: "Channels SDK 适配器",
    statusLabelCompact: "适配器",
    action: "渠道文档",
    href: "https://www.copilotkit.ai/channels",
    external: true,
  },
  {
    platform: "Google Chat / iMessage / SMS",
    status: "roadmap",
    statusLabel: "已在路线图中",
    statusLabelCompact: "路线图",
    action: "渠道路线图",
    href: "https://www.copilotkit.ai/channels",
    external: true,
  },
  {
    platform: "OpenBot for Business",
    status: "early",
    statusLabel: "早期访问",
    statusLabelCompact: "早期访问",
    action: "申请早期访问",
    href: externalLinks.openbotBusiness,
    external: true,
  },
];

export const frameworkNote = {
  text: "你的 agent 逻辑保持不变。AG-UI 负责线缆协议，CopilotKit 负责各框架与各渠道的界面层。",
  href: externalLinks.agui,
  linkLabel: "了解 AG-UI 协议",
};

export const agentFrameworks = [
  { label: "LangGraph", href: "https://docs.copilotkit.ai/langgraph-python" },
  { label: "Deep Agents", href: "https://docs.copilotkit.ai/deepagents" },
  { label: "CrewAI", href: "https://docs.copilotkit.ai/crewai-crews" },
  { label: "Mastra", href: "https://docs.copilotkit.ai/mastra" },
  { label: "Google ADK", href: "https://docs.copilotkit.ai/google-adk" },
  { label: "PydanticAI", href: "https://docs.copilotkit.ai/pydantic-ai" },
  { label: "Microsoft Agent Framework", href: "https://docs.copilotkit.ai/ms-agent-python" },
  { label: "AWS Strands", href: "https://docs.copilotkit.ai/strands" },
  { label: "Claude Agent SDK", href: "https://docs.copilotkit.ai/claude-sdk-python" },
  { label: "LlamaIndex", href: "https://docs.copilotkit.ai/llamaindex" },
  { label: "Agno", href: "https://docs.copilotkit.ai/agno" },
  { label: "AG2", href: "https://docs.copilotkit.ai/ag2" },
  { label: "A2A", href: "https://docs.copilotkit.ai/a2a" },
  { label: "Built-in Agent", href: "https://docs.copilotkit.ai/quickstart" },
] as const;
