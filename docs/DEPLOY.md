# Render + Netlify ডিপ্লয় গাইড

প্রজেক্টে `render.yaml` (সার্ভার) ও `netlify.toml` (ক্লায়েন্ট) যোগ করা আছে, তাই দুটি প্ল্যাটফর্মেই সেটআপ খুব সহজ।

---

## ১. MongoDB Atlas প্রস্তুত করুন (ফ্রি ক্লাস্টার)
1. **MongoDB Atlas**-এ একটি ফ্রি ক্লাস্টার খুলুন এবং ডাটাবেস ইউজার (username + password) তৈরি করুন।
2. **Network Access → Add IP Address → Allow Access from Anywhere (`0.0.0.0/0`)** দিন (কারণ Render-এর IP ডাইনামিক)।
3. Connection String (`mongodb+srv://...`) কপি করুন এবং `/portfolio` ডাটাবেস নাম দিন।

---

## ২. Render-এ Server ডিপ্লয় করুন (`server/`)
1. **Render Dashboard → New → Blueprint** (অথবা **Web Service**)-এ গিয়ে আপনার GitHub রিপো (`imam-hasan-latest-portfolio`) সিলেক্ট করুন।
   - Blueprint ব্যবহার করলে `render.yaml` স্বয়ংক্রিয়ভাবে `rootDir: server`, `npm install`, `npm start`, ও `/api/health` সেট করে নেবে।
   - ম্যানুয়ালি করলে: **Root Directory:** `server`, **Build Command:** `npm install`, **Start Command:** `npm start`, **Health Check Path:** `/api/health`।
2. Render-এ নিচের Environment Variables সেট করুন:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = আপনার Atlas connection string
   - `JWT_SECRET` = ১৬+ অক্ষরের র‍্যান্ডম স্ট্রিং (`render.yaml` নিজে থেকেই বানিয়ে দেবে)
   - `CLIENT_ORIGIN` = Netlify-এর URL (ধাপ ৩-এর পর বসান, যেমন `https://your-site.netlify.app`; একাধিক হলে কমা দিয়ে আলাদা করুন)
   - `COOKIE_SAMESITE` = `none` *(Netlify ও Render আলাদা ডোমেইনে থাকলে `none` দরকার; পরে নিজের কাস্টম ডোমেইনে `www` ও `api` নিলে `lax` করতে পারবেন)*
   - `ADMIN_EMAIL` ও `ADMIN_PASSWORD` *(অ্যাডমিন তৈরির জন্য)*
   - `RESEND_API_KEY`, `NOTIFY_TO`, `NOTIFY_FROM` *(Contact ইমেইলের জন্য)*
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` *(ছবি/PDF আপলোডের জন্য)*
3. ডিপ্লয় হয়ে গেলে Render-এর **Shell** ট্যাবে (অথবা লোকালে প্রোডাকশন `MONGO_URI` দিয়ে) একবার চালান:
   ```bash
   npm run seed:admin
   ```
4. আপনার Render API URL যেমন `https://portfolio-api-xxxx.onrender.com/api/health` ব্রাউজারে খুলে `{"ok":true}` দেখুন।

---

## ৩. Netlify-তে Client ডিপ্লয় করুন (`client/`)
1. **Netlify → Add new site → Import an existing project → GitHub** থেকে একই রিপো সিলেক্ট করুন।
   - `netlify.toml` থাকায় **Base directory (`client`)**, **Build command (`npm run build`)**, **Publish directory (`dist`)** ও SPA redirect (`/* -> /index.html`) স্বয়ংক্রিয়ভাবে সেট হয়ে যাবে।
2. **Site configuration → Environment variables**-এ যোগ করুন:
   - `VITE_API_URL` = `https://your-render-service.onrender.com/api` *(শেষে `/` দেবেন না)*
   - `VITE_SITE_URL` = `https://your-site.netlify.app` *(কাস্টম ডোমেইন নিলে `https://www.yourdomain.com`)*
3. Deploy শেষ হলে সাইটের URL কপি করে Render-এর `CLIENT_ORIGIN`-এ বসান এবং Render সার্ভিস রিস্টার্ট/সেভ করুন।

---

## ৪. লাইভ চেকলিস্ট
- [ ] `https://<render-url>/api/health` → `{"ok":true}`
- [ ] Netlify হোম পেজে সার্ভিস ও প্রজেক্ট লোড হচ্ছে
- [ ] `/admin` লগইন সফল, এবং রিলোড করলেও লগইন থাকছে (কুকি কাজ করছে)
- [ ] `/admin`-এ ছবি/PDF আপলোড হচ্ছে
- [ ] Contact ফর্ম পাঠালে ডাটাবেসে সেভ হচ্ছে ও Resend থেকে ইমেইল আসছে
- [ ] `/sitemap.xml` ও `/robots.txt` সঠিকভাবে খুলছে
- [ ] নিজের ডোমেইন যুক্ত করলে: `VITE_SITE_URL`, `CLIENT_ORIGIN`, Resend ডোমেইন ভেরিফিকেশন (`NOTIFY_FROM`), ও Google Search Console-এ `sitemap.xml` জমা
