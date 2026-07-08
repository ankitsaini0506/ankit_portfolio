# Ankit Saini — Portfolio

Dark, gradient-glow portfolio (plain HTML/CSS/JS — no build step).

## Run locally
Just open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages (free)
1. Create a repo named exactly: `ankitsaini0506.github.io`
2. Push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "portfolio v1"
   git branch -M main
   git remote add origin https://github.com/ankitsaini0506/ankitsaini0506.github.io.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: `main` / root → Save
4. Live at **https://ankitsaini0506.github.io** in ~2 minutes

## Editing
- Links & text → `index.html`
- Colors → CSS variables at top of `style.css` (`--ac`, `--ac2`, `--bg`)
- Resume → replace `assets/Ankit_Saini_Resume.pdf`
