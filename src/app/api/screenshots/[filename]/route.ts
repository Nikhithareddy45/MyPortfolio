import { NextResponse } from "next/server";
import {
  getScreenshotFiles,
  downloadDriveFile,
} from "@/lib/googleDrive";

export const runtime = "nodejs";

const allowedFiles = new Set([
  "varenyam-creations.webp",
  "property-restoration-mgmt.webp",
  "ai-interview-evaluation.webp",
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;

    if (!allowedFiles.has(filename)) {
      return NextResponse.json(
        { error: "Screenshot not found" },
        { status: 404 }
      );
    }

    const files = await getScreenshotFiles();
    const file = files.find((item) => item.name === filename);

    if (!file) {
      return NextResponse.json(
        { error: "Screenshot not found in Google Drive" },
        { status: 404 }
      );
    }

    const imageBuffer = await downloadDriveFile(file.id);

    return new NextResponse(new Uint8Array(imageBuffer), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Screenshot loading failed:", error);

    return NextResponse.json(
      { error: "Unable to load screenshot" },
      { status: 500 }
    );
  }
}