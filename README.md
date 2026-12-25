# Jishnu Girish — Portfolio

Standalone static rebuild of the Wix portfolio, ready for GitHub Pages with no build step and all images/resume hosted locally.

## Structure

- `index.html` — Home hero, resume link, and social links
- `projects.html` — Responsive gallery of all 12 projects
- `project.html?id=<slug>` — Project detail slideshow with keyboard navigation and prev/next links
- `contact.html` — Direct contact details, one-click email copy, resume, and social links
- `css/styles.css` — Shared responsive styles
- `js/projects.js` — Site configuration and all project entries
- `js/main.js` — Gallery, filter pills, slideshow, lightbox, and copy-email logic
- `assets/images/` — Local copies of all portfolio artwork and screenshots
- `assets/docs/Jishnu_Girish_Resume.pdf` — Local copy of resume PDF

## Hosting on GitHub Pages

1. Create a new GitHub repository (e.g., `portfolio` or `<username>.github.io`).
2. Copy the contents of this `portfolio/` folder into the repository root, commit, and push to `main`.
3. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` / `/ (root)`, and save.
4. Your site will be live at `https://<username>.github.io/<repo>/` (or `https://<username>.github.io/` if named `<username>.github.io`).

## Customization

- Edit `js/projects.js` to add/update projects, links, or contact info.
- Replace `assets/docs/Jishnu_Girish_Resume.pdf` whenever you update your resume.
