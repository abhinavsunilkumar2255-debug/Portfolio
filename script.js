/* ==========================================================
   Portfolio script (vanilla JavaScript, no libraries)

   PART A: YOUR CONTENT. Edit these lists to personalise the site.
   PART B: The code that builds the page. You do not need to change it.
   ========================================================== */

/* ---------- PART A: YOUR CONTENT ---------- */

// Skills: level is 0-100. Be honest. Delete any line for a skill you have not learned.
const skills = [
  { group: "Programming Languages", items: [
    { name: "C", level: 30 }, { name: "Python", level: 30 },
    { name: "Java", level: 15 }, { name: "JavaScript", level: 25 } ] },
  { group: "Web Development", items: [
    { name: "HTML", level: 45 }, { name: "CSS", level: 40 }, { name: "JavaScript (web)", level: 25 } ] },
  { group: "CS Fundamentals", items: [
    { name: "Data Structures and Algorithms", level: 10 }, { name: "Object-Oriented Programming", level: 15 },
    { name: "Database Management Systems", level: 10 }, { name: "Computer Networks", level: 10 },
    { name: "Operating Systems", level: 10 } ] },
  { group: "Tools and Platforms", items: [
    { name: "Git and GitHub", level: 20 }, { name: "VS Code", level: 50 },
    { name: "MySQL", level: 10 }, { name: "Linux basics", level: 10 } ] }
];

// Achievements: every entry below is a SAMPLE placeholder (sample: true).
// Replace with real ones, then change sample to false (or delete that line).
// image: "images/my-certificate.jpg" shows your proof. link: "" hides the link.
const achievementCategories = ["All", "Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];
const achievements = [
  { category: "Academic", title: "Good semester result", desc: "Describe your result or rank here.", date: "[Add academic year]", image: "", link: "", sample: true },
  { category: "Academic", title: "Subject topper or department recognition", desc: "Name the subject or award, if you earn one.", date: "[Add academic year]", image: "", link: "", sample: true },
  { category: "Programming", title: "Solved problems on HackerRank", desc: "Add how many problems you solved and your profile link.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Programming", title: "Completed beginner coding challenges", desc: "Name the challenge or platform.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Project", title: "Built a personal portfolio website", desc: "This website! Link your GitHub repository.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Project", title: "Python mini project", desc: "Describe what it does and what you learned.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Technical Event", title: "Attended a technical workshop", desc: "Add the topic, host and what you took away.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Technical Event", title: "Took part in a hackathon or coding event", desc: "Add the event name and your role. Only add real results.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Learning", title: "Completed an online programming course", desc: "Add the platform, such as NPTEL, Coursera or freeCodeCamp.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Learning", title: "Learned a new programming language", desc: "Say which language and how you practised.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Leadership", title: "Volunteered at a college tech event", desc: "Describe what you helped with.", date: "[Add date]", image: "", link: "", sample: true },
  { category: "Leadership", title: "Joined a coding club or peer-learning group", desc: "Describe your role in the group.", date: "[Add date]", image: "", link: "", sample: true }
];

// Projects: replace github / demo with your real links (leave "" if none yet).
const projects = [
  { title: "Personal Portfolio Website", tech: ["HTML", "CSS", "JavaScript"], desc: "A responsive website that presents my skills, projects and achievements.", github: "", demo: "" },
  { title: "Simple Calculator", tech: ["HTML", "CSS", "JavaScript"], desc: "A calculator that handles basic arithmetic with a clean button layout.", github: "", demo: "" },
  { title: "Student Record Management System", tech: ["Python"], desc: "A console program to add, search, update and delete student records.", github: "", demo: "" },
  { title: "To-Do List Application", tech: ["JavaScript"], desc: "A task list where you can add, complete and remove tasks.", github: "", demo: "" },
  { title: "Library Management System", tech: ["Python", "MySQL"], desc: "Tracks books and members using a MySQL database.", github: "", demo: "" },
  { title: "Number Guessing Game", tech: ["Python"], desc: "The computer picks a number and gives hints until you guess it.", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", tech: ["HTML", "CSS", "JavaScript"], desc: "A two-player game that detects wins and draws.", github: "", demo: "" }
];

// Certificates: replace with the ones you really earned. image: "images/cert1.jpg" enables a preview.
const certificates = [
  { title: "Programming Fundamentals", org: "[Issuing organisation]", date: "[Completion date]", image: "" },
  { title: "Python Certification", org: "[Issuing organisation]", date: "[Completion date]", image: "" },
  { title: "Web Development Certificate", org: "[Issuing organisation]", date: "[Completion date]", image: "" },
  { title: "Database Certificate", org: "[Issuing organisation]", date: "[Completion date]", image: "" },
  { title: "Technical Workshop Certificate", org: "[Host organisation]", date: "[Completion date]", image: "" },
  { title: "Online Course Completion", org: "[Platform name]", date: "[Completion date]", image: "" }
];

// Workshops and activities timeline (newest first). Samples only.
const activities = [
  { title: "College workshop", when: "[Add date]", text: "[Topic and what you learned]" },
  { title: "Technical seminar", when: "[Add date]", text: "[Speaker, topic and takeaway]" },
  { title: "Coding bootcamp", when: "[Add date]", text: "[Name and duration]" },
  { title: "Hackathon", when: "[Add date]", text: "[Event name and your role]" },
  { title: "Department activity or tech fest", when: "[Add date]", text: "[What you took part in]" },
  { title: "Volunteering", when: "[Add date]", text: "[What you helped with]" },
  { title: "Peer-learning session", when: "[Add date]", text: "[Topic you shared or studied]" }
];

// Education timeline (newest first).
const education = [
  { title: "Bachelor of Computer Applications (BCA), First Year", when: "Current", text: "Jain University, Kochi. Expected graduation: [Add year]." },
  { title: "Previous qualification", when: "[Add years]", text: "[Course, school or college, board, and percentage or grade]" }
];

// Words for the typing animation in the hero.
const typingWords = ["Learning to code", "Building small projects", "Solving problems", "Curious about technology"];

/* ---------- PART B: HOW THE PAGE WORKS ---------- */

// Small helper: find one element by id.
const $ = (id) => document.getElementById(id);

// Safe storage: some browsers block localStorage on local files, so we never let it crash the page.
function saveValue(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
function loadValue(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

/* ----- 1. Dark / light mode ----- */
const themeBtn = $("themeToggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "light" ? "☀" : "☾";
}
applyTheme(loadValue("theme") || "dark");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
  saveValue("theme", next);
});

/* ----- 2. Hamburger menu ----- */
const navLinks = $("navLinks");
const hamburger = $("hamburger");
function closeMenu() { navLinks.classList.remove("open"); hamburger.setAttribute("aria-expanded", "false"); }
hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});
navLinks.addEventListener("click", (e) => { if (e.target.tagName === "A") closeMenu(); }); // close after choosing

