// components/SkillsStrip.tsx
import {
  SiPython,
  SiTypescript,
  SiReact,
  SiFlask,
  SiDocker,
  SiPandas,
  SiSwift,
  //   SiJava,
  SiMysql,
} from "react-icons/si";

const skills = [
  { label: "Python", icon: <SiPython /> },
  { label: "TypeScript", icon: <SiTypescript /> },
  { label: "React", icon: <SiReact /> },
  { label: "Flask", icon: <SiFlask /> },
  { label: "Docker", icon: <SiDocker /> },
  { label: "pandas", icon: <SiPandas /> },
  { label: "Swift", icon: <SiSwift /> },
  //   { label: "Java", icon: <SiJava /> },
  { label: "SQL", icon: <SiMysql /> },
];

export function SkillsStrip() {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((s) => (
        <span
          key={s.label}
          className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-3 py-1 border border-neutral-800 text-sm"
        >
          <span className="text-amber-400">{s.icon}</span>
          {s.label}
        </span>
      ))}
    </div>
  );
}
