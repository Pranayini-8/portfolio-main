import Image from "next/image";

export interface Experience {
  company: string;
  role: string;
  period: string;
  details: string[];
  logo?: string; // optional logo in /public
  category: "industry" | "campus";
  link?: string; // optional link to company website
}

export function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <div className="border border-neutral-300 rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-4">
        {exp.logo && (
          <div className="relative h-12 w-12 flex-shrink-0">
            <Image
              src={exp.logo}
              alt={`${exp.company} logo`}
              fill
              className="object-contain"
            />
          </div>
        )}

        <div>
          <h3 className="font-semibold text-lg text-neutral-900">
            {exp.role} <span className="text-amber-400">— {exp.company}</span>
          </h3>
          <p className="text-sm text-neutral-500">{exp.period}</p>
        </div>
      </div>

      <ul className="list-disc list-inside text-sm text-neutral-700 mt-4 space-y-1">
        {exp.details.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>
    </div>
  );
}
