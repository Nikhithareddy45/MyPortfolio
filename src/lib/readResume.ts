
import { downloadResume } from "./browserGoogleDrive";

export async function readResumeText(): Promise<string> {
  // Import PDF.js only when called in the browser.
  const pdfjsLib = await import("pdfjs-dist");

  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();

  const pdfData = await downloadResume();

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(pdfData),
  }).promise;

  const pages: string[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();

    const lines = new Map<number, { x: number; text: string }[]>();

    for (const item of content.items) {
      if (!("str" in item) || !("transform" in item)) continue;

      const text = item.str.trim();
      if (!text) continue;

      const x = item.transform[4];
      const y = Math.round(item.transform[5]);

      if (!lines.has(y)) lines.set(y, []);

      lines.get(y)!.push({ x, text });
    }

    const pageText = [...lines.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([, items]) =>
        items
          .sort((a, b) => a.x - b.x)
          .map((item) => item.text)
          .join(" ")
      )
      .join("\n");

    pages.push(pageText);
  }

  return pages.join("\n");
}
