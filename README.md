# KitchenCloud — Multi-Brand Cloud Kitchen

KitchenCloud is a complete static website for an original fictional multi-brand cloud kitchen: six specialist virtual brands cooking under one roof, ordered through **one shared cart** and delivered together.

## Brands

| Brand | Cuisine | Accent |
|---|---|---|
| Dum & Co. | Biryani & North Indian | Saffron |
| Stack Theory | Smash Burgers & Shakes | Red |
| Verde Bowls | Healthy Bowls & Salads | Green |
| Umami Lane | Sushi, Ramen & Noodles | Indigo |
| Sugar Circuit | Desserts & Celebration Cakes | Pink |
| Daybreak Club | All-Day Breakfast & Coffee | Amber |

36 dishes (6 per brand) with prices, kcal, veg/spicy tags, ratings, reviews, descriptions and ingredients.

## Pages

- `index.html` — hero with postcode/zone checker, brand cards, bestsellers, how it works, offers, reviews, app CTA
- `brands.html` — all brands with search, cuisine filter and sort
- `brand.html?id=` — brand story, chef, rating, delivery time, minimum order and its menu (search/category/veg)
- `menu.html` — all dishes with search, brand/category/veg/spicy/favourites filters and sort
- `dish.html?id=` — half/full portion, spice level, add-ons, quantity, add to cart, ingredients, reviews, related dishes
- `combos.html` — six cross-brand combo bundles, add to cart
- `cart.html` — shared multi-brand cart with routing note, quantity controls, summary
- `checkout.html` — delivery/pickup, scheduled times, promo codes (`CLOUD20`, `FIRSTORDER`, `FAMILY15`, `FREEDEL`), fees, 5% service tax, validation, place order
- `tracking.html` — live stage progression (Received → Cooking → Packing → On its way → Delivered) based on order time
- `deals.html` — offers with copy-code buttons
- `zones.html` — six delivery kitchens/zones with postcode checker
- `about.html`, `contact.html` (validated form), `faq.html` (accordion)
- `login.html`, `signup.html`, `forgot.html` — local accounts; passwords are salted and SHA-256 hashed in the browser (Web Crypto, with fallback) and never stored in plain text or sent anywhere
- `dashboard.html` — orders with track/reorder, favourites, saved addresses, profile editing, Cloud Points loyalty, logout

## Tech

- Static HTML/CSS/JS, GitHub Pages compatible; thin HTML shells (`data-page`) rendered by `app.js`, styled by `style.css`
- Identity: deep teal/ink + vivid lime + warm cream, rounded cards, per-brand colour accents, dark/light theme toggle
- All state (cart, accounts, orders, favourites, theme, zone, promo) persists in `localStorage` under the `kc_` prefix
- Toasts for every action, sticky mobile order bar, fully responsive
- 40 locally stored Pexels photographs (see `images/SOURCES.md`); no hotlinks

## Run locally

```bash
cd kitchencloud
python3 -m http.server 8000
# open http://localhost:8000
```
