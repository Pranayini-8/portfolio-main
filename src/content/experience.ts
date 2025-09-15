import type { Experience } from "@/components/ExperienceItem";

export const experiences: Experience[] = [
  {
    company: "First Solar",
    role: "Data & Software Intern",
    period: "May 2025 – Aug 2025",
    logo: "/first-solar.svg",
    details: [
      "Automated data extraction from Orennia with Python (Selenium), scraping HTML IDs to streamline CSV exports.",
      "Parallelized PlantPredict workflows using concurrent.futures, scaling 1→5 servers and cutting runtime by 67%.",
      "Integrated EIA + USPV datasets; applied Prophet forecasting to predict CdTe demand by state.",
      "Evaluated Series 6 Bifacial modules with JMP statistical models (energy yield & bifacial gain).",
      "Updated technical websites to publish interactive Energy Maps (India)."
    ],
    category:"industry"
  },
  {
    company: "First Solar",
    role: "Data & Software Intern",
    period: "Jun 2024 – Aug 2024",
    logo: "/first-solar.svg",
    details: [
      "Built a Dockerized Streamlit dashboard to visualize global plant-level data across 4 sites.",
      "Extracted time-series data via SQL; created statistical visualizations for cross-team insights.",
      "Computed Power Performance Index (PPI) using Python across 4 solar installations.",
      "Optimized dashboard load time by 47%, improving accessibility 3× and cutting analysis time by 65%."
    ],
    category: "industry"
  },
  {
    company: "First Solar",
    role: "Data & Software Intern",
    period: "Jun 2023 – Dec 2023",
    logo: "/first-solar.svg",
    details: [
      "Defined technical specs and collaborated cross-functionally to resolve solar component design discrepancies.",
      "Led electrical design review of inverter + battery system schematics for integration.",
      "Ran 30+ PlantPredict simulations with Python to optimize panel efficiency.",
      "Boosted solar panel energy output through inverter-battery redesign and iterative testing."
    ],
    category: "industry"
  },
  {
    company: "The University of Toledo",
    role: "IT Building Technician – Student Worker",
    period: "May 2022 – Present",
    logo: "/utoledo.png",
    details: [
      "Reimaged 15+ devices for Bowman-Oddy, ensuring correct system requirements and settings.",
      "Performed essential IT duties including data transferring, enabling printer connections, and troubleshooting.",
      "Utilized Microsoft Intune, Azure Active Directory, and Company Portal for device enrollment and management.",
      "Troubleshot user issues using Remote Viewer, OneDrive sync configurations, and group policy updates via shell commands.",
      "Communicated effectively with the IT department to resolve user issues and provide solutions.",
      "Handled recycling of outdated hardware, removing RAM and hard drives securely."
    ],
    category: "campus"
  },
  {
    company: "University of Toledo",
    role: "Undergraduate Researcher",
    period: "2024 – 2025",
    logo: "/utoledo.png", // optional
    details: [
      "Developed mathematical models for aneurysm blood flow.",
      "Explored machine learning applications bridging mathematics and computer science.",
      "Presented my research at the Ohio State University's Young Mathematicians Conference 2025."
    ],
    category: "campus",
    link: "https://drive.google.com/file/d/1vsMLU0uzJOFZVjtAgxYQvdul-61OEfd0/view?usp=sharing"
  },
  {
    company: "The University of Toledo",
    role: "Content Tutor – Student-Athlete Academic Services (SAAS)",
    period: "Aug 2022 – May 2025",
    logo: "/utoledo.png",
    details: [
      "Provided personalized academic tutoring to Division I student-athletes in subjects such as Calculus, Chemistry, and Analytical Problem Solving.",
      "Adapted teaching methods to accommodate athletes’ busy schedules and varied learning styles.",
      "Developed strong organizational and behavioral strategies to improve student performance."
    ],
    category: "campus"
  },
  {
    company: "The University of Toledo – Student Recreational Center",
    role: "Kid’s Camp Counselor",
    period: "May 2022 – Aug 2022",
    logo: "/utoledo.png",
    details: [
      "Supervised and led activities for groups of 20 children per shift, ages 5–13.",
      "Coordinated logistics and safety during field trips to various Toledo locations.",
      "Facilitated recreational, artistic, and sports-based programming to promote engagement and teamwork."
    ],
    category: "campus"
  }
];
