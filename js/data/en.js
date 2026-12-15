/* English text: taken from the CV as written. */
window.I18N = window.I18N || {};
window.I18N.en = {
  meta: { title: "Ali Mhnna — Full Stack Web Developer", desc: "Portfolio of Ali Mhnna, a Full Stack Web Developer working with React, Next, TypeScript and Laravel." },
  skip: "Skip to content",
  switchLabel: "Switch to Arabic",
  draftNote: "",
  nav: { about: "About", projects: "Projects", experience: "Experience", contact: "Contact" },
  hero: {
    name: "Ali Mhnna", place: "Tartous, Syria", role: "Full Stack Web Developer",
    lead: "I build responsive websites with React, Next and TypeScript on the front end, backed by RESTful APIs in PHP Laravel.",
    cta1: "View projects", cta2: "Get in touch"
  },
  about: {
    title: "About",
    text: "Full Stack Web Developer with a Bachelor’s degree in Information Technology Engineering from Al-Rasheed Private University. Skilled in building responsive websites using React, Next, TypeScript, HTML, CSS, Bootstrap, and JavaScript for frontend, and PHP Laravel with RESTful APIs for back-end. Passionate about developing innovative web solutions and delivering high-quality code.",
    skills: "Skills"
  },
  skills: { front: "Front-End", back: "Back-End", db: "Database", tools: "Tools" },
  projects: {
    title: "Projects", demo: "Live demo", repo: "Repository",
    items: [
      { kind: "Full-stack e-commerce platform", points: [
        "Backend architecture: built a versioned REST API (/api/v1) with Laravel 12 and MySQL, structured around Service layers, Form Requests, API Resources, and Policies, featuring Sanctum cookie-based SPA authentication, role-based access control, and endpoint rate limiting.",
        "Frontend & integration: developed a responsive Arabic (RTL) storefront and /admin dashboard using Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4, integrating same-origin API rewrites for seamless session cookie handling.",
        "Core workflows: implemented product search/filtering, database-persisted shopping carts, cash-on-delivery (COD) checkout, order status tracking, and admin CRUD management with media uploads."] },
      { kind: "Full-stack web app", points: [
        "Full-stack web app for appointment booking with real-time notifications, user dashboard, and admin panel.",
        "Implemented RESTful API with Sanctum authentication and role-based access control."] },
      { kind: "Multi-role platform", points: [
        "Developed a multi-role platform (Admin/Student) featuring secure authentication, course & user management, and seamless enrollment logic. Built with RESTful APIs and a fully responsive custom UI."] },
      { kind: "Full-stack service system", points: [
        "Developed a full-stack service system featuring a streamlined admin access for instant request management. Implemented RESTful APIs with advanced Form Request validation and a fully responsive UI for seamless booking."] }
    ]
  },
  experience: {
    title: "Experience & Education",
    jobs: [{
      role: "Front-End Developer (Remote)", company: "Eco Sourcing Hub", meta: "United Kingdom, 7 months",
      points: [
        "Translated Figma designs into clean, functional, pixel-perfect, and fully responsive front-end code.",
        "Integrated front-end interfaces seamlessly with back-end APIs to ensure smooth data flow and optimal user experience."]
    }],
    edu: {
      degree: "Bachelor’s Degree in Information Technology Engineering", school: "Al-Rasheed Private University, Damascus, Syria",
      period: "May 2020 – July 2025", grade: "Grade: 3.01 / 4.0",
      note: "Studied core subjects in software development, databases, networking, and web technologies. Developed practical skills in full stack web development through academic projects using React, PHP, Laravel, and RESTful APIs."
    },
    langTitle: "Languages",
    langs: ["Arabic: Native", "English: Proficient"]
  },
  contact: {
    title: "Links & Contact", intro: "Reach me through any of the links below.",
    labels: { email: "Email", phone: "Phone", linkedin: "LinkedIn", github: "GitHub", location: "Location" },
    place: "Tartous, Syria"
  }
};
