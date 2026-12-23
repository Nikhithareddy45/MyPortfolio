
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ExperienceItem {
  company: string;
  location?: string;
  role: string;
  duration: string;
  description: string[];
}

interface PortfolioResponse {
  success: boolean;
  data?: {
    experience: ExperienceItem[];
  };
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchExperience() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to load experience");
        }

        const result: PortfolioResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Invalid portfolio response");
        }

        setExperiences(result.data.experience);
      } catch (err) {
        console.error("Experience loading failed:", err);
        setError("Unable to load experience right now.");
      } finally {
        setLoading(false);
      }
    }

    fetchExperience();
  }, []);

  return (
    <section
      id="experience"
      className="w-full px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">

        {/* Section heading */}
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
          My Journey
        </p>

        <h2 className="mb-12 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl">
          Experience
        </h2>

        {loading ? (
          <p className="animate-pulse text-gray-500">
            Loading experience...
          </p>
        ) : error ? (
          <p className="text-gray-500">{error}</p>
        ) : experiences.length === 0 ? (
          <p className="text-gray-500">No experience details available.</p>
        ) : (

          /* Timeline */
          <div className="relative space-y-8 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-cyan-500/30">

            {experiences.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.role}-${item.duration}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8"
              >

                {/* Timeline dot */}
                <span className="absolute left-0 top-7 h-4 w-4 rounded-full border-4 border-cyan-600 bg-white shadow-md dark:bg-slate-900" />

                {/* Glass panel */}
                <div className="border border-white/50 bg-white/40 p-6 shadow-[0_8px_40px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition-all duration-300 hover:shadow-lg dark:border-white/10 dark:bg-slate-900/30 sm:p-8">

                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                        {item.role}
                      </h3>

                      <p className="mt-2 text-base font-semibold text-cyan-600 dark:text-cyan-400">
                        {item.company}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                    </div>

                    <span className="w-fit whitespace-nowrap border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                      {item.duration}
                    </span>

                  </div>

                  <ul className="mt-5 space-y-0">
                    {item.description.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="flex gap-3 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </motion.article>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}
