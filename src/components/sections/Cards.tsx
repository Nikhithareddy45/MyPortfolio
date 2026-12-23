
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Github } from "lucide-react";

interface Project {
  name: string;
  github?: string;
  description: string[];
  technologies: string[];
  image?: string;
  slug: string;
}

interface PortfolioResponse {
  success: boolean;
  data?: {
    projects: Project[];
  };
}

function SingleCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden border border-white/60 dark:border-white/10 bg-white/40 dark:bg-slate-900/30 backdrop-blur-2xl shadow-[0_8px_40px_rgba(15,23,42,0.08)] transition-all duration-500 hover:shadow-[0_15px_50px_rgba(15,23,42,0.15)]">

      {/* Project Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-200 dark:bg-slate-800">

        {project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105  border-b-cyan-400"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            Project preview unavailable
          </div>
        )}

        {/* GitHub icon - top right */}
        {project.github && (
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub`}
            title="View on GitHub"
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-white backdrop-blur-xl transition-all duration-300 hover:bg-black/60 hover:scale-110"
          >
            <Github size={22} />
          </Link>
        )}

        {/* Title overlay - bottom of image */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-6 pb-6 pt-20 opacity-100 translate-y-0 transition-all duration-500 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0">
          <h3 className="text-md font-bold tracking-tight text-cyan-400 lg:text-lg sm:text-sm">
            {project.name}
          </h3>
        </div>
      </div>

      {/* Glass content below image */}
      <div className="border-t border-white/40 dark:border-white/10 px-5 py-5 sm:px-6">

        {/* Two-line project description */}
        <p
          className="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description[0] ?? ""}
        </p>

        {/* Technologies */}
        {project.technologies.length > 0 && (
          <p className="mt-4 text-xs font-bold leading-relaxed tracking-wide text-cyan-600 dark:text-cyan-400">
            {project.technologies.join("  ·  ")}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Card() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to load projects");
        }

        const result: PortfolioResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Invalid portfolio response");
        }

        setProjects(result.data.projects);
      } catch (err) {
        console.error("Project loading failed:", err);
        setError("Unable to load projects right now.");
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="py-12 text-center text-gray-500">
        Loading projects...
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 text-center text-gray-500">
        {error}
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <SingleCard
            key={project.slug || project.name}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}
