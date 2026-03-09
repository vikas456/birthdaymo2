# 🎂 Birthday Card — Mo's 28th

A beautiful interactive birthday card website built with React.

---

## 🖼️ Adding Your Photo

1. Place your photo file in the `/public` folder (e.g. `mo-photo.jpg`)
2. Open `src/components/CardInside.js`
3. Find this line near the top:
   ```js
   const PHOTO_SRC = '/your-photo.jpg'; // ← REPLACE THIS WITH YOUR IMAGE PATH
   ```
4. Change it to match your filename:
   ```js
   const PHOTO_SRC = '/mo-photo.jpg';
   ```

---

## 🚀 Running Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deploying to Vercel

### Option A — Vercel CLI (fastest)

1. **Install the Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy** (from the project root)
   ```bash
   vercel
   ```
   - Framework preset: **Create React App**
   - Build command: `npm run build`
   - Output directory: `build`
   
4. For a **production deploy**:
   ```bash
   vercel --prod
   ```

---

### Option B — GitHub + Vercel Dashboard (recommended for easy updates)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/birthday-card.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Vercel auto-detects Create React App — just click **Deploy**

3. **Set a custom domain** (optional)
   - In your Vercel project dashboard, go to **Settings → Domains**
   - Add a domain like `happybirthdaymo.vercel.app` or a custom one you own

4. **Every future update**: just `git push` and Vercel redeploys automatically ✨

---

## 📁 Project Structure

```
birthday-card/
├── public/
│   ├── index.html
│   └── your-photo.jpg      ← add your photo here
├── src/
│   ├── components/
│   │   ├── CardFront.js     Card cover (front)
│   │   ├── CardFront.css
│   │   ├── CardInside.js    Card interior (left + right panels)
│   │   ├── CardInside.css
│   │   ├── Cake.js          Animated 3-tier cake SVG
│   │   ├── Cake.css
│   │   ├── Fireworks.js     Canvas fireworks animation
│   │   ├── Fireworks.css
│   │   ├── FlowerDecor.js   Corner flower decorations
│   │   └── FlowerDecor.css
│   ├── App.js               Card flip logic
│   ├── App.css              Flip animation CSS
│   ├── index.js
│   └── index.css
├── vercel.json
└── package.json
```
