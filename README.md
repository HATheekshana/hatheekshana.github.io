# Story archive

## Host on GitHub Pages
1. Create a repository and upload `index.html`, `data.json` and this file to the root of `main`.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Admins
1. Add each admin as a repository collaborator with write access.
2. Each admin creates a token in GitHub developer settings. For your own repo, use a fine-grained token limited to it, with Contents: read and write. Collaborators on someone else's personal repo need a classic token (`public_repo` scope); an organization repo avoids this.
3. Click **Admin** on the site and paste it. Never commit a token.

Edits go into the newest patch. Click **New patch** first to keep the old one unchanged.
Public visitors see changes after Pages redeploys (usually a minute or so).

Everything in a public repository, including all patches, is readable by anyone.

## Run locally
`python -m http.server`, then open http://localhost:8000
