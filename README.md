# Aggarwal Sweets (अग्रवाल स्वीट्स) – Govindpuram, Ghaziabad

Online menu, cart and UPI/WhatsApp ordering site for Aggarwal Sweets.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in /dist
npm run lint     # TypeScript check
```

## Editing shop details
Shop name, phone, WhatsApp number, UPI ID, address, timings and FSSAI number are all in `src/data/products.ts` (`SHOP_INFO`). Promo codes are in the same file. Menu items are in `src/data/sweetsData.ts`, `snacksData.ts`, `cakesData.ts`.

## Owner tools
Open the site with `?admin=1` at the end of the address (e.g. `https://yoursite.com/?admin=1`) to show the Google Sheets sync controls. Customers do not see these.

## Deploy
Any static host works (Vercel, Netlify, Firebase Hosting, Cloudflare Pages). Build command: `npm run build`. Output folder: `dist`.
