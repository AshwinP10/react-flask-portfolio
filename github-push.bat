@echo off
echo ========================================
echo   Pushing to GitHub: react-flask-portfolio
echo ========================================
echo.

echo Step 1: Removing old remote (if exists)...
git remote remove origin 2>nul

echo Step 2: Adding GitHub remote...
git remote add origin https://github.com/ashwinprakash/react-flask-portfolio.git

echo Step 3: Pushing to GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Push failed. Make sure you:
    echo 1. Created the repository on GitHub
    echo 2. Are logged into GitHub
    echo 3. Have the correct repository name
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Successfully pushed to GitHub! 🎉
echo ========================================
echo.
echo Repository URL: https://github.com/ashwinprakash/react-flask-portfolio
echo.
echo Next step: Deploy from GitHub to Heroku
pause
