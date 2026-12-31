# JOHARDISUM DEVELOPMENT OF ODISHA — Official Website

Official web platform for **JOHARDISUM DEVELOPMENT OF ODISHA**, a community-focused Society cum Club based in Gobarghati, Danagadi, Jajpur District, Odisha, India (PIN 755026).

Built with **React, TypeScript, Vite, Tailwind CSS, and Lucide Icons**, configured for **GitHub Pages** static hosting.

## Key Features

- **Complete Multi-Page Navigation**: Home, About Us, Our Mission, Our Activities, Sports & Culture, Social Welfare, Rights & Justice, Our Members, Gallery, News & Events, Contact Us, and Join Our Community.
- **Verified Executive Committee Directory**: All 20 executive committee members with exact names and designations, spotlight cards for President, Vice-President & Secretary, plus search and designation filter.
- **Membership & Volunteer Registration**: Full application form with interest categories, consent checkbox, reference ID generation, and application status lookup (applications are never auto-approved).
- **Interactive Gallery & Lightbox**: 6 focus categories, photo lightbox modal, and video gallery slots.
- **Admin CMS (`/admin`)**: Browser-local (`localStorage`) demonstration CMS to test member management, CSV export, application approval/rejection, events, activities, gallery items, and contact/social settings.
  - Local demo credentials: `admin` / `johardisum-demo`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The static production bundle is generated in `dist/`.

## Hosting on GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` will automatically build `dist/` and deploy it to GitHub Pages.
5. (Optional) If using a custom domain such as `johardisum.org`, add a `CNAME` file in `public/CNAME` containing `johardisum.org` and configure your DNS records.
