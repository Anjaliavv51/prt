import "server-only";
import { get, put } from "@vercel/blob";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const hosted = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const localRoot = path.join(process.cwd(), "vault", "portfolio-store");
const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export const storageReady = () => hasBlob() || !hosted;
export const STORAGE_SETUP = "Persistent storage is not connected. In Vercel, connect a private Blob store to this project and redeploy.";
const contentPath = "portfolio/content.json";

function requireStorage() {
  if (!storageReady()) throw new Error(STORAGE_SETUP);
}

async function localRead(name: string): Promise<Buffer | null> {
  try { return await fs.readFile(path.join(localRoot, name)); }
  catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

async function localWrite(name: string, bytes: Buffer | string) {
  const target = path.join(localRoot, name);
  await fs.mkdir(path.dirname(target), { recursive: true });
  const tmp = target + "." + crypto.randomUUID() + ".tmp";
  await fs.writeFile(tmp, bytes, { mode: 0o600 });
  await fs.rename(tmp, target);
}

export async function readContent(): Promise<{content: unknown; etag?: string} | null> {
  if (!storageReady()) return null;
  if (hasBlob()) {
    const result = await get(contentPath, { access: "private", useCache: false });
    if (!result) return null;
    if (result.statusCode !== 200) throw new Error("Content could not be read.");
    return { content: await new Response(result.stream).json(), etag: result.blob.etag };
  }
  const bytes = await localRead(contentPath);
  return bytes ? { content: JSON.parse(bytes.toString("utf8")) } : null;
}

export async function persistContent(content: unknown, etag?: string) {
  requireStorage();
  const data = JSON.stringify(content);
  if (hasBlob()) {
    await put(contentPath, data, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: Boolean(etag),
      ...(etag ? { ifMatch: etag } : {}),
    });
  } else {
    await localWrite(contentPath, data);
  }
}

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
  "image/gif": "gif", "application/pdf": "pdf",
};

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export function validFileType(mime: string, data: Buffer) {
  if (!EXTENSIONS[mime] || data.length === 0 || data.length > MAX_UPLOAD_BYTES) return false;
  if (mime === "application/pdf") return data.subarray(0, 1024).includes(Buffer.from("%PDF-"));
  if (mime === "image/jpeg") return data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (mime === "image/png") return data.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if (mime === "image/webp") return data.length >= 12 && data.subarray(0,4).toString()==="RIFF" && data.subarray(8,12).toString()==="WEBP";
  if (mime === "image/gif") return ["GIF87a","GIF89a"].includes(data.subarray(0,6).toString());
  return false;
}

function safeAssetName(name: string, kind: "image" | "pdf") {
  return kind === "pdf" ? /^[0-9a-f-]{36}\.pdf$/.test(name) : /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(name);
}

const assetPath = (name: string, kind: "image" | "pdf") => `portfolio/${kind === "pdf" ? "private-documents" : "previews"}/${name}`;

export async function storeAsset(data: Buffer, mime: string) {
  requireStorage();
  if (!validFileType(mime, data)) throw new Error("Unsupported or invalid file.");
  const kind = mime === "application/pdf" ? "pdf" : "image";
  const name = `${crypto.randomUUID()}.${EXTENSIONS[mime]}`;
  const pathname = assetPath(name, kind);
  if (hasBlob()) await put(pathname, data, { access: "private", contentType: mime, addRandomSuffix: false });
  else await localWrite(pathname, data);
  return kind === "pdf" ? `/api/admin/documents/${name}` : `/api/media/${name}`;
}

export async function readAsset(name: string, kind: "image" | "pdf"): Promise<{body: BodyInit; contentType: string} | null> {
  if (!safeAssetName(name,kind) || !storageReady()) return null;
  const pathname = assetPath(name,kind);
  if (hasBlob()) {
    const result = await get(pathname, { access: "private" });
    if (result?.statusCode !== 200) return null;
    const expected = kind === "pdf" ? "application/pdf" : Object.keys(EXTENSIONS).find(mime => mime.startsWith("image/") && name.endsWith("." + EXTENSIONS[mime]));
    if (result.blob.contentType !== expected) return null;
    return {body:result.stream,contentType:result.blob.contentType};
  }
  const bytes = await localRead(pathname);
  if (!bytes) return null;
  const mime = Object.keys(EXTENSIONS).find(m => name.endsWith("." + EXTENSIONS[m]));
  if (!mime) return null;
  return {body:new Uint8Array(bytes),contentType:mime};
}
