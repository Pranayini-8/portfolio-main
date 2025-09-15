// components/TechBadge.tsx
import { ReactNode } from "react";

export function TechBadge({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-neutral-800/70 text-neutral-200 text-xs px-2 py-1 border border-neutral-700">
      {icon}
      <span className="leading-none">{label}</span>
    </span>
  );
}
