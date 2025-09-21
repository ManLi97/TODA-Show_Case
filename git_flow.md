# GIT COMMAND WORKFLOW

## **Initialize Project**
git init

git add -A

git commit -m "Initial commit - Dana Ink website"

git remote add origin [your-github-repo-url]

git push -u origin main

---

## 📘 **Manual: Create a fresh Git repository named `dana_ink` and push current project**

1. **Open a terminal** in the project root (`website-dana`).

2. **Initialize Git (if not yet initialised)**
   ```bash
   git init
   ```

3. **Rename the default branch to `main`** (only if your Git defaults to `master`).
   ```bash
   git branch -M main
   ```

4. **Add all current files** to staging:
   ```bash
   git add -A
   ```

5. **Commit with a clear message**:
   ```bash
   git commit -m "Initial commit – Dana Ink website"
   ```

6. **Create a new empty repository on GitHub** named **`dana_ink`**.
   • GitHub → New repo → Name: `dana_ink` → Keep it empty (no README, .gitignore, or licence).

7. **Add the GitHub remote** (replace `YOUR_GITHUB_USERNAME`):
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/dana_ink.git
   ```

8. **Push the local `main` branch** to GitHub:
   ```bash
   git push -u origin main
   ```

9. **Verify** on GitHub that code and directory tree appear.

10. **(Optional) Set up Netlify deployment**:
    • Log in to Netlify → “Add new site” → “Import from GitHub” → pick `dana_ink`.
    • Build command: `npm run build`  |  Publish directory: `dist`.
    • Add environment variables (`VITE_*`) in Netlify → Site settings → Environment.

Done! Your project is now version-controlled and live on GitHub under `dana_ink`. Remember to commit & push regularly:
```bash
git add -A
git commit -m "Describe your change"
git push
```