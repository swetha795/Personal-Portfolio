# Swetha — Personal Portfolio Website

A clean, responsive, and fully editable personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Swetha** (B.Tech Artificial Intelligence and Data Science, VSB Engineering College, Salem, Tamil Nadu, India).

---

## 1. Project Overview

This portfolio showcases education, technical skills, projects, certifications, internships, experience, achievements, workshops, research, coding profiles, resume download, and contact information. Every section is driven by a centralized JavaScript data file (`content.js`) and includes an optional **Edit Portfolio** dashboard inside the browser so content can be updated without rewriting HTML.

---

## 2. Technologies Used

- **HTML5**: Semantic structure (`header`, `main`, `section`, `article`, `footer`) and accessible labels.
- **CSS3**: CSS Custom Properties (variables), Flexbox, CSS Grid, and responsive breakpoints (`360px`, `768px`, `1280px+`).
- **Vanilla JavaScript (ES6+)**: Dynamic section rendering, form validation, media preview modal, `localStorage` persistence, JSON export/import, and `content.js` export.

---

## 3. Folder Structure

```text
portfolio/
│
├── index.html          # Main HTML entry point and Editor modal shell
├── style.css           # Navy Blue, Gold, and Cream theme + responsive layout
├── content.js          # Centralized editable portfolio data
├── script.js           # Rendering engine, contact validation, and browser editor
├── README.md           # Beginner-friendly guide
│
├── images/
│   ├── profile.jpg     # Your profile photograph (replace with your own photo)
│   └── projects/       # Project screenshots
│
├── certificates/       # Optional local certificate images or PDFs
│
├── resume/
│   └── resume.pdf      # Your downloadable resume PDF (replace with your own PDF)
│
└── assets/
    └── icons/          # Website favicon
```

---

## 4. How to Open the Project in VS Code

1. Download or clone the project folder onto your computer.
2. Open **Visual Studio Code**.
3. Click **File → Open Folder...** and select the project folder.
4. You will see `index.html`, `style.css`, `content.js`, `script.js`, and the media folders in the Explorer sidebar.

---

## 5. How to Run Using Live Server