/* ----- 3. Skills (with remove buttons) ----- */
let removedSkills = JSON.parse(loadValue("removedSkills") || "[]");
function renderSkills() {
  let html = "";
  skills.forEach((g) => {
    const visible = g.items.filter((s) => !removedSkills.includes(s.name));
    if (visible.length === 0) return;
    html += `<div class="card reveal"><h3>${g.group}</h3>`;
    visible.forEach((s) => {
      html += `<div class="skill-item">
        <div class="skill-top"><span>${s.name}</span>
          <button class="skill-remove" data-skill="${s.name}" aria-label="Remove ${s.name}">✕</button></div>
        <div class="bar"><div class="bar-fill" data-level="${s.level}"></div></div></div>`;
    });
    html += `</div>`;
  });
  $("skillsGrid").innerHTML = html || "<p>No skills shown. Use the button below to restore them.</p>";
  $("skillsGrid").querySelectorAll(".reveal").forEach(observeReveal);
}
$("skillsGrid").addEventListener("click", (e) => {
  const name = e.target.dataset.skill;
  if (!name) return;
  removedSkills.push(name);
  saveValue("removedSkills", JSON.stringify(removedSkills));
  renderSkills();
});
$("resetSkills").addEventListener("click", () => {
  removedSkills = [];
  saveValue("removedSkills", "[]");
  renderSkills();
});

/* ----- 4. Achievements (with category filter) ----- */
function renderAchievements(category) {
  const list = achievements.filter((a) => category === "All" || a.category === category);
  $("achGrid").innerHTML = list.map((a) => `
    <article class="card ach-card">
      <div class="ach-meta"><span class="tag">${a.category}</span>${a.sample ? '<span class="sample-badge">SAMPLE</span>' : ""}</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <div class="proof">${a.image ? `<img src="${a.image}" alt="Proof for ${a.title}">` : "Certificate or proof image"}</div>
      <div class="ach-meta"><span>${a.date}</span>${a.link ? `<a class="card-link" href="${a.link}" target="_blank" rel="noopener">View link</a>` : ""}</div>
    </article>`).join("");
}
$("achFilters").innerHTML = achievementCategories
  .map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");
$("achFilters").addEventListener("click", (e) => {
  const cat = e.target.dataset.cat;
  if (!cat) return;
  $("achFilters").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === e.target));
  renderAchievements(cat);
});

