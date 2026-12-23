import "server-only";

import { getData } from "pdf-parse/worker";
import { PDFParse } from "pdf-parse";

// Explicitly configure the PDF.js worker.
PDFParse.setWorker(getData());

export interface ExtractedResume {
  text: string;
  pageCount: number;
}

export async function extractPdfText(
  buffer: Buffer
): Promise<ExtractedResume> {
  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText({
      parseHyperlinks: true,
    });;
    const text = result.text.trim();

    if (!text) {
      throw new Error(
        "No text found in PDF. The resume may be image-based."
      );
    }

    return {
      text,
      pageCount: result.total,
    };
  } finally {
    await parser.destroy();
  }
}
