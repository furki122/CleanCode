import { deleteAdminUser } from '@/lib/db';

function parseId(raw: string): number | null {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) return null;
  return id;
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id: raw } = await ctx.params;
  const id = parseId(raw);
  if (id == null) return Response.json({ ok: false }, { status: 400 });

  const result = await deleteAdminUser(id);
  if (!result.ok) {
    const status = result.error === 'last_user' ? 400 : result.error === 'not_found' ? 404 : 400;
    return Response.json({ ok: false, error: result.error }, { status });
  }
  return Response.json({ ok: true });
}
