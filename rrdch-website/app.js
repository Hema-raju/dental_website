// 🌐 LANGUAGE TOGGLE
let lang = localStorage.getItem("lang") || "en";

const translations = {

  en: {
    // HEADER + HOME
    college: "Rajarajeswari Dental College & Hospital",
    home: "Home",
    about: "About",
    student: "Student",
    admissions: "Admissions",
    research: "Research",
    appointment: "Appointment",
    contact: "Contact",

    heroTitle: "Your Smile, Our Responsibility 😊",
    heroDesc: "Advanced Healthcare & Dental Education",
    bookBtn: "Book Appointment",

    doc: "Expert Doctors",
    docDesc: "Highly qualified professionals",
    appoint: "Easy Appointment",
    appointDesc: "Quick and simple booking",
    equip: "Modern Equipment",
    equipDesc: "Advanced medical technology",

    tour: "Virtual Tour",
    location: "Our Location",
    events: "Events",
    date: "Date",
    event: "Event",
    camp: "Dental Camp",
    admissionOpen: "Admissions Open",
    footer: "© 2026 RRDCH | Webathon Project",
    live: "Emergency Open 24/7 | Admissions Open | Free Dental Camp",

    // ABOUT
    aboutTitle: "About Us",
    aboutDesc: "Leading dental institution",
    vision: "Vision: Excellence in education",
    mission: "Mission: Quality healthcare",
    achieve: "Achievements: Top rankings",

    // STUDENT
    studentTitle: "Student Portal",
    studentDesc: "Academic Information",
    syllabus: "Syllabus",
    schedule: "Schedule",
    dept: "Departments",

    // ADMISSIONS
    admissionTitle: "Admissions",
    admissionDesc: "Apply for courses",
    courses: "Courses",
    eligibility: "Eligibility",

    // RESEARCH
    researchTitle: "Research",
    researchDesc: "Innovation in dentistry",
    implant: "Dental Implants",
    cancer: "Oral Cancer Research",
    ai: "AI in Dentistry",

    // CONTACT
    contactTitle: "Contact Us",
    address: "Bangalore, India",
    phone: "Phone",
    email: "Email",
    feedback: "Feedback"
  },

  kn: {
    // HEADER + HOME
    college: "ರಾಜರಾಜೇಶ್ವರಿ ದಂತ ಕಾಲೇಜು ಮತ್ತು ಆಸ್ಪತ್ರೆ",
    home: "ಮುಖಪುಟ",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    student: "ವಿದ್ಯಾರ್ಥಿ",
    admissions: "ಪ್ರವೇಶ",
    research: "ಸಂಶೋಧನೆ",
    appointment: "ನೇಮಕಾತಿ",
    contact: "ಸಂಪರ್ಕ",

    heroTitle: "ನಿಮ್ಮ ನಗು ನಮ್ಮ ಹೊಣೆ 😊",
    heroDesc: "ಆಧುನಿಕ ದಂತ ಆರೋಗ್ಯ ಮತ್ತು ಶಿಕ್ಷಣ",
    bookBtn: "ನೇಮಕಾತಿ ಬುಕ್ ಮಾಡಿ",

    doc: "ತಜ್ಞ ವೈದ್ಯರು",
    docDesc: "ಉನ್ನತ ಅರ್ಹತೆ ಹೊಂದಿದವರು",
    appoint: "ಸರಳ ನೇಮಕಾತಿ",
    appointDesc: "ವೇಗವಾಗಿ ಮತ್ತು ಸುಲಭವಾಗಿ ಬುಕ್ ಮಾಡಿ",
    equip: "ಆಧುನಿಕ ಸಾಧನಗಳು",
    equipDesc: "ಮುನ್ನಡೆಯ ವೈದ್ಯಕೀಯ ತಂತ್ರಜ್ಞಾನ",

    tour: "ವರ್ಚುವಲ್ ಟೂರ್",
    location: "ನಮ್ಮ ಸ್ಥಳ",
    events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    date: "ದಿನಾಂಕ",
    event: "ಕಾರ್ಯಕ್ರಮ",
    camp: "ದಂತ ಶಿಬಿರ",
    admissionOpen: "ಪ್ರವೇಶ ಪ್ರಾರಂಭ",
    footer: "© 2026 RRDCH | ವೆಬಾಥಾನ್ ಯೋಜನೆ",
    live: "ತುರ್ತು ಸೇವೆ 24/7 | ಪ್ರವೇಶ ಪ್ರಾರಂಭ | ಉಚಿತ ದಂತ ಶಿಬಿರ",

    // ABOUT
    aboutTitle: "ನಮ್ಮ ಬಗ್ಗೆ",
    aboutDesc: "ಪ್ರಮುಖ ದಂತ ಸಂಸ್ಥೆ",
    vision: "ದೃಷ್ಟಿ: ಶಿಕ್ಷಣದಲ್ಲಿ ಶ್ರೇಷ್ಠತೆ",
    mission: "ಧ್ಯೇಯ: ಗುಣಮಟ್ಟದ ಆರೋಗ್ಯ ಸೇವೆ",
    achieve: "ಸಾಧನೆಗಳು: ಉನ್ನತ ಸ್ಥಾನ",

    // STUDENT
    studentTitle: "ವಿದ್ಯಾರ್ಥಿ ಪೋರ್ಟಲ್",
    studentDesc: "ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ",
    syllabus: "ಪಾಠ್ಯಕ್ರಮ",
    schedule: "ವರ್ಗ ವೇಳಾಪಟ್ಟಿ",
    dept: "ವಿಭಾಗಗಳು",

    // ADMISSIONS
    admissionTitle: "ಪ್ರವೇಶ",
    admissionDesc: "ಪಠ್ಯಕ್ರಮಗಳಿಗೆ ಅರ್ಜಿ ಹಾಕಿ",
    courses: "ಪಠ್ಯಕ್ರಮಗಳು",
    eligibility: "ಅರ್ಹತೆ",

    // RESEARCH
    researchTitle: "ಸಂಶೋಧನೆ",
    researchDesc: "ದಂತ ವಿಜ್ಞಾನದಲ್ಲಿ ಹೊಸತನ",
    implant: "ದಂತ ಇಂಪ್ಲಾಂಟ್",
    cancer: "ಮೌಖಿಕ ಕ್ಯಾನ್ಸರ್ ಸಂಶೋಧನೆ",
    ai: "AI ದಂತ ವಿಜ್ಞಾನದಲ್ಲಿ",

    // CONTACT
    contactTitle: "ಸಂಪರ್ಕಿಸಿ",
    address: "ಬೆಂಗಳೂರು, ಭಾರತ",
    phone: "ದೂರವಾಣಿ",
    email: "ಇಮೇಲ್",
    feedback: "ಪ್ರತಿಕ್ರಿಯೆ"
  }

};
function applyLang() {
  document.querySelectorAll("[data-key]").forEach(el => {
    let key = el.getAttribute("data-key");
    if (translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });
}

function toggleLang() {
  lang = lang === "en" ? "kn" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
}

applyLang();


// 🔐 LOGIN SYSTEM
function login(e) {
  e.preventDefault();

  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();
  let role = document.getElementById("role").value;

  if (role === "admin" && user === "admin" && pass === "123") {
    localStorage.setItem("role", "admin");
    window.location.href = "admin.html";
  }
  else if (role === "student" && user === "student" && pass === "123") {
    localStorage.setItem("role", "student");
    window.location.href = "student.html";
  }
  else if (role === "doctor" && user === "doctor" && pass === "123") {
    localStorage.setItem("role", "doctor");
    window.location.href = "doctor.html";
  }
  else {
    alert("Invalid Login");
  }
}

function logout() {
  localStorage.removeItem("role");
  window.location.href = "login.html";
}


// 🔐 PAGE PROTECTION
let currentRole = localStorage.getItem("role");

if (window.location.href.includes("admin.html") && currentRole !== "admin") {
  window.location.href = "login.html";
}
if (window.location.href.includes("doctor.html") && currentRole !== "doctor") {
  window.location.href = "login.html";
}
if (window.location.href.includes("student.html") && currentRole !== "student") {
  window.location.href = "login.html";
}


// 📅 APPOINTMENT SYSTEM
let form = document.getElementById("form");
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

function showAppointments() {
  let box = document.getElementById("list");
  if (!box) return;

  box.innerHTML = "";

  let role = localStorage.getItem("role");

  appointments.forEach((item, index) => {

    let approveBtn = "";

    // ✅ FIXED LOGIC HERE
    if ((role === "doctor" || role === "admin") && item.status === "Pending") {
      approveBtn = `<button onclick="approve(${index})">Approve</button>`;
    }

    let statusColor = item.status === "Approved" ? "green" : "orange";

    box.innerHTML += `
      <div class="item">
        👤 ${item.name} <br>
        📅 ${item.date} ⏰ ${item.time} <br>
        📌 Status: <span style="color:${statusColor}">${item.status}</span><br>
        🕒 Booked: ${item.created}<br>

        ${approveBtn}
        <button onclick="del(${index})">Delete</button>
      </div>
    `;
  });
}

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    let obj = {
      name: document.getElementById("name").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      status: "Pending",
      created: new Date().toLocaleString()
    };

    appointments.push(obj);
    localStorage.setItem("appointments", JSON.stringify(appointments));

    showAppointments();
    form.reset();
  });
}

