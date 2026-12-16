# The Neckties – website

Static one-page site (Home/About, Shows, Gallery, Contact) for GitHub Pages.

## Everyday updates
- **Shows:** edit `js/shows.js` (instructions at the top). Past dates hide automatically.
- **Booking email:** set `EMAIL_CODE` at the top of `js/main.js` (instructions there). The address is never shown on the page.
- **Gallery:** add a large photo (~1600px) and a `-thumb` (~640px) to `images/gallery/`, then copy a `<li>` in the Gallery section of `index.html`.
- **About text / members:** edit `index.html` directly.

## Publishing on GitHub Pages
1. Create a **public** repo on GitHub and upload the contents of this folder (not the folder itself) to the repo root.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.
3. Custom domain: the `CNAME` file already says `www.theneckties.ca`. At your domain registrar, add:
   - `CNAME` record: `www` → `<your-github-username>.github.io`
   - `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Once DNS has propagated, tick **Enforce HTTPS** in Settings → Pages.
