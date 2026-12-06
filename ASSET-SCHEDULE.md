# Asset and rights schedule — Yiang Health

What a buyer actually gets, in order of value. Prepared 2026-12-06 for the
sale of the Yiang Health website. Prices are in the sale agreement, not
here. Full transfer terms: `TRANSFER-TERMS.md`.

## 1. Destination guides — the core asset

- **18 destination city guides** (Beijing, Tianjin, Hulunbuir, Yanbian,
  Heihe, Shanghai, Nantong, Zhejiang, Shandong, Guangdong, Guangxi,
  Hainan, Chongqing, Chengdu, Kunming, Shaanxi, Gansu, Ürümqi), rendered
  by `city.html` with content in `modules/` — each with local photography
  in `image/cities/*-local.jpg`.
- **Jincheng and Linfen deep guides** (`jincheng.html`, `jincheng-zh.html`,
  `linfen.html`, `linfen-zh.html`, `shanxi.html`) — the most detailed
  content on the site, in Chinese and English.
- **Planner** (`planner.html`, `modules/planner.js`, `modules/wellness.js`)
  — browser-side journey planning with local storage, no server needed.
- **Supporting pages**: `index.html`, `destinations.html`,
  `dashboard.html`, `pricing.html`, `safety.html`, `privacy.html`,
  `terms.html`, `success.html`.

## 2. Photography with cleared licences — 33 images

- `image/cities/` — 33 local images. 18 are Unsplash photographs
  (Unsplash License); 15 Jincheng/Linfen photographs were replaced on
  2026-12-06 with verified CC0 / CC BY / CC BY-SA photographs.
- Full provenance (creator, licence, source link) for every image:
  `IMAGE-CREDITS.md`. CC BY / CC BY-SA attribution must be kept after
  transfer.

## 3. Code and configuration

- `script.js`, `modules/` (config, data, destinations, i18n, city-guide,
  city-language, access, safety, planner, wellness, home-map-i18n,
  china-map), `service-worker.js`.
- `modules/config.js` — payment configuration. **Current state: Stripe
  disabled, PayPal disabled, WeChat/Alipay disabled, no active payment
  links.** The buyer must configure their own receiving account; the
  seller's personal QR codes are excluded (see `TRANSFER-TERMS.md`).
- `analytics.js` + `ANALYTICS-SETUP.md` — analytics-ready, not yet
  enabled; no Measurement ID is configured (placeholder only).

## 4. Brand and hosting

- GitHub Pages site: `https://yiang1905.github.io/Yiang-Health/`.
  No custom domain. No registered trademark is claimed.

## 5. What is NOT in this schedule (excluded)

- The seller's personal payment QR codes and receiving accounts.
- Any analytics account (none exists yet).
- Any user data — the site collects no accounts or server-side data.

## Rights summary

| Asset | Rights the buyer gets |
|---|---|
| Site code (HTML/CSS/JS) | Full ownership, MIT licence |
| Guide text (seller's own writing) | Full ownership |
| 18 Unsplash photographs | Unsplash License (free use, no attribution required) |
| 15 Jincheng/Linfen photographs | CC0 (free) / CC BY / CC BY-SA (attribution required, see IMAGE-CREDITS.md) |
| GitHub Pages URL | Use via the transferred repository |
| Payment setup | None — buyer configures their own |
