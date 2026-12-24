
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY;
const ROOT_FOLDER_ID = process.env.NEXT_PUBLIC_GOOGLE_DRIVE_FOLDER_ID;

const DRIVE_API = "https://www.googleapis.com/drive/v3";

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
}

function checkConfiguration() {
  if (!API_KEY || !ROOT_FOLDER_ID) {
    throw new Error(
      "Google Drive configuration is missing. Check your .env.local file."
    );
  }
}

async function driveRequest<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Google Drive API error (${response.status}): ${errorText}`
    );
  }

  return response.json() as Promise<T>;
}

async function listFiles(query: string): Promise<DriveFile[]> {
  checkConfiguration();

  const params = new URLSearchParams({
    q: query,
    key: API_KEY!,
    fields: "files(id,name,mimeType,modifiedTime)",
    pageSize: "100",
    orderBy: "modifiedTime desc",
  });

  const result = await driveRequest<{ files?: DriveFile[] }>(
    `${DRIVE_API}/files?${params.toString()}`
  );

  return result.files ?? [];
}

/** Find the most recently modified PDF in the portfolio folder. */
export async function getLatestResume(): Promise<DriveFile> {
  const files = await listFiles(
    `'${ROOT_FOLDER_ID}' in parents and trashed = false and mimeType = 'application/pdf'`
  );

  if (files.length === 0) {
    throw new Error("No resume PDF found in your Google Drive folder.");
  }

  return files[0];
}

/** Download the latest resume as an ArrayBuffer for PDF.js. */
export async function downloadResume(): Promise<ArrayBuffer> {
  checkConfiguration();

  const resume = await getLatestResume();

  const params = new URLSearchParams({
    alt: "media",
    key: API_KEY!,
  });

  const response = await fetch(
    `${DRIVE_API}/files/${resume.id}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error(`Unable to download resume (${response.status}).`);
  }

  return response.arrayBuffer();
}

/** Find the ProjectScreenshots folder. */
export async function getScreenshotsFolder(): Promise<DriveFile> {
  const folders = await listFiles(
    `'${ROOT_FOLDER_ID}' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'`
  );

  const folder = folders.find(
    (file) => file.name === "ProjectScreenshots"
  );

  if (!folder) {
    throw new Error("ProjectScreenshots folder was not found.");
  }

  return folder;
}

/** List all images inside ProjectScreenshots. */
export async function getScreenshotFiles(): Promise<DriveFile[]> {
  const folder = await getScreenshotsFolder();

  return listFiles(
    `'${folder.id}' in parents and trashed = false and mimeType contains 'image/'`
  );
}

/** Build a browser-accessible image URL for a public Drive file. */
export function getDriveImageUrl(fileId: string): string {
  checkConfiguration();

  const params = new URLSearchParams({
    alt: "media",
    key: API_KEY!,
  });

  return `${DRIVE_API}/files/${fileId}?${params.toString()}`;
}

/** Get a browser-viewable URL for the latest resume PDF. */
export async function getResumeViewUrl(): Promise<string> {
  checkConfiguration();

  const resume = await getLatestResume();

  const params = new URLSearchParams({
    alt: "media",
    key: API_KEY!,
  });

  return `${DRIVE_API}/files/${resume.id}?${params.toString()}`;
}
