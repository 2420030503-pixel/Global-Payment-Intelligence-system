# Download Instructions for GPIS Project

## Project Structure

Your complete project contains **85 files** organized as follows:

### Core Application Files
- `/App.tsx` - Main application entry point
- `/routes.ts` - React Router configuration
- `/styles/globals.css` - Global styles and Tailwind configuration

### Components (`/components/`)
**Main Components:**
- `Analytics.tsx` - Analytics dashboard
- `AnimatedBackground.tsx` - Animated background effects
- `AnimatedCounter.tsx` - Animated number counter
- `ApiKeysManager.tsx` - API keys management interface
- `Card3D.tsx` - 3D card effect wrapper
- `HomePage.tsx` - Landing/home page
- `LifecycleTracker.tsx` - Payment lifecycle tracking
- `LoginPage.tsx` - User login interface
- `Navigation.tsx` - Navigation bar with notifications
- `ProfilePage.tsx` - User profile page
- `RealtimeMonitoring.tsx` - Real-time payment monitoring
- `RiskPrediction.tsx` - ML risk prediction dashboard
- `SignUpPage.tsx` - User registration interface

**UI Components (`/components/ui/`):**
- 60+ shadcn/ui components for consistent UI

### Utilities (`/utils/`)
- `api.ts` - API helper functions
- `gatewayIntegration.ts` - Payment gateway integration logic
- `supabase/client.ts` - Supabase client configuration
- `supabase/info.tsx` - Supabase info component

### Database Files (`/supabase/`)
**Functions:**
- `functions/server/index.tsx` - Main server function
- `functions/server/kv_store.tsx` - Key-value store for API keys
- `functions/server/notifications.tsx` - Notifications API

**Database:**
- `migrations/001_initial_schema.sql` - Database schema (8 tables)
- `seed_data.sql` - 100+ seed records

### Documentation Files
- `README.md` - Project overview
- `API_AND_DATABASE_GUIDE.md` - API & database documentation
- `DATABASE_INTEGRATION_GUIDE.md` - Database setup guide
- `TECHNICAL_ARCHITECTURE.md` - Technical architecture
- `FEATURES_CHECKLIST.md` - Features checklist
- `PRESENTATION_GUIDE.md` - Hackathon presentation guide
- `DEMO_SCRIPT.md` - Demo walkthrough script
- And more...

---

## How to Download All Files

### Option 1: Copy Files Manually from Browser

1. **View the file in Figma Make**
2. **Select all content** (Ctrl+A / Cmd+A)
3. **Copy** (Ctrl+C / Cmd+C)
4. **Create file locally** in your code editor
5. **Paste content** and save

### Option 2: Use Browser DevTools

1. **Open DevTools** (F12)
2. **Go to Sources tab**
3. **Find your files** in the file tree
4. **Right-click each file** → Copy or Save As

### Option 3: Export from Figma Make

1. Look for an **Export** or **Download** button in the Figma Make interface
2. If available, click to download as a ZIP file

### Option 4: Set Up Locally from Scratch

Since you have all the code, you can recreate the project:

```bash
# 1. Create new React + Vite project
npm create vite@latest gpis-india -- --template react-ts
cd gpis-india

# 2. Install dependencies
npm install react-router motion recharts lucide-react
npm install -D tailwindcss@next postcss autoprefixer
npm install @supabase/supabase-js sonner

# 3. Copy all files from Figma Make to your local project
# (Use methods above to get file contents)

# 4. Run the project
npm run dev
```

---

## Essential Files to Download First

If you want to download selectively, start with these core files:

### Must-Have (Core Functionality):
1. `/App.tsx`
2. `/styles/globals.css`
3. `/components/LoginPage.tsx`
4. `/components/SignUpPage.tsx`
5. `/components/Navigation.tsx`
6. `/components/HomePage.tsx`
7. `/components/LifecycleTracker.tsx`
8. `/components/RealtimeMonitoring.tsx`
9. `/components/Analytics.tsx`
10. `/components/RiskPrediction.tsx`
11. `/components/ApiKeysManager.tsx`

### Supporting Components:
12. `/components/AnimatedBackground.tsx`
13. `/components/AnimatedCounter.tsx`
14. `/components/Card3D.tsx`
15. `/components/ProfilePage.tsx`

### Utilities:
16. `/utils/api.ts`
17. `/utils/gatewayIntegration.ts`
18. `/utils/supabase/client.ts`

### Database (If using Supabase):
19. `/supabase/migrations/001_initial_schema.sql`
20. `/supabase/seed_data.sql`
21. `/supabase/functions/server/index.tsx`
22. `/supabase/functions/server/kv_store.tsx`
23. `/supabase/functions/server/notifications.tsx`

### Configuration:
24. `package.json` (you'll need to create this)

---

## Package.json Template

Create this file in your project root:

```json
{
  "name": "gpis-india",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router": "^6.26.0",
    "motion": "^11.11.17",
    "lucide-react": "^0.468.0",
    "recharts": "^2.15.0",
    "@supabase/supabase-js": "^2.47.10",
    "sonner": "^1.7.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.6.3",
    "vite": "^6.0.3",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20"
  }
}
```

---

## Checklist After Download

- [ ] All `.tsx` component files downloaded
- [ ] `/styles/globals.css` downloaded
- [ ] Utility files (`/utils/`) downloaded
- [ ] Database files (`/supabase/`) downloaded (if using Supabase)
- [ ] Documentation files downloaded
- [ ] `package.json` created
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (Supabase keys if needed)
- [ ] Test run locally (`npm run dev`)

---

## Need Help?

If you encounter any issues:
1. Check that all imports are correct
2. Verify all dependencies are installed
3. Ensure file paths match your project structure
4. Check console for any errors

## File Count Summary

- **Component Files**: 13 main + 60+ UI components
- **Utility Files**: 4
- **Database Files**: 5
- **Documentation**: 15+
- **Total**: ~85 files

Good luck with your hackathon! 🚀