/* ----- 5. Projects (click a card to expand) ----- */
function renderProjects() {
  $("projectGrid").innerHTML = projects.map((p, i) => `
    <article class="card project-card reveal" data-index="${i}" tabindex="0" aria-label="${p.title}. Press Enter to read more.">
      <div class="preview">${p.title}</div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="tech-list">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <a class="btn-mini" data-link="${p.github}" href="${p.github || "#"}" target="_blank" rel="noopener">GitHub</a>
        <a class="btn-mini" data-link="${p.demo}" href="${p.demo || "#"}" target="_blank" rel="noopener">Live Demo</a>
      </div>
    </article>`).join("");
}
function toggleProject(card) { card.classList.toggle("open"); }
$("projectGrid").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-mini");
  if (btn) {
    if (!btn.dataset.link) { e.preventDefault(); alert("Add your link for this project in script.js first."); }
    return;
  }
  const card = e.target.closest(".project-card");
  if (card) toggleProject(card);
});
$("projectGrid").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList.contains("project-card")) toggleProject(e.target);
});

/* ----- 6. Certificates (preview window) ----- */
$("certGrid").innerHTML = certificates.map((c, i) => `
  <article class="card cert-card reveal">
    <span class="sample-badge">SAMPLE</span>
    <h3>${c.title}</h3>
    <div class="proof">${c.image ? `<img src="${c.image}" alt="${c.title} certificate">` : "Certificate image"}</div>
    <p class="cert-org">${c.org}</p>
    <p class="cert-date">${c.date}</p>
    <button class="btn-mini" data-cert="${i}">View Certificate</button>
  </article>`).join("");

const modal = $("modal");
let lastFocus = null;
function openModal(c) {
  lastFocus = document.activeElement;
  $("modalTitle").textContent = c.title;
  $("modalText").textContent = `${c.org} · ${c.date}`;
  $("modalImage").innerHTML = c.image ? `<img src="${c.image}" alt="${c.title} certificate">` : "Add your certificate image";
  modal.hidden = false;
  $("modalClose").focus();
}
function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
$("certGrid").addEventListener("click", (e) => {
  const i = e.target.dataset.cert;
  if (i !== undefined) openModal(certificates[i]);
});
$("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // click outside
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ----- 7. Timelines ----- */
function timelineHTML(list) {
  return list.map((t) => `<li class="reveal"><span class="when">${t.when}</span><h3>${t.title}</h3><p>${t.text}</p></li>`).join("");
}
$("activityTimeline").innerHTML = timelineHTML(activities);
$("educationTimeline").innerHTML = timelineHTML(education);

/* ----- 8. Scroll reveal + skill bars ----- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".bar-fill").forEach((bar) => { bar.style.width = bar.dataset.level + "%"; });
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });
function observeReveal(el) { revealObserver.observe(el); }

/* ----- 9. Active nav link + back-to-top ----- */
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");
function onScroll() {
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("toTop").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
$("toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ----- 10. Typing animation ----- */
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("typing").textContent = word.slice(0, charIndex);
  let delay = deleting ? 45 : 90;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1300; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(typeLoop, delay);
}

/* ----- 11. Contact form validation ----- */
const form = $("contactForm");
function setError(id, errId, message) {
  $(errId).textContent = message;
  $(id).classList.toggle("invalid", message !== "");
  return message === "";
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("cName").value.trim();
  const email = $("cEmail").value.trim();
  const subject = $("cSubject").value.trim();
  const message = $("cMessage").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const results = [
    setError("cName", "errName", name.length < 2 ? "Enter your name (at least 2 letters)." : ""),
    setError("cEmail", "errEmail", emailOk ? "" : "Enter a valid email, like name@example.com."),
    setError("cSubject", "errSubject", subject ? "" : "Enter a subject."),
    setError("cMessage", "errMessage", message.length < 10 ? "Write a message of at least 10 characters." : "")
  ];
  if (results.includes(false)) { $("formStatus").textContent = "Please fix the highlighted fields."; return; }

  // There is no server, so we open the visitor's email app with the message filled in.
  // TODO: put your real email address here.
  const myEmail = "your.email@example.com";
  const body = `${message}\n\nFrom: ${name} (${email})`;
  window.location.href = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $("formStatus").textContent = "Your email app should open with the message ready to send.";
  form.reset();
});

/* ----- 12. Start everything ----- */
$("year").textContent = new Date().getFullYear();
renderSkills();
renderAchievements("All");
renderProjects();
document.querySelectorAll(".reveal").forEach(observeReveal);
onScroll();
typeLoop();
