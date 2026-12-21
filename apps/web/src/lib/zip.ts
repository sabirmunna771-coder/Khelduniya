/**
 * Client-side ZIP inspection for developer uploads.
 *
 * Parses the ZIP End Of Central Directory + central directory entries in the
 * browser (no library) so we can list the file count and verify that
 * index.html sits at the root or inside a single top-level folder — the same
 * rules the Laravel ZipUploadService enforces server-side. This is a
 * pre-check for fast feedback; the server re-validates everything.
 */

export const MAX_ZIP_BYTES = 50 * 1024 * 1024;
export const MOBILE_TARGET_BYTES = 20 * 1024 * 1024;
export const MAX_ZIP_FILES = 1500;

const BLOCKED_EXTENSIONS = [".php", ".exe", ".sh", ".bat", ".cmd", ".dll", ".so", ".com", ".msi", ".jar"];

export interface ZipInspection {
  ok: boolean;
  entries: string[];
  fileCount: number;
  /** Path of the entry index.html, e.g. "index.html" or "my-game/index.html". */
  indexPath?: string;
  errors: string[];
  warnings: string[];
}

function fail(errors: string[]): ZipInspection {
  return { ok: false, entries: [], fileCount: 0, errors, warnings: [] };
}

export async function inspectZip(file: File): Promise<ZipInspection> {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!file.name.toLowerCase().endsWith(".zip")) {
    return fail(["Only .zip files are accepted. Export your HTML5 build as a ZIP archive."]);
  }
  if (file.size > MAX_ZIP_BYTES) {
    return fail([
      `This ZIP is ${(file.size / (1024 * 1024)).toFixed(1)} MB. The maximum upload size is 50 MB.`
    ]);
  }
  if (file.size > MOBILE_TARGET_BYTES) {
    warnings.push(
      "Over the 20 MB mobile target. It can still be submitted, but smaller builds load faster and pass QA more easily."
    );
  }

  let buffer: ArrayBuffer;
  try {
    buffer = await file.arrayBuffer();
  } catch {
    return fail(["We could not read this file. Please try selecting it again."]);
  }
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // Find End Of Central Directory record (signature 0x06054b50), scanning
  // backwards over the optional archive comment (max 64 KB).
  const minEocd = 22;
  if (buffer.byteLength < minEocd) return fail(["This file is not a valid ZIP archive."]);
  let eocdOffset = -1;
  const scanStart = Math.max(0, buffer.byteLength - minEocd - 0xffff);
  for (let i = buffer.byteLength - minEocd; i >= scanStart; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    return fail(["This file is not a valid ZIP archive (no central directory found)."]);
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const centralDirOffset = view.getUint32(eocdOffset + 16, true);
  if (totalEntries === 0xffff || centralDirOffset === 0xffffffff) {
    return fail(["ZIP64 archives are not supported yet. Please re-export as a standard ZIP under 50 MB."]);
  }
  if (totalEntries > MAX_ZIP_FILES) {
    errors.push(`This ZIP contains ${totalEntries} files. The limit is ${MAX_ZIP_FILES} files.`);
  }

  const decoder = new TextDecoder();
  const entries: string[] = [];
  let offset = centralDirOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (offset + 46 > buffer.byteLength || view.getUint32(offset, true) !== 0x02014b50) {
      return fail(["This ZIP archive looks corrupted. Please re-export and try again."]);
    }
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    entries.push(name.replace(/\\/g, "/"));
    offset += 46 + nameLength + extraLength + commentLength;
  }

  const files = entries.filter((e) => !e.endsWith("/"));

  // Path traversal / absolute paths (zip-slip) are rejected server-side too.
  if (files.some((e) => e.startsWith("/") || e.split("/").includes(".."))) {
    errors.push("The ZIP contains unsafe paths (absolute or ../). Re-export the build folder cleanly.");
  }

  const blocked = files.filter((e) =>
    BLOCKED_EXTENSIONS.some((ext) => e.toLowerCase().endsWith(ext))
  );
  if (blocked.length > 0) {
    errors.push(
      `Executable/server files are not allowed in game builds: ${blocked.slice(0, 3).join(", ")}${blocked.length > 3 ? "..." : ""}`
    );
  }

  // index.html must be at the root, or inside a single top-level folder that
  // contains everything.
  let indexPath: string | undefined;
  if (files.includes("index.html")) {
    indexPath = "index.html";
  } else {
    const topFolders = new Set(
      files.map((e) => (e.includes("/") ? e.split("/")[0] : ""))
    );
    if (topFolders.size === 1) {
      const [folder] = Array.from(topFolders);
      if (folder && files.includes(`${folder}/index.html`)) {
        indexPath = `${folder}/index.html`;
      }
    }
  }
  if (!indexPath) {
    errors.push(
      "No index.html found at the ZIP root (or inside a single top folder). Your game's entry file must be named index.html."
    );
  }

  return {
    ok: errors.length === 0,
    entries: files,
    fileCount: files.length,
    indexPath,
    errors,
    warnings
  };
}
