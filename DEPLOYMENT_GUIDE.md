# 🚢 Deployment Guide: Artfolio to Vercel

This guide provides step-by-step instructions to deploy your Artfolio to Vercel using the Dashboard (Easiest Method).

---

## Prerequisites

1.  **GitHub Repository**: Ensure your code is pushed to a GitHub repository.
2.  **Vercel Account**: Sign up for a free account at [vercel.com](https://vercel.com) using your GitHub account.
3.  **Supabase Credentials**: Have your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` ready.

---

## Step 1: Import Project

1.  Log in to the [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click the **"Add New..."** button and select **"Project"**.
3.  Find your GitHub repository in the list and click **"Import"**.

## Step 2: Configure Project

1.  **Project Name**: You can leave this as `j-money` or change it to something like `artfolio`.
2.  **Framework Preset**: Ensure it is set to **Next.js**.
3.  **Root Directory**: Keep it as `./`.

## Step 3: Environment Variables (CRITICAL)

Before clicking Deploy, expand the **"Environment Variables"** section and add the following keys from your `.env.local`:

| Key | Value |
| :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | *Your Supabase Project URL* |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *Your Supabase Anon Key* |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `1234567890` (Your number) |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | `j_art` (Your handle) |
| `NEXT_PUBLIC_ARTIST_EMAIL` | `contact@j-art.com` |

> [!IMPORTANT]
> Make sure there are no spaces or quotes around the values.

## Step 4: Deploy

1.  Click the **"Deploy"** button.
2.  Wait 1-2 minutes for the build to finish.
3.  Once finished, you'll see a **"Congratulations!"** screen with a screenshot of your site.

---

## Step 5: Post-Deployment Steps

### 1. Update Domain-Dependent SEO
Once you have your Vercel URL (e.g., `artfolio.vercel.app`), update the following files in your code and push the changes:

- **[app/layout.tsx](file:///c:/Users/ronga/Desktop/Coding/j/j-money/app/layout.tsx)**: Update `url` in `openGraph`.
- **[app/sitemap.ts](file:///c:/Users/ronga/Desktop/Coding/j/j-money/app/sitemap.ts)**: Update `baseUrl`.
- **[app/robots.txt](file:///c:/Users/ronga/Desktop/Coding/j/j-money/app/robots.txt)**: Update the Sitemap URL.

### 2. Verify Next.js Image Config
If you use a custom domain later, ensure it's allowed in `next.config.ts`. The current configuration already allows all `*.supabase.co` hostnames.

### 3. Test on Mobile
Open your new live URL on your phone and try:
- Clicking "Buy via WhatsApp".
- Navigating the gallery.
- Zooming into an image.

---

## 🛠 Troubleshooting

### Build Failed: Node Version
If Vercel gives a Node version error, go to **Project Settings > General** and ensure the **Node.js Version** is set to **20.x**.

### "Artwork Not Found" or Blank Gallery
- Verify that your Environment Variables in Vercel match exactly what is in Suapbase.
- Check if your Supabase project is "Paused" (it happens on the free tier if there's no activity for a while).

---

**Congratulations! Your art gallery is now live for the world to see! 🚀**
