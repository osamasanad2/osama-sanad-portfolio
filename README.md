# Osama Saleh Sanad — Portfolio

A bilingual English/Arabic portfolio presenting Osama Saleh Sanad's software development work, computer science education, Sanad Academy, interest in AI and cybersecurity, and engineering-design background.

## Features

- Light and dark theme
- English and Arabic content with a persistent language selector and automatic RTL layout
- Animated network-and-galaxy background with rotating code snippets along the lower edges; hovering over a snippet reveals its binary form
- Interactive profile portrait with a cyan-blue halo and a clickable name with a white glow
- Hover and click feedback for navigation, section headings, project cards, and contact actions
- Motion effects respect the user's reduced-motion preference
- Software development, AI and cybersecurity interest, education, and project sections
- Skill categories labeled by experience level
- A Sanad Academy section and project entry for an Arabic-first programming-learning platform, including its bilingual teaching approach and planned technology learning paths
- Filterable gallery for engineering and visual design work
- Data generator for gallery items using Python

## Run Locally

1. Generate the gallery data file:

```bash
python3 generate_data.py
```

2. Start a local server:

```bash
python3 -m http.server 8000
```

3. Open:

```text
http://localhost:8000
```

## Update Your Content

### 1. Profile, skills, projects, and interests

Edit [profile-data.js](./profile-data.js) to update:

- `githubUrl`
- `githubLabel`
- `heroSkills`
- `skillCategories`
- `learningGoals`
- `programmingHighlights`
- `experience`
- `interests`
- `programmingProjects`

Visible profile copy is translated in the `translations` object in [script.js](./script.js). When adding or changing text in `profile-data.js`, add its Arabic equivalent to `translations.ar.content` so it appears in both languages.

The downloadable CV is generated from [cv.html](./cv.html); update it and export it as `cv.Osama Sanadpdf.pdf` to keep the website download current.

### 2. Gallery items

Add your files inside these folders:

- `decor`
- `facad`
- `graphic`
- `plan`
- `uiux`
- `villa`

Then regenerate the data file:

```bash
python3 generate_data.py
```

## Upload To GitHub

If this is your first upload:

```bash
git init -b main
git add .
git commit -m "Initial portfolio site"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

If the repository already exists locally, just run:

```bash
git add .
git commit -m "Update portfolio"
git push
```

## Publish With GitHub Pages

1. Push the project to GitHub.
2. Open your repository on GitHub.
3. Go to `Settings` -> `Pages`.
4. Under `Build and deployment`, choose:
   `Deploy from a branch`
5. Select:
   `main` branch and `/ (root)` folder
6. Save.

Your site will be published on a URL like:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/
```

## Important Note

GitHub Pages will not run `generate_data.py` for you.
Whenever you add or remove gallery files, run:

```bash
python3 generate_data.py
```

Then commit the updated `data.js`.
