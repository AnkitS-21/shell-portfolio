import {
  about,
  achievements,
  education,
  experience,
  profile,
  projects,
  skills,
  socials,
} from "@/lib/portfolio-data";

const H = ({ children }: { children: React.ReactNode }) => (
  <div
    className="font-bold tracking-wide"
    style={{ color: "hsl(var(--term-heading))" }}
  >
    {children}
  </div>
);

const Sub = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "hsl(var(--term-comment))" }}>{children}</span>
);

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <div className="flex gap-2 pl-1">
    <span style={{ color: "hsl(var(--term-prompt))" }}>▸</span>
    <span style={{ color: "hsl(var(--term-output))" }}>{children}</span>
  </div>
);

export const HelpOutput = () => {
  const cmds: [string, string][] = [
    ["help", "Show all available commands"],
    ["about", "Who I am"],
    ["resume", "Education + summary"],
    ["experience", "Work experience"],
    ["projects", "Selected projects"],
    ["skills", "Languages, tools & frameworks"],
    ["achievements", "Awards and leadership"],
    ["contact", "How to reach me"],
    ["socials", "Email, GitHub, LinkedIn"],
    ["whoami", "Print current user"],
    ["clear", "Clear the terminal"],
    ["banner", "Re-print the welcome banner"],
  ];
  return (
    <div className="space-y-1">
      <H>Available commands</H>
      <div className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-1 pt-1">
        {cmds.map(([c, d]) => (
          <div key={c} className="contents">
            <span style={{ color: "hsl(var(--term-link))" }}>{c}</span>
            <span style={{ color: "hsl(var(--term-output))" }}>{d}</span>
          </div>
        ))}
      </div>
      <Sub>tip: use ↑ / ↓ to recall history · Tab to autocomplete</Sub>
    </div>
  );
};

export const AboutOutput = () => (
  <div className="space-y-1">
    <H>// about</H>
    {about.map((line, i) => (
      <div key={i} style={{ color: "hsl(var(--term-output))" }}>
        {line || "\u00a0"}
      </div>
    ))}
  </div>
);

export const ResumeOutput = () => (
  <div className="space-y-2">
    <H>// education</H>
    {education.map((e) => (
      <div key={e.school} className="space-y-1">
        <div style={{ color: "hsl(var(--term-output))" }}>
          <span className="font-semibold">{e.school}</span> <Sub>— {e.period}</Sub>
        </div>
        <div style={{ color: "hsl(var(--term-output))" }}>{e.detail}</div>
        <Sub>📍 {e.location}</Sub>
        <Bullet>Coursework: {e.coursework}</Bullet>
      </div>
    ))}
  </div>
);

export const ExperienceOutput = () => (
  <div className="space-y-4">
    <H>// experience</H>
    {experience.map((x) => (
      <div key={x.company} className="space-y-1">
        <div style={{ color: "hsl(var(--term-output))" }}>
          <span className="font-semibold">{x.role}</span>{" "}
          <span style={{ color: "hsl(var(--term-link))" }}>@ {x.company}</span>{" "}
          <Sub>— {x.period}</Sub>
        </div>
        {x.points.map((p, i) => (
          <Bullet key={i}>{p}</Bullet>
        ))}
      </div>
    ))}
  </div>
);

export const ProjectsOutput = () => (
  <div className="space-y-4">
    <H>// projects</H>
    {projects.map((p) => (
      <div key={p.name} className="space-y-1">
        <div style={{ color: "hsl(var(--term-output))" }}>
          <span className="font-semibold">{p.name}</span>
        </div>
        <Sub>[{p.stack}]</Sub>
        {p.points.map((pt, i) => (
          <Bullet key={i}>{pt}</Bullet>
        ))}
      </div>
    ))}
  </div>
);

export const SkillsOutput = () => (
  <div className="space-y-2">
    <H>// skills</H>
    {Object.entries(skills).map(([cat, items]) => (
      <div key={cat}>
        <span style={{ color: "hsl(var(--term-link))" }}>{cat}:</span>{" "}
        <span style={{ color: "hsl(var(--term-output))" }}>{items.join(", ")}</span>
      </div>
    ))}
  </div>
);

export const AchievementsOutput = () => (
  <div className="space-y-1">
    <H>// achievements & leadership</H>
    {achievements.map((a, i) => (
      <Bullet key={i}>{a}</Bullet>
    ))}
  </div>
);

export const ContactOutput = () => (
  <div className="space-y-1">
    <H>// contact</H>
    {socials.map((s) => (
      <div key={s.label}>
        <span style={{ color: "hsl(var(--term-link))" }}>{s.label.padEnd(9)}</span>
        <span style={{ color: "hsl(var(--term-comment))" }}> → </span>
        <a
          href={s.href}
          target="_blank"
          rel="noreferrer"
          className="underline-offset-2 hover:underline"
          style={{ color: "hsl(var(--term-output))" }}
        >
          {s.value}
        </a>
      </div>
    ))}
  </div>
);

export const SocialsOutput = ContactOutput;

export const WhoamiOutput = () => (
  <div style={{ color: "hsl(var(--term-output))" }}>
    {profile.handle} <Sub>({profile.name} — {profile.title})</Sub>
  </div>
);

export const Banner = () => (
  <div className="space-y-3">
    <pre
      className="text-[0.55rem] sm:text-xs leading-tight whitespace-pre overflow-x-auto text-glow"
      style={{ color: "hsl(var(--term-prompt))" }}
    >{`  █████╗ ███╗   ██╗██╗  ██╗██╗████████╗
 ██╔══██╗████╗  ██║██║ ██╔╝██║╚══██╔══╝
 ███████║██╔██╗ ██║█████╔╝ ██║   ██║   
 ██╔══██║██║╚██╗██║██╔═██╗ ██║   ██║   
 ██║  ██║██║ ╚████║██║  ██╗██║   ██║   
 ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝   ╚═╝   `}</pre>
    <div style={{ color: "hsl(var(--term-output))" }}>
      Welcome to <span style={{ color: "hsl(var(--term-heading))" }}>{profile.name}</span>'s portfolio terminal.
    </div>
    <div style={{ color: "hsl(var(--term-comment))" }}>
      Type <span style={{ color: "hsl(var(--term-link))" }}>help</span> to see what you can do.
    </div>
  </div>
);

export const NotFoundOutput = ({ cmd }: { cmd: string }) => (
  <div style={{ color: "hsl(var(--term-error))" }}>
    command not found: {cmd}{" "}
    <Sub>
      — try <span style={{ color: "hsl(var(--term-link))" }}>help</span>
    </Sub>
  </div>
);
