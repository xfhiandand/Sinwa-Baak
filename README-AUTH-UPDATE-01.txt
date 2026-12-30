SINWA STUDIO — AUTHENTICATION UPDATE 01

Files in this patch:
- src/lib/authService.ts (new)
- src/sections/SignInExperience.tsx (updated)
- src/sections/SignInAuth.css (new, additive styles only)

This patch does NOT replace:
- src/lib/firebase.ts
- src/styles.css
- src/App.tsx
- Firebase environment variables
- Vercel configuration

Before applying:
1. Confirm .env.local contains all six VITE_FIREBASE_* settings.
2. Confirm Firebase Authentication Email/Password provider is enabled.
3. Confirm Firestore collection is named `users` (lowercase).
4. Confirm Firestore Rules are the published rules that permit a signed-in user to create only their own profile with:
   uid, fullName, email, requestedRole, role, status, createdAt
   requestedRole: mahasiswa | dosen | akademik
   role: pending
   status: pending
   createdAt: serverTimestamp()
5. Confirm the administrator profile document ID is the Auth UID and contains matching uid/email, role `admin`, status `active`.

Apply the ZIP at the repository root (same folder as package.json):
  unzip -o SINWA_STUDIO_Authentication_Update_01.zip -d .

Then:
  npm run build
  npm run dev -- --host 0.0.0.0

Behavior:
- Sign In uses Firebase Email/Password and reads users/{uid}.
- Only status `active` with a supported role is accepted as active.
- A `pending` account is signed out and shown an approval message.
- A `disabled` account is signed out and rejected.
- Sign Up creates a Firebase Auth account and a matching Firestore profile.
- New public signups may request mahasiswa, dosen, or akademik only.
- New profiles are created with role/status `pending`.
- Admin is never offered in public Sign Up.
- No dashboard is opened. Successful active sign-in only displays a confirmation message.

Security notes:
- Passwords are managed by Firebase Authentication and are never written to Firestore.
- If Firestore profile creation fails after Auth account creation, the client attempts to delete the just-created Auth account.
- This patch does not alter Firestore Rules, Firebase config, global CSS, or Vercel settings.
- Do not commit or push until the build and local tests pass.
