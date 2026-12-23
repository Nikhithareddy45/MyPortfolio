
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface SkillsData {
  programming: string[];
  frontend: string[];
  testing: string[];
  databases: string[];
  backend: string[];
  coreConcepts: string[];
}

interface PortfolioResponse {
  success: boolean;
  data?: {
    skills: SkillsData;
  };
}

const categories: {
  key: keyof SkillsData;
  title: string;
  description: string;
}[] = [
  {
    key: "programming",
    title: "Programming Languages",
    description: "Languages I work with",
  },
  {
    key: "frontend",
    title: "Frontend Development",
    description: "Building user interfaces",
  },
  {
    key: "backend",
    title: "Backend Development",
    description: "APIs and server-side development",
  },
  {
    key: "databases",
    title: "Databases",
    description: "Data storage and management",
  },
  {
    key: "testing",
    title: "Testing & Automation",
    description: "Quality and automation tools",
  },
  {
    key: "coreConcepts",
    title: "Core Concepts",
    description: "Computer science fundamentals",
  },
];

export function SkillsSection() {
  const [skills, setSkills] = useState<SkillsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSkills() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to load skills");
        }

        const result: PortfolioResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Invalid portfolio response");
        }

        setSkills(result.data.skills);
      } catch (err) {
        console.error("Skills loading failed:", err);
        setError("Unable to load skills right now.");
      } finally {
        setLoading(false);
      }
    }

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center text-gray-500">
        Loading skills...
      </div>
    );
  }

  if (error || !skills) {
    return (
      <div className="py-12 text-center text-gray-500">
        {error || "Skills are currently unavailable."}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category, index) => {
        const items = skills[category.key] ?? [];

        if (items.length === 0) return null;

        return (
          <motion.article
            key={category.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="border border-white/50 bg-white/40 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/30"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {category.title}
            </h3>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {category.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
