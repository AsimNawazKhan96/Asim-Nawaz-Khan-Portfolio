/* ==========================================================================
   YOUR CONTENT LIVES HERE. This is the only file you need to edit.

   Rules
   1. Any text that starts with the TODO marker is a placeholder. It shows on the site
      as a dashed box so you can spot it. Replace it with your real details.
   2. Only write things that are true. Do not invent jobs, certificates,
      awards, or projects. Leave a TODO or delete the item instead.
   3. Run `node scripts/check-todos.js` to list what is still unfinished.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- 01 Home / Hero ---------- */
  person: {
    name: "Asim",
    headline: "I'm learning to build software that runs in parallel and across machines.",
    intro:
      "I'm a Software Engineering student from Hyderabad, Sindh. I study parallel and distributed computing alongside databases, operating systems, and web engineering, and this site collects my work as it grows.",
    avatar: "assets/avatar.svg",
    avatarAlt: "Portrait placeholder showing the letter A",
    email: "asimnawazkhan47@gmail.com"
  },

  /* ---------- 02 About ---------- */
  about: {
    bio: [
      "I was born and raised in Hyderabad, Sindh, and I'm now studying Software Engineering at the University of Sindh, Jamshoro.",
      "My coursework covers parallel and distributed computing, operating systems, database systems, web engineering, artificial intelligence, and software project management. Outside class I work through online learning in data analytics and cybersecurity fundamentals."
    ]
  },

  /* ---------- 03 Career objective ---------- */
  objective: {
    // Draft. Edit it so it matches your real goals.
    text:
      "I want to become a software engineer who builds systems that stay fast and reliable as they grow, starting with a strong base in parallel and distributed computing, databases, and the web."
  },

  /* ---------- 04 Education ---------- */
  education: [
    {
      school: "University of Sindh, Jamshoro",
      program: "Bachelor's program in Software Engineering, Department of Software Engineering",
      period: "2024 – 2027",
      current: true,
      highlights: [
        "Parallel and Distributed Computing",
        "Operating Systems",
        "Database Systems",
        "Web Engineering",
        "Artificial Intelligence",
        "Software Project Management",
        "Electronic Devices and Circuits"
      ]
    },
    {
      school: "Government Degree College, Hyderabad",
      program: "Pre-engineering",
      period: "2021",
      highlights: []
    },
    {
      school: "Oxford English High School, Hyderabad",
      program: "School education",
      period: "2017",
      highlights: []
    }
  ],

  /* ---------- 05 Technical skills ---------- */
  skills: [
    { group: "Languages", note: "Add the languages you have really written code in.",
      items: ["SQL", "HTML", "CSS", "JavaScript", "PHP", "C++"] },
    { group: "Web", note: "Used to build this portfolio.",
      items: ["HTML", "CSS", "JavaScript"] },
    { group: "Operating systems", note: "Basics learned: managing files, folders, settings and installed apps on Windows; shell navigation, basic commands, file permissions and distributions on Linux.",
      items: ["Windows", "Linux"] },
    { group: "Developer tools", note: "I'm comfortable with these and know how to put them to use — from tracking changes and collaborating on GitHub to publishing pages.",
      items: ["Git", "GitHub", "GitHub Pages"] }
  ],

  /* ---------- 16 Specializations ---------- */
  specializations: [
    { name: "Parallel programming", text: "Splitting work across cores and measuring the speedup." },
    { name: "Distributed systems", text: "How machines cooperate over a network and what goes wrong." },
    { name: "Databases", text: "Designing and querying relational data." },
    { name: "Cybersecurity basics", text: "Network protocols, common attacks, and safe habits." }
  ],

  /* ---------- 06 Projects ----------
     image: put a screenshot in /assets and write its path, e.g. "assets/p1.png"  */
  projects: [
    {
      title: "SeatNix",
      role: "Project Manager",
      stack: ["Flutter", "Appwrite", "Git", "GitHub"],
      image: "assets/seatnix-logo-transparent.png",
      imageAlt: "SeatNix bus ticket logo",
      links: { demo: "", card: "https://github.com/shahnawaz-laghari/SeatNix" }
    }
  ],

  /* ---------- 07 Case study (your featured project) ---------- */
  caseStudy: {
    title: "SeatNix",
    sections: [
      { label: "My role", text: "Project Manager" },
      { label: "Process", text: "Followed an Agile workflow: broke the work into short iterations, planned tasks for each sprint, reviewed progress regularly, and adjusted priorities as the app took shape. Git and GitHub kept changes tracked and easy to review." },
      { label: "Implementation choices", text: "Flutter, Appwrite, Git and GitHub" },
      { label: "GitHub", text: "View the SeatNix repository", url: "https://github.com/shahnawaz-laghari/SeatNix" }
    ]
  },

  /* ---------- 08 Experience / Training ---------- */
  experience: [
    {
      role: "Academic experience",
      org: "University of Sindh, Jamshoro",
      period: "2024 – 2027",
      points: [
        "Coursework in parallel and distributed computing, operating systems, database systems, and web engineering."
      ]
    },
    {
      role: "Self-paced training",
      org: "Online data analytics and cybersecurity fundamentals course",
      period: "In progress",
      points: [
        "Practised the data analysis process: ask, prepare, process, analyze, share.",
        "Ran SQL queries on public datasets in BigQuery and completed Kaggle onboarding activities.",
        "Studied network protocols, common attacks, phishing signs, and Linux basics."
      ]
    }
  ],

  /* ---------- 09 Certifications and courses ---------- */
  certifications: [
    {
      title: "Google AI Professional Certificate",
      issuer: "Coursera · Google",
      status: "Completed Jun 20, 2026",
      text: "Seven courses: AI Fundamentals; AI for Brainstorming and Planning; AI for Research and Insights; AI for Writing and Communication; AI for Content Creation; AI for Data Analysis; AI for App Building.",
      link: "",
      image: "assets/Ai.jpeg",
      imageAlt: "Google AI Professional Certificate issued to Asim Nawaz Khan Pathan"
    },
    {
      title: "Google Agile Essentials Specialization",
      issuer: "Coursera · Google",
      status: "Completed Jul 18, 2026",
      text: "Three courses: Foundations of Agile Project Management; Implement the Scrum Framework; Organize Projects and Measure Productivity with Scrum.",
      link: "",
      image: "assets/Agile.jpeg",
      imageAlt: "Google Agile Essentials Specialization certificate issued to Asim Nawaz Khan Pathan"
    }
  ],

  /* ---------- 25 Tools and working process ---------- */
  process: [
    { name: "Version control", text: "Every change is committed to Git and pushed to GitHub." },
    { name: "Deployment", text: "Each push to the main branch redeploys the live site automatically." },
    { name: "Testing", text: "Checked on desktop, mobile, and in a private window before submitting." }
  ],

  /* ---------- 12 Profiles ---------- */
  profiles: [
    { name: "GitHub", url: "https://github.com/AsimNawazKhan96" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/asim-nawaz-khan-805b2a452" }
  ],

  /* ---------- 11 CV ---------- */
  cvFile: "assets/Asim_CV.pdf",

  /* ---------- 13 and 28 Contact ---------- */
  availability: "Open to conversations about internships, study groups, and project collaboration.",

  /* ---------- 14 Footer ---------- */
  footer: { name: "Asim Nawaz Khan", year: new Date().getFullYear() }
};
