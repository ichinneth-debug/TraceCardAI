# TraceCard AI

Upload the contents of this folder to your GitHub repository root (index.html must be at the root). Deploy as a static site on Vercel, or use a local HTTP server (`python -m http.server 8000`).

## Authentication setup
Edit `config.js` with your Supabase project URL and publishable key. Never use a secret/service-role key here. Enable email/password signup and email confirmation in Supabase. Set password policy (8 characters, uppercase, lowercase, digits, symbols), OTP expiry to 600 seconds and OTP length to 6 where supported. Configure SMTP for real email delivery. Paste `verification-email.html` into the Confirm signup email template; ensure it uses `{{ .Token }}`. Configure the Reset password template to include `{{ .Token }}` as well. Set Site URL to your deployed HTTPS URL. Test signup, resend, verification, sign-in and recovery.

The email template file is a reference, not automatically installed by deployment. Learning records remain local browser storage; AI and learning modules are inherited from the existing prototype. No live Supabase project or email delivery was tested.
