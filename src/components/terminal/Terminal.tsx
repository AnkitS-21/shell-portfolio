import { useEffect, useMemo, useRef, useState, KeyboardEvent } from "react";
import { Prompt } from "./Prompt";
import {
  AboutOutput,
  AchievementsOutput,
  Banner,
  ContactOutput,
  ExperienceOutput,
  HelpOutput,
  NotFoundOutput,
  ProjectsOutput,
  ResumeOutput,
  SkillsOutput,
  SocialsOutput,
  WhoamiOutput,
} from "./CommandOutput";

type Line = { id: number; cmd?: string; node: React.ReactNode };

const COMMANDS = [
  "help",
  "about",
  "resume",
  "experience",
  "projects",
  "skills",
  "achievements",
  "contact",
  "socials",
  "whoami",
  "clear",
  "banner",
] as const;

type Cmd = (typeof COMMANDS)[number];

const renderCommand = (raw: string): React.ReactNode | "CLEAR" => {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return <></>;
  switch (cmd as Cmd) {
    case "help":
      return <HelpOutput />;
    case "about":
      return <AboutOutput />;
    case "resume":
      return <ResumeOutput />;
    case "experience":
      return <ExperienceOutput />;
    case "projects":
      return <ProjectsOutput />;
    case "skills":
      return <SkillsOutput />;
    case "achievements":
      return <AchievementsOutput />;
    case "contact":
      return <ContactOutput />;
    case "socials":
      return <SocialsOutput />;
    case "whoami":
      return <WhoamiOutput />;
    case "banner":
      return <Banner />;
    case "clear":
      return "CLEAR";
    default:
      return <NotFoundOutput cmd={cmd} />;
  }
};

export const Terminal = () => {
  const idRef = useRef(0);
  const [lines, setLines] = useState<Line[]>(() => [
    { id: idRef.current++, node: <Banner /> },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const focusInput = () => inputRef.current?.focus();

  useEffect(() => {
    focusInput();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const suggestions = useMemo(() => {
    const v = input.trim().toLowerCase();
    if (!v) return [] as string[];
    return COMMANDS.filter((c) => c.startsWith(v));
  }, [input]);

  const submit = (raw: string) => {
    const value = raw;
    const result = renderCommand(value);
    if (result === "CLEAR") {
      setLines([]);
      return;
    }
    setLines((prev) => [
      ...prev,
      { id: idRef.current++, cmd: value, node: result },
    ]);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const value = input;
      if (value.trim()) {
        setHistory((h) => [...h, value]);
      }
      setHistIdx(null);
      submit(value);
      setInput("");
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setInput(history[next] ?? "");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === null) return;
      const next = histIdx + 1;
      if (next >= history.length) {
        setHistIdx(null);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(history[next]);
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length === 1) setInput(suggestions[0]);
      return;
    }
    if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setLines([]);
    }
  };

  const quick: Cmd[] = ["about", "experience", "projects", "skills", "contact"];

  return (
    <div
      className="terminal-window scanlines crt-flicker relative w-full max-w-5xl mx-auto h-[85vh] flex flex-col overflow-hidden"
      onClick={focusInput}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/60">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-destructive/80" />
          <span className="h-3 w-3 rounded-full" style={{ background: "hsl(45 90% 55%)" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "hsl(140 70% 50%)" }} />
        </div>
        <div className="text-xs" style={{ color: "hsl(var(--term-comment))" }}>
          ankit@portfolio — zsh — 100×30
        </div>
        <div className="text-xs hidden sm:flex gap-2 flex-wrap justify-end">
          {quick.map((q) => (
            <button
              key={q}
              onClick={(e) => {
                e.stopPropagation();
                submit(q);
                focusInput();
              }}
              className="px-2 py-0.5 rounded border border-border hover:bg-accent/10 transition"
              style={{ color: "hsl(var(--term-link))" }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 text-sm leading-relaxed"
      >
        {lines.map((l) => (
          <div key={l.id} className="mb-3">
            {l.cmd !== undefined && (
              <div className="flex flex-wrap gap-x-1">
                <Prompt />
                <span style={{ color: "hsl(var(--term-command))" }}>{l.cmd}</span>
              </div>
            )}
            <div className={l.cmd !== undefined ? "mt-1 pl-0" : ""}>{l.node}</div>
          </div>
        ))}

        {/* Active input line */}
        <div className="flex items-center flex-wrap gap-x-1">
          <Prompt />
          <div className="relative flex-1 min-w-[10ch]">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="Terminal input"
              className="w-full bg-transparent outline-none border-none p-0 text-sm caret-transparent"
              style={{ color: "hsl(var(--term-command))" }}
            />
          </div>
        </div>

        {/* Inline suggestion hint */}
        {suggestions.length > 0 && input.trim() && (
          <div className="mt-1 text-xs" style={{ color: "hsl(var(--term-comment))" }}>
            ↳ {suggestions.join("  ")}
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
