import { deleteSubmission, setSubmissionDone } from '@/lib/db';

function parseId(raw: string): number | null {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) return null;
  return id;
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id: raw } = await ctx.params;
  const id = parseId(raw);
  if (id == null) return Response.json({ ok: false }, { status: 400 });

  let body: { done?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof body.done !== 'boolean') {
    return Response.json({ ok: false }, { status: 400 });
  }

  try {
    const updated = await setSubmissionDone(id, body.done);
    if (!updated) return Response.json({ ok: false }, { status: 404 });
    return Response.json({ ok: true });
  } catch (e) {
    console.error('PATCH submission', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id: raw } = await ctx.params;
  const id = parseId(raw);
  if (id == null) return Response.json({ ok: false }, { status: 400 });

  try {
    const removed = await deleteSubmission(id);
    if (!removed) return Response.json({ ok: false }, { status: 404 });
    return Response.json({ ok: true });
  } catch (e) {
    console.error('DELETE submission', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
