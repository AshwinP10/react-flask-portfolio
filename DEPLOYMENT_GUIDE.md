# 🚀 Complete Heroku Deployment Guide

## Step-by-Step Heroku Deployment Walkthrough

### Prerequisites ✅
- [x] Heroku account (free with GitHub Student Pack)
- [x] Git installed
- [x] Heroku CLI installed
- [x] Node.js 18.x installed
- [x] Python 3.8+ installed

### 1. Install Heroku CLI

**Windows:**
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use chocolatey:
choco install heroku-cli
```

**Mac:**
```bash
brew tap heroku/brew && brew install heroku
```

**Linux:**
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

### 2. Login to Heroku

```bash
heroku login
```

This will open a browser window for authentication.

### 3. Initialize Git Repository (if not already done)

```bash
cd c:\Users\ashwi\OneDrive\Desktop\coding_files\swlab\frontendhw
git init
git add .
git commit -m "Initial commit - Full-stack React + Flask app"
```

### 4. Create Heroku Application

```bash
# Replace 'your-unique-app-name' with something unique
heroku create ashwin-projects-portfolio-hw5

# Or let Heroku generate a random name:
heroku create
```

### 5. Configure Buildpacks

Heroku needs to know how to build both React (Node.js) and Flask (Python):

```bash
# Add Node.js buildpack first (for React build)
heroku buildpacks:add --index 1 heroku/nodejs

# Add Python buildpack second (for Flask)
heroku buildpacks:add --index 2 heroku/python
```

Verify buildpacks:
```bash
heroku buildpacks
```

### 6. Set Environment Variables (Optional)

```bash
# Set any environment variables if needed
heroku config:set NODE_ENV=production
heroku config:set FLASK_ENV=production
```

### 7. Deploy to Heroku

```bash
# Add all files to git
git add .
git commit -m "Ready for Heroku deployment"

# Push to Heroku (this triggers the build)
git push heroku main
```

### 8. Monitor Deployment

```bash
# Watch the build logs
heroku logs --tail

# Check app status
heroku ps
```

### 9. Open Your App

```bash
# Open in browser
heroku open

# Or get the URL
heroku info
```

## Build Process Explanation

### What Happens During Deployment:

1. **Node.js Buildpack:**
   - Detects `package.json` in root
   - Runs `npm install` 
   - Executes `heroku-postbuild` script
   - Builds React app in `reactstuff/build/`

2. **Python Buildpack:**
   - Detects `requirements.txt`
   - Installs Python dependencies
   - Sets up Flask environment

3. **Process Start:**
   - Heroku reads `Procfile`
   - Starts Flask app with Gunicorn
   - Serves React build files as static content

## File Structure for Deployment

```
├── app.py                 # Flask backend (serves React + API)
├── requirements.txt       # Python dependencies
├── Procfile              # Heroku process definition
├── package.json          # Root package.json (build script)
├── .gitignore            # Git ignore file
├── reactstuff/           # React frontend
│   ├── package.json      # React dependencies
│   ├── src/              # React source code
│   ├── public/           # React public files
│   └── build/            # React build output (created during deployment)
└── README.md
```

## Troubleshooting Common Issues

### Issue 1: Build Fails
```bash
# Check build logs
heroku logs --tail

# Common fix: Clear cache and rebuild
heroku plugins:install heroku-repo
heroku repo:purge_cache -a your-app-name
git commit --allow-empty -m "Trigger rebuild"
git push heroku main
```

### Issue 2: App Crashes
```bash
# Check app logs
heroku logs --tail

# Restart app
heroku restart

# Check process status
heroku ps
```

### Issue 3: API Endpoints Not Working
- Verify Flask routes are correct
- Check CORS configuration
- Ensure React proxy is set correctly

### Issue 4: React App Not Loading
- Verify build completed successfully
- Check static file serving in Flask
- Ensure `build/` directory exists

## Testing Your Deployment

### 1. Test Frontend
- Visit your Heroku URL
- Verify React app loads
- Check all UI components work

### 2. Test API Endpoints
Visit these URLs in your browser:
- `https://your-app.herokuapp.com/api/joinProject/1`
- `https://your-app.herokuapp.com/api/leaveProject/1`
- `https://your-app.herokuapp.com/api/checkIn_hardware/1/5`
- `https://your-app.herokuapp.com/api/checkOut_hardware/1/3`

### 3. Test Full Integration
- Join a project (should show alert)
- Check in/out hardware (should show alerts)
- Verify state updates in UI

## Useful Heroku Commands

```bash
# View app info
heroku info

# View logs
heroku logs --tail

# Open app in browser
heroku open

# Restart app
heroku restart

# Run commands on Heroku
heroku run python --version

# Scale dynos
heroku ps:scale web=1

# View environment variables
heroku config

# Delete app (careful!)
heroku apps:destroy your-app-name
```

## Success Criteria ✅

Your deployment is successful when:
- [x] App loads at Heroku URL
- [x] All 4 API endpoints return JSON responses
- [x] Frontend shows alerts when buttons are clicked
- [x] No errors in Heroku logs
- [x] All HW5 requirements met

## Submission

For HW5, submit your **live Heroku deployment URL** on Canvas:
```
https://your-app-name.herokuapp.com
```

## Cost Information

- **Free Tier:** 550-1000 free dyno hours per month
- **Student Pack:** Additional credits available
- **Sleep Mode:** Apps sleep after 30 minutes of inactivity
- **Wake Time:** ~10-30 seconds to wake up

Your app should run completely free with the student pack! 🎉
