# Case-a-Day

A tiny app that gives you one enterprise system case study a day (fraud
detection, recommendation engines, surge pricing...), always broken into the
same 5 beginner-friendly steps, with tappable tags that explain every piece
of tech mentioned.

You don't need to know how to code to get this running online. Just follow
the steps below in order. Each one only takes a couple of minutes.

---

## What you'll end up with

A real website (like `case-a-day.vercel.app`) that you can open on your
phone or laptop, and — on mobile — "install" to your home screen like an app,
by tapping **Add to Home Screen** in your browser's share menu.

---

## Part 1 — Get a GitHub account and upload this project

GitHub is just a place on the internet to store your code. Think of it as
Google Drive, but for code, and it's what Vercel will read your app from.

1. **Create a GitHub account** (skip if you already have one): go to
   [github.com](https://github.com) → **Sign up** → follow the steps.
2. **Create a new empty repository**:
   - Click the **+** icon in the top-right corner → **New repository**.
   - Name it `case-a-day` (or anything you like).
   - Leave it **Public**, and do **not** tick "Add a README" (we already have one).
   - Click **Create repository**.
3. **Upload this project's files**:
   - On the new repository's page, click **uploading an existing file**
     (a link right on the page).
   - Drag the **entire contents** of this folder into the browser window —
     everything: `src`, `public`, `index.html`, `package.json`,
     `vite.config.js`, `.gitignore`, `README.md`. (Drag the files/folders
     themselves, not the outer `case-a-day-app` folder.)
   - Scroll down, click **Commit changes**.

That's it — your code now lives on GitHub.

> 💡 If you're comfortable with a terminal later on, the normal way
> developers do this is `git init`, `git add .`, `git commit -m "first
> version"`, `git push` — but the drag-and-drop upload above works exactly
> as well for now.

---

## Part 2 — Deploy it to Vercel (turns your code into a live website)

Vercel takes the code sitting on GitHub and turns it into a real, working
website automatically, for free.

1. Go to [vercel.com](https://vercel.com) → **Sign Up** → choose
   **Continue with GitHub** (this connects the two automatically).
2. Once logged in, click **Add New...** → **Project**.
3. Find your `case-a-day` repository in the list and click **Import**.
4. Vercel will auto-detect this as a **Vite** project — you shouldn't need
   to change any settings. Just click **Deploy**.
5. Wait about 30–60 seconds. When it's done, you'll see **Congratulations!**
   and a link like `https://case-a-day-yourname.vercel.app`.

That link is your live app. Open it on your phone.

### Installing it like an app on your phone

- **iPhone (Safari):** open the link → tap the **Share** icon → **Add to
  Home Screen**.
- **Android (Chrome):** open the link → tap the **⋮** menu → **Add to Home
  screen** / **Install app**.

It'll now show up on your home screen with its own icon, and open full-screen
like a normal app.

---

## Making changes later

Whenever you want to edit the content (e.g. add a new case study):

1. On GitHub, open the file you want to change (e.g.
   `src/data/cases.js`), click the **pencil (edit)** icon, make your change,
   and **Commit changes**.
2. Vercel automatically notices the update and redeploys your site within
   a minute or two — you don't have to do anything else.

---

## Adding your own case study

Open `src/data/cases.js` and copy one of the objects inside the `cases`
array (everything between one `{` and its matching `}`), paste it as a new
entry, and change the text. If you use a new piece of technology, also add
a short explanation for it in the `glossary` object near the top of the same
file, so its tag becomes tappable too.

---

## Running it on your own computer (optional)

You only need this if you want to preview changes before uploading them.
Requires [Node.js](https://nodejs.org) installed (the LTS version).

```bash
npm install
npm run dev
```

Then open the link shown in your terminal (usually `http://localhost:5173`).

---

## Project structure, in plain terms

```
case-a-day-app/
├── index.html              The single page the whole app loads into
├── src/
│   ├── main.jsx             Starts the app
│   ├── App.jsx               The main screen: tabs, streak, layout
│   ├── index.css             All the visual styling
│   ├── data/
│   │   └── cases.js          ALL the written content — edit this to add cases
│   └── components/
│       ├── CaseCard.jsx           Renders one full case study
│       ├── TechTag.jsx            The clickable colored tech "stamps"
│       ├── GlossaryDrawer.jsx     The pop-up explaining a tapped tag
│       ├── CopyPromptButton.jsx   The "copy prompt for chatbot" button
│       └── StreakBar.jsx          The 🔥 streak counter in the header
├── public/                  Icons used for the home-screen app icon
├── package.json              Lists what the app depends on
└── vite.config.js            Build tool settings (no need to touch)
```
