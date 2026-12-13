import {
  Atom,
  Boxes,
  Code,
  Code2,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Wind,
  Workflow,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  code: Code,
  "code-2": Code2,
  palette: Palette,
  terminal: Terminal,
  "file-code": FileCode,
  atom: Atom,
  layers: Layers,
  wind: Wind,
  server: Server,
  workflow: Workflow,
  network: Network,
  "shield-check": ShieldCheck,
  "key-round": KeyRound,
  database: Database,
  boxes: Boxes,
  "hard-drive": HardDrive,
  "git-branch": GitBranch,
  github: GitBranch,
  send: Send,
  zap: Zap,
  globe: Globe,
  cpu: Cpu,
} as const;

export function IconResolver({
  name = "code",
  className = "h-5 w-5",
}: {
  name?: string;
  className?: string;
}) {
  const normalized = (name || "code").toLowerCase() as keyof typeof ICON_MAP;
  const IconComponent = ICON_MAP[normalized] || Code;
  return <IconComponent className={className} />;
}
