# Faiza Ahsan — personal website

Live at **https://faiza-ahs.github.io**. Plain HTML and CSS, no build step, no framework.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: about, news, research, publications, contact |
| `cv.html` | Short CV page (years only) with a link to the PDF |
| `cv.pdf` | Full CV with exact dates. Replace it to update the download |
| `publications.js` | **The publication list.** Edit only this file to add papers |
| `style.css` | All styling. `--accent` at the top sets the link colour |
| `favicon.svg` | Browser tab icon |
| `images/` | Portrait, news photos, research figures (`fig-*.svg`) and the link-preview image (`og-image.jpg`) |

## Common edits

- **Add a paper:** in `publications.js`, copy one `{ ... },` block and change its fields. Papers are sorted by year automatically and "F. Ahsan" is made bold. When a paper in preparation is published, empty its `status` and fill in `journal`, `year` and `doi`.
- **News:** in `index.html`, find `NEWS` and add or remove an `<li>` line. Keep 3–5 items.
- **News photos:** the row under News (`<div class="photos">`). Each photo's `flex` number is its width divided by its height.
- **Current position:** in `index.html`, find `Current position`, uncomment that line and fill it in.
- **Research figures:** `images/fig-*.svg` are text files; edit labels in VS Code like HTML. Keep `width`/`height` in `index.html` equal to the figure's `viewBox` size.
- **Links:** `<a href="WEB ADDRESS">words to click</a>`.

## Workflow (Terminal)

```bash
cd ~/Downloads/faiza-ahs.github.io
git pull                        # get any changes made on github.com
# ...edit files in VS Code...
python3 -m http.server 8000     # preview at http://localhost:8000, stop with Ctrl+C
git diff                        # see what changed (q to quit)
git add .
git commit -m "Short note about the change"
git push                        # live within 1–2 minutes
```

Undo unpublished edits to a file: `git restore FILENAME`.