1. In VS Code, open the **Extensions** panel (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **Live Server** (by Ritwick Dey) and click **Install**.
3. Right-click `index.html` in the VS Code Explorer and select **Open with Live Server**.
4. Your default browser will open the portfolio (usually at `http://127.0.0.1:5500/index.html`).

---

## 6. How to Change Personal Information

Open `content.js` in VS Code and find the `hero` and `about` objects:

```javascript
hero: {
  name: "Swetha",
  title: "Aspiring Software Developer | AI & Data Science Student",
  degree: "B.Tech Artificial Intelligence and Data Science",
  college: "VSB Engineering College",
  location: "Salem, Tamil Nadu, India",
  intro: "Your introduction paragraph here..."
}
```

Edit any text inside quotes, save the file (`Ctrl+S`), and refresh the browser.

---

## 7. How to Replace the Profile Photograph

1. Prepare a clear square or portrait photo of yourself (JPG or PNG saved as `profile.jpg`).
2. Copy your photo into the `images/` folder and name it **`profile.jpg`**, replacing the existing placeholder file (`images/profile.jpg`).
3. To update the image description for screen readers, change `photoAlt` inside `content.js`.
4. Alternatively, you can test a photo in the browser using **Edit Portfolio → Hero & Profile Photo → Or Upload Photo in Browser**.

---

## 8. How to Add, Edit, and Delete Skills

Open `content.js` and edit `skillCategories`:

```javascript
skillCategories: [
  {
    id: "cat-lang",
    name: "Programming Languages",
    skills: ["Python", "Java", "SQL"]
  }
]
```

- **Add a skill**: Add a new string inside the `skills` array, e.g. `["Python", "Java", "SQL", "C++"]`.
- **Add a category**: Add another `{ id: "cat-new", name: "Category Name", skills: ["Skill 1"] }` object.
- **Move, edit, or delete skills visually**: Open **Edit Portfolio → Technical Skills** in the browser.

---

## 9. How to Add Unlimited Projects

1. Place your project screenshot inside `images/projects/` (for example `images/projects/my-app.jpg`).
2. In `content.js`, copy an object inside the `projects: [...]` array and paste a new one with a unique `id`:

```javascript
{
  id: "proj-3",
  title: "My New Project",
  description: "Clear summary of what the project does.",
  features: ["Feature 1", "Feature 2"],
  technologies: ["Python", "PostgreSQL"],
  image: "images/projects/my-app.jpg",
  imageAlt: "Screenshot of My New Project",
  githubUrl: "https://github.com/your-username/repo",
  liveUrl: "",
  featured: false
}
```

You can also click **Edit Portfolio → Projects → Add New Project** to add and reorder projects visually.

---

## 10. How to Add Certifications

In `content.js`, add entries to the `certifications` array:

```javascript
{
  id: "cert-5",
  name: "Certificate Title",
  organization: "Issuing Organization",
  date: "Month Year",
  credentialUrl: "https://verification-link.example",
  fileUrl: "certificates/my-certificate.pdf",
  fileName: ""
}
```

Leave `credentialUrl` or `fileUrl` as `""` if you do not want a button shown for it yet.

---

## 11. How to Add Education Details

Edit the `education` array in `content.js` (or use **Edit Portfolio → Education → Add New Education**) to add schools, colleges, course names, academic years, descriptions, and academic achievements.

---

## 12. How to Add Internships

In `content.js`, add objects to `internships.items` (or use **Edit Portfolio → Internships → Add New Entry**):

```javascript
internships: {
  emptyMessage: "No internships added yet. Check back for future updates.",
  items: [
    {
      id: "int-1",
      title: "Software Developer Intern",
      organization: "Company Name",
      duration: "8 Weeks",
      startDate: "May 2026",
      endDate: "July 2026",
      description: "Summary of work...",
      responsibilities: ["Built REST endpoints", "Wrote unit tests"],
      technologies: ["Python", "SQL"],
      link: ""
    }
  ]
}
```

---

## 13. How to Add Achievements

Use **Edit Portfolio → Achievements → Add New Entry** or add objects inside `achievements.items` in `content.js` with `title`, `date`, `description`, `image`, and `link`.

---

## 14. How to Create New Sections

You can add unlimited custom sections without touching HTML:

1. Click **Edit Portfolio** in the top navigation bar.
2. Go to **Sections & Custom**.
3. Under **Create New Custom Section**, enter a heading (e.g., `Volunteering` or `Open Source`), choose **Card Grid** or **Text Paragraphs**, and click **Add Custom Section**.
4. Add items to your new section, reorder it with **Up / Down**, or hide/show any existing section using its checkbox.

---

## 15. How to Change Colours

**Option A — In VS Code (`style.css` or `content.js`):**
Update the `theme` object in `content.js`:

```javascript
theme: {
  navy: "#14213D",
  gold: "#D4A017",
  softGold: "#E8C76A",
  cream: "#F8F4E9",
  card: "#FFFFFF",
  text: "#14213D"
}
```

**Option B — In the Browser:**
Click **Edit Portfolio → Theme Colors**, pick new colors live, and click **Save Theme Colors**.

---

## 16. How to Replace the Resume

1. Export your official resume as a PDF file.
2. Save it inside the `resume/` folder as **`resume.pdf`** (overwriting the placeholder at `resume/resume.pdf`).
3. Every **Download Resume** button on the website will now download your updated PDF.

---

## 17. How to Use the Browser Editing Dashboard

1. Click **Edit Portfolio** in the top-right corner of the page.
2. Choose any category in the left sidebar (Hero, About Me, Education, Skills, Projects, Certifications, Internships, Experience, Achievements, Workshops, Research, Coding Profiles, Resume, Contact & Footer, Sections & Custom, Theme Colors).
3. Use **Add New**, **Edit**, **Delete**, **Up / Down**, **Save Changes**, and **Cancel** to manage entries.
4. Changes are saved immediately to your browser's **`localStorage`** so you can preview them right away.

> **Important Note about `localStorage`:** Edits made in the browser dashboard are stored only in your current browser on your current device. They do **not** automatically sync to other devices or update a published GitHub Pages site. Follow Step 18 and Step 21 below to make changes permanent.

---

## 18. How to Export and Import Portfolio Data

- **Export JSON**: Inside **Edit Portfolio**, click **Export JSON** to download a backup (`swetha-portfolio-data.json`).
- **Import JSON**: Click **Import JSON** and select any previously exported `.json` file to restore your edits.
- **Download `content.js`**: Click **Download content.js** inside the Editor header to generate a complete updated `content.js` file ready to replace the one in your project folder.
- **Reset to Default Data**: Go to **Edit Portfolio → Overview & Export → Reset to Default Data** to clear browser `localStorage` and return to `content.js`.

---

## 19. How to Upload the Project to GitHub

1. Create a free account at [github.com](https://github.com) if you don't already have one.
2. Click **+ → New repository**, name it (for example `swetha-portfolio` or `your-username.github.io`), choose **Public**, and click **Create repository**.
3. Open the VS Code terminal (`Ctrl + ~`) inside your project folder and run:

```bash
git init
git add .
git commit -m "Initial portfolio upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

---

## 20. How to Publish Using GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the Pages settings screen—GitHub will display your live public portfolio URL!

---

## 21. How to Update the Live Website After Making Changes

1. If you edited in the browser dashboard, click **Edit Portfolio → Download content.js** and replace `content.js` in your VS Code project folder. (Or edit `content.js`, `style.css`, `images/profile.jpg`, or `resume/resume.pdf` directly in VS Code.)
2. Test your changes locally with Live Server.
3. Push the updated files to GitHub:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages will automatically rebuild and update your live website within a minute or two.
