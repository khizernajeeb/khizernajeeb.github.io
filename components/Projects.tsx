"use client";

import type { Project } from "@/types";
import { useEffect, useState } from "react";

const projects: Project[] = [
  {
    id: 1,
    title: "Droobi",
    description:
      "AI-powered platform offering coaching and programs to manage diabetes and chronic conditions.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    link: "#",
    image: "/images/droobi.png",
  },
  {
    id: 2,
    title: "Careem Partner Portal",
    description:
      "Food delivery platform offering fast ordering, real-time tracking, and reliable customer experience.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    link: "#",
    image: "/images/careem.png",
  },
  {
    id: 3,
    title: "Bazaar Industrial",
    description:
      "Empowering 15+ industries through a global network of suppliers",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "#",
    image: "/images/bazaar-industrial.png",
  },
  {
    id: 4,
    title: "Bazaar App",
    description:
      "Online grocery store platform offering fresh products with convenient home delivery.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    link: "https://bazaarapp.com",
    image: "/images/bazaar-website.png",
  },
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 3;
  const maxIndex = Math.max(0, projects.length - cardsToShow);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        return prevIndex >= maxIndex ? 0 : prevIndex + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-700/20 [mask-image:linear-gradient(0deg,transparent,rgba(0,0,0,0.4))] -z-0"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse -z-0"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-700 -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-4 py-2 rounded-full border border-primary/30">
              Portfolio
            </span>
          </div>
          <h2 className="text-[46px] md:text-[58px] lg:text-[70px] font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            My Recent Work
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            Here are a few past projects I've worked on. Each one represents a
            unique challenge and solution.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
            }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 px-4"
                style={{ width: `${100 / cardsToShow}%` }}
              >
                <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700 hover:border-primary/60 h-full flex flex-col shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-3 ring-1 ring-slate-700/50 hover:ring-primary/40 overflow-hidden relative box-border transition-all duration-500 ease-in-out">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-primary/10 transition-all duration-500 -z-0"></div>

                  {project.image && (
                    <div className="relative overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800 h-64 border-b-2 border-slate-700 group-hover:border-primary/50 transition-colors duration-500 rounded-t-2xl">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10"></div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-90 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-primary/30 transition-all duration-500"></div>
                    </div>
                  )}
                  <div className="p-8 flex flex-col flex-grow bg-gradient-to-br from-slate-800 to-slate-900 relative z-10">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-base md:text-lg text-slate-300 mb-6 leading-relaxed flex-grow font-normal">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2.5 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-1.5 bg-gradient-to-r from-slate-700/80 to-slate-800/80 text-slate-200 text-sm rounded-lg font-semibold border border-slate-600/50 shadow-sm hover:shadow-md hover:border-primary/50 hover:text-primary hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary/10 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        className="group/link text-primary hover:text-blue-400 font-semibold text-base inline-flex items-center gap-2 transition-all duration-300 hover:gap-3"
                      >
                        <span>View Project</span>
                        <svg
                          className="w-5 h-5 transition-transform duration-300 group-hover/link:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Carousel Controls */}
        <div className="flex justify-center items-center gap-6 mt-16">
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex))
            }
            className="p-3 border-2 border-slate-600 rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-primary/30 bg-slate-800/50 backdrop-blur-sm"
            aria-label="Previous projects"
          >
            <svg
              className="w-6 h-6 text-slate-300 hover:text-primary transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex gap-3 items-center">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`rounded-full transition-all duration-500 ${
                  index === currentIndex
                    ? "w-10 h-3 bg-gradient-to-r from-primary to-blue-500 shadow-lg shadow-primary/50"
                    : "w-3 h-3 bg-slate-600 hover:bg-slate-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0))
            }
            className="p-3 border-2 border-slate-600 rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-primary/30 bg-slate-800/50 backdrop-blur-sm"
            aria-label="Next projects"
          >
            <svg
              className="w-6 h-6 text-slate-300 hover:text-primary transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
