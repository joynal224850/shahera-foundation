# শাহেরা ফাউন্ডেশন — Shahera Foundation

**স্লোগান:** মানবতার সেবায়, মানুষের পাশে।

Bilingual Bengali/English React + Vite portal backed by Supabase.

## Included in this version
- Email/password registration and login; name and mobile number are collected.
- New users receive the `member` role automatically.
- Basic access is available without admin approval; admins can optionally approve members for additional status.
- Member aid-request submission and personal request tracking.
- Published activities are visible to signed-in members.
- Admin modules for donations, expenses, beneficiaries, activities, volunteers, and aid-request status review.
- Super Admin can promote/demote Admin roles.
- Bangladeshi taka accounting summaries.
- Row-level security on foundation data; finance and beneficiary records are admin-only.
- Capacitor Android project configuration and GitHub Actions debug APK build.

## Local setup
1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build`.

The browser uses the Supabase publishable key with RLS. Never put a service-role or secret key in the frontend.

## Android APK
The GitHub Actions workflow **Android APK** creates an unsigned debug APK and uploads it as an Actions artifact. A signed release APK and Play Store release require signing credentials and separate release configuration.

## Authentication
Email/password is enabled in this version. The mobile number is saved to the member profile. SMS OTP needs an SMS provider and verification configuration.

## Remaining production work
- Configure SMS OTP and production email redirect/template.
- Configure leaked-password protection in Supabase Auth.
- Add signed release APK credentials and distribution process.
- Add payment gateway integration only if the foundation chooses one.
- Test with real admin/member accounts and real-world data before launch.