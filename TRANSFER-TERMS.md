# Transfer terms — Yiang Health

Plain-language terms for a sale of the Yiang Health website. This file is
part of the repository so a buyer can see exactly what is (and is not)
included. The binding price and payment terms are set in the sale agreement,
not in this file.

## What transfers

- **The website code and content in this repository**, under the MIT
  `LICENSE` (code) and as described in `ASSET-SCHEDULE.md`.
- **The 18 destination city guides and the Jincheng/Linfen deep guides**,
  including the planner, the multilingual (Chinese/English) content and the
  safety/privacy/terms pages.
- **Photographs in `image/cities/`**, under the licences recorded in
  `IMAGE-CREDITS.md`. The 15 Jincheng/Linfen photographs replaced on
  2026-12-06 are CC0, CC BY or CC BY-SA; the 18 earlier photographs are
  under the Unsplash License. **These licences survive the transfer:** the
  buyer must keep the creator credits and licence links in
  `IMAGE-CREDITS.md` for every CC BY / CC BY-SA photograph.
- **The GitHub repository**, transferred with GitHub's repository-transfer
  feature, and the GitHub Pages site at
  `https://yiang1905.github.io/Yiang-Health/`. No custom domain is included
  (none is configured).

## What does NOT transfer

- **Analytics account.** No analytics service is configured yet (see
  `ANALYTICS-SETUP.md`). If the seller creates a Google Analytics 4
  property before the sale, that property is a separate Google account
  asset and does **not** transfer with the code unless the seller transfers
  the property in GA4 Admin.
- **Payment receiving accounts and QR codes.** Stripe and PayPal are
  disabled; no active payment links are configured. Personal WeChat Pay /
  Alipay receiving QR images were removed from the public repository and
  are kept only in the seller's local restricted backup — they are
  **excluded** from the sale and must never be copied into a transfer
  package. The buyer must set up their own receiving account and re-issue
  access codes. The client-side access-code check is not a secure paywall
  (see `README.md`).
- **The GitHub account itself**, the seller's Google account, and any
  personal data. The site collects no user accounts and no server-side user
  data.
- **Any trademark.** No registered trademark is claimed for "Yiang Health".

## Honest state of the asset (no warranties beyond this)

- Revenue to date: **zero**. Measured traffic to date: **zero** — no
  analytics has ever been configured on this site.
- The site is sold **as-is**. The seller warrants only that the code and
  content in this repository are the seller's own work or used under the
  licences recorded in `IMAGE-CREDITS.md`, and that no personal payment
  credentials are present in the repository (verified 2026-12-06; see the
  sale-preparation notes).
- The buyer should independently verify the site, the image licences and
  the payment setup before paying.

## Handover checklist

1. Seller transfers the GitHub repository to the buyer.
2. Buyer confirms GitHub Pages serves the site at the same URL (or
   re-points their own domain).
3. Buyer sets up their own payment receiving account; seller's QR codes
   are never shared.
4. If analytics is wanted, the buyer creates their own GA4 property or
   GoatCounter site per `ANALYTICS-SETUP.md` and updates `privacy.html`.
5. Buyer keeps `IMAGE-CREDITS.md` attribution intact for all CC BY /
   CC BY-SA photographs.
