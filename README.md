# Digital Invitation Maker — Phase 2 MVP

Phase 2 extends the Phase 1 GitHub Pages + Firebase foundation with a template marketplace, customer email/password accounts, invitation draft editor, customer invitation list/edit, and UID-protected admin template management.

## Included
- Bilingual-ready public marketplace foundation (current UI labels are English; Nepali localization can be expanded next).
- Template catalogue with search and event category filter.
- Demo templates shown locally until active Firestore templates are added.
- Customer registration/login with Firebase Authentication.
- Invitation editor: title, host, event type, date, time, venue, message and Google Maps URL.
- Save and edit customer-owned invitation drafts.
- Admin-only template create/edit/delete and active visibility toggle.
- Firestore rules for customers, templates and invitations.

## 1. Firebase setup
1. Open Firebase Console and use the same project from Phase 1.
2. Enable Authentication > Sign-in method > Email/Password.
3. Create your one admin account in Authentication > Users.
4. Copy the admin user's UID.
5. In `assets/js/firebase-config.js`, replace Firebase config placeholders and `REPLACE_WITH_ADMIN_UID` with that UID.
6. Replace `REPLACE_WITH_ADMIN_UID` in `firestore.rules` with the same UID and publish the rules in Firestore > Rules.
7. Add your GitHub Pages hostname in Authentication > Settings > Authorized domains.

## 2. Firestore collections
- `templates`: created by the admin; fields include name, category, description, price, accent, active, createdAt, updatedAt.
- `users`: customer profile records. The app creates one on registration.
- `invitations`: customer-owned drafts. Each record has ownerUid, templateId, title, hostName, eventType, eventDate, eventTime, venue, message, mapUrl, status, createdAt, updatedAt.

## 3. Admin login
Visit `/admin/`. Only the Firebase account whose UID matches `ADMIN_UID` is accepted by the client gate; Firestore rules independently enforce the same UID. The client check is not the security boundary—the published Firestore rules are.

## 4. Add marketplace templates
Sign in to `/admin/`, open the template management page (dashboard), click Add template, and save a template. Active templates appear in the public marketplace. The built-in demo cards are illustrative and do not create Firestore records.

## 5. Customer flow
Open the home page, register/sign in, choose a template, fill the editor and Save draft. Use the account button to view and edit saved invitations. Public publishing and guest-facing invitation pages are not part of this Phase 2 MVP; they are planned for Phase 3.

## 6. Deploy to GitHub Pages
Upload the contents of this folder to the repository root, commit, then enable Settings > Pages > Deploy from branch > main > /(root). Keep relative paths intact. Use HTTPS.

## Important scope and security notes
- This Phase 2 package does not yet include eSewa, Khalti, manual payment, SMS provider integration, bulk SMS, guest RSVP, or public invitation publishing.
- Never place payment secrets or SMS API keys in GitHub Pages JavaScript. These require a trusted server-side component such as Firebase Cloud Functions.
- Firestore rules must be tested in Firebase Rules Playground/Emulator before production. Enable Firebase App Check and configure quotas/alerts before public launch.
- Customer account registration is open; admin role is never assigned by the client. Admin UID is configured only by the site owner.
- Template demo cards use local sample data until real active template documents are created in Firestore.


## InviteNepal deployment note
This package places styles.css and JavaScript modules in the repository root to match a flat-root deployment. Keep admin/ as a folder. Do not upload only index.html; upload the entire project structure. Before deployment, edit firebase-config.js and set your Firebase web config and ADMIN_UID.
