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

## Visit request form

The visit form in `html/contact.html` posts directly to FormSubmit and forwards messages to `gracenhim@comcast.net`. It does not need a Cloudflare Pages Function or Resend configuration.

On the first test submission, FormSubmit sends a confirmation email to the recipient address. The recipient must confirm it before subsequent form submissions are forwarded. FormSubmit is a third-party service and processes submitted form data.
