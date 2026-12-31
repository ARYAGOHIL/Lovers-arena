# Lovers-Arenaa website

A responsive, multi-page static website for Lovers-Arenaa. Built with plain HTML, CSS and JavaScript so it can be hosted free on Cloudflare Pages.

## Pages
- `index.html` — Home
- `community.html` — Community
- `events.html` — Events
- `stickers.html` — Stickers
- `spin.html` — Vote & Spin (setup: `worker/SETUP.md`)
- `rules.html` — Rules
- `contact.html` — Contact

## Before publishing
1. Check that `https://discord.gg/lovers-arenaa` is still the correct permanent invite. Replace it in all HTML files if needed.
2. Update the community milestone on the home page if the 10K+ figure is no longer accurate.
3. Add real event details, sticker artwork and approved staff names when ready. Placeholder sections are clearly labelled.
4. The site currently uses a static Discord invite link. Live member/online counts need your Discord server ID and Discord Server Widget enabled.

## Publish free with Cloudflare Pages
1. Create/sign in to GitHub and create a new **public** repository, e.g. `lovers-arenaa-website`.
2. Upload the contents of this folder to the repository root (the HTML files must be at the root, not nested inside another folder).
3. Create/sign in to Cloudflare.
4. Go to **Workers & Pages → Create application → Pages → Connect to Git**.
5. Select the GitHub repository.
6. For a plain HTML site, choose **None** for the framework preset. Leave the build command blank and set the build output directory to `/` (if Cloudflare's UI requires a directory, use the repository root / `.`).
7. Click **Save and Deploy**.
8. Cloudflare will provide a `*.pages.dev` address. Open it on desktop and mobile to test.

## Updating the website
Edit the HTML/CSS files in GitHub and commit the changes. Cloudflare Pages automatically redeploys.

## Customising
- Brand colours and layout: `styles.css`
- Discord invite: search/replace `https://discord.gg/lovers-arenaa` across HTML files
- Site description/title: each page's `<title>` and `<meta name="description">`
- Home page milestone: `index.html`
