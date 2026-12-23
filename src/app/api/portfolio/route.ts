
import { NextResponse } from "next/server";
import {
  getResumeFile,
  downloadDriveFile,
  getScreenshotFiles,
} from "@/lib/googleDrive";
import { extractPdfText } from "@/lib/extractPdf";
import { parseResume } from "@/lib/parseResume";

export const runtime = "nodejs";

export async function GET() {
  try {
    const resumeFile = await getResumeFile();
    const pdfBuffer = await downloadDriveFile(resumeFile.id);

    const extracted = await extractPdfText(pdfBuffer);
    const portfolio = parseResume(extracted.text);
    
    const screenshotFiles = await getScreenshotFiles();

    const screenshotMap: Record<string, string> = {
          "varenyam-creations": "varenyam-creations.webp",
          "property-restoration-mgmt": "property-restoration-mgmt.webp",
          "ai-interview-evaluation": "ai-interview-evaluation.webp",
        };

        const availableScreenshots = new Set(
          screenshotFiles.map((file) => file.name)
        );

        portfolio.projects = portfolio.projects.map((project) => {
          const filename = screenshotMap[project.slug];

          return {
            ...project,
            image:
              filename && availableScreenshots.has(filename)
                ? `/api/screenshots/${filename}`
                : undefined,
          };
        });    

    return NextResponse.json({
      success: true,
      lastModified: resumeFile.modifiedTime,
      data: portfolio,
    });
  } catch (error) {
    console.error("Portfolio generation failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate portfolio data",
      },
      { status: 500 }
    );
  }
}
