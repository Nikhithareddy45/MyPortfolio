
import { NextResponse } from "next/server";
import {
  getResumeFile,
  getScreenshotFiles,
} from "@/lib/googleDrive";

export const runtime = "nodejs";

export async function GET() {
  try {
    const resume = await getResumeFile();
    const screenshots = await getScreenshotFiles();

    return NextResponse.json({
      success: true,
      message: "Google Drive connected successfully!",
      resume: {
        name: resume.name,
        modifiedTime: resume.modifiedTime,
      },
      screenshots: screenshots.map((file) => ({
        name: file.name,
        type: file.mimeType,
      })),
    });
  } catch (error) {
    console.error("Drive connection failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown Google Drive error",
      },
      { status: 500 }
    );
  }
}
