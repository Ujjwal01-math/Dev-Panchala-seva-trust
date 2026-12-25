# Dev Panchala Sewa Trust (J&K) — Netlify + Git-Based Decap CMS

A multi-page NGO website built with **Next.js (App Router)** and **Tailwind CSS**, managed via **Decap CMS** (`git-gateway`) so every edit made in `/admin` commits directly to your GitHub `main` branch and triggers a permanent Netlify redeploy.

---

## Architecture Overview

- **CMS Panel:** `/admin` (`public/admin/index.html` & `public/admin/config.yml`)
- **Single Source of Content Truth:** `src/data/site-settings.json`
- **Media Uploads Folder:** `public/uploads` (served publicly at `/uploads/...`)
- **Authentication:** Netlify Identity Widget in `public/admin/index.html` and `src/app/layout.tsx`
- **Public Forms (Inquiries & Donation Pledges):** Netlify Forms (`public/__forms.html`)

---

## Netlify Dashboard Checklist (Required to Activate `/admin` Login)

1. **Connect GitHub Repo:** Deploy the repository from GitHub on the `main` branch (`npm run build`).
2. **Enable Identity:**
   - Go to **Site configuration → Identity** → click **Enable Identity**.
   - Under **Registration**, choose **Invite only** (recommended so strangers cannot create admin accounts).
3. **Enable Git Gateway:**
   - Go to **Site configuration → Identity → Services → Git Gateway** → click **Enable Git Gateway**.
4. **Invite Yourself as Admin:**
   - Go to the **Identity** tab in Netlify → **Invite users** → enter your email.
   - Click the invite link in your email; the Identity widget in `src/app/layout.tsx` will set your password and redirect you to `/admin/`.
5. **Form Notifications (Optional):**
   - Go to **Forms** (`trust-messages` and `donation-pledges`) → **Form notifications** to receive emails whenever someone sends a message or pledge.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (and `/programs`, `/gallery`, `/messages`, `/donate`, or `/admin/`).
