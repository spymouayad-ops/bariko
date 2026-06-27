# Bariko — دليل التشغيل والنشر

متجر أثاث كامل (Next.js + Prisma 7 + PostgreSQL + Vercel Blob) جاهز للنشر على Vercel.

## 1) التثبيت المحلي

```bash
npm install
```

> ملاحظة: عند التثبيت، سيقوم Prisma بتحميل ملفات صغيرة من `binaries.prisma.sh` (موقع Prisma الرسمي العام). هذا أمر طبيعي ويحدث تلقائياً عبر الإنترنت العادي لديك.

## 2) قاعدة البيانات (PostgreSQL مجاني عبر Neon)

المشروع يستخدم PostgreSQL (وليس SQLite) لأن Vercel لا يحتفظ بالملفات بين الطلبات.

### للتجربة المحلية:
1. أنشئ حساب مجاني على https://neon.tech (أو https://supabase.com كبديل).
2. أنشئ قاعدة بيانات جديدة، وانسخ سلسلة الاتصال (Connection String).
3. ضعها في ملف `.env`:
```
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
JWT_SECRET="غيّر-هذا-إلى-نص-عشوائي-طويل"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="اختر-كلمة-مرور-قوية"
BLOB_READ_WRITE_TOKEN=""
```

4. أنشئ الجداول وزرع البيانات الأولية (58 ولاية + 548 بلدية بالجزائر، فئات افتراضية، حساب الأدمن):
```bash
npx prisma migrate dev --name init
npm run db:seed
```

5. شغّل المشروع محلياً:
```bash
npm run dev
```
الموقع: http://localhost:3000
لوحة التحكم: http://localhost:3000/admin (بيانات الدخول من `.env`: `ADMIN_USERNAME` / `ADMIN_PASSWORD`)

## 3) النشر على Vercel

### أ) رفع المشروع
```bash
git init
git add .
git commit -m "Bariko store"
```
ثم أنشئ مستودع على GitHub وارفع المشروع إليه، بعدها على https://vercel.com اضغط "Add New Project" واختر المستودع.

### ب) ربط قاعدة البيانات (Postgres عبر Neon)
1. داخل مشروعك على Vercel → تبويب **Storage** → **Connect Database**.
2. اختر **Neon** (أو Postgres) من Marketplace واتبع الخطوات (مجاني).
3. سيُضاف متغير `DATABASE_URL` تلقائياً لمشروعك على Vercel.

### ج) ربط التخزين السحابي للصور والفيديوهات (Vercel Blob)
1. تبويب **Storage** → **Create Database** → اختر **Blob**.
2. بعد إنشائه، سيُضاف متغير `BLOB_READ_WRITE_TOKEN` تلقائياً.

### د) باقي متغيرات البيئة
في **Settings → Environment Variables** أضف:
- `JWT_SECRET` — نص عشوائي طويل وسرّي
- `ADMIN_USERNAME` — اسم مستخدم الأدمن
- `ADMIN_PASSWORD` — كلمة مرور قوية

### هـ) أول نشر (Deploy)
اضغط **Deploy**. عند أول بناء (build)، الأمر `prisma migrate deploy` سيُنشئ الجداول تلقائياً عبر `DATABASE_URL` التي ربطتها.

### و) زرع البيانات الأولية على الإنتاج
بعد أول نشر ناجح، شغّل من جهازك (مع سحب متغيرات البيئة من Vercel):
```bash
npx vercel env pull .env.production.local
DATABASE_URL="<انسخ القيمة من .env.production.local>" npm run db:seed
```
هذا يضيف الولايات/البلديات والفئات الافتراضية وحساب الأدمن إلى قاعدة بيانات الإنتاج.

## 4) الدخول إلى لوحة التحكم
على موقعك المنشور: `https://your-domain.vercel.app/admin`
سجّل الدخول بـ `ADMIN_USERNAME` و`ADMIN_PASSWORD` التي وضعتها في متغيرات البيئة.

من هناك يمكنك:
- **الإحصائيات**: عدد المنتجات، الطلبات المؤكدة/المحذوفة، رسوم بيانية
- **المنتجات**: إضافة/تعديل/حذف، رفع صور وفيديوهات متعددة، ألوان، سعر، وزن
- **الطلبيات**: تأكيد أو حذف كل طلب وارد من الموقع
- **الفئات**: إضافة/تعديل/حذف فئات المنتجات
- **أسعار التوصيل**: تحديد سعر التوصيل لكل كيلوغرام لكل ولاية، مع إمكانية تخصيص سعر مختلف لبلدية معينة
- **إعدادات الموقع**: اسم المتجر، فيديو الخلفية الرئيسي، روابط فيسبوك/إنستغرام/تيك توك/واتساب، الهاتف والعنوان

كل تعديل من لوحة التحكم ينعكس فوراً على الموقع لأنهما يستخدمان قاعدة البيانات نفسها.

## بنية المشروع (ملخص)
```
src/
  app/                    صفحات الموقع (Next.js App Router)
    page.tsx              الصفحة الرئيسية
    fuyat/                صفحة الفئات والبحث
    muntaj/[id]/          صفحة تفاصيل منتج
    checkout/             صفحة إتمام الطلب
    admin/                لوحة التحكم الكاملة (محمية بتسجيل دخول)
    api/                  كل الـ API routes (عامة + أدمن)
  components/             مكونات React (Header, Footer, CartDrawer, ...)
  components/admin/       مكونات لوحة التحكم (ProductForm, AdminShell)
  context/CartContext.tsx سلة المشتريات (تُحفظ في localStorage)
  lib/                    prisma client, auth (JWT), delivery calc, بيانات الولايات
prisma/
  schema.prisma           نموذج قاعدة البيانات
  seed.js                 بيانات أولية (ولايات، فئات، حساب أدمن)
```

## ملاحظات تقنية مهمة
- **بدون Rust engine**: المشروع يستخدم Prisma 7 بمعماريته الجديدة الخالية من Rust (TypeScript/WASM)، عبر `@prisma/adapter-pg`. هذا أخف وأسرع وأكثر توافقاً مع Vercel.
- **الأمان**: كلمة مرور الأدمن مشفّرة بـ bcrypt، الجلسة محمية بـ JWT في كوكي httpOnly.
- **حساب سعر التوصيل**: `سعر التوصيل = سعر الكيلوغرام (الخاص بالبلدية إن وُجد، أو الولاية كافتراضي) × الوزن الكلي للطلبية`، مع حد أدنى 1 كغ.
