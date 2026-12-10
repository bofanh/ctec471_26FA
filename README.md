# CTEC 471 course site

The public site for CTEC 471 Internet Development (Fall 2026): course
information, the weekly schedule, and a Student Work page with one card per
student project. It is plain HTML, CSS and JavaScript, the same things the
course teaches, so students can read every file.

## What is in this folder

| File or folder | What it is |
|---|---|
| `index.html` | Home: instructor, course description, course information |
| `schedule.html` | Topics and reading by week |
| `students.html` | Student Work: the gallery of cards |
| `card.txt` | The blank card students download, fill in and put in their project folder |
| `scripts/students.js` | **The list of student projects. The only file to edit when a student is added.** |
| `scripts/gallery.js` | Draws the cards from the list |
| `stylesheets/site.css` | One stylesheet for all pages |
| `IMG/` | The course icon |
| `students/` | Student sites that are kept inside this site, one folder each |

## Put the site online with GitHub Pages

1. Sign in at github.com. Open the **+** menu in the upper-right corner and
   click **New repository**.
2. Give it a short name, for example `ctec471`. Leave it **Public**, turn
   **Add README** on, and click **Create repository**.
3. On the repository page open **Add file** and click **Upload files**. Drag
   in the *contents* of this folder (the three `.html` files, `README.md` and
   the four folders), not the folder itself. Click **Commit changes**.
4. Open **Settings**, then **Pages** in the left sidebar. Under **Build and
   deployment** set **Source** to **Deploy from a branch** and choose the
   **main** branch.
5. Wait; publishing can take up to ten minutes. The site is then at
   `https://YOUR-USERNAME.github.io/ctec471/`.

To change the site later, upload the changed file again with the same name,
or open the file on GitHub and click the pencil to edit it there.

## Add a student's project

Students hand the project in on Canvas as one zip file. Inside the zip, next
to `index.html`, is `card.txt`. Students download the blank one from the
Student Work page. It has two parts: a yes-or-no line (may the project be
listed here?) and a block of six lines: their name as they want it shown, the
title of their site, a description, what they learned, what they used, and
where the site is.

For each student whose `card.txt` says yes:

1. Open `scripts/students.js` (on GitHub: click the file, then the pencil).
2. Paste the block from the student's `card.txt` just above the line marked
   `END OF LIST`.
3. Commit the change. The new card appears on the Student Work page.

The `url` line decides where the card's button goes:

- **An address**, for example `"https://theirname.github.io"`: the student
  published the site on their own host. Nothing else to do.
- **Empty (`""`)**: the site is only in the zip file. Upload the student's
  project folder into `students/`, for example `students/ada-lovelace/`, and
  write `url: "students/ada-lovelace/index.html"`. Use lower-case folder names
  with hyphens and no spaces. Leave `card.txt` out of the upload.

When the first real project is in, delete the two example blocks from
`scripts/students.js` and the folder `students/example-student/`.

## Before a student is listed

This site is public: anyone can read it. Add only students whose `card.txt`
says yes, use the name they choose, and leave out contact details. The instructor's
office, office hours and e-mail on the home page come from the syllabus;
remove them from `index.html` if they should not be public.
