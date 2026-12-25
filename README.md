# ShotSwap

A free one-page tool: paste a public YouTube/Shorts link (or upload a video file), cut up to 15 seconds, describe your product and/or add a photo, and get the shot breakdown plus a ready text-to-video prompt with a "Copy and open Higgsfield" button. No video is generated here.

- `index.html` – the page (all front-end code).
- `api/analyze.js` – serverless function that calls the Gemini API. The key is read from the `GEMINI_API_KEY` environment variable only.
- `api/config.js` – sends public settings to the page from environment variables.
- `vercel.json` – gives the analysis up to 60 seconds.
- `test/` – tests with a fake Gemini (`node test/api.test.js`) and a local preview (`node test/dev-server.js`, then open http://localhost:3000). Not deployed.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Needed | Example | What it does |
|---|---|---|---|
| `GEMINI_API_KEY` | yes | (your key) | Lets the server call Gemini. Never put it in the code. |
| `GA_ID` | no | `G-AB12CD34EF` | Turns on Google Analytics 4. |
| `HIGGSFIELD_URL` | no | `https://higgsfield.ai/` | Where the button goes. Put an affiliate link here if you get one. UTM tags are added automatically. |
| `IS_AFFILIATE` | no | `true` | Shows the affiliate disclosure under the button. |
| `GEMINI_MODEL` | no | `gemini-3.5-flash` | Overrides the model list (comma-separated, tried in order). |
| `PER_HOUR` | no | `10` | Analyses per visitor per hour. |

After changing a variable, redeploy (Deployments → ⋯ → Redeploy).

## Analytics events (GA4)

`video_loaded`, `analyze_success`, `analyze_error`, `copy_prompt`, `open_higgsfield`. Funnel: visitors → loaded a video → got a breakdown → copied the prompt → opened Higgsfield.

Independent project. Not affiliated with or endorsed by Higgsfield.
