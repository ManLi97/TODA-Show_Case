# 🌳 Git Workflow - Dana Ink Project

## 📋 Branch Structure

```
main (production - live website)
  ↑
source-of-truth (staging - integration branch)
  ↑
feature/* (working branches)
```

**Rules:**
- ✅ `main` = Production (only merge from source-of-truth)
- ✅ `source-of-truth` = Staging (only Tomek merges here)
- ✅ `feature/fix/*` = Working branches (both can create and work on)

<<<<<<< HEAD
## **Git NEW BRANCH Workflow**

# 2. Create and switch to new working branch
```bash
git switch -c feature/your-branch-name

# 3. Make your changes to the code
# (edit files, add features, etc.)

# 4. Add all changes to staging
git add -A

# 5. Commit your changes
git commit -m "Describe your changes here"

# 6. Push the new branch to GitHub
git push -u origin feature/your-branch-name
```

----------------------

## **Git MERGE Workflow**
=======
---

## 👨‍💻 Tomek's Workflow (Integration Manager)

### 1️⃣ Starting New Work
>>>>>>> source-of-truth

```bash
# Switch to source-of-truth and get latest changes
git checkout source-of-truth
git pull origin source-of-truth
```
💡 Always start from the latest staging code

```bash
# Create and switch to new feature branch
git switch -c feature/your-feature-name
```
💡 Use descriptive names: `feature/add-gallery`, `fix/modal-bug`

### 2️⃣ Working on Your Feature

```bash
# Check what files you changed
git status
```
💡 Shows modified, new, and deleted files

```bash
# Add all changes to staging
git add -A
```
💡 `-A` adds everything (modified, new, deleted files)

```bash
# Commit your changes with a clear message
git commit -m "add: describe what you did"
```
💡 Use prefixes: `add:`, `fix:`, `update:`, `remove:`

```bash
# Push your feature branch to GitHub
git push origin feature/your-feature-name
```
💡 Creates the branch on GitHub if it doesn't exist

### 3️⃣ Merging Your Feature into source-of-truth

```bash
# Switch back to source-of-truth
git checkout source-of-truth
```

```bash
# Get latest changes (in case something was added)
git pull origin source-of-truth
```
💡 Always pull before merging to avoid conflicts

```bash
# Merge your feature branch
git merge --no-ff feature/your-feature-name -m "merge: feature description"
```
💡 `--no-ff` creates a merge commit (keeps history clean)

```bash
# Push updated source-of-truth to GitHub
git push origin source-of-truth
```
💡 Now your feature is in staging

### 4️⃣ Clean Up (Delete Feature Branch)

```bash
# Delete local branch
git branch -D feature/your-feature-name
```
💡 `-D` forces deletion (use after merging)

```bash
# Delete branch from GitHub
git push origin --delete feature/your-feature-name
```
💡 Keeps GitHub clean

```bash
# Clean up references to deleted branches
git fetch --prune
```
💡 Removes outdated remote branch references

### 5️⃣ Merging Manu's Work

```bash
# Manu pushes feature/his-feature to GitHub
# Review his code first, then:

git checkout source-of-truth
git pull origin source-of-truth
```

```bash
# Fetch his branch from GitHub
git fetch origin feature/his-feature
```

```bash
# Merge his branch into source-of-truth
git merge --no-ff origin/feature/his-feature -m "merge: description of Manu's feature"
```
💡 If conflicts appear, resolve them, then: `git add -A` → `git commit`

```bash
# Push updated source-of-truth
git push origin source-of-truth
```

```bash
# Delete his feature branch
git push origin --delete feature/his-feature
```
💡 Tell Manu it's merged so he can pull and create new branch

### 6️⃣ Deploying to Production (main)

```bash
# Only when source-of-truth is tested and ready!

git checkout main
git pull origin main
```

```bash
<<<<<<< HEAD
git merge --no-ff change/color-scheme
=======
# Merge source-of-truth into main
git merge --no-ff source-of-truth -m "release: description of what's going live"
>>>>>>> source-of-truth
```

```bash
# Push to main (triggers Netlify deployment)
git push origin main
```
💡 Website goes live automatically

```bash
# Switch back to source-of-truth for next work
git checkout source-of-truth
```

---

## 👨‍💻 Manu's Workflow (Contributor)

### 1️⃣ Starting New Work

```bash
# Switch to source-of-truth and get latest changes
git checkout source-of-truth
git pull origin source-of-truth
```
💡 **ALWAYS** pull first to get Tomek's latest merges

```bash
# Create and switch to new feature branch
git switch -c feature/your-feature-name
```
💡 Use descriptive names: `feature/calendar-fix`, `feature/new-button`

### 2️⃣ Working on Your Feature

```bash
# Check what files you changed
git status
```
💡 Shows what you modified

```bash
# Add all changes to staging
git add -A
```
💡 Adds everything you changed

```bash
# Commit with a clear message
git commit -m "add: describe what you did"
```
💡 Examples: `fix: modal closing bug`, `add: new gallery images`

```bash
# Push your feature branch to GitHub
git push origin feature/your-feature-name
```
💡 Tomek can now see your branch on GitHub

### 3️⃣ After Pushing

```bash
# Tell Tomek: "feature/your-feature-name is ready for review"
```
💡 Wait for Tomek to review and merge

```bash
# Once Tomek merges, DON'T work on that branch anymore
```

### 4️⃣ Starting Next Feature

```bash
# Switch back to source-of-truth
git checkout source-of-truth
```

```bash
# Get Tomek's latest merges
git pull origin source-of-truth
```
💡 This includes your previous merged work

```bash
# Create NEW branch for next feature
git switch -c feature/next-feature-name
```
💡 **Never** reuse old branch names

---

## 🆘 Common Issues & Fixes

### "Your branch is behind"
```bash
git pull origin source-of-truth
```
💡 Get latest changes from GitHub

### "Merge conflict"
```bash
# Git will tell you which files have conflicts
# Open those files, find <<<<<<< markers
# Fix the conflicts manually
# Then:
git add -A
git commit -m "fix: resolved merge conflicts"
```

### "Permission denied" or push fails
```bash
# Check if you're on the right branch
git branch --show-current

# Make sure you're not trying to push to main or source-of-truth as Manu
```

### See all branches
```bash
# Local branches
git branch

# All branches (including GitHub)
git branch -a
```

### Forgot which branch you're on
```bash
git branch --show-current
```
💡 Shows your current branch name

### Undo last commit (before pushing)
```bash
git reset --soft HEAD~1
```
💡 Keeps your changes, removes the commit

### Discard all local changes
```bash
git restore .
```
⚠️ **WARNING**: Deletes all uncommitted changes

---

## ✅ Quick Reference

### Tomek's Daily Commands
```bash
git checkout source-of-truth
git pull origin source-of-truth
git switch -c feature/name
# ... work ...
git add -A
git commit -m "message"
git push origin feature/name
git checkout source-of-truth
git merge --no-ff feature/name
git push origin source-of-truth
git branch -D feature/name
git push origin --delete feature/name
```

### Manu's Daily Commands
```bash
git checkout source-of-truth
git pull origin source-of-truth
git switch -c feature/name
# ... work ...
git add -A
git commit -m "message"
git push origin feature/name
# Tell Tomek & wait
```

---

## 📝 Commit Message Prefixes

- `add:` - New feature or file
- `fix:` - Bug fix
- `update:` - Modify existing feature
- `remove:` - Delete feature or file
- `merge:` - Merge branches
- `release:` - Production deployment

**Examples:**
- `add: contact form validation`
- `fix: modal not closing on mobile`
- `update: gallery image sizes`
- `remove: old price calculator`
