
import "server-only";

const API_KEY = process.env.GOOGLE_DRIVE_API_KEY;
const DRIVE_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID;

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
}

function getRequiredConfig() {
  if (!API_KEY) {
    throw new Error("GOOGLE_DRIVE_API_KEY is missing from .env.local");
  }

  if (!DRIVE_FOLDER_ID) {
    throw new Error("GOOGLE_DRIVE_FOLDER_ID is missing from .env.local");
  }

  return { apiKey: API_KEY, folderId: DRIVE_FOLDER_ID };
}

async function listFiles(folderId: string): Promise<DriveFile[]> {
  const { apiKey } = getRequiredConfig();

  const files: DriveFile[] = [];
  let pageToken: string | undefined;

  do {
    const params = new URLSearchParams({
      q: `'${folderId}' in parents and trashed = false`,
      key: apiKey,
      fields: "nextPageToken,files(id,name,mimeType,modifiedTime,size)",
      pageSize: "100",
      orderBy: "name",
    });

    if (pageToken) {
      params.set("pageToken", pageToken);
    }

    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?${params}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Google Drive API error: ${error}`);
    }

    const data = await response.json();

    files.push(...(data.files ?? []));
    pageToken = data.nextPageToken;
  } while (pageToken);

  return files;
}

export async function getResumeFile(): Promise<DriveFile> {
  const { folderId } = getRequiredConfig();

  const resumeName =
    process.env.RESUME_FILE_NAME || "Nikhitha_Resume.pdf";

  const files = await listFiles(folderId);

  const resume = files.find(
    (file) => file.name === resumeName && file.mimeType === "application/pdf"
  );

  if (!resume) {
    throw new Error(`Resume not found in Google Drive: ${resumeName}`);
  }

  return resume;
}

export async function getScreenshotFiles(): Promise<DriveFile[]> {
  const { folderId } = getRequiredConfig();

  const folderName =
    process.env.PROJECT_SCREENSHOTS_FOLDER_NAME || "ProjectScreenshots";

  const folders = await listFiles(folderId);

  const screenshotFolder = folders.find(
    (file) =>
      file.name === folderName &&
      file.mimeType === "application/vnd.google-apps.folder"
  );

  if (!screenshotFolder) {
    throw new Error(`Screenshot folder not found: ${folderName}`);
  }

  return listFiles(screenshotFolder.id);
}

export async function downloadDriveFile(fileId: string): Promise<Buffer> {
  const { apiKey } = getRequiredConfig();

  const params = new URLSearchParams({
    alt: "media",
    key: apiKey,
  });

  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?${params}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Unable to download Drive file: ${error}`);
  }

  return Buffer.from(await response.arrayBuffer());
}
