# GitHub Deployment Instructions

## Step 1: Install Git
1. Download Git from https://git-scm.com/download/win
2. Install with default settings
3. Restart your terminal/PowerShell

## Step 2: Configure Git (First time only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Create GitHub Repository
1. Go to https://github.com
2. Click "New repository"
3. Name it: `portfolio` or `sunil-k-portfolio`
4. Make it **Public** (required for free GitHub Pages)
5. Don't initialize with README (we already have files)
6. Click "Create repository"

## Step 4: Connect and Deploy
Run these commands in the portfolio folder:

```bash
# Initialize git repository
git init

# Add all files
git add .

# First commit
git commit -m "Initial portfolio commit"

# Connect to GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/sunil762/portfolio.git

# Push to GitHub
git push -u origin main
```

## Step 5: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" section
4. Source: "Deploy from a branch"
5. Branch: "main" 
6. Folder: "/ (root)"
7. Click "Save"

Your portfolio will be live at: `https://YOUR_USERNAME.github.io/portfolio/`

## Step 6: Update Portfolio
When you make changes:
```bash
git add .
git commit -m "Update portfolio"
git push
```

## Troubleshooting
- If you get authentication errors, use GitHub CLI or Personal Access Token
- Make sure repository is public for free GitHub Pages
- Check GitHub Pages settings if site doesn't load
