
"use client";

import { useEffect, useState } from "react";

interface PortfolioResponse {
  success: boolean;
  data?: {
    summary: string;
  };
}

export default function About() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAbout() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to fetch portfolio data");
        }

        const result: PortfolioResponse = await response.json();

        if (result.success && result.data) {
          setSummary(result.data.summary);
        }
      } catch (error) {
        console.error("About section loading failed:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAbout();
  }, []);

  return (
    <section
      id="about"
      className="w-full px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
          About Me
        </p>

        <h2 className="mb-8 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl">
          A little about me.
        </h2>

        <div className="border border-white/50 bg-white/40 p-6 shadow-lg backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/30 sm:p-10">
          {loading ? (
            <p className="animate-pulse text-gray-500">
              Loading introduction...
            </p>
          ) : (
            <p className="text-base leading-8 text-gray-600 dark:text-gray-300 md:text-lg">
              {summary || "Introduction currently unavailable."}
            </p>
          )}
        </div>

      </div>
    </section>
  );
}
