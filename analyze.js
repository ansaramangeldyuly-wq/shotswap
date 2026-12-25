// Netlify adapter: runs the same handler as api/analyze.js.
import handler from "../../api/analyze.js";

export const config = { path: "/api/analyze" };

export default async (request, context) => {
  let body = {};
  try { body = await request.json(); } catch {}
  let code = 200, out = {};
  const res = { status(c) { code = c; return res; }, json(o) { out = o; return res; } };
  await handler({ method: request.method, body, headers: { "x-forwarded-for": context?.ip || "" } }, res);
  return Response.json(out, { status: code });
};
