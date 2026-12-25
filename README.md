# Jishnu Girish — Portfolio

Standalone static rebuild of the Wix portfolio, ready for GitHub Pages with no build step and all images/resume hosted locally.

## Structure

- `index.html` — Home hero, resume link, and social links
- `projects.html` — Responsive gallery of all 12 projects
- `project.html?id=<slug>` — Project detail slideshow with keyboard navigation and prev/next links
- `contact.html` — Contact form (`mailto:` fallback by default, optional Formspree support) and one-click email copy
- `css/styles.css` — Shared responsive styles
- `js/projects.js` — Site configuration and all project entries
- `js/main.js` — Gallery, slideshow, and contact form logic
- `assets/images/` — Local copies of all portfolio artwork and screenshots
- `assets/docs/Jishnu_Girish_Resume.pdf` — Local copy of resume PDF

## Hosting on GitHub Pages

1. Create a new GitHub repository (e.g., `portfolio` or `<username>.github.io`).
2. Copy the contents of this `portfolio/` folder into the repository root, commit, and push to `main`.
3. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` / `/ (root)`, and save.
4. Your site will be live at `https://<username>.github.io/<repo>/` (or `https://<username>.github.io/` if named `<username>.github.io`).

## Customization

- Edit `js/projects.js` to add/update projects, links, or contact info.
- To make the contact form send emails directly without opening a mail app, create a free [Formspree](https://formspree.io/) form and paste the endpoint URL into `SITE_CONFIG.formEndpoint` in `js/projects.js`.
- Replace `assets/docs/Jishnu_Girish_Resume.pdf` whenever you update your resume.
