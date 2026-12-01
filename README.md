# Faiza Ahsan — personal website

Plain HTML and CSS. There is no build step and no framework.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: about, news, research, publications, contact |
| `cv.html` | Short HTML CV with a link to the PDF |
| `publications.js` | **The publication list.** Edit this file only to add papers |
| `style.css` | All styling. Change `--accent` at the top to change the link colour |
| `favicon.svg` | Browser tab icon |
| `cv.pdf` | *Not included yet.* Add your CV PDF with exactly this name |

## Common edits

- **Add a paper**: open `publications.js`, copy one `{ ... },` block, and change its fields. Papers are sorted and grouped by year automatically, and "F. Ahsan" is made bold automatically. When a paper in preparation is published, delete its `status` and fill in `journal`, `year` and `doi`.
- **News**: in `index.html`, find `NEWS` and add or remove a `<li>` line. Keep 3–5 items.
- **Current position**: in `index.html`, find `Current position`, then uncomment and fill in that line.
- **Photo**: put `faiza.jpg` in this folder and uncomment the `<img>` line in `index.html`.
- **Research figures**: put the images in a `figures/` folder and uncomment the `<figure>` example in the Research section. Always write a meaningful `alt` text.

## Putting it online with GitHub Pages (free)

1. Create a GitHub account if you don't have one. Your username becomes the address.
2. Create a new **public** repository named exactly `USERNAME.github.io`.
3. Upload all files from this folder: on the repository page, choose **Add file → Upload files**, drag them in and choose **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
5. After a minute or two the site is live at `https://USERNAME.github.io`.

To update the site later, edit a file on GitHub (the pencil icon) and commit the change. The site updates within a minute or two.
