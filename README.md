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
to `index.html`, is `card.txt`. Students download the blank one from this
repository (the steps for students are in the next section). It has two
parts: a yes-or-no line (may the project be listed here?) and a block of six
lines: their name as they want it shown, the title of their site, a
description, what they learned, what they used, and where the site is.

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

## Add your page (steps for students)

These steps used to be on the Student Work page. They are kept here only, so
the public page shows just the projects. Copy them into a Canvas announcement
or assignment when they are needed.

Projects are handed in on Canvas, not on this site. Being listed on the
Student Work page is optional: you say yes or no in a small file named
`card.txt` that travels with your project.

1. Download [card.txt](https://bofanh.github.io/ctec471_26FA/card.txt) and
   open it in your editor.
2. Part 1: write yes or no. May your project be listed on the Student Work
   page?
3. Part 2, only if you wrote yes: fill in the six lines shown below. Write
   your name the way you want it to appear in public.
4. Save `card.txt` inside your project folder, next to `index.html`.
5. Zip the project folder and submit the zip file to the course project
   assignment on Canvas.

```
{
  name: "Your Name",
  project: "The title of your site",
  description: "One or two sentences: what is the site, and who is it for?",
  learned: "One or two sentences: what did you learn by building it?",
  used: ["HTML5 sections", "CSS grid", "Form", "JavaScript"],
  url: ""
},
```

Leave `url` as `""` if your site is only in the zip file; it is then placed
inside this site. If you published the site yourself, as shown in class, put
its address there, for example `"https://yourname.github.io"`.

Your card appears after the instructor adds it to the list. Everything on the
Student Work page is public. Leave out anything you would not put on a poster
in the hallway.

## Before a student is listed

This site is public: anyone can read it. Add only students whose `card.txt`
says yes, use the name they choose, and leave out contact details. The instructor's
office, office hours and e-mail on the home page come from the syllabus;
remove them from `index.html` if they should not be public.
