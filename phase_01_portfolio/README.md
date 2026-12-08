# My Portfolio

Live Website: [View My Portfolio](https://charansaiyalla.github.io/Full_Stack_Journey_projects/phase_01_portfolio/)

---

# Personal Portfolio Website — Phase 1 Project

A clean, responsive personal portfolio website for **Yalla Charan Sai**, built as a Phase 1 Full Stack Development practical project using only **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Technologies Used

- **HTML5**: Semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`), accessible attributes, and form inputs.
- **CSS3**: CSS variables, Flexbox, CSS Grid, box model, simple transitions, and mobile-first media queries.
- **Vanilla JavaScript**: DOM selection, event listeners, mobile navigation toggle, and client-side contact form validation.

## Features

- Responsive navigation bar with mobile menu toggle.
- Hero, About, Education, Technical Skills, Projects, Experience, Achievements & Certifications, Contact, and Footer sections.
- Responsive layouts for mobile, tablet, laptop, and desktop screens.
- Contact form with HTML and JavaScript validation that opens the user's default email client using `mailto:`.

## Folder Structure

```text
phase_01_portfolio/
├── css/
│   └── style.css
├── images/
│   └── avatar.svg
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Running Locally

Because this is a static website, you can open it directly or serve it locally:

1. Open `phase_01_portfolio/index.html` directly in a web browser, **or**
2. Run a simple local static server from inside `phase_01_portfolio/`:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

## Placeholders to Replace Later

Update the following placeholder links in `index.html` once you have live URLs:
- Project GitHub repository links for **Dheerah Prahari**, **Mini Redis**, **CodeRefine**, and **Eventra**.
- Social/coding profile links for **LinkedIn**, **LeetCode**, **Codeforces**, and **CodeChef**.

## Deploying to GitHub Pages

1. Commit and push your changes to your GitHub repository (`Full_Stack_Journey_projects`).
2. Open the repository on GitHub and go to **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** (or deploy from the root/folder containing `index.html` if using a branch or GitHub Actions workflow).
4. Note: Because `index.html` is inside `phase_01_portfolio/`, either publish from a `gh-pages` branch containing the contents of `phase_01_portfolio/`, or use a GitHub Actions workflow to deploy the `phase_01_portfolio/` directory to GitHub Pages.
