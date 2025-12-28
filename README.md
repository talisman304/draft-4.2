# Brandon Private Dentist Website (Next.js)

## Quick start
```bash
npm install
npm run dev
```

## Images
Replace the placeholder files in `public/images/`:
- hero.jpg
- portrait.jpg
- clinic-1.jpg
- clinic-2.jpg

## Contact form
`app/api/contact/route.ts` returns OK by default. Wire to your email provider (Resend/Postmark/Mailgun) or a CRM/store.

## Deploy
Works well on Vercel:
- Push to GitHub
- Import repo in Vercel
- Add environment variables if needed
