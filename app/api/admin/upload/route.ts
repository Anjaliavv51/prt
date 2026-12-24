import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { sameOrigin } from "@/lib/admin-request";
import { MAX_UPLOAD_BYTES, storageReady, STORAGE_SETUP, storeAsset, validFileType } from "@/lib/portfolio-storage";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  if (!(await getAuthenticatedAdmin()).authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }
  if (!storageReady()) return NextResponse.json({ error: STORAGE_SETUP }, { status: 503 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({error:"Choose a file."},{status:400});
    if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({error:"Maximum size is 4 MB per file."},{status:413});
    const data = Buffer.from(await file.arrayBuffer());
    if (!validFileType(file.type,data)) return NextResponse.json({error:"Upload a valid PDF, JPG, PNG, WebP, or GIF. SVG and other active formats are not accepted."},{status:400});
    const url = await storeAsset(data,file.type);
    return NextResponse.json({ok:true,success:true,url,name:file.name,size:file.size});
  } catch {
    return NextResponse.json({error:"Upload could not be saved permanently. Check storage and try again."},{status:503});
  }
}
