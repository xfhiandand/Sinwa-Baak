SINWA STUDIO — Dashboard Visual Update 01

PURPOSE
- After Firebase sign-in succeeds for an active profile, the Sign In experience slides upward and fades away.
- The app switches the background video source to /videos/sinwa-dashboard.mp4.
- A welcome sequence appears ("Hey, [first name]." / "Welcome to SINWA STUDIO.") with bottom-to-top motion.
- The welcome sequence exits, then the 10 academic module bento cards appear.
- Dashboard cards are visual previews only. Clicking a card displays a short "available in the next development stage" notice.

FILES
- src/App.tsx (updated: preserves existing landing/parallax and connects authenticated profile to dashboard view)
- src/components/BackgroundVideo.tsx (updated: supports a second source and fallback to the original background video)
- src/sections/SignInExperience.tsx (updated: calls onAuthenticated only after active login succeeds; adds upward exit motion)
- src/sections/SignInAuth.css (updated: success exit motion)
- src/sections/DashboardExperience.tsx (new: welcome animation and visual dashboard cards)
- src/sections/DashboardExperience.css (new: isolated dashboard styling and motion)

INSTALL
1. Upload this ZIP to the Codespaces repository root (same folder as package.json).
2. Extract it:
   unzip -o SINWA_STUDIO_Dashboard_Visual_Update_01.zip -d .
3. Run:
   npm run build
4. Open the existing Vite preview (port 5173) and sign in with an ACTIVE test user.

SECOND BACKGROUND VIDEO
- Upload the second video to: public/videos/sinwa-dashboard.mp4
- Keep the existing landing video at: public/videos/sinwa-background.mp4
- If sinwa-dashboard.mp4 is not present, the component automatically falls back to sinwa-background.mp4. The dashboard still renders.
- Recommended MP4 H.264, 1920x1080, 10–20 seconds, muted/no audio, optimized file size.

SCOPE
- This update does not create dashboard data features or navigation routes.
- The 10 cards are visual entry points only.
- It does not change Firebase Rules, authService.ts, .env.local, package.json, or package-lock.json.
- Pending/disabled users do not enter the dashboard; the existing auth service continues to reject/hold them according to their status.
- No Git commit or push is performed by installing this patch.
