# Starfall ✦ — phone web app

This folder is the phone version of Starfall. It runs from GitHub Pages, installs to your
home screen like an app, works offline, and syncs with Starfall on your computers through Dropbox.

## 1. Put it on GitHub Pages (5 minutes, once)

1. On github.com, create a new **public** repository called `starfall` (no README).
2. Upload the files in this folder to it. The `cries` folder has ~2,000 small files,
   which is more than the website's upload box takes, so use git in a terminal:

   ```
   git clone https://github.com/YOUR-USERNAME/starfall.git
   cp -r starfall-phone/. starfall/          # this folder's contents, including .nojekyll
   cd starfall
   git add . && git commit -m "Starfall" && git push
   ```
3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**,
   pick `main` and `/ (root)`, press **Save**.
4. After a minute your app is at **https://YOUR-USERNAME.github.io/starfall/**

## 2. Add it to your phone

Open that link on your phone, then:
* **iPhone:** Share → **Add to Home Screen**
* **Android:** ⋮ → **Install app** (or Add to Home screen)

It now opens full-screen from its own icon.

## 3. Sync with your computers through Dropbox (once)

1. Go to <https://www.dropbox.com/developers/apps> → **Create app**
   * **Scoped access** → **App folder** → name it, e.g. `Starfall-yourname`
2. **Permissions** tab: tick `files.metadata.read`, `files.content.read`, `files.content.write` → **Submit**.
3. **Settings** tab:
   * **Redirect URIs:** add `https://YOUR-USERNAME.github.io/starfall/` (exactly, with the slash at the end)
   * **Allow public clients (Implicit Grant & PKCE):** Allow
   * Copy the **App key**.
4. On your phone, in Starfall: ⚙ Settings → paste the App key → **Connect** → allow access.
   Anything already on the phone is uploaded; anything already in Dropbox comes down.
5. On each computer, in Starfall: ⚙ Settings → **Data folder** →
   `~/Dropbox/Apps/Starfall-yourname` (your app's name) → **Use this folder**.

From then on the phone syncs every few seconds while it's open, and the computers pick up
its changes as soon as Dropbox delivers them. Counting on one device at a time is best:
if two devices change the same hunt at the same moment, the last one to save wins.

## What's where

* Sprites load at full quality straight from PokeAPI on GitHub, and are kept on the phone
  once seen, so they work offline too. (The Switch games' animated sprites are big —
  a few MB each — so the first look at one on mobile data can take a moment.)
* Cries are in the `cries` folder of this site (MP3, so they play on iPhones too).
* Your data is on the phone (and in Dropbox once connected). ⚙ Settings → **Save a backup file**
  any time; **Restore from a .json backup** loads one.

## Updating

Replace the files in the repository with a newer version and push; the app updates itself
the next time you open it online.

Sprites and cries come from [PokeAPI](https://github.com/PokeAPI). Pokémon and its sprites and
sounds belong to Nintendo, Game Freak and The Pokémon Company.
