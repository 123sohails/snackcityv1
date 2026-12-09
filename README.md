# SnackCity Website (Frontend)

A responsive, multi-page HTML5 / CSS3 / Vanilla JavaScript website for **SnackCity&reg;**, built from the official **SnackCity Franchise Brochure 2026**.

## Project Structure

- `index.html` — Home
- `menu.html` — Menu & Reviews
- `about.html` — About Us
- `franchise.html` — Franchise Models, Setup Cost & Enquiry
- `branches.html` — Branches, Visual Gallery, Video Preview & 23-City Directory
- `css/` — `style.css`, `animations.css`, `responsive.css`
- `js/` — `main.js`, `menu.js`, `reviews.js`, `franchise.js`, `branches.js`
- `data/` — Centralized content files (`site-data.js`, `menu-data.js`, `reviews-data.js`, `franchise-data.js`, `branches-data.js`)
- `assets/` — `logo/`, `images/` (WebP), `videos/`, `icons/`

## Replacing Placeholders

1. **Official Logo:** Official logo is installed at `assets/logo/snackcity-logo.png` and configured in `data/site-data.js`.
2. **Menu Items & City Prices:** Update `items` in `data/menu-data.js`. The 8 official category variety counts are already configured from Page 15 of the brochure.
3. **Customer Reviews:** Replace placeholder entries in `data/reviews-data.js` with verified customer testimonials and ratings.
4. **Branch Details, Photos & Videos:** Update `branches` in `data/branches-data.js` with verified street addresses, branch phone numbers, Google Maps links, photos in `assets/images/`, and `.mp4` files in `assets/videos/`.
