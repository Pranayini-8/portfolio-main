"use client";
import { useState } from "react";
import { projects } from "@/content/projects";

export function ProjectList() {
  const [active, setActive] = useState(projects[0]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Left column: project names */}
      <div className="md:col-span-1 border-r border-neutral-700">
        <ul className="space-y-2">
          {projects.map((p) => (
            <li key={p.name}>
              <button
                onClick={() => setActive(p)}
                className={`block w-full text-left px-2 py-1 rounded 
                  font-mono text-sm transition 
                  ${
                    active.name === p.name
                      ? "bg-amber-200 text-black font-semibold"
                      : "hover:bg-neutral-800 text-neutral-300"
                  }`}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Right column: active project detail */}
      <div className="md:col-span-2 space-y-4">
        <h3 className="text-xl font-semibold">{active.name}</h3>
        {active.metrics && (
          <div className="text-sm text-amber-400">{active.metrics}</div>
        )}
        <p className="text-sm text-neutral-500">{active.description}</p>

        {/* Tech badges */}
        {active.tech && (
          <div className="flex flex-wrap gap-2 mt-2">
            {active.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="mt-4 flex gap-3">
          {active.demo && (
            <a
              href={active.demo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-black hover:bg-amber-400"
            >
              Live Demo
            </a>
          )}
          <a
            href={active.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-neutral-700 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-600"
          >
            Source
          </a>
        </div>
      </div>
    </div>
  );
}
