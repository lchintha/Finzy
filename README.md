# Finzy — Legal & Support Pages

Public pages for the **Finzy** expense tracker app, served with GitHub Pages.

## Live URLs

| Page | URL | Used for |
|---|---|---|
| Home | https://lchintha.github.io/Finzy/ | Marketing URL (optional) |
| Privacy Policy | https://lchintha.github.io/Finzy/privacy.html | App Store + Play Store **Privacy Policy URL**, in-app link |
| Terms & Conditions | https://lchintha.github.io/Finzy/terms.html | App Store **EULA / Terms**, in-app link |
| Support | https://lchintha.github.io/Finzy/support.html | App Store **Support URL** (required), Play Store support |

## One-time setup

1. Push this repo to `main`.
2. On GitHub: **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: **`main`**, folder: **`/ (root)`**. Save.
5. Wait ~1 minute, then load https://lchintha.github.io/Finzy/ — the first build is the slow one.

## Updating a page

Edit the HTML, commit, push. GitHub Pages redeploys within about a minute; the
URLs never change, so nothing in App Store Connect needs touching.

When you change the Privacy Policy or Terms, update the `Last updated` date at
the top of that file in the same commit.

Support address across all pages: **nsgmobileapps@gmail.com** (matches the
Send Feedback flow in the app).

## Files

- `index.html` — landing page linking the other three
- `privacy.html` — privacy policy
- `terms.html` — terms & conditions
- `support.html` — support page and FAQ
- `style.css` — shared stylesheet (light + dark), brand palette from the app icon
- `logo.png`, `apple-touch-icon.png`, `favicon.png` — generated from `xpensy/assets/icon.png`
- `.nojekyll` — serves files as-is, skipping Jekyll processing
