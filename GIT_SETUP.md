# Git Repository Setup - Vandy Dance Company

## ✅ Repository Initialized

Your Vandy Dance Company project is now version controlled with Git!

### 📊 Repository Status

- **Status**: ✅ Production Ready
- **Branch**: main
- **Commits**: 3
- **Last Commit**: Improved .gitignore configuration
- **Working Tree**: Clean (no uncommitted changes)

### 📝 Commit History

```
16ed91f - chore: Improve .gitignore configuration
3458bc4 - docs: Update README with comprehensive project documentation
057c8f3 - Initial commit: Vandy Dance website with all 10 enhancements
```

### 🔧 Repository Location

```bash
/Users/mikewilley/vandy-dance/.git
```

## 🚀 How to Use Git

### Basic Commands

```bash
# Check status
git status

# View commit history
git log
git log --oneline
git log --graph --oneline --all

# Make changes and commit
git add <file>
git commit -m "Your commit message"

# View differences
git diff
git diff --staged
```

### Viewing Changes

```bash
# See what changed in last commit
git show HEAD

# Compare two commits
git diff <commit1> <commit2>

# See file history
git log -- <filename>
```

## 📤 Adding Remote Repository

To sync with a GitHub/GitLab/Gitea repository:

```bash
# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/vandy-dance.git

# Verify remote added
git remote -v

# Push to remote
git branch -M main
git push -u origin main
```

## 💾 Creating Branches

For feature development:

```bash
# Create and switch to new branch
git checkout -b feature/my-feature

# Make your changes
git add .
git commit -m "feat: Add my feature"

# Switch back to main
git checkout main

# Merge feature
git merge feature/my-feature

# Delete branch
git branch -d feature/my-feature
```

## 📋 Commit Message Conventions

Follow these patterns for clear commit history:

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Format code (no logic change)
refactor: Restructure code
perf: Improve performance
chore: Update dependencies/config
test: Add tests
```

## 🔄 Workflow Example

```bash
# 1. Check status
git status

# 2. Create feature branch
git checkout -b feature/add-events

# 3. Make changes
# ... edit files ...

# 4. Stage changes
git add src/app/events/page.tsx

# 5. Commit
git commit -m "feat: Add events page with countdown timers"

# 6. Switch back to main
git checkout main

# 7. Merge feature
git merge feature/add-events

# 8. Push to remote (if configured)
git push origin main
```

## 🛠️ .gitignore Configuration

The following are already configured to be ignored:

- `node_modules/` - Dependencies
- `.next/` - Build output
- `.env` files - Environment variables
- `.DS_Store` - macOS files
- `npm-debug.log` - Debug logs
- `.idea/`, `.vscode/` - IDE files
- `.vercel/` - Vercel deployment config

## 📂 Files Currently Tracked

### Application Code
- `src/app/**` - All pages (14 files)
- `src/components/**` - All components (10 files)
- `src/data/studio.ts` - Data file

### Configuration
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `next.config.ts` - Next.js config
- `tailwind.config.ts` - Tailwind config
- `postcss.config.js` - PostCSS config

### Public Assets
- `public/hero.jpg` - Hero image
- `public/emblem.svg` - Emblem
- `public/instructors/` - Instructor photos

### Documentation
- `README.md` - Project guide
- `ENHANCEMENTS_SUMMARY.md` - Feature docs
- `.gitignore` - Git ignore rules

## 🔐 Best Practices

1. **Commit Frequently**: Small, focused commits
2. **Write Clear Messages**: Use descriptive commit messages
3. **Pull Before Push**: Always pull latest changes first
4. **Use Branches**: Create branches for features/fixes
5. **Review Changes**: Check diff before committing
6. **Keep History Clean**: Use interactive rebase if needed

## 🔍 Checking Git Configuration

```bash
# View current config
git config --list

# Set user name (if needed)
git config --global user.name "Your Name"

# Set user email (if needed)
git config --global user.email "your@email.com"
```

## �� Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git)
- [Pro Git Book](https://git-scm.com/book/en/v2)

## 🆘 Common Issues

### "The specified key does not exist" (SSH)
- Generate SSH key: `ssh-keygen -t ed25519 -C "your@email.com"`
- Add to GitHub: Settings → SSH and GPG keys

### "fatal: not a git repository"
- Initialize: `git init`
- Or clone: `git clone <url>`

### "Detached HEAD state"
- Switch to branch: `git checkout main`
- Or create new branch: `git checkout -b my-branch`

---

**Repository Initialized**: January 14, 2026
**Status**: ✅ Ready for collaboration
**Next Step**: Add remote URL and start tracking changes!
