import type { IconType } from "react-icons";
import { FaRobot } from "react-icons/fa6";
import {
  SiApachemaven,
  SiLangchain,
  SiMysql,
  SiOpenjdk,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiTailwindcss,
  SiVuedotjs,
} from "react-icons/si";

export const TECH: Record<string, { label: string; Icon: IconType; color: string }> = {
  java: { label: "Java", Icon: SiOpenjdk, color: "#e76f00" },
  postgresql: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
  mysql: { label: "MySQL", Icon: SiMysql, color: "#4479a1" },
  rabbitmq: { label: "RabbitMQ", Icon: SiRabbitmq, color: "#ff6600" },
  maven: { label: "Maven", Icon: SiApachemaven, color: "#c71a36" },
  vue: { label: "Vue.js", Icon: SiVuedotjs, color: "#42b883" },
  react: { label: "React", Icon: SiReact, color: "#58c4dc" },
  tailwind: { label: "Tailwind", Icon: SiTailwindcss, color: "#06b6d4" },
  openai: { label: "OpenAI Agents", Icon: FaRobot, color: "currentColor" },
  langchain: { label: "LangGraph", Icon: SiLangchain, color: "#1c3c3c" },
};

export function TechChip({ id }: { id: string }) {
  const t = TECH[id];
  if (!t) return null;
  const { Icon } = t;
  return (
    <span
      title={t.label}
      className="group/chip glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-foreground/80 transition hover:-translate-y-0.5 hover:text-foreground"
    >
      <Icon className="size-4 transition group-hover/chip:scale-110" style={{ color: t.color }} aria-hidden />
      {t.label}
    </span>
  );
}
