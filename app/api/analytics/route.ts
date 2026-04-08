import { incrementVisitCount } from '@/lib/db';

export async function POST() {
  try {
    await incrementVisitCount();
  } catch (e) {
    console.error('analytics', e);
  }
  return Response.json({ ok: true });
}
