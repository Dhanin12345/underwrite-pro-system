# UnderwritePro — Underwriting System

**Task ID:** WD-INS-005  
**Student Code:** DAS-INS-005  
**Domain:** Insurance & Risk Management Underwriting  
**Company shown in task brief:** Data Alcott Systems

A responsive, frontend-only insurance underwriting dashboard built with HTML5, CSS3 and vanilla JavaScript. All data and demo accounts persist locally in browser `localStorage` with zero backend or database setup required.

## Features
- **Login / Register Portal (Demo):** Sign in (`alex.davis@underwritepro.demo` / `Demo@2026`), one-click Demo Admin sign-in, or register a custom underwriter profile stored in `localStorage`.
- **Dashboard:** Portfolio KPI cards, 6-month application activity line chart, risk distribution doughnut chart (Chart.js), and recent submissions.
- **Application Management:** Create, edit, delete (with confirmation dialog), search, and filter applications by status or risk band.
- **Application Timeline & Comments:** Inspect chronological activity logs and post underwriter comments on any application.
- **Risk Assessment:** Four-factor risk calculator (`Low`, `Medium`, `High`, `Critical`) with optional live application score linking and assessment history.
- **Underwriting Guidelines:** Policy reference cards plus a modal form to add and remove custom guidelines.
- **Decision Management:** Approve, Decline, Request More Info, Refer to Senior, or Counter Offer with automatic timeline updates.
- **Policy Issuance:** Auto-generated demo policy records (`POL-YYYY-XXXX`) on approval with printable certificate preview.
- **Document Management:** Register and remove supporting document metadata linked to applications.
- **Reports & Exports:** Portfolio KPIs, status breakdown, UTF-8 CSV export, and print-friendly PDF report layout.
- **Theme & Responsiveness:** Light/dark mode toggle synced with `<meta name="color-scheme">` and responsive mobile, tablet, and desktop layouts.

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server (`http://127.0.0.1:5500/`), or open it directly in a modern browser.
4. Internet access is used for Google Fonts and Chart.js CDN; core application workflows also operate offline.

## Project structure
```text
underwritepro/
├── index.html
├── style.css
├── script.js
├── README.md
└── PROJECT-REPORT.md
```

## Important demo limitations
- This is a learning prototype, not a production insurance underwriting platform.
- The risk score is illustrative only and must not be used for real insurance decisions.
- Login/Register is a browser-local demo simulation; it does not provide server-side authentication or encryption.
- Document registration stores file metadata in `localStorage`; actual file binaries are not uploaded to a server.
- Use **↺ Reset demo** in the top bar anytime to restore the 6 default sample applications.

## Deployment
Push the project to a public GitHub repository (`UnderwritePro-Underwriting-System`). For GitHub Pages, open **Settings → Pages**, choose the `main` branch and `/ (root)`, then save.

## UI/UX Refresh
The interface uses a refined visual hierarchy with a gradient navy sidebar, glassmorphic sticky topbar, elevated card surfaces (`15px` radius) with subtle hover feedback, radial risk score display, `prefers-reduced-motion` support, keyboard `Escape`/light-dismiss `<dialog>` modals, and print-friendly report styling.
