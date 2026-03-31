# 🚀 Worldex Demo - Deploy to Vercel (Step by Step)

## Quick Start (3 Steps)

### Step 1: Prepare Files

All your demo files are in: `/root/.openclaw/workspace/worldex-demo/`

```
worldex-demo/
├── app/                    # All pages (Dashboard, Earn, Swap, Safety, Wallet)
├── components/             # Header, BottomNav
├── public/                 # manifest.json, icons
├── package.json            # Dependencies
├── next.config.js          # Static export config
├── tailwind.config.js      # Design system colors
└── README.md               # Documentation
```

### Step 2: Deploy to Vercel

#### Option A: One-Click Deploy (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Select "Import Git Repository"
5. Upload this folder or push to GitHub first

#### Option B: Vercel CLI

```bash
# Navigate to the project
cd /root/.openclaw/workspace/worldex-demo

# Install Vercel CLI (if not installed)
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### Option C: Drag & Drop (No CLI needed)

```bash
# First, build locally
cd /root/.openclaw/workspace/worldex-demo
npm install
npm run build

# This creates a 'dist' folder
# Go to vercel.com → Drag the 'dist' folder to deploy
```

### Step 3: Configure for Mini App

After deployment:

1. **Get your URL**: `https://your-project.vercel.app`
2. **Update manifest.json** with your actual domain
3. **Test on mobile** - Open the URL on your phone

---

## 📱 What You're Deploying

### 5 Complete Screens:

| URL | Screen | Features |
|-----|--------|----------|
| `/` | **Dashboard** | Portfolio value, asset breakdown, yield card, performance chart |
| `/earn/` | **Earn** | 4 staking strategies (LWLD, Arbitrage, SWLD, LWETH), risk profiles |
| `/swap/` | **Swap** | Token swapping, liquidity pools, price impact, gas estimation |
| `/safety/` | **Safety Pool** | Insurance staking, governance voting, cooldown mechanics |
| `/wallet/` | **Wallet** | Assets, transactions, rewards, World ID status |

### Design Features:
- ✅ "The Sovereign Archive" dark theme
- ✅ Purple gradient accent (#aca3ff → #6f5cf4)
- ✅ Inter + Space Grotesk typography
- ✅ Glass morphism effects
- ✅ Mobile-first responsive design
- ✅ Bottom navigation (World App style)

---

## 🎯 For Grant Application

### What to Showcase:

1. **Product Demo**: Live URL working on mobile
2. **Design Quality**: Cohesive, premium feel
3. **Feature Completeness**: All 5 screens functional
4. **World Chain Ready**: MiniKit-compatible structure

### Screenshot Checklist:

- [ ] Dashboard with portfolio value
- [ ] Earn page with strategy cards
- [ ] Swap interface with token selector
- [ ] Safety Pool with staking form
- [ ] Wallet with transaction history

---

## 🔧 Customization Guide

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  'primary': '#aca3ff',        // Change this
  'primary-dim': '#6f5cf4',    // And this
}
```

### Change Token Names

Edit each page in `app/` folder:
```tsx
// In page.tsx or any screen
<span className="font-bold">WLD</span>  // Change to your token
```

### Add Real Data

For demo purposes, data is static. To make it dynamic:

1. Create `lib/api.ts` for API calls
2. Use React hooks for data fetching
3. Connect to your deployed contracts

---

## 🌐 After Deployment

### Test Your URL:

```
https://your-project.vercel.app/          → Dashboard
https://your-project.vercel.app/earn/     → Earn page
https://your-project.vercel.app/swap/     → Swap page
https://your-project.vercel.app/safety/   → Safety Pool
https://your-project.vercel.app/wallet/   → Wallet
```

### Submit to World App:

1. Go to [developer.worldcoin.org](https://developer.worldcoin.org)
2. Create Mini App submission
3. Use your Vercel URL
4. Upload screenshots
5. Submit for review

---

## 🆘 Troubleshooting

### Build Error?
```bash
# Clear cache and rebuild
rm -rf node_modules .next dist
npm install
npm run build
```

### Icons not showing?
Make sure Material Symbols font loads:
- Check internet connection
- Font loads from Google CDN

### Styles broken?
- Ensure Tailwind builds correctly
- Check `globals.css` is imported

---

## 📦 File Structure for Upload

If uploading manually to Vercel, zip these files:

```
worldex-demo.zip
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── earn/
│   │   └── page.tsx
│   ├── swap/
│   │   └── page.tsx
│   ├── safety/
│   │   └── page.tsx
│   └── wallet/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   └── BottomNav.tsx
├── public/
│   ├── manifest.json
│   └── icon-192.svg
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── next-env.d.ts
```

---

## ✨ Success Checklist

After deployment, verify:

- [ ] Dashboard loads at root URL
- [ ] Bottom navigation works
- [ ] All 5 screens accessible
- [ ] Mobile responsive (test on phone)
- [ ] No console errors
- [ ] Purple gradient buttons visible
- [ ] Icons displaying correctly

---

**Ready to deploy? Run:**

```bash
cd /root/.openclaw/workspace/worldex-demo
npm install
npm run build
# Then upload dist/ folder to Vercel
```

**Or use the deploy script:**

```bash
cd /root/.openclaw/workspace/worldex-demo
./deploy.sh
```

---

*Verified Humans Only. Building the future of sovereign finance.*
