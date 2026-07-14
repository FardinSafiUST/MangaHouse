# MangaHouse

Static manga-inspired cafe website built with Vite for GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Deploy to GitHub Pages

1. Create a new GitHub repository and push this folder to the `main` branch.
2. In GitHub, open `Settings > Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.
4. Push to `main` again if needed, or run the `Deploy to GitHub Pages` workflow manually from the `Actions` tab.
5. After the workflow finishes, GitHub will publish the site and show the Pages URL.

## Suggested first Git commands

```bash
git init
git add .
git commit -m "Build MangaHouse static website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## GitHub authentication

If Git asks you to sign in when you push, use GitHub CLI authentication:

```bash
gh auth login
```

Choose:

- GitHub.com
- HTTPS
- Login with a web browser

After that, retry the push command.