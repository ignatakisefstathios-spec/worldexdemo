# Worldex Mini App Demo

A fully functional demo of the Worldex Protocol DeFi super-app for World Chain.

## 🚀 Quick Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/worldex-demo)

### Option 2: Manual Deploy

1. **Install dependencies:**
```bash
cd worldex-demo
npm install
```

2. **Build for static export:**
```bash
npm run build
```

3. **Deploy to Vercel:**
```bash
npx vercel --prod
```

Or drag the `dist` folder to [vercel.com](https://vercel.com)

## 📱 Features Showcase

| Screen | Description |
|--------|-------------|
| **Dashboard** | Portfolio overview, asset breakdown, yield summary |
| **Earn** | Staking strategies with risk profiles (LWLD, Arbitrage, Safety Pool) |
| **Swap** | Token swapping with MEV protection simulation |
| **Safety Pool** | Protocol insurance with governance voting |
| **Wallet** | Asset management, rewards, transaction history |

## 🎨 Design System

Based on "The Sovereign Archive" design system:
- **Dark theme**: #0e0e0e background
- **Primary accent**: #aca3ff (purple)
- **Typography**: Inter + Space Grotesk
- **Glass morphism**: backdrop-blur effects
- **No borders**: tonal layering for depth

## 🔗 World Chain Integration

This demo showcases the MiniKit integration for:
- World ID verification
- Wallet authentication
- Gasless transactions

## 📄 Files Structure

```
worldex-demo/
├── app/
│   ├── page.tsx          # Dashboard
│   ├── layout.tsx        # Root layout
│   ├── globals.css       # Global styles
│   ├── safety/           # Safety Pool page
│   ├── earn/             # Yield strategies
│   ├── swap/             # Swap interface
│   └── wallet/           # Wallet page
├── components/
│   ├── Header.tsx
│   └── BottomNav.tsx
├── public/
│   └── manifest.json
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🎯 Grant Application Use

This demo is designed for the World Chain grant application. It demonstrates:

1. **Product-market fit**: Full-featured DeFi app
2. **Design quality**: Premium, cohesive UI
3. **Technical capability**: Working React/Next.js implementation
4. **World Chain integration**: MiniKit-ready structure

## 📝 Next Steps for Production

1. Add MiniKit SDK integration
2. Connect to deployed smart contracts
3. Implement World ID verification
4. Add gasless transaction support
5. Deploy to World App Mini App Store

---

**Built for verified humans only.**
