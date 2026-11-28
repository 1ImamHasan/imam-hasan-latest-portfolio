# Project Guide

## ১. কী এটা
একটা মাল্টি-পেজ SPA পোর্টফোলিও। মূল পরিচয়: **ওয়েব ডেভেলপার**; ডিজাইন ও মার্কেটিং অতিরিক্ত সেবা। টার্গেট: ফ্রিল্যান্স মার্কেটপ্লেস ক্লায়েন্ট। ভাষা: ইংরেজি। একজন অ্যাডমিন (আপনি)।

## ২. প্রয়োজনীয় জিনিস
- Node.js LTS (≥ 20), Git
- MongoDB: Atlas ফ্রি M0 **অথবা** লোকাল MongoDB (`mongodb://127.0.0.1:27017/portfolio`)
- Cloudinary ফ্রি অ্যাকাউন্ট (শুধু ছবি/PDF আপলোডের জন্য; না থাকলে অ্যাডমিনে ছবির URL পেস্ট করা যায়)

## ৩. চালানোর ধাপ
README.md-এর "দ্রুত শুরু" দেখুন। চালু হলে:
- সাইট: http://localhost:5173
- অ্যাডমিন: http://localhost:5173/admin (লগইন: `.env`-এর ADMIN_EMAIL / ADMIN_PASSWORD)
- API health: http://localhost:5000/api/health
- অফলাইন সার্ভার টেস্ট (DB লাগে না): `cd server && npm run check`

## ৪. সার্ভার কাঠামো (`server/src`)
| ফাইল/ফোল্ডার | কাজ |
|---|---|
| `server.js` | DB সংযোগ করে সার্ভার চালু |
| `app.js` | middleware ও সব রুট জোড়া (টেস্টের জন্য আলাদা) |
| `config/env.js` | Zod দিয়ে env যাচাই; ভুল হলে সার্ভার চালুই হয় না |
| `models/` | Admin, Project, Review, Service, Message, Settings |
| `routes/crud.js` | জেনেরিক CRUD (projects, reviews, services); পাবলিক GET শুধু published/visible দেখায় |
| `routes/auth.js` | login / logout / me, JWT httpOnly কুকি |
| `routes/messages.js` | Contact ফর্ম (honeypot + rate limit + Zod); অ্যাডমিন ইনবক্স |
| `routes/settings.js` | সিঙ্গেল ডকুমেন্ট সেটিংস |
| `routes/upload.js` | Cloudinary আপলোড (jpg/png/webp/pdf, ৫MB) |
| `middleware/` | auth, rateLimit, errorHandler |
| `scripts/` | seedAdmin, seedDemo, smokeTest |

## ৫. API
| মেথড | রুট | অ্যাক্সেস |
|---|---|---|
| GET | `/api/projects?category=&featured=true` | পাবলিক (শুধু published) |
| GET | `/api/projects/:slug` | পাবলিক |
| GET | `/api/reviews`, `/api/services`, `/api/settings` | পাবলিক |
| POST | `/api/messages` | পাবলিক, ঘণ্টায় ৫টা |
| POST | `/api/auth/login` | ১৫ মিনিটে ৫ বার |
| POST | `/api/auth/logout`, GET `/api/auth/me` | — / অ্যাডমিন |
| POST/PUT/DELETE | `/api/projects`, `/api/reviews`, `/api/services` | অ্যাডমিন |
| PUT | `/api/settings` | অ্যাডমিন |
| GET/PATCH/DELETE | `/api/messages` | অ্যাডমিন |
| POST | `/api/upload` | অ্যাডমিন |

অ্যাডমিন লগইন থাকলে GET রুটে `?all=1` দিলে draft/hidden সহ সব আসে (অ্যাডমিন প্যানেল এটাই ব্যবহার করে)।

## ৬. ক্লায়েন্ট কাঠামো (`client/src`)
- `pages/`: Home, Work, ProjectDetail, Services, Reviews, About, Contact, Privacy, NotFound
- `admin/`: Login, AdminApp (ট্যাব), ResourceManager (জেনেরিক CRUD UI), SettingsForm, MessagesManager, fields.jsx
- `context/`: ThemeContext (ডার্ক/লাইট), AuthContext
- `hooks.js`: React Query হুক; `api/client.js`: axios (`withCredentials`)
- SEO: React 19-এর নিজস্ব `<title>/<meta>` হোইস্টিং (`components/Seo.jsx`), হেলমেট লাইব্রেরি লাগে না
- ডিজাইন টোকেন: `src/index.css`-এর CSS ভ্যারিয়েবল (রঙ বদলাতে শুধু ওখানে)

## ৭. অ্যাডমিন কীভাবে ব্যবহার করবেন
1. `/admin` → লগইন
2. **Settings**: নাম, ট্যাগলাইন, বায়ো, ছবি, WhatsApp, CV, সোশ্যাল লিংক (Fiverr/Upwork সহ)
3. **Services**: দাম আপডেট (seed:demo-এর দাম ০ = "Custom quote")
4. **Projects**: যোগ করুন → *Published* টিক দিলে তবেই সাইটে দেখাবে; *Featured* টিক দিলে হোমে আসবে
5. **Reviews**: ক্লায়েন্টের অনুমতির পরেই *Visible* রাখুন
6. **Messages**: Contact ফর্মের মেসেজ

## ৮. নিরাপত্তা (যা করা আছে)
bcryptjs hash; JWT httpOnly কুকি (localStorage নয়); helmet; CORS শুধু `CLIENT_ORIGIN`; rate limit (login, messages, সাধারণ); mongo-sanitize; Zod (login, messages, env); আপলোডে টাইপ ও সাইজ সীমা; সিক্রেট `.env`-এ; অ্যাডমিন শুধু `seed:admin` দিয়ে তৈরি, ওয়েব সাইন-আপ নেই; লগইনে অজানা ইমেইলেও একই সময়ের hash যাচাই।

**লাইভে খেয়াল রাখুন:** ফ্রন্টএন্ড ও API একই সাইটের সাবডোমেইনে রাখুন (`www.` ও `api.`) এবং `COOKIE_SAMESITE=lax` রাখুন। পুরোপুরি আলাদা ডোমেইনে `none` লাগে, তাতে CSRF ঝুঁকি বাড়ে।

## ৯. পরিবেশ ভ্যারিয়েবল
`server/.env.example` ও `client/.env.example` দেখুন। `.env` কখনো গিটে/জিপে দেবেন না, চ্যাটেও পাঠাবেন না।

## ১০. সাধারণ সমস্যা
| সমস্যা | সমাধান |
|---|---|
| সার্ভার "Invalid environment variables" বলছে | `.env`-এ MONGO_URI ও ≥১৬ অক্ষরের JWT_SECRET দিন |
| MongoDB connect হচ্ছে না | Atlas-এ আপনার IP Network Access-এ অনুমোদন করুন; পাসওয়ারে বিশেষ অক্ষর থাকলে URL-encode করুন |
| লগইন হচ্ছে কিন্তু রিফ্রেশে বেরিয়ে যায় | `CLIENT_ORIGIN` ঠিক ঠিকানা (http://localhost:5173) কি না দেখুন |
| আপলোডে 503 | Cloudinary কী `.env`-এ দিন, বা ছবির URL পেস্ট করুন |
| সাইটে "Could not load content" | API চালু আছে কি না ও `client/.env`-এর `VITE_API_URL` দেখুন |
