# Grace Community Church

A responsive church website starter built with HTML, CSS, and Bootstrap 5.

## Pages

- `index.html` — welcome page, Sunday service times, and a ministry preview
- `html/about.html` — church story and values
- `html/products.html` — kids, groups, and serving ministries
- `html/contact.html` — Sunday visit details and contact information

## Run locally

Open `index.html` in a browser. Bootstrap, fonts, and photography are loaded from external CDNs, so an internet connection is needed for those assets.

## Customize before publishing

Replace the sample church name, service times, address, and phone number across the HTML pages with the church's real details. Update the Google Maps directions link and replace the sample photos as desired.

## Visit request form (Cloudflare Pages)

The visit form submits to `functions/api/visit.js` and sends messages to `gracenhim@comcast.net` through Resend. Before deploying:

1. Verify a sending domain with Resend and choose a sender address on that domain.
2. In Cloudflare Pages, add `RESEND_API_KEY` as a secret and `CONTACT_FROM_EMAIL` as a variable. Set the sender to the verified address, for example `Living Manna Ministries <visit@livingmannaministries.net>`.
3. Redeploy the site so the Pages Function can use those settings.

The Resend API key must only be stored in Cloudflare Pages settings, never in the website files. The form endpoint cannot send email when opened from a local `file://` URL; deploy it to Cloudflare Pages to test delivery.

The form includes a basic honeypot; add a Cloudflare rate-limiting rule for `POST /api/visit` before launch to further reduce spam.
