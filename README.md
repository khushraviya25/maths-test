# 📐 Maths Quiz - Deployed Version

A complete quiz application with permanent database storage!

## 🎯 Features

- ✅ 30-second timer per question
- ✅ 10 questions from Ganita Prakash (Std 8, Chapter 1: Square & Cube)
- ✅ Student name entry
- ✅ Score display with statistics
- ✅ Permanent database storage (SQLite)
- ✅ Teacher login (password: reshma1234)
- ✅ Full leaderboard for teachers

## 🚀 Quick Start (Local)

### 1. Install Node.js
Make sure you have Node.js installed. Download from: https://nodejs.org/

### 2. Install Dependencies
Open terminal/command prompt in this folder and run:

```bash
npm install
```

### 3. Start the Server
```bash
npm start
```

### 4. Open in Browser
Go to: http://localhost:3000

---

## 🌐 Deploy to Free Server (Railway)

Railway offers **free hosting** with a database!

### Step 1: Create GitHub Repository
1. Create a new repository on GitHub
2. Upload these files to the repository:
   - `server.js`
   - `package.json`
   - `public/index.html`

### Step 2: Deploy on Railway
1. Go to https://railway.app
2. Login with GitHub
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository
5. Railway will auto-detect Node.js and deploy!

### Step 3: Your Site is Live!
- Railway will give you a URL like: `https://your-app.up.railway.app`
- Share this URL with students!

---

## 🌐 Deploy to Free Server (Render)

Another free option!

### Step 1: Create GitHub Repository
Upload the files to GitHub.

### Step 2: Deploy on Render
1. Go to https://render.com
2. Login with GitHub
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Click "Create Web Service"

### Step 3: Your Site is Live!
Get your URL from the Render dashboard.

---

## 🌐 Deploy to Free Server (Vercel)

### Step 1: Create vercel.json
Create a file named `vercel.json` with this content:

```json
{
  "builds": [{ "src": "server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "server.js" }]
}
```

### Step 2: Deploy
1. Go to https://vercel.com
2. Login with GitHub
3. Import your repository
4. Deploy!

---

## 📊 Database

The app uses **SQLite** database which stores:
- Student name
- Score
- Time taken
- Date of quiz

All data persists even after server restarts!

---

## 🔐 Teacher Access

- Click the **👑 Teacher** button
- Enter password: **reshma1234**
- View all student results and leaderboard

---

## 📁 Project Structure

```
├── server.js          # Node.js backend server
├── package.json       # Dependencies and scripts
├── public/           # Frontend files
│   └── index.html    # Quiz application
├── quiz_database.db  # SQLite database (created automatically)
└── README.md         # This file
```

---

## ❓ Troubleshooting

### "npm install" fails?
- Make sure Node.js is installed
- Try: `npm cache clean --force`
- Then: `npm install`

### Database error?
- Delete `quiz_database.db` if it exists
- Restart the server - it will create a new one

### Port already in use?
- Change PORT in `package.json` scripts: `"start": "PORT=8080 node server.js"`

---

## 💡 Customization

### Change Teacher Password
In `server.js`, find and change:
```javascript
// (The password is checked in index.html frontend)
```
And in `public/index.html`, find `HOST_PASS` and change it.

### Add More Questions
In `public/index.html`, find `allQuestions` array and add more questions:

```javascript
const allQuestions = [
    // existing questions...
    { question: "Your new question?", options: ["A", "B", "C", "D"], answer: 0 }
];
```

---

**Made with ❤️ for education**