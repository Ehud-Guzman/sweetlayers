# SweetLayers Bakery 🎂

Custom cakes e-commerce website — React + Vite + CSS Modules.

Built by **GlimmerInk Creations**

---

## Project Structure

```
sweetlayers/
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   └── cakes.js           # All product data — edit here to update content
│   ├── styles/
│   │   └── globals.css        # Brand tokens (colours, fonts, spacing)
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation with mobile hamburger
│   │   ├── Hero.jsx            # Homepage hero section
│   │   ├── CakeCard.jsx        # Reusable cake product card
│   │   └── Sections.jsx        # Categories, HowItWorks, Testimonials,
│   │                           # ContactSection, Footer
│   ├── pages/
│   │   ├── HomePage.jsx        # Main page — composes all sections
│   │   ├── CakeDetailPage.jsx  # Single cake detail with size/flavour selector
│   │   └── OrderPage.jsx       # Order form with validation + success state
│   ├── App.jsx                 # Root router and global state
│   └── main.jsx                # React entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Customisation

### Change shop details
Edit `src/data/cakes.js`:
```js
export const WHATSAPP_NUMBER = "254700000000";  // ← your number
export const SHOP_PHONE      = "+254 700 000 000";
export const SHOP_LOCATION   = "Westlands, Nairobi";
export const SHOP_INSTAGRAM  = "@youraccount";
export const SHOP_NAME       = "SweetLayers";
```

### Add a new cake
Add to the `CAKES` array in `src/data/cakes.js`:
```js
{
  id: "lemon-drizzle",
  name: "Lemon Drizzle Cake",
  emoji: "🍋",
  category: "birthday",       // birthday | wedding | custom
  priceFrom: 1500,
  description: "Your description here...",
  sizes: [
    { label: "1kg", price: 1500, serves: "8–10" },
    { label: "2kg", price: 2800, serves: "16–20" },
  ],
  flavours: ["Lemon", "Lemon & Poppy", "Lemon Berry"],
  bgColor: "#4A7C00",          // card background colour
  featured: true,
}
```

### Change brand colours
Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --primary:  #E85A8C;   /* main pink */
  --brown:    #5C3A2E;   /* dark text */
  --caramel:  #F3C6A0;   /* accent */
  --bg:       #FFF8F5;   /* page background */
}
```

---

## Deployment

### Novahost (cPanel)
```bash
npm run build
# Upload dist/ folder to public_html
```

Add `.htaccess` in `public_html`:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

### Vercel (easiest)
```bash
npm install -g vercel
vercel
```

---

## Pages

| Route  | Page              | Description                          |
|--------|-------------------|--------------------------------------|
| home   | HomePage          | Hero + Categories + Cakes + sections |
| detail | CakeDetailPage    | Single cake, size/flavour selector   |
| order  | OrderPage         | Order form + success confirmation    |

Navigation is handled by `App.jsx` state — no external router needed for this scale. Upgrade to React Router v6 when adding more pages.

---

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — build tool
- **CSS** — scoped per component, no framework
- **Google Fonts** — Playfair Display + Lato

---

*Built with love by GlimmerInk Creations · glimmerink.co.ke*
