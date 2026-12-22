# Md. Al-Amin — Portfolio

A fast, fully responsive, static portfolio website (plain HTML + CSS + JavaScript — no build step).
It runs on **GitHub Pages** for free.

## Project structure

```
portfolio/
├── index.html        ← page structure
├── css/
│   └── style.css     ← all styling + responsive rules
├── js/
│   ├── data.js       ← ✏️ ALL your content (CGPA, skills, certificates, projects, tours, supervisors…)
│   └── main.js       ← behaviour (menu, galleries, lightbox, contact form…)
├── images/           ← put your photos & certificates here
├── .nojekyll
└── README.md
```

## Put it live on GitHub Pages

### Option A — upload from the browser (easiest)
1. On GitHub click **New repository**.
   - Name it `ActiveCyberGuard.github.io` to get the root address `https://activecyberguard.github.io/`
   - …or any name, e.g. `portfolio`, to get `https://activecyberguard.github.io/portfolio/`
2. Click **Add file → Upload files** and drag in **the contents** of this folder
   (`index.html`, `css`, `js`, `images`, `.nojekyll`, `README.md`) → **Commit changes**.
3. Go to **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** →
   Branch: **main** / folder: **/(root)** → **Save**.
4. Wait 1–2 minutes. Your site is live at the address shown on the Pages screen.

### Option B — with git
```bash
cd portfolio
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then do step 3 above (Settings → Pages).

To update later: edit files → commit → push (or upload again). Changes appear in a minute or two.

## Images — important

GitHub Pages is **case-sensitive**: `Sajek.JPEG` ≠ `sajek.jpeg`.
The file names inside `images/` must match **exactly** what is written in `js/data.js`.

Images used by default:

| Where | File |
|---|---|
| Profile | `images/al.png` |
| Internship certificate | `images/sonali.PNG` |
| Supervisors | `images/supervisor1.jpg`, `images/supervisor2.jpg` |
| Projects | `images/sar-seba.png`, `images/liveTrack.PNG`, `images/Atv.PNG` |
| Activities | `images/jucsuruncertificate.jpeg`, `images/NetworkSmarterwithAI.PNG`, `images/jucsurun36.jpeg` |
| Course certificates | `images/arena.PNG`, `images/pythonbasic.PNG`, `images/aifluency.PNG`, `images/AI_governance.PNG`, `images/genAI.PNG`, `images/codemanbd.png`, `images/introduction_to_cip.png` |
| Tours | `images/sajek.jpeg`, `images/coxsview.jpeg`, `images/group p boys.jpeg`, `images/cheraselfie.jpeg`, `images/soumpforest.jpeg`, `images/sadapathor.jpeg`, `images/padmatour.jpeg` |

Tip: for faster loading on phones, keep each photo under ~500 KB.

## Editing content

Everything lives in **`js/data.js`**:

- `supervisors` — names, designations, notes, photos (replace the placeholders)
- `internshipProject` — title, description, tools, highlights, links
- `blogPosts` — add more photos to a tour by adding paths to its `images` array
- `FORM_ENDPOINT` — optional [Formspree](https://formspree.io) URL so the contact form delivers straight to your inbox. Leave `""` to open the visitor's Gmail / mail app instead.

## Notes

- **Visitor counter:** on GitHub Pages there is no database, so the counter stores its number in each visitor's own browser (it counts that browser's visits only). For a real site-wide count, use a hosted counter service.
- Open `index.html` by double-click to preview locally; if the Chart.js graph or fonts don't load, you are offline.
