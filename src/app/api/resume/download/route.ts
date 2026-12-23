
import { NextResponse } from "next/server";
import {
  getResumeFile,
  downloadDriveFile,
} from "@/lib/googleDrive";

export const runtime = "nodejs";

export async function GET() {
  try {
    const resumeFile = await getResumeFile();
    const pdfBuffer = await downloadDriveFile(resumeFile.id);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Nikhitha_Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Resume download failed:", error);

    return NextResponse.json(
      { error: "Unable to download the latest resume." },
      { status: 500 }
    );
  }
}
