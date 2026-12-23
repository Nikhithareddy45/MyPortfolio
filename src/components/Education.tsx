
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  score: string;
}

interface PortfolioResponse {
  success: boolean;
  data?: {
    education: EducationItem[];
  };
}

export default function Education() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEducation() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to load education");
        }

        const result: PortfolioResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Invalid portfolio response");
        }

        setEducation(result.data.education);
      } catch (err) {
        console.error("Education loading failed:", err);
        setError("Unable to load education details.");
      } finally {
        setLoading(false);
      }
    }

    fetchEducation();
  }, []);

  return (
    <section
      id="education"
      className="w-full px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
          Academic Background
        </p>

        <h2 className="mb-10 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl">
          Education
        </h2>

        {loading ? (
          <p className="animate-pulse text-gray-500">
            Loading education...
          </p>
        ) : error ? (
          <p className="text-gray-500">{error}</p>
        ) : education.length === 0 ? (
          <p className="text-gray-500">
            No education details available.
          </p>
        ) : (
          <div className="space-y-6">
            {education.map((item, index) => (
              <motion.article
                key={`${item.institution}-${item.duration}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-white/50 bg-white/40 p-6 shadow-[0_8px_40px_rgba(15,23,42,0.06)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/30 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                      {item.institution}
                    </h3>

                    <p className="mt-3 text-base font-medium text-cyan-700 dark:text-cyan-400">
                      {item.degree}
                    </p>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {item.duration}
                    </p>
                  </div>

                  {item.score && (
                    <div className="w-fit border border-cyan-500/20 bg-cyan-500/10 px-5 py-3">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Academic Score
                      </p>

                      <p className="mt-1 text-xl font-bold text-cyan-700 dark:text-cyan-400">
                        {item.score}
                      </p>
                    </div>
                  )}

                </div>
              </motion.article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
