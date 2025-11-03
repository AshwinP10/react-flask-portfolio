@echo off
echo ========================================
echo   Heroku Deployment Script
echo   EE461L HW4 & HW5 - React + Flask App
echo ========================================
echo.

echo Step 1: Login to Heroku...
heroku login
if %errorlevel% neq 0 (
    echo ERROR: Heroku login failed. Please install Heroku CLI first.
    echo Download from: https://devcenter.heroku.com/articles/heroku-cli
    pause
    exit /b 1
)

echo.
echo Step 2: What is your Heroku app name?
set /p APP_NAME="Enter your Heroku app name: "

echo.
echo Step 3: Adding Heroku remote...
heroku git:remote -a %APP_NAME%
if %errorlevel% neq 0 (
    echo ERROR: Failed to add Heroku remote. Check your app name.
    pause
    exit /b 1
)

echo.
echo Step 4: Setting up buildpacks...
heroku buildpacks:clear
heroku buildpacks:add --index 1 heroku/nodejs
heroku buildpacks:add --index 2 heroku/python

echo.
echo Step 5: Deploying to Heroku...
git push heroku master
if %errorlevel% neq 0 (
    echo ERROR: Deployment failed. Check the logs above.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Deployment Complete! 🎉
echo ========================================
echo.
echo Opening your app...
heroku open -a %APP_NAME%

echo.
echo Your app should now be live at:
heroku info -a %APP_NAME% | findstr "Web URL"

pause
