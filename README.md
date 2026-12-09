# শাহেরা ফাউন্ডেশন — Shahera Foundation

**স্লোগান:** মানবতার সেবায়, মানুষের পাশে।

Bilingual Bengali/English React + Vite starter connected to the Shahera Foundation Supabase project.

## Included
- Supabase email/password registration and login.
- Registration collects name and mobile number; mobile number is stored in the profile.
- New accounts receive the `member` role automatically.
- Basic member dashboard with limited access by default.
- Optional approval: admins can approve or revoke additional member access.
- Bengali/English language switch.
- Row-level-security-protected approval records.

## Local setup
1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` to create a production build.

The Supabase publishable key is safe for browser use with RLS enabled. Never put a service-role or secret key in this frontend.

## Authentication note
This first version uses email/password authentication because phone sign-in requires SMS provider configuration and verification. The mobile number is collected and stored in the member profile.

## Not yet included
- Donation/expense entry and live financial reports.
- Beneficiary and aid-request workflows.
- Admin role assignment interface.
- SMS OTP and production email redirect setup.
- Android APK packaging and release.

Dashboard figures currently show placeholders, not real accounting data.