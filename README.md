# The Neckties – website

Static one-page site (Home/About, Shows, Gallery, Contact) for GitHub Pages.

## Everyday updates
- **Shows:** edit `js/shows.js` (instructions at the top). Past dates hide automatically.
- **Booking email:** set `EMAIL_CODE` at the top of `js/main.js` (instructions there). The address is never shown on the page.
- **Gallery:** add a large photo (~1600px) and a `-thumb` (~640px) to `images/gallery/`, then copy a `<li>` in the Gallery section of `index.html`.
- **About text / members:** edit `index.html` directly.

## Update workflow
`main` is protected, so every change goes through a pull request (no approver needed). Everything below is done on github.com in a browser; GitHub Desktop isn't required.

**Small text edit (e.g. adding a show):**
1. Open the file on GitHub → click the pencil icon → make the edit.
2. **Commit changes** → choose *Create a new branch and start a pull request* → **Propose changes** → **Create pull request**.

**Changed files from your computer (e.g. new photos):**
1. **Add file → Upload files** → drag in the changed files/folders (folder structure is kept).
2. Add a commit message, name the new branch → **Propose changes** → **Create pull request**.

**Then, for either:**
1. Check the **Files changed** tab to confirm only what you expect is there.
2. **Conversation** tab → **Squash and merge** → **Confirm**.
3. Watch the **Actions** tab for a green check on *pages build and deployment* (1–2 min).
4. Go to https://s-diniro.github.io/theneckties-website/ or reload it, if it's already open (Cmd+Shift+R on Mac, pull down on iPhone)
5. Check that the changes are visible and look OK.

## Background info how publishing on GitHub Pages works (this one-time setup is done already)
1. Create a **public** repo on GitHub and upload the contents of this folder (not the folder itself) to the repo root.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.
3. Custom domain: the `CNAME` file already says `www.theneckties.ca`. At your domain registrar, add:
   - `CNAME` record: `www` → `<your-github-username>.github.io`
   - `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Once DNS has propagated, tick **Enforce HTTPS** in Settings → Pages.
