/** Prüfen, ob wirklich dieser Next-Server auf dem Port antwortet: GET → JSON mit ok: true */
export async function GET() {
  return Response.json({ ok: true, app: 'cleancode-portfolio', ts: new Date().toISOString() });
}
