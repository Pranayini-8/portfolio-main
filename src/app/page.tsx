"use client";

import { useState } from "react";
import { experiences } from "@/content/experience";
import { ExperienceItem } from "@/components/ExperienceItem";
import { Typewriter } from "react-simple-typewriter";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import Image from "next/image";
import { ProjectList } from "@/components/ProjectList";

export default function HomePage() {
  const [filter, setFilter] = useState<"industry" | "campus">("industry");

  const filteredExperiences = experiences.filter((e) => e.category === filter);

  return (
    <>
      {/* --- Home Section --- */}
      <section
        id="home"
        className="py-16 flex flex-col md:flex-row items-center gap-10"
      >
        {/* Left side: text intro */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-4">
            Hello World, I’m{" "}
            <span className="text-amber-500">Pranayini Singh</span> 👋
          </h1>

          <h2 className="text-2xl font-mono text-amber-400">
            <Typewriter
              words={[
                "Full Stack Developer",
                "Data Engineer",
                "CS + Math Student",
                "Tech Enthusiast",
                "Renewable Energy Advocate",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h2>

          <p className="mt-4 text-gray-300 max-w-md">
            Computer Science student at the University of Toledo. Interested in
            building sleek full-stack applications and scalable data pipelines.
          </p>
        </div>

        {/* Right side: profile image + socials */}
        <div className="flex-1 flex flex-col items-center">
          <Image
            src="/me.jpg" // put your picture in /public/me.jpg
            alt="Profile"
            width={256}
            height={256}
            className="rounded-2xl shadow-lg w-64 h-64 object-cover mb-6"
          />

          <div className="flex gap-6 text-3xl text-gray-200">
            <a
              href="https://www.linkedin.com/in/pranayini-singh-aaa865234/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Pranayini-8"
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:pranayinisingh8@gmail.com"
              className="hover:text-amber-400 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-16 mt-12">
        <div className="border-b border-neutral-700 pb-2 mb-8">
          <h2 className="text-2xl font-semibold">Projects</h2>
        </div>
        <ProjectList />
      </section>

      {/* --- Experience Section --- */}
      <section id="experience" className="py-16">
        <div className="border-b border-neutral-700 pb-2 mb-8">
          <h2 className="text-2xl font-semibold">Experience</h2>
        </div>

        {/* Toggle Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setFilter("industry")}
            className={`px-4 py-2 rounded-lg border transition ${
              filter === "industry"
                ? "bg-amber-300 text-white border-amber-300"
                : "bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            Industry
          </button>
          <button
            onClick={() => setFilter("campus")}
            className={`px-4 py-2 rounded-lg border transition ${
              filter === "campus"
                ? "bg-amber-300 text-white border-amber-300"
                : "bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            On Campus
          </button>
        </div>

        {/* Experiences */}
        <div className="space-y-4">
          {filteredExperiences.map((e) => (
            <ExperienceItem key={`${e.company}-${e.period}`} exp={e} />
          ))}
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-16">
        <div className="border-b border-neutral-700 pb-2 mb-4">
          <h2 className="text-2xl font-semibold">Contact</h2>
        </div>
        <p>
          Email:{" "}
          <a
            href="mailto:pranayinisingh8@gmail.com"
            className="text-amber-400 hover:underline"
          >
            pranayinisingh8@gmail.com
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/Pranayini-8"
            className="text-amber-400 hover:underline"
          >
            @Pranayini-8
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/pranayini-singh-aaa865234/"
            className="text-amber-400 hover:underline"
          >
            linkedin.com/in/pranayini-singh
          </a>
        </p>
      </section>
    </>
  );
}
