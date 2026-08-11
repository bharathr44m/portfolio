# BHARATHRAAM M - Professional Portfolio

This is a premium, professional portfolio website built with React and Vite. It is designed to be highly responsive, accessible, and easily deployable to GitHub Pages.

## Tech Stack
- **Framework:** React + Vite
- **Styling:** Vanilla CSS (CSS Modules / Global CSS)
- **Icons:** `lucide-react`
- **Deployment:** GitHub Pages (Static)

## Getting Started Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## Editing Content
All your personal data, projects, skills, and experience are stored in a single structured file for easy updating.
Edit the file at:
`src/data/content.js`

## Adding Your Resume
Place your resume PDF in the `public/assets` folder. 
Rename it to `resume.pdf` so the download button works automatically.
*(Create the `public/assets` folder if it doesn't exist)*

## Deploying to GitHub Pages

1. **Update `vite.config.js` (Optional)**
   If you are deploying to a repository link (e.g., `https://bharathraam.github.io/portfolio/`), change the `base` in `vite.config.js` from `'./'` to `'/portfolio/'`.

2. **Build for Production**
   ```bash
   npm run build
   ```
   This will generate a `dist` folder.

3. **Deploy via GitHub Actions**
   The easiest way to deploy is to push this code to a GitHub repository, go to **Settings > Pages**, and select **GitHub Actions** as the source. 
   Alternatively, you can use the `gh-pages` npm package to deploy the `dist` folder manually.

## Quality and Performance
- No heavy animation libraries used; relies on custom `IntersectionObserver` hooks and CSS animations for blazing-fast performance.
- Accessible ARIA labels and semantic HTML used throughout.
- Fully responsive across mobile, tablet, and desktop viewports.
