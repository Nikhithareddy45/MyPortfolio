
import { NextResponse } from "next/server";
import { getResumeFile, downloadDriveFile } from "@/lib/googleDrive";
import { extractPdfText } from "@/lib/extractPdf";

export const runtime = "nodejs";

export async function GET() {
  try {
    const resume = await getResumeFile();
    const pdfBuffer = await downloadDriveFile(resume.id);

    const extracted = await extractPdfText(pdfBuffer);

    return NextResponse.json({
      success: true,
      fileName: resume.name,
      pageCount: extracted.pageCount,
      characterCount: extracted.text.length,
      preview: extracted.text,
    });
  } catch (error) {
    console.error("Resume extraction failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Resume extraction failed",
      },
      { status: 500 }
    );
  }
}
