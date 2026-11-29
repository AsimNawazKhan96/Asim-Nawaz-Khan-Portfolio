# Step-by-step guide: from this folder to a live portfolio

Follow in order. Total time: about 60 to 90 minutes, mostly spent on your own content.

## Step 1. Fill in your real content (js/content.js)
1. Open the project folder in VS Code (or any editor).
2. Open `js/content.js`. Every `TODO:` is something only you can supply.
3. Replace: email, motivation, strengths, languages, parallel tools, your 3 projects, the case study,
   certificates, achievements, GitHub and LinkedIn links.
4. Rules from the brief: do not invent jobs, certificates, or awards. If you have none, delete the item.
5. Run `node scripts/check-todos.js` to see what is left (needs Node.js, optional).

## Step 2. Make 3 real projects (if you do not have them yet)
Course work counts. Ideas that match Parallel and Distributed Computing:
- Parallel sum or matrix multiplication, timed on 1, 2, 4 threads or processes.
- A multithreaded file or word counter compared with a single-threaded version.
- A simple client-server chat or key-value store (a small distributed system).
- A SQL analysis from your data analytics course, published as a notebook or report.
Put each project in its own GitHub repository with a README, then link it in `content.js`.

## Step 3. Add your photo, screenshots, and CV
- Photo: save as `assets/profile.jpg`, then set `avatar` and `avatarAlt` in `content.js`.
- Screenshots: save in `assets/`, then set `image` and `imageAlt` for each project.
- CV: replace `assets/Asim_CV.pdf` with your real CV (same file name, or change `cvFile`).
  The CV included is only a starter with bracketed gaps.

## Step 4. Test locally
Open `index.html`, or run `python3 -m http.server 8000` and visit http://localhost:8000.
Check: menu links, CV button, mobile width (browser dev tools), keyboard Tab navigation.

## Step 5. Push to GitHub
1. Create a new **public** repository on github.com (for example `asim-portfolio`). Do not add a README there.
2. In the project folder:
```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/asim-portfolio.git
git push -u origin main
```
3. Never commit passwords, tokens, or private details.

## Step 6. Deploy
**Vercel:** vercel.com, sign in with GitHub, *Add New Project*, import the repository,
Framework Preset *Other*, leave build settings empty, *Deploy*.
**Netlify:** netlify.com, *Add new site*, *Import an existing project*, choose GitHub and the repository,
leave build command empty, publish directory `.` (or blank), *Deploy*.
Both redeploy automatically on every push.

## Step 7. Final test and submit
- Open the repository URL and the live URL in an incognito window.
- Click every link, the CV button, and test on a phone.
- Update the two URLs in `README.md`, commit, and push again.
- Submit both links using the method your instructor announced.
