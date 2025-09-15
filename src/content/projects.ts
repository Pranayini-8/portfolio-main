
// // Projects to add:
// //NaviNEar
// //Sudoku Solver
// //iOS Projects
// //Toledo Art website

import type { Project } from "@/components/ProjectCard";

export const projects: Project[] = [
  {
    name: "naviNEar",
    description:
      "Full-stack campus navigation & office-hours booking app for UT’s North Engineering. Indoor routing with Mappedin SDK; Flask API + SQLite for role-based auth, 15-min slot booking, and professor dashboard.",
    link: "https://github.com/Pranayini-8/navinear",
    metrics: "Role-based auth • Office-hour booking • Indoor navigation",
    tech: ["TypeScript", "React", "Flask", "SQLite", "Vite"] // Mappedin has no icon; leaving as text is fine
  },
  {
    name: "bookReview (iOS, SwiftUI)",
    description:
      "Two-tab iOS app (My Books / Suggestions), API-driven recommendations, and UserDefaults persistence.",
    link: "https://github.com/Pranayini-8/bookReview",
    tech: ["Swift"]
  },
  {
    name: "ArtFest Toledo Website",
    description:
      "Responsive static site using HTML, CSS, and vanilla JS; event schedule, image gallery, and form-based registration.",
    link: "https://vscodeedu.com/rLtYUo9jLpAi9hLOJ6a9",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    name: "PlantPredict Batch Runner",
    description:
      "Parallelized Python pipeline using concurrent.futures to run solar predictions across 5 servers; ordered CSV results.",
    link: "REPLACE_WITH_LINK",
    metrics: "~67% runtime reduction",
    tech: ["Python", "pandas"]
  },
  {
    name: "Sudoku Solver (Java, OOP)",
    description:
      "Backtracking solver in Java with recursion and input validation; OOP design (Board, Solver, Cell) and CLI interface.",
    link: "https://github.com/Pranayini-8/sudokuSolver",
    tech: ["Java"]
  }
];
