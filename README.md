# Ranjith Kumar Patil — Portfolio website

A fast, free, static portfolio site. No build tools, no database, no monthly cost.

## What's in this folder

| File | What it is | Do you edit it? |
|---|---|---|
| `data.js` | **All the text on the site** (name, about, jobs, skills, education, certifications, links) | **Yes — this is the only file you normally touch** |
| `index.html` | Page layout | Rarely |
| `styles.css` | Colours, fonts, spacing | Only to restyle |
| `app.js` | Turns `data.js` into the page | No |
| `assets/` | Your photo, resume PDF and badge images | Only to swap a file |

To look at the site on your computer, just double-click `index.html`.

---

## Part 1 — Make it live for free with GitHub Pages (about 10 minutes)

Your site will be at **`https://YOUR-USERNAME.github.io`**.

1. **Create a GitHub account** at https://github.com/signup (skip if you have one). Pick a professional username, e.g. `ranjithkumarpatil` — it becomes part of your web address.
2. **Create the repository.** Click the **+** (top right) → **New repository**.
   - Repository name: exactly `YOUR-USERNAME.github.io` (e.g. `ranjithkumarpatil.github.io`).
   - Choose **Public**. Leave everything else as is. Click **Create repository**.
3. **Upload the files.** On the new repository page click **uploading an existing file** (or **Add file → Upload files**).
   - Unzip `portfolio-site.zip` on your computer.
   - Drag **the contents** of the folder (`index.html`, `styles.css`, `app.js`, `data.js`, `README.md`, `assets`) into the browser — not the folder itself. `index.html` must sit at the top level.
   - Scroll down, click **Commit changes**.
4. **Turn on Pages.** Go to **Settings → Pages** (left menu).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Branch: **main**, folder: **/ (root)** → **Save**.
5. **Wait 1–3 minutes**, refresh the Settings → Pages screen, and you'll see *"Your site is live at https://YOUR-USERNAME.github.io"*. Open it and share the link.
6. **Add the link everywhere:** LinkedIn (Contact info → Website, and the Featured section), your resume header, and job applications.

### Optional: your own domain (e.g. ranjithpatil.dev, ~$10–15/year)
1. Buy the domain from any registrar (Namecheap, Cloudflare, Porkbun, GoDaddy).
2. In GitHub: **Settings → Pages → Custom domain**, type your domain, **Save**.
3. At the registrar, add DNS records: four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a **CNAME** for `www` pointing to `YOUR-USERNAME.github.io`.
4. Wait up to 24 hours, then tick **Enforce HTTPS** in Settings → Pages.

### Alternative: Netlify Drop (no GitHub, 2 minutes)
Go to https://app.netlify.com/drop, sign up, and drag the unzipped folder onto the page. You get a link like `something.netlify.app` (rename it under **Site configuration → Change site name**). To update later, drag the folder again under **Deploys**.

---

## Part 2 — Editing the content later

### The easy way: edit in the browser on GitHub
1. Open your repository on github.com and click **`data.js`**.
2. Click the **pencil icon** (Edit this file).
3. Change the text between the quotes. Examples:
   - New job title → edit `role: "..."`.
   - New job → copy one whole `{ company: ... }` block inside `experience`, paste it at the top of the list, and change the words. Keep the comma after `}`.
   - New skill → add `"Skill name",` inside the right `items: [ ... ]` list.
   - LinkedIn / GitHub → paste your profile URL between the quotes of `linkedin: ""` / `github: ""`. Empty = hidden.
4. Click **Commit changes** → **Commit changes**. The live site updates in 1–2 minutes (hard-refresh with Ctrl+Shift+R / Cmd+Shift+R).

### Adding a certification or badge
In `data.js`:
- **Certification (big card):** inside `certifications: [ ]`, copy the Microsoft block and change it. Put the badge picture in `assets/` and set `image: "assets/your-file.png"`. Paste the credential URL into `link: ""` to show a **Verify** button.
- **Badge (small tile):** inside `badges: [ ]`, add a line:
```js
{ name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "Jan 2027", image: "assets/badge-aws.png" },
```
Tip: on Credly, open a badge, right-click the badge image → **Save image as**, then upload it to `assets/`.

### Changing your photo or resume
Upload the new file to `assets/` with the **same file name** (`ranjith-photo.jpg` or `Ranjith_Kumar_Patil_Resume.pdf`) and GitHub replaces the old one. Or upload with a new name and update `photo:` / `resumeFile:` in `data.js`.

### Showing your phone number
Set `phone: "+1 (616) 315-6968",` in `data.js`. It's hidden by default because the site is public.

### If the page goes blank after an edit
You almost certainly broke the JavaScript syntax in `data.js` — usually a missing comma, a missing quote, or a `"` inside your text (use `'` instead, or write `\"`). On GitHub, open `data.js` → **History** to compare with the last working version, or press F12 in the browser → **Console** to see the line number of the error.

### Changing colours or fonts
Open `styles.css`; the colours and fonts are at the top (`--accent: #4be3a4;` is the green highlight, `--bg` the background). Change the values and commit.

### Editing on your own computer instead (optional)
Install **GitHub Desktop** (https://desktop.github.com) → **Clone** your repository → edit `data.js` in VS Code → double-click `index.html` to preview → in GitHub Desktop write a summary, **Commit to main**, then **Push origin**.
