# 🚀 Worldex Mini App - Developer Portal Submission Package

## WHAT YOU NEED TO SUBMIT

This folder contains everything for the World App developer portal:

```
worldex-demo/
├── DEVELOPER_PORTAL_CONFIG.txt    ← All text fields to copy/paste
├── assets/
│   ├── content-card.html          ← Open in browser, screenshot as PNG
│   └── meta-tag.html              ← Open in browser, screenshot as PNG
├── app/                           ← Your 5 demo screens (already done)
└── README.md                      ← Deployment guide
```

---

## 📋 STEP-BY-STEP: Fill Developer Portal

### 1. BASIC INFORMATION

| Field | Value |
|-------|-------|
| **App name** | `Worldex` |
| **App URL** | `https://YOUR-VERCEL-URL.vercel.app/` |
| **App Official Address** | Your wallet address (0x...) |

### 2. MINI APP CONFIGURATION

| Toggle | State |
|--------|-------|
| **This is a Mini App** | ✅ ON |
| **Compliance** | ⬜ OFF (unless you have gambling) |
| **Verified humans only** | ✅ ON (This is key!) |
| **Category** | `Earn` |

### 3. SUPPORT

| Field | Value |
|-------|-------|
| **Type** | `Link` |
| **URL** | `https://docs.worldex.finance/support` or your Telegram |

### 4. CONTENT CARD IMAGE (348×240px)

**Option A - HTML Generator:**
1. Open `assets/content-card.html` in Chrome
2. Right-click → Inspect → Capture screenshot (or use browser extension)
3. Crop to 348×240px
4. Save as `content-card.png`
5. Upload to portal

**Option B - Use the SVG:**
- Edit `public/icon-192.svg` in Figma/Sketch
- Export as PNG at 348×240

### 5. SUPPORTED COUNTRIES

Select: `All countries` (or choose your target markets)

### 6. SUPPORTED LANGUAGES

Select: `English (UK)` (add more if you want)

### 7. LOCALISATIONS

Click "English (UK)" and fill:

| Field | Value |
|-------|-------|
| **App Name** | `Worldex` |
| **Short Name** | `Worldex` |
| **App Tag Line** | `Verified Human DeFi` |
| **Description** | *(See below)* |

**Description:**
```
Worldex is the first identity-verified DeFi super-app built exclusively for World Chain. Access institutional-grade yield, mint Euro-backed stablecoins (SWLD), and trade with MEV protection — all gated for verified humans only.

Key features:
• World ID verification required for all sensitive operations
• Earn up to 24% APY on staking strategies
• Mint SWLD stablecoin with 150%+ collateralization
• Gasless transactions for verified users
• Protocol insurance via Safety Pool

Your World ID unlocks premium DeFi that's bot-resistant and Sybil-proof.
```

### 8. SHOWCASE IMAGES (5 screenshots)

Take screenshots of your deployed app:

1. **Dashboard** - `/` - Portfolio view
2. **Earn** - `/earn/` - Staking strategies
3. **Swap** - `/swap/` - Token swap
4. **Safety** - `/safety/` - Insurance pool
5. **Wallet** - `/wallet/` - Assets & history

**Specs:** 1280×720 or 1920×1080, PNG or JPG

### 9. META TAG IMAGE (1200×630px)

1. Open `assets/meta-tag.html` in Chrome
2. Screenshot the full page
3. Save as `meta-tag.png`
4. Upload to portal

---

## 🎨 IMAGE GENERATION GUIDE

### Content Card (348×240)

The `content-card.html` generates:
- Dark gradient background
- Worldex logo (hexagon with gradient)
- "Verified Human DeFi" tagline
- "World ID Required" badge
- Corner decorations

**To capture:**
```bash
# On Mac with Chrome:
1. Open content-card.html
2. Cmd+Shift+4 to screenshot
3. Select the area

# Or use Puppeteer:
npx playwright screenshot --viewport-size=348,240 content-card.html content-card.png
```

### Meta Tag Image (1200×630)

The `meta-tag.html` generates:
- Large Worldex logo
- "Verified Human DeFi" title
- 3 feature badges (Secure, Verified, High Yield)
- "Built for World Chain" footer

**To capture:**
```bash
# With Puppeteer/Playwright:
npx playwright screenshot --viewport-size=1200,630 meta-tag.html meta-tag.png
```

---

## ✅ SUBMISSION CHECKLIST

Before clicking "Submit for review":

- [ ] App deployed to Vercel (live URL working)
- [ ] All 5 screens accessible and working
- [ ] Content card image uploaded (348×240)
- [ ] 5 showcase screenshots uploaded
- [ ] Meta tag image uploaded (1200×630)
- [ ] All text fields filled
- [ ] "Verified humans only" toggle is ON
- [ ] Category set to "Earn"
- [ ] Support link provided
- [ ] Tested on mobile device

---

## 🔗 QUICK LINKS FOR PORTAL

| What | Link |
|------|------|
| **Developer Portal** | https://developer.worldcoin.org |
| **Your Demo URL** | https://YOUR-PROJECT.vercel.app |
| **Docs** | https://docs.worldcoin.org/mini-apps |

---

## 🆘 TROUBLESHOOTING

### "App URL not accessible"
- Make sure Vercel deployment is complete
- Check the URL in browser
- Ensure no password protection

### "Images don't upload"
- Check dimensions exactly
- Use PNG format (not WebP)
- Keep file size under 2MB

### "Description too long"
- Max 4000 characters
- Use the description provided above

---

## 📞 SUPPORT

If you get stuck:
1. Check Worldcoin Discord: #mini-apps channel
2. Email: ecosystem@worldcoin.org
3. Docs: https://docs.worldcoin.org

---

## 🎯 AFTER SUBMISSION

What happens next:
1. Review process: 3-5 business days
2. You'll get email notification
3. If approved: App appears in Mini App Store
4. If rejected: You'll get feedback to fix

**Good luck!** 🚀

---

*Verified Humans Only*
