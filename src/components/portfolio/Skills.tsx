import type { ComponentType } from "react";
import {
  Braces,
  Bot,
  Code,
  Database,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  Palette,
  Plug,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  SiC,
  SiCss,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiPython,
  SiXampp,
} from "react-icons/si";
import { Section } from "./Section";

type Icon = ComponentType<{ className?: string }>;
type Skill = { name: string; Logo: Icon };

const groups: { icon: Icon; title: string; items: Skill[] }[] = [
  {
    icon: Braces,
    title: "Programming Languages",
    items: [
      { name: "JavaScript", Logo: SiJavascript },
      { name: "Python", Logo: SiPython },
      { name: "PHP", Logo: SiPhp },
      { name: "C Programming", Logo: SiC },
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Frontend",
    items: [
      { name: "HTML", Logo: SiHtml5 },
      { name: "CSS", Logo: SiCss },
      { name: "JavaScript", Logo: SiJavascript },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    items: [
      { name: "PHP", Logo: SiPhp },
      { name: "Python", Logo: SiPython },
      { name: "Server-side Development", Logo: Server },
      { name: "API Integration", Logo: Plug },
    ],
  },
  {
    icon: Database,
    title: "Database",
    items: [
      { name: "MySQL", Logo: SiMysql },
      { name: "Database Management", Logo: Database },
      { name: "SQL", Logo: Terminal },
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    items: [
      { name: "Visual Studio Code", Logo: Code },
      { name: "Git", Logo: SiGit },
      { name: "GitHub", Logo: SiGithub },
      { name: "XAMPP", Logo: SiXampp },
    ],
  },
  {
    icon: Bot,
    title: "AI Tools",
    items: [
      { name: "ChatGPT", Logo: MessageSquareText },
      { name: "Google Gemini", Logo: SiGooglegemini },
      { name: "GitHub Copilot", Logo: SiGithubcopilot },
    ],
  },
  {
    icon: Palette,
    title: "Design",
    items: [{ name: "UI/UX Design", Logo: Palette }],
  },
  {
    icon: Megaphone,
    title: "Marketing",
    items: [{ name: "Digital Marketing", Logo: Megaphone }],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical Toolkit"
      description="A collection of technical skills I've developed through learning, practice, and hands-on experience."
      className="pt-8 md:pt-10"
    >
      <div className="mx-auto max-w-4xl space-y-9">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-md bg-primary/12 text-primary ring-1 ring-primary/30">
                <g.icon className="size-3.5" />
              </span>
              <h3 className="font-display text-sm font-semibold">{g.title}</h3>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {g.items.map((s) => (
                <li key={s.name} className="skill-tile">
                  <s.Logo className="size-7 text-accent" aria-hidden />
                  <span className="text-center text-xs font-medium text-foreground">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
