# College Transport Information Portal

## Live site and project report

- [Open the live Vercel website](https://college-transport-information-porta-two.vercel.app/)
- [Download the Word project report](./docs/College%20Transport%20Information%20Portal.docx?raw=true)

Search sample college bus routes and timings, compare departures, manage browser-local routes, and export CSV or calendar reminders.

[Open the GitHub Pages preview](https://technovalabsx.github.io/College-Transport-Information-Portal/)

## Modules and functionality

- **Directory:** Search and filter example routes, pickup points, and timings.
- **Trip planner:** Time-window search, departure comparison, favourites, and local calendar/CSV exports.
- **Route manager:** Add, edit, or delete your own local browser records without changing the built-in sample routes.

## Stack and tools

- HTML5 (page structure), CSS3 (responsive design), and vanilla JavaScript (behavior).
- Vanilla JavaScript, localStorage, CSS decorative icons, and CSV/ICS file generation.
- GitHub for source control and GitHub Pages for this preview. No package installation or build is needed for the main frontend.

## Source files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and accessible controls |
| `style.css` | Layout, component styles, and responsive rules |
| `script.js` | Input handling, user interface logic, and feature modules |

## Functions and classes

| Key function | Responsibility |
| --- | --- |
| `initializePortal()` | Loads the route directory and dashboard. |
| `searchBuses()` | Filters bus cards by the current query. |
| `routeFrom()` | Normalizes a browser-local route. |
| `syncRoutes()` | Refreshes route views from sample and local data. |
| `options()` | Filters planner choices by pickup and time. |
| `calendar()` | Builds a calendar entry with departure time conversion. |

**CSS classes:** `.hero`, `.dashboard`, `.routes-section`. **JavaScript:** the main app uses functions and browser events, not custom JavaScript classes.

<details>
<summary>Named functions in script.js</summary>

`updateDashboard()`, `htmlText()`, `displayBuses()`, `viewBusDetails()`, `searchBuses()`, `clearSearchInput()`, `displayPickupPoints()`, `displayTimings()`, `initializePortal()`, `routeFrom()`, `syncRoutes()`, `minute()`, `options()`, `calendar()`, `csv()`, `download()`, `button()`, `update()`, `resetEdit()`, `renderLocal()`, `saveRoutes()`

</details>

## Flow diagram

```mermaid
flowchart TD
    A["Load sample and local route data"] --> B
    B["Search directory or filter planner"] --> C
    C["Compare matching departures"] --> D
    D["Optionally save a favourite"] --> E
    E["Export CSV or a calendar reminder"]
```

## Run locally

1. Clone this repository or use **Code → Download ZIP** and extract it.
2. Open the folder in VS Code. Serve it with a local static server (for example, VS Code Live Server or Python's built-in server if Python is installed).
3. Open the local address in a modern browser; no API key is required for the main frontend.

```bash
git clone https://github.com/TechNovaLabsX/College-Transport-Information-Portal.git
cd College-Transport-Information-Portal
python3 -m http.server 8000
```

For the Python command, open `http://localhost:8000`. Python serves the files only; it is not an application backend.

## How to use

1. Search the directory or pick a stop and departure window in the planner.
2. Compare sample schedules and mark favourites. Use the calendar and CSV buttons as reference only.
3. Open the local route manager to add or edit your own browser records.

## Scope and data notes

Not an official live timetable. Local entries remain on this browser and are not synchronized; always confirm actual transport times with the college.

## Original author notes

<details>
<summary>Show original profile and project notes</summary>

These notes are retained for attribution and historical context; the current feature list is above.

👋 Hi, I'm E. Hemanathan

🛡️ Certified Ethical Hacker | Cyber Security Researcher | Full Stack Developer | Founder & CEO

Welcome to my GitHub profile! I'm passionate about Cyber Security, Ethical Hacking, Artificial Intelligence, Web Development, and Digital Safety.

---

🚀 About Me

- 🛡️ Certified Ethical Hacker
- 🔐 Cyber Security Researcher
- 🧠 Cyber Psychology Researcher
- 💻 Full Stack Developer
- 🎨 UI/UX Designer
- 🚀 Founder & CEO of Cyber World University
- 👨‍🏫 Passionate about teaching and mentoring students
- 🔎 Interested in Cyber Threat Analysis and Digital Security
- 🌱 Continuously learning new technologies
- 🤝 Interested in open-source projects and collaboration

---

🎓 Cyber World University

Cyber World University is focused on helping students learn:

- 🔐 Cyber Security
- 🕵️ Ethical Hacking
- 🌐 Network Security
- 🐍 Python for Cyber Security
- 🌎 Web Security
- 🔍 Digital Forensics
- 🤖 Artificial Intelligence
- 💻 Full Stack Development

«Learn • Practice • Build • Secure»

---

💻 Technologies & Skills

Programming Languages

"C" (https://img.shields.io/badge/C-00599C?style=for-the-badge&logo=c&logoColor=white)
"C++" (https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
"Java" (https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
"Python" (https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
"JavaScript" (https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Web Development

"HTML5" (https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
"CSS3" (https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
"React" (https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
"Node.js" (https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
"PHP" (https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)

Databases

"MySQL" (https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
"MongoDB" (https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

Cyber Security

- 🔐 Ethical Hacking
- 🛡️ Cyber Security
- 🌐 Network Security
- 🔎 Cyber Threat Analysis
- 🕵️ OSINT
- 🔍 Digital Forensics
- 🔑 Cryptography Fundamentals
- 🌎 Web Application Security
- 🧪 Security Testing

---

🤖 AI & Cyber Security Projects

Some project areas I work on:

🔐 AI-Based Phishing Website Detection

Analyzes website characteristics and helps identify potentially suspicious or phishing websites.

📊 AI-Based Student Performance Prediction

Uses student-related academic data to identify students who may need additional academic support.

🤖 AI Study Assistant

An educational chatbot designed to help students with subjects, notes, and learning-related questions.

🚌 College Transport Information Portal

A web-based system that helps students and faculty quickly find:

- Bus numbers
- Routes
- Pickup points
- Bus timings

---

🔥 Featured Project

🚌 College Transport Information Portal

Technologies: HTML5 • CSS3 • JavaScript

A responsive web application designed to make college transportation information simple and accessible.

Features:

- 🚌 25+ Bus Details
- 📍 Pickup Points
- 🛣️ Bus Routes
- ⏰ Bus Timings
- 🔎 Live Search & Filtering
- 📱 Mobile Responsive Design
- 🎨 Modern User Interface

---

📚 Currently Learning

- 🤖 Artificial Intelligence
- 🔐 Advanced Cyber Security
- 🧠 Cyber Threat Intelligence
- 🌐 Full Stack Development
- ☁️ Cloud Computing
- 🐍 Python Security Automation
- 🧪 Security Testing

---

📈 GitHub Stats

"GitHub Stats" (https://github-readme-stats.vercel.app/api?username=cyberworlduniversity&show_icons=true&theme=tokyonight)

"Top Languages" (https://github-readme-stats.vercel.app/api/top-langs/?username=cyberworlduniversity&layout=compact&theme=tokyonight)

---

🏆 My Mission

«"Learn technology. Understand security. Build innovative solutions. Make the digital world safer."»

My goal is to create useful technology projects and help students develop practical skills in Cyber Security, AI, and Software Development.

---

🌐 Connect With Me

▶️ YouTube

"Cyber World University" (https://youtube.com/@cyberworlduniversity)

🌐 Website

"Cyber World University" (https://cyberworlduniversitycwu.dcms.site)

💻 GitHub

"Cyber World University" (https://github.com/cyberworlduniversity)

---

⭐ Support My Work

If you find my projects useful:

⭐ Star my repositories
🍴 Fork interesting projects
🐛 Report issues
💡 Share ideas
🤝 Collaborate on projects

---

🔐 Cyber World University

Learn • Practice • Build • Secure

© 2026 Cyber World University

</details>

Developed by Mr E HEMANATHAN
