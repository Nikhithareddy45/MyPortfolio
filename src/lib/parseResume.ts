
import type {
  PortfolioData,
  Experience,
  Project,
  Education,
} from "@/types/portfolio";

function normalizeText(text: string): string {
  return text
    .replace(/\\([()[\].:/])/g, "$1")
    .replace(/\r/g, "")
    .replace(/-- \d+ of \d+ --/g, "")
    .trim();
}

function getSection(
  text: string,
  startHeading: string,
  endHeading?: string
): string {
  const start = text.indexOf(startHeading);

  if (start === -1) return "";

  const contentStart = start + startHeading.length;
  const end = endHeading
    ? text.indexOf(endHeading, contentStart)
    : -1;

  return text.slice(
    contentStart,
    end === -1 ? undefined : end
  ).trim();
}

function getLinks(text: string): Record<string, string> {
  const links: Record<string, string> = {};

  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    links[match[1].toLowerCase()] = match[2];
  }

  return links;
}

function getContact(text: string) {
  const firstLines = text.split("\n").slice(0, 3).join("\n");
  const links = getLinks(firstLines);

  const email =
    firstLines.match(
      /mailto:([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i
    )?.[1] ??
    firstLines.match(
      /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i
    )?.[0] ??
    "";

  return {
    phone: firstLines.match(/\b\d{10}\b/)?.[0] ?? "",
    email,
    linkedin: links.linkedin ?? "",
    github: links.github ?? "",
    portfolio: links.portfolio ?? "",
  };
}

function parseSkills(section: string): PortfolioData["skills"] {
  const get = (label: string): string[] => {
    const line = section
      .split("\n")
      .find((item) => item.trim().startsWith(`${label}:`));

    return line
      ? line.split(":").slice(1).join(":")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
  };

  return {
    programming: get("Programming"),
    frontend: get("Frontend"),
    testing: get("Testing"),
    databases: get("Databases"),
    backend: get("Backend"),
    coreConcepts: get("Core Concepts"),
  };
}

function wrapLines(section: string): string[] {
  const result: string[] = [];

  for (const rawLine of section.split("\n")) {
    const line = rawLine.trim();

    if (!line) continue;

    if (
      line.startsWith("•") ||
      line.startsWith("–") ||
      line.startsWith("Technologies:")
    ) {
      result.push(line);
    } else if (result.length > 0) {
      result[result.length - 1] += ` ${line}`;
    } else {
      result.push(line);
    }
  }

  return result;
}

function parseExperience(section: string): Experience[] {
  const lines = wrapLines(section);
  const experiences: Experience[] = [];

  let company = "";

  for (const line of lines) {
    if (!line.startsWith("•")) {
      if (!line.startsWith("–")) {
        const companyMatch = line.match(
          /^(Verisk Analytics|MakeRoot)\b/
        );

        if (companyMatch) {
          company = companyMatch[1];
        }
      }

      continue;
    }

    const content = line.replace(/^•\s*/, "");

    const durationMatch = content.match(
      /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}\s*[–-]\s*(?:Present|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}))$/i
    );

    const duration = durationMatch?.[1] ?? "";
    let role = duration
      ? content.slice(0, -duration.length).trim()
      : content;

    let experienceCompany = company;

    if (role.startsWith("MakeRoot")) {
      experienceCompany = "MakeRoot";
      role = role.replace(/^MakeRoot\s*[–-]\s*/, "");
    }

    const description: string[] = [];

    // Descriptions are collected below from following dash lines.
    // The next role heading starts a new experience.
    experiences.push({
      company: experienceCompany,
      role,
      duration,
      description,
    });
  }

  let currentIndex = -1;

  for (const line of lines) {
    if (line.startsWith("•")) {
      currentIndex++;
    } else if (
      line.startsWith("–") &&
      currentIndex >= 0 &&
      experiences[currentIndex]
    ) {
      experiences[currentIndex].description.push(
        line.replace(/^–\s*/, "")
      );
    }
  }

  return experiences;
}


function parseProjects(section: string): Project[] {
  const lines = section
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const projects: Project[] = [];
  let current: Project | null = null;
  let readingTechnologies = false;

  for (const line of lines) {
    const heading = line.match(
      /^(.*?)\s+\[GitHub\]\((https?:\/\/[^)]+)\)$/
    );

    if (heading) {
      if (current) projects.push(current);

      current = {
        name: heading[1].trim(),
        github: heading[2],
        description: [],
        technologies: [],
        slug: "",
      };

      readingTechnologies = false;
      continue;
    }

    if (!current) continue;

    if (line.startsWith("Technologies:")) {
      readingTechnologies = true;

      current.technologies.push(
        ...line
          .replace("Technologies:", "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      );

      continue;
    }

    if (line.startsWith("•")) {
      readingTechnologies = false;
      current.description.push(line.replace(/^•\s*/, ""));
      continue;
    }

    // Join wrapped PDF lines to their previous description.
    if (readingTechnologies) {
      const last = current.technologies.length - 1;

      if (last >= 0) {
        current.technologies[last] += ` ${line}`;
      }
    } else if (current.description.length > 0) {
      const last = current.description.length - 1;
      current.description[last] += ` ${line}`;
    }
  }

  if (current) projects.push(current);

  const getSlug = (name: string): string => {
    const normalized = name.toLowerCase();

    if (normalized.includes("varenyam")) {
      return "varenyam-creations";
    }

    if (normalized.includes("property restoration")) {
      return "property-restoration-mgmt";
    }

    if (normalized.includes("interview evaluation")) {
      return "ai-interview-evaluation";
    }

    return "";
  };

  return projects.map((project) => ({
    ...project,
    slug: getSlug(project.name),
  }));
}


function parseEducation(section: string): Education[] {
  const text = section.replace(/\s+/g, " ").trim();

  const durationMatch = text.match(/\b(20\d{2}\s*[–-]\s*20\d{2})\b/);
  const scoreMatch = text.match(/CGPA:\s*([\d.]+\/10)/i);

  const institution = text
    .split(/\s+20\d{2}\s*[–-]\s*20\d{2}/)[0]
    .trim();

  const degreeMatch = text.match(
    /(B\.Tech\s+in\s+Information Technology)/i
  );

  return institution && degreeMatch
    ? [{
        institution,
        degree: degreeMatch[1],
        duration: durationMatch?.[1] ?? "",
        score: scoreMatch ? `CGPA: ${scoreMatch[1]}` : "",
      }]
    : [];
}

export function parseResume(rawText: string): PortfolioData {
  const text = normalizeText(rawText);

  const summary = getSection(
    text,
    "Professional Summary",
    "Technical Skills"
  );

  const skills = getSection(
    text,
    "Technical Skills",
    "Professional Experience"
  );

  const experience = getSection(
    text,
    "Professional Experience",
    "Projects"
  );

  const projects = getSection(
    text,
    "Projects",
    "Education"
  );

  const education = getSection(text, "Education");

  return {
    name: text.split("\n")[0]?.trim() ?? "",
    contact: getContact(text),
    summary: summary.replace(/\s+/g, " ").trim(),
    skills: parseSkills(skills),
    experience: parseExperience(experience),
    projects: parseProjects(projects),
    education: parseEducation(education),
  };
}
