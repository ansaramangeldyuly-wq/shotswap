// GET /api/config: public settings for the page, taken from environment variables.
export const config = { path: "/api/config" };

export default async () => {
  const env = process.env;
  const settings = { IS_AFFILIATE: env.IS_AFFILIATE === "true" };
  if (env.GA_ID) settings.GA_ID = env.GA_ID;
  if (env.HIGGSFIELD_URL) settings.HIGGSFIELD_URL = env.HIGGSFIELD_URL;
  return new Response(`window.CONFIG = ${JSON.stringify(settings)};`, {
    headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-store" }
  });
};
