/* ================================================================
   CTEC 471 course site - scripts/students.js
   THE LIST OF STUDENT PROJECTS. This is the only file to edit when a
   student is added.

   HOW TO ADD A STUDENT
     1. Copy one whole block, from its { to its },
     2. Paste it just above the line marked  END OF LIST
     3. Change the text between the quotes. Keep the quotes and commas.
     4. Save, open students.html and check the new card.

   THE SIX LINES OF A BLOCK
     name         as the student wants it shown in public
     project      the title of their site
     description  what the site is
     learned      what they learned by building it
     used         a list, in [ ], of what they built it with
     url          where the site is. One of:
                    "https://theirname.github.io"         their own host
                    "students/their-folder/index.html"    a folder in this site
                    ""                                    no link yet

   The two blocks below are EXAMPLES (example: true puts a label on the
   card). Delete them when the first real project is added. Do not put
   example: true in a real block.
   ================================================================ */

const students = [
  {
    example: true,
    name: "Example Student",
    project: "Resume Site",
    description: "A one-page resume with sections for education, experience and skills, and a contact form at the bottom.",
    learned: "How to lay a page out with a grid, how to make a form answer on the page, and why file names must match exactly once a site is online.",
    used: ["HTML5 sections", "CSS grid", "Print layout", "Form", "JavaScript"],
    url: "students/example-student/index.html"
  },
  {
    example: true,
    name: "Another Example",
    project: "Robotics Club Site",
    description: "Three pages for a student club: what the club does, a table of meeting dates, and a gallery of project photos.",
    learned: "Tables with a caption and headers, an image gallery that wraps on a phone, and fragment links for jumping inside a long page.",
    used: ["Tables", "Image gallery", "Fragment links", "Audio and video"],
    url: ""
  },
  /* END OF LIST - paste new blocks above this line */
];