function del(i) {
  appointments.splice(i, 1);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  showAppointments();
}

function approve(i) {
  appointments[i].status = "Approved";
  localStorage.setItem("appointments", JSON.stringify(appointments));
  showAppointments();
}

showAppointments();
function loadStats() {
  let data = JSON.parse(localStorage.getItem("appointments")) || [];

  let total = data.length;
  let approved = data.filter(a => a.status === "Approved").length;
  let pending = data.filter(a => a.status === "Pending").length;

  if (document.getElementById("totalAppointments")) {
    document.getElementById("totalAppointments").innerText = total;
    document.getElementById("approvedCount").innerText = approved;
    document.getElementById("pendingCount").innerText = pending;
  }
}

loadStats();
function searchData() {
  let value = document.getElementById("search").value.toLowerCase();
  let data = JSON.parse(localStorage.getItem("appointments")) || [];

  let filtered = data.filter(a => a.name.toLowerCase().includes(value));
  renderFiltered(filtered);
}

function filterDate() {
  let date = document.getElementById("filterDate").value;
  let data = JSON.parse(localStorage.getItem("appointments")) || [];

  let filtered = data.filter(a => a.date === date);
  renderFiltered(filtered);
}

function renderFiltered(list) {
  let box = document.getElementById("list");
  if (!box) return;

  box.innerHTML = "";

  list.forEach(item => {
    box.innerHTML += `
      <div class="item">
        👤 ${item.name}<br>
        📅 ${item.date} ⏰ ${item.time}<br>
        📌 ${item.status}
      </div>
    `;
  });
}
function toggleDark() {
  document.body.classList.toggle("dark");

  let mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
}

// load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
function showPopup(msg) {
  let p = document.getElementById("popup");
  if (!p) return;

  p.innerText = msg;
  p.style.display = "block";

  setTimeout(() => {
    p.style.display = "none";
  }, 3000);
}
function showPopup(msg) {
  let p = document.getElementById("popup");
  p.innerText = msg;
  p.style.display = "block";

  setTimeout(() => {
    p.style.display = "none";
  }, 3000);
}
