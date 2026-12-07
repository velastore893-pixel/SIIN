# النشر على Hostinger (Web Premium)

1. hPanel > Websites > Create site > Web App.
2. اختار الدومين، ومن بعد "Upload your files" وارفع هاد الـ zip.
3. Framework preset: Next.js | Node: 22.x | Package manager: npm | Build command: npm run build.
4. Environment Variables: زيد المتغيرات لي كاينين ف `.env.hostinger.example`
   (خاصهم يكونو قبل Deploy حيت NEXT_PUBLIC_* كاتدخل وقت البيلد).
5. Deploy. من بعد دير Migrations ديال Supabase (supabase/migrations 001 → 006) من SQL Editor.
6. سير لـ /admin/login.

ملاحظة: DATABASE_URL خاصو يكون Postgres (Supabase). MySQL ديال Hostinger ما غايخدمش مع هاد المشروع.
