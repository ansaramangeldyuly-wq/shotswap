# Putting ShotSwap online (about 20 minutes, free)

You need three free accounts: Google (for the Gemini key), GitHub (to hold the files) and Vercel (to run the site). Never paste your key or any password into a chat.

## 1. Get a free Gemini key
1. Go to aistudio.google.com and sign in with your Google account.
2. Click **Get API key**, then **Create API key**.
3. Copy the key and keep it somewhere private for step 3. No card is needed for the free tier.

## 2. Put the files on GitHub
1. Unzip `shotswap.zip` on your computer.
2. On github.com, sign up or sign in, click **New** (new repository), name it `shotswap`, leave it Private, and click **Create repository**.
3. On the next page click **uploading an existing file**.
4. Open the unzipped folder, select everything inside it (including the `api` and `test` folders) and drag it into the browser window. Click **Commit changes**.
5. Check that you see `index.html`, `vercel.json` and an `api` folder at the top level of the repository.

## 3. Run it on Vercel
1. On vercel.com, click **Sign up**, choose the free **Hobby** plan and **Continue with GitHub**.
2. Click **Add New → Project**, find `shotswap` and click **Import**.
3. Open **Environment Variables**. In Name type `GEMINI_API_KEY`, in Value paste your key, and click **Add**.
4. Click **Deploy**. In about a minute you get a link like `shotswap-xxxx.vercel.app`.
5. Check it: open that link with `/api/analyze` added at the end. You should see `"keySet":true`. If it says false, the key was not saved; add it again in Settings → Environment Variables, then Deployments → ⋯ → Redeploy.
6. Test it: open the main link, paste a public YouTube Short, keep the cut, type a product and press **Break it down**.

To change the site name: Vercel project → Settings → Domains → edit the `.vercel.app` name.

## 4. See your analytics
1. Go to analytics.google.com, sign in and click **Start measuring** (or Admin → Create → Property). Name it ShotSwap.
2. Choose **Web**, paste your Vercel link and click **Create stream**.
3. Copy the **Measurement ID** that starts with `G-`.
4. In Vercel: Settings → Environment Variables → add `GA_ID` with that ID → then Deployments → ⋯ → **Redeploy**.
5. In Google Analytics, **Reports → Realtime** shows visitors right away. **Reports → Engagement → Events** shows these steps after about a day:
   - `video_loaded`: someone loaded a video
   - `analyze_success`: they got a breakdown
   - `copy_prompt`: they copied the prompt
   - `open_higgsfield`: they clicked through to Higgsfield
   
   Admin → Events → mark `open_higgsfield` as a key event to track it as your main result.

What you can and can't see: you see visits and clicks to Higgsfield. Sign-ups and purchases on Higgsfield's side are only visible to Higgsfield (the UTM tags tell them the visit came from ShotSwap), or to you through an affiliate dashboard if you join their affiliate program. If you get an affiliate link, put it in `HIGGSFIELD_URL`, set `IS_AFFILIATE` to `true` and redeploy, so the page shows the required disclosure. Vercel's free Hobby plan is meant for non-commercial projects, so check its terms before you earn affiliate money through it.

## Good to know
- Free Gemini limits: about 8 hours of YouTube video per day, and a daily number of requests. When it runs out, visitors see "The free daily quota is used up".
- Only public YouTube videos work by link. TikTok and Instagram work through file upload.
- On the free Gemini tier Google may use what's sent to improve its products. The page tells visitors this.
- Each visitor can run 10 analyses per hour.
