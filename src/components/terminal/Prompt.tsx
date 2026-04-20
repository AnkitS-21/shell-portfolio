import { profile } from "@/lib/portfolio-data";

interface PromptProps {
  path?: string;
}

export const Prompt = ({ path = "~" }: PromptProps) => {
  return (
    <span className="select-none whitespace-nowrap">
      <span style={{ color: "hsl(var(--term-user))" }}>{profile.handle}</span>
      <span style={{ color: "hsl(var(--term-comment))" }}>@</span>
      <span style={{ color: "hsl(var(--term-host))" }}>{profile.host}</span>
      <span style={{ color: "hsl(var(--term-comment))" }}>:</span>
      <span style={{ color: "hsl(var(--term-path))" }}>{path}</span>
      <span style={{ color: "hsl(var(--term-comment))" }}>$ </span>
    </span>
  );
};
