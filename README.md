# Personal Portfolio

موقع أعمال شخصي ثنائي اللغة يعرض أعمال التصميم، مع قسم مخصص للبرمجة والمهارات التقنية.

## Features

- Arabic and English toggle
- Light and dark theme
- Filterable gallery for design work
- Programming section with skills, highlights, and project cards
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

### 1. Programming section

Edit [profile-data.js](./profile-data.js) and update:

- `githubUrl`
- `githubLabel`
- `heroSkills`
- `technicalSkills`
- `programmingHighlights`
- `programmingProjects`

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
