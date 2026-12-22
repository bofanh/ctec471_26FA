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
     learned      what they learned by building it, in their own words.
                  Leave it as "" when the student did not write one:
                  the card then leaves that part out.
     used         a list, in [ ], of what they built it with
     url          where the site is. One of:
                    "https://theirname.github.io"         their own host
                    "students/their-folder/index.html"    a folder in this site
                    ""                                    no link yet

   The Fall 2026 projects are listed in order of last name. The line
   example: true puts an EXAMPLE label on a card: do not put it in a
   real block.
   ================================================================ */

const students = [
  {
    name: "Hugo Galvan",
    project: "Resume and Technical Projects",
    description: "Three pages: a resume, a page of technical projects and a contact page with a form.",
    learned: "",
    used: ["Form", "Fragment links"],
    url: "students/hugo-galvan/resume.html"
  },
  {
    name: "David Goldman",
    project: "Resume Page",
    description: "A one-page resume with sections for education, skills, projects and work experience.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Print layout", "Custom font", "Fragment links"],
    url: "students/david-goldman/index.html"
  },
  {
    name: "Kamron Harris",
    project: "Resume and Contact Page",
    description: "A resume page with experience, education, projects, certifications, skills and awards, and a separate contact page with a form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Table", "Form", "Custom font", "Fragment links"],
    url: "students/kamron-harris/Resume2.html"
  },
  {
    name: "Aqib Jalees",
    project: "Resume and Project Portfolio",
    description: "Six pages: a resume, projects, lab work, an internship, leadership and a contact page with a form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Flexbox", "Table", "Form", "JavaScript", "Video", "Custom font"],
    url: "students/aqib-jalees/resume.html"
  },
  {
    name: "Brielle Johnson",
    project: "Resume Page",
    description: "A resume page with an education panel and a skills section.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Flexbox", "JavaScript", "Audio"],
    url: "students/brielle-johnson/Resume.html"
  },
  {
    name: "John T. LaNave",
    project: "Resume and Portfolio",
    description: "Two pages: a resume with education, experience, skills and awards, and a portfolio with a project gallery.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Flexbox", "Form", "JavaScript", "Print layout", "Custom font", "Fragment links"],
    url: "students/john-lanave/resume.html"
  },
  {
    name: "Rini Meqiku",
    project: "Engineering Portfolio",
    description: "A one-page portfolio with sections for technical skills, projects and lab work, experience and education.",
    learned: "",
    used: ["CSS grid", "Flexbox", "Custom font", "Fragment links"],
    url: "students/rini-meqiku/resume-website.html"
  },
  {
    name: "Mohamed Mohamed",
    project: "Engineering Resume",
    description: "A one-page resume with education, engineering projects, work experience, coursework and a contact form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Table", "Form", "Video", "Fragment links"],
    url: "students/mohamed-mohamed/resume.html"
  },
  {
    name: "Rida Mohamed",
    project: "Resume and Portfolio",
    description: "Two pages: a resume with a contact form, and a portfolio of four engineering projects.",
    learned: "",
    used: ["Table", "Form", "JavaScript", "Fragment links"],
    url: "students/rida-mohamed/resume.html"
  },
  {
    name: "Bryan Mondonedo",
    project: "Resume and Projects",
    description: "Two pages: a resume with education, experience and skills, and a projects page covering four circuit projects.",
    learned: "",
    used: ["CSS grid", "Table", "Form", "Custom font", "Fragment links"],
    url: "students/bryan-mondonedo/resume.html"
  },
  {
    name: "Anslem Murray",
    project: "Resume and Portfolio",
    description: "Two pages: a resume with a career objective, experience, education and skills, and a portfolio page for a Raspberry Pi project.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Flexbox", "Table", "Form", "Custom font", "Fragment links"],
    url: "students/anslem-murray/Resume.html"
  },
  {
    name: "Jennah Musallam",
    project: "Portfolio Site",
    description: "Four pages: a home page, projects, professional experience and a contact page with a form.",
    learned: "",
    used: ["CSS grid", "Flexbox", "Table", "Form", "JavaScript", "Custom font"],
    url: "students/jennah-musallam/index.html"
  },
  {
    name: "Haseeb Qamar",
    project: "Engineering Resume Site",
    description: "Three pages: a resume, a projects page and a contact page with a form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Flexbox", "Table", "Form", "Print layout", "Fragment links"],
    url: "students/haseeb-qamar/index.html"
  },
  {
    name: "Johannathan Sarmiento",
    project: "Resume and Contact Page",
    description: "Two pages: a resume with education, experience, skills and coursework, and a contact page with a form.",
    learned: "",
    used: ["CSS grid", "Flexbox", "Table", "Form", "Fragment links"],
    url: "students/johannathan-sarmiento/resume.html"
  },
  {
    name: "Titus Senat",
    project: "Resume and Cover Letter",
    description: "Two pages: a resume with experience, education and skills, and a cover letter page with a contact form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Table", "Form", "JavaScript", "Print layout", "Video", "Custom font"],
    url: "students/titus-senat/finalresume.html"
  },
  {
    name: "Nabrakissa Sylla",
    project: "Resume and Study Abroad Page",
    description: "Two pages: a resume in nine sections, and a page about a summer studying art in Paris.",
    learned: "",
    used: ["CSS grid", "Flexbox", "Table", "Form", "JavaScript", "Fragment links"],
    url: "students/nabrakissa-sylla/resume.html"
  },
  {
    name: "Nicolas Tribaldos",
    project: "Resume Page",
    description: "A one-page resume with education, experience, skills, highlights and a contact form.",
    learned: "",
    used: ["CSS grid", "Named grid areas", "Table", "Form", "Custom font", "Fragment links"],
    url: "students/nicolas-tribaldos/index.html"
  },
  /* END OF LIST - paste new blocks above this line */
];
