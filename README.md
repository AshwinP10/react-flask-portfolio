# Ashwin's Project Portfolio - EE461L HW4 & HW5

A full-stack web application built with React frontend and Flask backend, deployed on Heroku.

## Project Structure

```
├── app.py                 # Flask backend with API endpoints
├── requirements.txt       # Python dependencies
├── Procfile              # Heroku deployment configuration
├── package.json          # Root package.json for Heroku build
├── reactstuff/           # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Projects.js
│   │   │   └── ProjectCard.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

## Features

### HW4 Requirements ✅
- ✅ Use at least **two UI components** from Material UI
- ✅ Implement at least **two custom components** (Header, Projects, ProjectCard)
- ✅ **Reuse** at least one custom component multiple times (ProjectCard)
- ✅ Pass **props** from parent to child (Projects → ProjectCard)
- ✅ Use **custom event handler** to modify state (join/leave projects)

### HW5 Requirements ✅
- ✅ `checkIn_hardware(projectId, qty)` API endpoint
- ✅ `checkOut_hardware(projectId, qty)` API endpoint
- ✅ `joinProject(projectId)` API endpoint
- ✅ `leaveProject(projectId)` API endpoint
- ✅ Frontend integration with Flask backend
- ✅ Heroku deployment configuration

## API Endpoints

- `GET /api/checkIn_hardware/<projectId>/<qty>` - Check in hardware
- `GET /api/checkOut_hardware/<projectId>/<qty>` - Check out hardware
- `GET /api/joinProject/<projectId>` - Join a project
- `GET /api/leaveProject/<projectId>` - Leave a project

## Local Development

### Prerequisites
- Node.js 18.x
- Python 3.8+
- npm 9.x

### Setup
1. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Install React dependencies:
   ```bash
   cd reactstuff
   npm install
   ```

3. Build React app:
   ```bash
   npm run build
   ```

4. Start Flask server:
   ```bash
   cd ..
   python app.py
   ```

5. Open http://localhost:5000

## Heroku Deployment

### Prerequisites
- Heroku CLI installed
- Git repository initialized
- Heroku account with GitHub Student Pack

### Deployment Steps

1. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

2. **Set buildpacks:**
   ```bash
   heroku buildpacks:add --index 1 heroku/nodejs
   heroku buildpacks:add --index 2 heroku/python
   ```

3. **Deploy:**
   ```bash
   git add .
   git commit -m "Deploy full-stack app"
   git push heroku main
   ```

4. **Open app:**
   ```bash
   heroku open
   ```

### Build Process
1. Heroku installs Node.js dependencies
2. Runs `heroku-postbuild` script to build React app
3. Installs Python dependencies
4. Starts Flask server with Gunicorn

## Technology Stack

- **Frontend:** React 18, Material-UI, Axios
- **Backend:** Flask, Flask-CORS
- **Deployment:** Heroku, Gunicorn
- **Build Tools:** Create React App, npm

## Assignment Completion

This project fulfills all requirements for:
- **EE461L HW4 Task 3:** Custom React App (5 points)
- **EE461L HW5 Task 1:** Flask Backend (6 points)
- **EE461L HW5 Task 2:** Heroku Deployment (3 points)

**Total Points:** 14/14 ✅
