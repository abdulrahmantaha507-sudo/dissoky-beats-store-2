# 🎵 DISSOKY - Setup & Run Instructions

Welcome to the **Analog Empire**. This platform is a full-stack beat-selling website optimized for high conversion.

## 🚀 Getting Started

### 1. Firebase Configuration
This app uses Firebase for Authentication, Firestore (Database), and Storage (Files).
- Once you accept the Firebase terms in the AI Studio UI, the `firebase-applet-config.json` will be generated.
- The app will automatically use this configuration.

### 2. PayPal Integration
- Go to `src/pages/Cart.tsx`.
- Replace `"test"` in the `PayPalScriptProvider` options with your actual **PayPal Client ID**.
- You can get this from the [PayPal Developer Dashboard](https://developer.paypal.com/).

### 3. Assets (Logo & Background)
- The user provided two images.
- **Logo:** Save your logo as `logo.png` in the `public/` folder.
- **Background:** Save your dynamic background as `bg.png` in the `public/` folder.
- The app is currently using placeholders, but will look for these files if you add them.

### 4. Admin Access
- The `firestore.rules` are configured to allow admin access to `abdulrahmantaha507@gmail.com`.
- To access the Admin Dashboard, navigate to `/admin`.
- You can upload beats, manage users, and view orders there.

## 🛠️ Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS + Framer Motion
- **Backend:** Node.js (Express)
- **Database:** Firebase Firestore
- **Auth:** Firebase Auth
- **Storage:** Firebase Storage
- **Payments:** PayPal SDK

## 📁 Folder Structure
- `src/components`: Reusable UI components (Navbar, Footer, AudioPlayer, etc.)
- `src/pages`: Main application pages (Home, Store, Cart, Admin, etc.)
- `src/contexts`: React Contexts for Audio and Cart state management.
- `src/lib`: Utility functions.
- `server.ts`: Express server entry point.
- `firestore.rules`: Security rules for your database.

## 🧪 Running Locally
1. `npm install`
2. `npm run dev` (Starts the Express server + Vite)
3. Open `http://localhost:3000`

---
**DISSOKY** - *The Analog Emperor*
