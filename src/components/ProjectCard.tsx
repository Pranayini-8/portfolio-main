// export interface Project {
//   name: string;
//   description: string;
//   link: string;
// }

// export function ProjectCard({ project }: { project: Project }) {
//   return (
//     <a
//       href={project.link}
//       target="_blank"
//       rel="noreferrer"
//       data-aos="fade-up"
//       className="group relative p-6 rounded-xl border border-gray-300
//                  bg-gradient-to-br from-amber-100 to-amber-200
//                  shadow-md overflow-hidden
//                  transition-all duration-300 ease-out
//                  hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]"
//     >
//       <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 to-amber-400/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
//       <div className="relative z-10">
//         <h3 className="project text-xl font-semibold text-fuchsia-900 group-hover:text-fuchsia-700 transition-colors">
//           {project.name}
//         </h3>
//         <p className="text-sm text-black mt-2 opacity-90 group-hover:opacity-100 transition-opacity">
//           {project.description}
//         </p>
//       </div>
//     </a>
//   );
// }

// components/ProjectCard.tsx
"use client";
import {
  SiPython,
  SiTypescript,
  SiReact,
  SiFlask,
  SiSwift,
  // SiJava,
} from "react-icons/si";
import { TechBadge } from "./TechBadge";
import { JSX } from "react";

export interface Project {
  name: string;
  description: string;
  link: string; // source or demo
  demo?: string; // optional live demo
  metrics?: string; // e.g., “-67% runtime”
  tech?: string[]; // e.g., ["TypeScript","React","Flask"]
}

const ICONS: Record<string, JSX.Element> = {
  Python: <SiPython className="text-yellow-300" />,
  TypeScript: <SiTypescript />,
  React: <SiReact />,
  Flask: <SiFlask />,
  Swift: <SiSwift />,
  // Java: <SiJava />,
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="group relative p-6 rounded-xl border border-neutral-800 bg-neutral-900/40
                 shadow-sm overflow-hidden transition-all duration-300 ease-out
                 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.01]"
    >
      {/* hover sheen */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition
                      bg-gradient-to-tr from-amber-400/10 via-transparent to-fuchsia-500/10"
      />

      <div className="relative z-10">
        <h3 className="text-xl font-semibold">{project.name}</h3>
        <p className="text-sm text-neutral-300 mt-2">{project.description}</p>

        {/* tech badges */}
        {!!project.tech?.length && (
          <div className="flex flex-wrap gap-2 mt-3">
            {project.tech.map((t) => (
              <TechBadge key={t} icon={ICONS[t] ?? null} label={t} />
            ))}
          </div>
        )}

        {/* metrics row */}
        {project.metrics && (
          <div className="mt-3 text-xs text-amber-400 font-medium">
            {project.metrics}
          </div>
        )}

        {/* actions */}
        <div className="mt-4 flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm bg-amber-500 text-black font-semibold hover:bg-amber-400"
            >
              Live Demo
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3 py-2 text-sm border border-neutral-700 text-neutral-200 hover:bg-neutral-800"
          >
            Source
          </a>
        </div>
      </div>
    </div>
  );
}
