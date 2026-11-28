# Imam Hasan Portfolio (MERN) — Backup

ওয়েব ডেভেলপার পোর্টফোলিও: React + Vite + Tailwind (client), Node + Express + MongoDB (server), অ্যাডমিন প্যানেলসহ।

**আগে পড়ুন:** `docs/PROJECT_GUIDE.md` → `docs/PROGRESS.md` → `docs/NEXT_STEPS.md`

## ফোল্ডার
```
portfolio-backup/
├── README.md
├── docs/
│   ├── PROJECT_GUIDE.md   কীভাবে চালাবেন, কাঠামো, API, নিরাপত্তা
│   ├── PROGRESS.md        কী হয়েছে, কী যাচাই হয়েছে, কী হয়নি
│   ├── NEXT_STEPS.md      এরপর কী করবেন (ক্রমানুসারে)
│   ├── FULL_PLAN.md       সম্পূর্ণ প্ল্যান (পজিশনিং থেকে লঞ্চ)
│   └── DECISIONS.md       আপনার প্রশ্নপত্রের উত্তর ও ধরে নেওয়া বিষয়
├── server/                Express API
└── client/                React সাইট + /admin
```

## দ্রুত শুরু (লোকাল)
```bash
# টার্মিনাল ১: সার্ভার
cd server
cp .env.example .env        # তারপর .env এডিট করুন (MONGO_URI, JWT_SECRET, ADMIN_*)
npm install
npm run seed:admin          # অ্যাডমিন তৈরি
npm run seed:demo           # (ঐচ্ছিক) placeholder সার্ভিস ও সেটিংস
npm run dev                 # http://localhost:5000

# টার্মিনাল ২: ক্লায়েন্ট
cd client
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173  (অ্যাডমিন: /admin)
```
