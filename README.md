<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# NOXUCORP

Website for NOXUCORP, built with React, Vite, and TypeScript.

## Run locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` plus `RESEND_FROM_EMAIL`.
3. Run the app:
   `npm run dev`

## Deploy on Vercel

Import the GitHub repository in Vercel and use the default Vite build settings.
Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the project's Environment
Variables. The sender address must be verified in Resend. Quote requests are
sent to `juanduranmarin25@gmail.com`, and the visitor's address is used as the
reply-to address.
