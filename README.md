# Getting Constellation onto your iPhone

This app is four small files. No installing, no build step, nothing to run on your computer. You're just putting the files somewhere your phone's browser can reach them, then telling your phone to treat that page like an app.

## Step 1 — Put the files on GitHub (free)

1. Go to github.com and create a free account if you don't have one.
2. Click **New repository**. Name it something like `constellation`. Keep it Public (this needs to be public for the free hosting to work — it's just files, nothing private, since all your actual data stays on your phone, never on GitHub).
3. On the repository page, click **Add file → Upload files**, and drag in all files/folders from this project: `index.html`, `manifest.json`, `sw.js`, and the `icons` and `vendor` folders.
4. Click **Commit changes**.

## Step 2 — Turn on GitHub Pages

1. In your repository, go to **Settings → Pages**.
2. Under "Build and deployment", set **Source** to "Deploy from a branch".
3. Set the branch to `main` and folder to `/ (root)`. Save.
4. Wait about a minute, then refresh the page — you'll see a link like:
   `https://yourusername.github.io/constellation/`
   That's your app's permanent web address.

## Step 3 — Add it to your home screen

1. On your iPhone, open **Safari** (it has to be Safari, not Chrome, for this to work) and go to that link.
2. Tap the **Share** button (square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

You'll now have a Constellation icon on your home screen. Opening it launches full-screen, like a real app — no browser bar, no address bar.

## How the data works

Everything you add (boards, items, checklists) is saved directly on your phone, in the app's own local storage. It doesn't get sent anywhere, and it works with no internet connection once the app has loaded once. This also means it won't back up to iCloud automatically and it's specific to that one phone — if that matters to you later, we can add an export/import button so you can move data between devices or keep a backup.

## Daily trackers (e.g. Nutrients)

Boards now come in two types. **Collection** boards are what you had before — items with notes, tags, checklists. **Daily tracker** boards are new: a list organised into sections (like body areas), where each row is something you check off *today*, and a small strip of dots underneath shows whether you did it on each of the last 21 days — so patterns become visible over a couple of weeks.

A **Nutrients** tracker board is pre-filled for you on first load after this update, covering Hair, Skin, Eyes, Heart, Liver, Gut Health, Bones & Joints, Immune System, and Brain — each with a few key nutrients, general food sources, and rough quantity guidance. Edit, delete, or add to any of it freely; this is a starting point, not a fixed plan. It's general food-based nutrition information, not personalised medical advice — worth a chat with a GP or dietitian if you want tailored guidance.

You can create further tracker boards yourself too — tap **+ New board** and choose "Daily tracker" as the type.

## Making changes later

Whenever you want to tweak or add a feature, come back to this chat (or a new one), tell me what you want changed, and I'll hand you an updated `index.html`. You re-upload just that one file to GitHub (same Upload files step), and your home screen app updates automatically next time you open it.

## Using "Fill from screenshot" (Film board)

This feature calls Anthropic's API directly from your phone's browser, so it needs your own API key:

1. Go to console.anthropic.com and sign up (separate from your claude.ai account).
2. Create an API key under **Settings → API Keys**. Add a small amount of credit — extraction costs a fraction of a penny per screenshot.
3. In Constellation, tap the ⚙ icon on the home screen and paste the key in. It's saved only on your phone and used only to talk to Anthropic directly.
4. When adding a film, tap **"Fill from screenshot"**, choose the image (e.g. a screenshot of an Instagram post or Google result), and it'll try to fill in the title, a short plot summary, and any streaming platform it can identify. Always worth a quick check before saving — treat it as a first draft, not gospel.

If you'd rather not use a key at all, just skip that button and fill the fields in yourself — everything else works exactly the same.
