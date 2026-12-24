
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { PortfolioData } from "@/types/portfolio";
import { readResumeText } from "@/lib/readResume";
import { parseResume } from "@/lib/parseResume";
import {
  getScreenshotFiles,
  getDriveImageUrl,
} from "@/lib/browserGoogleDrive";

interface PortfolioContextType {
  portfolio: PortfolioData | null;
  loading: boolean;
  error: string | null;
  refreshPortfolio: () => Promise<void>;
}

const PortfolioDataContext = createContext<
  PortfolioContextType | undefined
>(undefined);

function normalizeProjectKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-z0-9]/g, "");
}

async function attachProjectImages(
  data: PortfolioData
): Promise<PortfolioData> {
  try {
    const screenshotFiles = await getScreenshotFiles();

    const screenshotMap = new Map(
      screenshotFiles.map((file) => [
        normalizeProjectKey(file.name),
        file,
      ])
    );

    const projects = data.projects.map((project) => {
      const possibleKeys = [
        normalizeProjectKey(project.slug),
        normalizeProjectKey(project.name),
      ];

      const screenshot = possibleKeys
        .map((key) => screenshotMap.get(key))
        .find((file) => file !== undefined);

      return {
        ...project,
        image: screenshot
          ? getDriveImageUrl(screenshot.id)
          : project.image,
      };
    });

    return {
      ...data,
      projects,
    };
  } catch (err) {
    console.warn("Project screenshots could not be loaded:", err);

    // Keep the portfolio available even if screenshots fail to load.
    return data;
  }
}

export function PortfolioProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshPortfolio = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Load and parse the latest resume.
      const resumeText = await readResumeText();
      const parsedData = parseResume(resumeText);
      console.log("Projects extracted from resume:", parsedData);

      if (!parsedData.name || !parsedData.summary) {
        throw new Error(
          "Unable to extract the name or professional summary from the resume."
        );
      }

      // Load project screenshots and attach matching image URLs.
      const portfolioWithImages =
        await attachProjectImages(parsedData);

      setPortfolio(portfolioWithImages);
    } catch (err) {
      console.error("Portfolio loading failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load portfolio information."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioDataContext.Provider
      value={{
        portfolio,
        loading,
        error,
        refreshPortfolio,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioDataContext);

  if (context === undefined) {
    throw new Error(
      "usePortfolio must be used inside PortfolioProvider."
    );
  }

  return context;
}
