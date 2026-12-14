# UnderwritePro — Project Report

**Project Title:** UnderwritePro – Insurance Underwriting & Risk Assessment System  
**Internship Task ID:** WD-INS-005 | **Student Code:** DAS-INS-005  
**Domain:** Insurance Underwriting | **Technologies:** HTML5, CSS3, JavaScript (ES6), Chart.js, Browser Local Storage

## 1. Objective
The objective of UnderwritePro is to provide a responsive, frontend-only insurance underwriting workspace for organizing insurance applications, evaluating risk factors, tracking underwriting timelines and comments, recording decisions, issuing demonstration policies, and exporting portfolio reports.

## 2. Technologies Used
- **HTML5:** Semantic landmarks (`<aside>`, `<main>`, `<header>`, `<section>`, `<search>`), accessible forms, tables, and native `<dialog>` modals.
- **CSS3:** Cyan/white design system (`#0891B2`, `#FFFFFF`, `#CFFAFE`), Flexbox and CSS Grid layouts, responsive media queries (`1100px`, `760px`, `430px`), light/dark `color-scheme` theming, and print stylesheets.
- **JavaScript (ES6):** Modular state management, `localStorage` persistence, authentication flow, CRUD operations, search/filtering, risk scoring, decision workflows, timeline logging, and CSV generation.
- **Chart.js:** Interactive 6-month application activity line chart and portfolio risk distribution doughnut chart.

## 3. System Modules & Features Implemented
1. **Login / Register Portal:** Demo authentication page with Sign In, Register, quick Demo Admin sign-in, password visibility toggles, and session persistence.
2. **Dashboard:** Live KPI counters (Total, Pending Review, Approved, High/Critical Risk), activity and risk charts, and recent applications table.
3. **Application Management:** Full create, read, edit, and delete (with confirmation dialog) workflows, real-time search, status/risk filtering, and an Application Detail modal with chronological **Activity Timeline** and **Underwriter Comments**.
4. **Risk Assessment:** Four-factor risk calculator (age, health history, occupation, coverage requested) classifying applicants into Low (`0–24`), Medium (`25–49`), High (`50–74`), and Critical (`75–100`) bands, with optional application score updates and assessment history.
5. **Underwriting Guidelines:** Structured rule cards with modal-based custom guideline creation and removal.
6. **Decision Management:** Five underwriting actions (`Approve`, `Decline`, `Request More Info`, `Refer to Senior`, `Counter Offer`) synced to application status and timeline history.
7. **Policy Issuance:** Automatic generation of demo policy numbers (`POL-YYYY-XXXX`) on approval with a printable Policy Certificate preview dialog.
8. **Document Management:** Browser-local metadata register for attaching supporting document types to applications.
9. **Reports:** Portfolio coverage, approval rate, average risk score, status breakdown, UTF-8 CSV export, and browser print-to-PDF support.

## 4. Learning Outcomes
- Structuring multi-module single-page applications in vanilla HTML, CSS, and JavaScript without build tools or backend dependencies.
- Implementing accessible modal dialogs (`<dialog>`), keyboard-navigable tables, and responsive layouts across desktop, tablet, and mobile viewports.
- Managing relational client-side state (applications, timelines, comments, decisions, policies, documents) safely with `localStorage` and HTML escaping.

## 5. Challenges Faced & Limitations
- **Cross-Module State Synchronization:** Ensuring edits, risk recalculations, document registrations, and decisions immediately reflect across KPI cards, charts, tables, and timelines was solved via centralized state updates and unified `render()` pipelines.
- **Frontend-Only Scope:** Authentication and document uploads are browser-local demonstrations only; production deployment would require a secure backend API, server-side validation, encrypted document storage, and actuarial review.

## 6. Conclusion
UnderwritePro fulfills all eight underwriting modules plus authentication, application CRUD, activity timelines, comments, responsive design, dark mode, and report exports in a clean, self-contained static web application ready for GitHub Pages deployment.

## 7. Screenshots Checklist
- [ ] Login / Register
- [ ] Dashboard
- [ ] Application Management
- [ ] Risk Assessment
- [ ] Underwriting Guidelines
- [ ] Decision Management
- [ ] Policy Issuance
- [ ] Reports
- [ ] Mobile View
