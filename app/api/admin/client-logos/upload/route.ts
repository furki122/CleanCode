import { randomBytes } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';

const MAX_BYTES = 2_000_000;
const MIME_EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
};

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: 'invalid_form' }, { status: 400 });
  }
  const file = form.get('file');
  if (!(file instanceof Blob)) {
    return Response.json({ ok: false, error: 'no_file' }, { status: 400 });
  }
  if (file.size < 1 || file.size > MAX_BYTES) {
    return Response.json({ ok: false, error: 'file_size' }, { status: 400 });
  }
  const type = file.type || 'application/octet-stream';
  const ext = MIME_EXT[type];
  if (!ext) {
    return Response.json({ ok: false, error: 'mime' }, { status: 400 });
  }
  const buf = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now()}-${randomBytes(6).toString('hex')}${ext}`;
  const dir = path.join(process.cwd(), 'public', 'assets', 'client-logos');
  await mkdir(dir, { recursive: true });
  const fsPath = path.join(dir, name);
  await writeFile(fsPath, buf);
  const url = `/assets/client-logos/${name}`;
  return Response.json({ ok: true, url });
}
