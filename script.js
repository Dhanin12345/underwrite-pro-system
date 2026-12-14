const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const STORAGE_KEYS = {
  state: "uw-workspace-v1",
  users: "uw-users-v1",
  session: "uw-session-v1",
  scheme: "uw-color-scheme"
};

const today = new Date();
const todayISO = () => new Date().toISOString().slice(0, 10);
const timestampLabel = () =>
  new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/privacy restrictions
  }
}

function createInitialState() {
  return {
    applications: [
      {
        id: 1,
        number: "APP-2026-001",
        name: "Priya Sharma",
        type: "Life Insurance",
        coverage: 5000000,
        score: 22,
        status: "Under Review",
        date: "2026-12-11",
        notes: "Standard term cover request with clean health declaration.",
        timeline: [
          { title: "Application submitted", detail: "Life Insurance · ₹50,00,000", date: "2026-12-11", actor: "Portal Intake" },
          { title: "Assigned for review", detail: "Initial risk score 22 (Low)", date: "2026-12-11", actor: "Alex Davis" }
        ],
        comments: [
          { author: "Alex Davis", text: "Identity and income proof verified; awaiting final sign-off.", date: "11 Dec 2026, 11:20 am" }
        ]
      },
      {
        id: 2,
        number: "APP-2026-002",
        name: "Arjun Mehta",
        type: "Health Insurance",
        coverage: 1500000,
        score: 41,
        status: "Submitted",
        date: "2026-12-12",
        notes: "Family floater policy; mild hypertension disclosed.",
        timeline: [
          { title: "Application submitted", detail: "Health Insurance · ₹15,00,000", date: "2026-12-12", actor: "Portal Intake" }
        ],
        comments: []
      },
      {
        id: 3,
        number: "APP-2026-003",
        name: "Meera Iyer",
        type: "Vehicle Insurance",
        coverage: 850000,
        score: 68,
        status: "Pending",
        date: "2026-12-10",
        notes: "Commercial fleet vehicle; prior claim in 2025.",
        timeline: [
          { title: "Application submitted", detail: "Vehicle Insurance · ₹8,50,000", date: "2026-12-10", actor: "Portal Intake" },
          { title: "Flagged for high risk", detail: "Score 68 requires senior review", date: "2026-12-10", actor: "Risk Engine" }
        ],
        comments: []
      },
      {
        id: 4,
        number: "APP-2026-004",
        name: "Rahul Nair",
        type: "Home Insurance",
        coverage: 7200000,
        score: 82,
        status: "More Info Required",
        date: "2026-12-09",
        notes: "Coastal property; requested flood elevation certificate.",
        timeline: [
          { title: "Application submitted", detail: "Home Insurance · ₹72,00,000", date: "2026-12-09", actor: "Portal Intake" },
          { title: "Requested additional documents", detail: "Flood zone valuation pending", date: "2026-12-09", actor: "Alex Davis" }
        ],
        comments: [
          { author: "Alex Davis", text: "Requested structural valuation and coastal flood certificate.", date: "09 Dec 2026, 04:15 pm" }
        ]
      },
      {
        id: 5,
        number: "APP-2026-005",
        name: "Ananya Rao",
        type: "Health Insurance",
        coverage: 2500000,
        score: 18,
        status: "Approved",
        date: "2026-12-08",
        notes: "Eligible under standard health guidelines.",
        timeline: [
          { title: "Application submitted", detail: "Health Insurance · ₹25,00,000", date: "2026-12-08", actor: "Portal Intake" },
          { title: "Decision: Approve", detail: "Policy POL-2026-0001 generated", date: "2026-12-08", actor: "Alex Davis" }
        ],
        comments: []
      },
      {
        id: 6,
        number: "APP-2026-006",
        name: "Karan Patel",
        type: "Life Insurance",
        coverage: 4000000,
        score: 57,
        status: "Declined",
        date: "2026-12-07",
        notes: "Declined due to undisclosed high-risk occupation exposure.",
        timeline: [
          { title: "Application submitted", detail: "Life Insurance · ₹40,00,000", date: "2026-12-07", actor: "Portal Intake" },
          { title: "Decision: Decline", detail: "Did not meet occupation criteria", date: "2026-12-07", actor: "Alex Davis" }
        ],
        comments: []
      }
    ],
    assessments: [],
    decisions: [
      { id: 5, decision: "Approve", date: "2026-12-08" },
      { id: 6, decision: "Decline", date: "2026-12-07" }
    ],
    policies: [
      {
        number: "POL-2026-0001",
        app: "APP-2026-005",
        appId: 5,
        name: "Ananya Rao",
        type: "Health Insurance",
        coverage: 2500000,
        date: "2026-12-08"
      }
    ],
    documents: [],
    guidelines: [
      {
        id: 1,
        title: "Age & eligibility",
        rule: "Verify applicant identity and eligibility. Refer cases outside the product's approved age range for manual review.",
        category: "ELIGIBILITY",
        custom: false
      },
      {
        id: 2,
        title: "Health disclosures",
        rule: "Review declared medical history consistently. Request supporting information when material details are missing.",
        category: "HEALTH",
        custom: false
      },
      {
        id: 3,
        title: "Occupation exposure",
        rule: "Assess occupational exposure using the insurer's approved occupation classification.",
        category: "OCCUPATION",
        custom: false
      },
      {
        id: 4,
        title: "Coverage suitability",
        rule: "Check requested coverage against product limits and documented affordability criteria.",
        category: "COVERAGE",
        custom: false
      },
      {
        id: 5,
        title: "Escalation threshold",
        rule: "Scores in the high or critical bands should be referred to an authorized senior underwriter.",
        category: "ESCALATION",
        custom: false
      },
      {
        id: 6,
        title: "Fair assessment",
        rule: "Use relevant, lawful, consistently applied factors. Do not use protected characteristics to determine risk.",
        category: "GOVERNANCE",
        custom: false
      }
    ]
  };
}

let state = readStorage(STORAGE_KEYS.state, null);
if (!state || !Array.isArray(state.applications)) {
  state = createInitialState();
  writeStorage(STORAGE_KEYS.state, state);
}

const DEFAULT_DEMO_USER = {
  name: "Alex Davis",
  email: "alex.davis@underwritepro.demo",
  password: "Demo@2026",
  role: "Underwriting Admin"
};

let users = readStorage(STORAGE_KEYS.users, null);
if (!Array.isArray(users) || users.length === 0) {
  users = [DEFAULT_DEMO_USER];
  writeStorage(STORAGE_KEYS.users, users);
}

let currentUser = readStorage(STORAGE_KEYS.session, null);
let activeDetailAppId = null;
let pendingDeleteAppId = null;

function saveState() {
  writeStorage(STORAGE_KEYS.state, state);
}

function riskLevel(n) {
  return n < 25 ? "Low" : n < 50 ? "Medium" : n < 75 ? "High" : "Critical";
}

function riskClass(n) {
  return "risk-" + riskLevel(n).toLowerCase();
}

function slug(s) {
  return s.toLowerCase().replaceAll(" ", "-");
}

function statusHTML(s) {
  return `<span class="status status-${slug(s)}">${esc(s)}</span>`;
}

function riskHTML(n) {
  return `<span class="risk-tag ${riskClass(n)}">${riskLevel(n)} · ${Number(n)}</span>`;
}

function money(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}

function getInitials(name) {
  const parts = String(name || "AD").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")).toUpperCase() || "UW";
}

let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function addTimelineEvent(app, title, detail) {
  if (!app) return;
  if (!Array.isArray(app.timeline)) app.timeline = [];
  app.timeline.unshift({
    title,
    detail,
    date: todayISO(),
    actor: currentUser?.name || "Underwriter"
  });
}

/* Color-Scheme (Light default + Dark Mode toggle) Management */
const schemeMeta = $('meta[name="color-scheme"]');

function getRenderedScheme() {
  return schemeMeta?.content === "dark" ? "dark" : "light";
}

function applyScheme(value) {
  const next = value === "dark" ? "dark" : "light";
  if (schemeMeta) schemeMeta.content = next;
  document.documentElement.classList.toggle("dark", next === "dark");
  renderCharts();
}

function toggleColorScheme() {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEYS.scheme, target);
  } catch {
    // Ignore storage privacy restrictions
  }
  applyScheme(target);
  showToast(`Switched to ${target} theme.`);
}

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEYS.scheme) {
    applyScheme(e.newValue === "dark" ? "dark" : "light");
  }
});

$("#themeBtn")?.addEventListener("click", toggleColorScheme);
$("#authThemeBtn")?.addEventListener("click", toggleColorScheme);

/* Authentication UI & Session Handling */
function showAuthError(message) {
  const box = $("#authError");
  if (!message) {
    box.hidden = true;
    box.textContent = "";
    return;
  }
  box.textContent = message;
  box.hidden = false;
}

function switchAuthTab(mode) {
  const isLogin = mode === "login";
  $("#tabLogin").classList.toggle("active", isLogin);
  $("#tabLogin").setAttribute("aria-selected", String(isLogin));
  $("#tabRegister").classList.toggle("active", !isLogin);
  $("#tabRegister").setAttribute("aria-selected", String(!isLogin));
  $("#loginForm").hidden = !isLogin;
  $("#registerForm").hidden = isLogin;
  $("#authHeading").textContent = isLogin ? "Sign in to your workspace" : "Create underwriter account";
  showAuthError("");
}

function syncUserUI() {
  const authView = $("#authView");
  const appShell = $("#appShell");
  if (currentUser) {
    authView.hidden = true;
    appShell.hidden = false;
    const initials = getInitials(currentUser.name);
    $("#sidebarAvatar").textContent = initials;
    $("#topAvatar").textContent = initials;
    $("#sidebarUserName").textContent = currentUser.name;
    $("#sidebarUserRole").textContent = currentUser.role || "Underwriting Admin";
    $("#welcomeName").textContent = currentUser.name.split(" ")[0] || "Alex";
    render();
    navigate();
  } else {
    appShell.hidden = true;
    authView.hidden = false;
  }
}

$("#tabLogin").addEventListener("click", () => switchAuthTab("login"));
$("#tabRegister").addEventListener("click", () => switchAuthTab("register"));

$$("[data-toggle-pw]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePw);
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    btn.setAttribute("aria-pressed", String(!showing));
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    btn.textContent = showing ? "Show" : "Hide";
  });
});

$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showAuthError("");
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  const matched = users.find((u) => u.email.toLowerCase() === email && u.password === password);
  if (!matched) {
    showAuthError("Invalid email or password. Try the demo account or register a new profile.");
    return;
  }
  currentUser = { name: matched.name, email: matched.email, role: matched.role };
  writeStorage(STORAGE_KEYS.session, currentUser);
  syncUserUI();
  showToast(`Signed in as ${currentUser.name}.`);
});

$("#demoLoginBtn").addEventListener("click", () => {
  $("#loginEmail").value = DEFAULT_DEMO_USER.email;
  $("#loginPassword").value = DEFAULT_DEMO_USER.password;
  currentUser = {
    name: DEFAULT_DEMO_USER.name,
    email: DEFAULT_DEMO_USER.email,
    role: DEFAULT_DEMO_USER.role
  };
  writeStorage(STORAGE_KEYS.session, currentUser);
  syncUserUI();
  showToast("Signed in with demo underwriter profile.");
});

$("#registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showAuthError("");
  const name = $("#regName").value.trim();
  const role = $("#regRole").value;
  const email = $("#regEmail").value.trim().toLowerCase();
  const password = $("#regPassword").value;

  if (users.some((u) => u.email.toLowerCase() === email)) {
    showAuthError("An account with this email already exists. Please sign in instead.");
    return;
  }
  const newUser = { name, role, email, password };
  users.push(newUser);
  writeStorage(STORAGE_KEYS.users, users);
  currentUser = { name, email, role };
  writeStorage(STORAGE_KEYS.session, currentUser);
  e.target.reset();
  syncUserUI();
  showToast(`Account created! Welcome, ${name}.`);
});

$("#logoutBtn").addEventListener("click", () => {
  currentUser = null;
  try {
    localStorage.removeItem(STORAGE_KEYS.session);
  } catch {
    // ignore
  }
  switchAuthTab("login");
  syncUserUI();
  showToast("Signed out of demo workspace.");
});

/* Navigation & Mobile Sidebar */
$("#today").textContent = today.toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

function closeMobileSidebar() {
  $("#sidebar").classList.remove("open");
  $("#sidebarBackdrop").classList.remove("show");
  $("#menuBtn").setAttribute("aria-expanded", "false");
}

function navigate() {
  const id = location.hash.slice(1) || "dashboard";
  const validPages = ["dashboard", "applications", "risk", "guidelines", "decisions", "policies", "documents", "reports"];
  const activeId = validPages.includes(id) ? id : "dashboard";

  $$(".page").forEach((p) => p.classList.toggle("active", p.id === activeId));
  $$(".nav-link").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + activeId));

  const labels = {
    dashboard: "Dashboard",
    applications: "Applications",
    risk: "Risk assessment",
    guidelines: "Guidelines",
    decisions: "Decisions",
    policies: "Policy issuance",
    documents: "Documents",
    reports: "Reports"
  };
  $("#pageCrumb").textContent = labels[activeId] || "Dashboard";
  closeMobileSidebar();
}

window.addEventListener("hashchange", navigate);

$("#menuBtn").addEventListener("click", () => {
  const isOpen = $("#sidebar").classList.toggle("open");
  $("#sidebarBackdrop").classList.toggle("show", isOpen);
  $("#menuBtn").setAttribute("aria-expanded", String(isOpen));
});

$("#sidebarBackdrop").addEventListener("click", closeMobileSidebar);

$("#notifBtn").addEventListener("click", () => {
  const pendingCount = state.applications.filter((a) =>
    ["Submitted", "Under Review", "Pending", "More Info Required"].includes(a.status)
  ).length;
  showToast(`${pendingCount} application${pendingCount === 1 ? "" : "s"} currently awaiting review.`);
});

/* Native <dialog> Light-Dismiss Fallback & Close Wiring */
function setupDialogBehavior(dialog) {
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }
}

$$("dialog.ui-dialog").forEach(setupDialogBehavior);

$$("[data-close-dialog]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dlg = document.getElementById(btn.dataset.closeDialog);
    if (dlg) dlg.close();
  });
});

/* Rendering Modules */
function renderStats() {
  const apps = state.applications;
  $("#statTotal").textContent = apps.length;
  $("#statPending").textContent = apps.filter((a) =>
    ["Submitted", "Under Review", "Pending", "More Info Required"].includes(a.status)
  ).length;
  $("#statApproved").textContent = apps.filter((a) => a.status === "Approved").length;
  $("#statHigh").textContent = apps.filter((a) => a.score >= 50).length;

  $("#reportCoverage").textContent = money(apps.reduce((s, a) => s + Number(a.coverage || 0), 0));
  $("#reportApproval").textContent =
    (apps.length ? Math.round((apps.filter((a) => a.status === "Approved").length / apps.length) * 100) : 0) + "%";
  $("#reportRisk").textContent = apps.length
    ? Math.round(apps.reduce((s, a) => s + Number(a.score || 0), 0) / apps.length)
    : 0;
  $("#reportPolicies").textContent = state.policies.length;

  const statuses = ["Approved", "Declined", "Under Review", "Pending", "More Info Required", "Submitted"];
  $("#reportSummary").innerHTML = statuses
    .map(
      (s) =>
        `<div class="summary-item"><b>${apps.filter((a) => a.status === s).length}</b><span>${esc(s)}</span></div>`
    )
    .join("");
}

function getFilteredApplications() {
  const q = ($("#searchInput")?.value || "").trim().toLowerCase();
  const status = $("#statusFilter")?.value || "";
  const risk = $("#riskFilter")?.value || "";
  return state.applications.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q) || a.number.toLowerCase().includes(q)) &&
      (!status || a.status === status) &&
      (!risk || riskLevel(a.score) === risk)
  );
}

function renderApplicationsTable() {
  const filtered = getFilteredApplications();
  if (!filtered.length) {
    $("#applicationRows").innerHTML =
      '<tr><td colspan="8">No applications match the current search or filters.</td></tr>';
    return;
  }

  $("#applicationRows").innerHTML = filtered
    .map(
      (a) => `<tr>
        <td><strong>${esc(a.number)}</strong><span class="sub-id">#UW-${String(a.id).padStart(4, "0")}</span></td>
        <td><strong>${esc(a.name)}</strong></td>
        <td>${esc(a.type)}</td>
        <td>${money(a.coverage)}</td>
        <td>${riskHTML(a.score)}</td>
        <td>${statusHTML(a.status)}</td>
        <td>${esc(a.date)}</td>
        <td>
          <div class="action-group">
            <button type="button" class="action-link" data-detail="${a.id}">Timeline</button>
            <button type="button" class="action-link" data-edit="${a.id}">Edit</button>
            <button type="button" class="action-link" data-review="${a.id}">Decide</button>
            <button type="button" class="action-link danger" data-delete="${a.id}">Delete</button>
          </div>
        </td>
      </tr>`
    )
    .join("");
}

function renderRows() {
  const apps = state.applications;

  renderApplicationsTable();

  $("#recentRows").innerHTML = apps.length
    ? apps
        .slice(0, 5)
        .map(
          (a) => `<tr>
            <td><strong>${esc(a.number)}</strong></td>
            <td>${esc(a.name)}</td>
            <td>${esc(a.type)}</td>
            <td>${riskHTML(a.score)}</td>
            <td>${statusHTML(a.status)}</td>
            <td>
              <div class="action-group">
                <button type="button" class="action-link" data-detail="${a.id}">Timeline</button>
                <button type="button" class="action-link" data-review="${a.id}">Decide</button>
              </div>
            </td>
          </tr>`
        )
        .join("")
    : '<tr><td colspan="6">No applications yet. Click New application to add one.</td></tr>';

  $("#decisionRows").innerHTML = apps.length
    ? apps
        .map((a) => {
          const lastDecision = state.decisions.find((d) => d.id === a.id)?.decision || "—";
          return `<tr>
            <td><strong>${esc(a.number)}</strong></td>
            <td>${esc(a.name)}</td>
            <td>${riskHTML(a.score)}</td>
            <td>${statusHTML(a.status)}</td>
            <td>${esc(lastDecision)}</td>
            <td>
              <select class="decision-select" aria-label="Decision for ${esc(a.number)}" data-decision="${a.id}">
                <option value="">Choose action</option>
                ${["Approve", "Decline", "Request More Info", "Refer to Senior", "Counter Offer"]
                  .map((x) => `<option value="${esc(x)}">${esc(x)}</option>`)
                  .join("")}
              </select>
            </td>
            <td><button type="button" class="action-link" data-detail="${a.id}">Timeline &amp; Notes</button></td>
          </tr>`;
        })
        .join("")
    : '<tr><td colspan="7">No applications available for decisioning.</td></tr>';

  $("#riskRows").innerHTML = state.assessments.length
    ? state.assessments
        .slice()
        .reverse()
        .map(
          (r) => `<tr>
            <td><strong>ASM-${String(r.id).padStart(4, "0")}</strong></td>
            <td>${esc(r.appLabel || "Standalone")}</td>
            <td>${esc(r.factors)}</td>
            <td>${Number(r.score)}</td>
            <td>${riskHTML(r.score)}</td>
            <td>${esc(r.date)}</td>
          </tr>`
        )
        .join("")
    : '<tr><td colspan="6">No assessments yet. Use the calculator above.</td></tr>';

  $("#policyRows").innerHTML = state.policies.length
    ? state.policies
        .map(
          (p) => `<tr>
            <td><strong>${esc(p.number)}</strong></td>
            <td>${esc(p.app)}</td>
            <td>${esc(p.name)}</td>
            <td>${esc(p.type)}</td>
            <td>${money(p.coverage)}</td>
            <td>${esc(p.date)}</td>
            <td><button type="button" class="action-link" data-policy="${esc(p.number)}">View</button></td>
          </tr>`
        )
        .join("")
    : '<tr><td colspan="7">No policies issued yet. Approve an application to issue a policy.</td></tr>';

  $("#documentRows").innerHTML = state.documents.length
    ? state.documents
        .map((d) => {
          const ext = esc((d.name.split(".").pop() || "DOC").toUpperCase().slice(0, 4));
          const visual = d.preview
            ? `<img class="doc-thumb" src="${esc(d.preview)}" alt="">`
            : `<span class="doc-badge">${ext}</span>`;
          return `<tr>
            <td>
              <div class="doc-cell">
                ${visual}
                <div>
                  <strong>${esc(d.name)}</strong>
                  ${d.sizeLabel ? `<span class="sub-id">${esc(d.sizeLabel)}</span>` : ""}
                </div>
              </div>
            </td>
            <td>${esc(d.category || "General")}</td>
            <td>${esc(d.app)}</td>
            <td>${esc(d.type)}</td>
            <td>${esc(d.date)}</td>
            <td>
              <div class="action-group">
                <button type="button" class="action-link" data-view-doc="${d.id}">View</button>
                <button type="button" class="action-link" data-edit-doc="${d.id}">Update</button>
                <button type="button" class="action-link danger" data-delete-doc="${d.id}">Remove</button>
              </div>
            </td>
          </tr>`;
        })
        .join("")
    : '<tr><td colspan="6">No documents registered yet.</td></tr>';

  const appOptions = apps
    .map((a) => `<option value="${a.id}">${esc(a.number)} · ${esc(a.name)}</option>`)
    .join("");
  $("#documentApplication").innerHTML = appOptions || '<option value="">No applications available</option>';

  const prevRiskApp = $("#riskApplication").value;
  $("#riskApplication").innerHTML =
    '<option value="">Standalone calculation (not linked)</option>' + appOptions;
  if (prevRiskApp && apps.some((a) => String(a.id) === prevRiskApp)) {
    $("#riskApplication").value = prevRiskApp;
  }
}

function renderGuidelines() {
  $("#guidelineCards").innerHTML = state.guidelines
    .map(
      (g) => `<article class="guideline-card">
        <div class="guideline-card-head">
          <small>${esc(g.category)}</small>
          ${
            g.custom
              ? `<button type="button" class="action-link danger" data-delete-guideline="${g.id}">Remove</button>`
              : ""
          }
        </div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.rule)}</p>
      </article>`
    )
    .join("");
}

function renderCharts() {
  const activityCanvas = $("#activityChart");
  const riskCanvas = $("#riskChart");
  if (!window.Chart) {
    $("#activityFallback").hidden = false;
    $("#riskFallback").hidden = false;
    return;
  }
  $("#activityFallback").hidden = true;
  $("#riskFallback").hidden = true;

  const isDark = getRenderedScheme() === "dark";
  const tickColor = isDark ? "#9aadb7" : "#718096";
  const gridColor = isDark ? "#294451" : "#edf1f3";

  if (window.activityChartInstance) window.activityChartInstance.destroy();
  if (window.riskChartInstance) window.riskChartInstance.destroy();

  window.activityChartInstance = new Chart(activityCanvas, {
    type: "line",
    data: {
      labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Applications",
          data: [18, 24, 21, 32, 28, state.applications.length * 5],
          borderColor: "#0891b2",
          backgroundColor: "rgba(8, 145, 178, 0.14)",
          fill: true,
          tension: 0.35,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 10 } } },
        y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 10 } } }
      }
    }
  });

  const counts = ["Low", "Medium", "High", "Critical"].map(
    (level) => state.applications.filter((a) => riskLevel(a.score) === level).length
  );
  window.riskChartInstance = new Chart(riskCanvas, {
    type: "doughnut",
    data: {
      labels: ["Low", "Medium", "High", "Critical"],
      datasets: [
        {
          data: counts,
          backgroundColor: ["#21a879", "#e8b447", "#ed914b", "#d95861"],
          borderWidth: 0,
          hoverOffset: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "72%",
      plugins: { legend: { display: false } }
    }
  });
}

function render() {
  renderStats();
  renderRows();
  renderGuidelines();
  renderCharts();
}

/* Create & Edit Application Modal */
function openApplicationModal(app = null) {
  const form = $("#applicationForm");
  form.reset();
  if (app) {
    $("#editAppId").value = app.id;
    $("#appModalEyebrow").textContent = `EDIT ${app.number}`;
    $("#appModalTitle").textContent = "Edit application";
    $("#appModalSubmit").textContent = "Update application";
    $("#applicantName").value = app.name;
    $("#policyType").value = app.type;
    $("#coverageAmount").value = app.coverage;
    $("#newRiskScore").value = app.score;
    $("#editAppStatus").value = app.status;
    $("#applicantNotes").value = app.notes || "";
    $("#statusFieldWrap").hidden = false;
  } else {
    $("#editAppId").value = "";
    $("#appModalEyebrow").textContent = "NEW SUBMISSION";
    $("#appModalTitle").textContent = "Create application";
    $("#appModalSubmit").textContent = "Save application";
    $("#coverageAmount").value = 500000;
    $("#newRiskScore").value = 35;
    $("#statusFieldWrap").hidden = true;
  }
  $("#applicationModal").showModal();
}

$("#newAppDashBtn").addEventListener("click", () => openApplicationModal(null));
$("#newAppListBtn").addEventListener("click", () => openApplicationModal(null));

$("#applicationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = Number($("#editAppId").value);
  const name = $("#applicantName").value.trim();
  const type = $("#policyType").value;
  const coverage = Number($("#coverageAmount").value);
  const score = Math.max(0, Math.min(100, Number($("#newRiskScore").value)));
  const notes = $("#applicantNotes").value.trim();

  if (editId) {
    const app = state.applications.find((a) => a.id === editId);
    if (app) {
      const nextStatus = $("#editAppStatus").value;
      app.name = name;
      app.type = type;
      app.coverage = coverage;
      app.score = score;
      app.status = nextStatus;
      app.notes = notes;
      addTimelineEvent(
        app,
        "Application updated",
        `${type} · ${money(coverage)} · Score ${score} (${riskLevel(score)}) · ${nextStatus}`
      );
      if (nextStatus === "Approved" && !state.policies.some((p) => p.appId === app.id || p.app === app.number)) {
        state.policies.push({
          number: `POL-${today.getFullYear()}-${String(state.policies.length + 1).padStart(4, "0")}`,
          app: app.number,
          appId: app.id,
          name: app.name,
          type: app.type,
          coverage: app.coverage,
          date: todayISO()
        });
      }
      saveState();
      render();
      showToast(`${app.number} updated successfully.`);
    }
  } else {
    const id = Math.max(0, ...state.applications.map((a) => a.id)) + 1;
    const number = `APP-${today.getFullYear()}-${String(id).padStart(3, "0")}`;
    const newApp = {
      id,
      number,
      name,
      type,
      coverage,
      score,
      status: "Submitted",
      date: todayISO(),
      notes,
      timeline: [
        {
          title: "Application submitted",
          detail: `${type} · ${money(coverage)} · Risk score ${score}`,
          date: todayISO(),
          actor: currentUser?.name || "Underwriter"
        }
      ],
      comments: notes
        ? [{ author: currentUser?.name || "Underwriter", text: notes, date: timestampLabel() }]
        : []
    };
    state.applications.unshift(newApp);
    saveState();
    render();
    showToast(`Application ${number} created successfully.`);
  }
  $("#applicationModal").close();
});

/* Search & Filter */
$("#searchInput").addEventListener("input", renderApplicationsTable);
$("#statusFilter").addEventListener("change", renderApplicationsTable);
$("#riskFilter").addEventListener("change", renderApplicationsTable);

/* Application Detail, Timeline & Comments */
function renderDetailModal(app) {
  $("#detailAppNumber").textContent = app.number;
  $("#detailModalTitle").textContent = app.name;
  $("#detailMeta").innerHTML = `
    <div><small>Policy Type</small><strong>${esc(app.type)}</strong></div>
    <div><small>Coverage</small><strong>${money(app.coverage)}</strong></div>
    <div><small>Risk Score</small><div>${riskHTML(app.score)}</div></div>
    <div><small>Status</small><div>${statusHTML(app.status)}</div></div>
    <div><small>Submitted</small><strong>${esc(app.date)}</strong></div>
    <div><small>Notes</small><strong>${esc(app.notes || "—")}</strong></div>
  `;

  const timeline = app.timeline || [];
  $("#timelineList").innerHTML = timeline.length
    ? timeline
        .map(
          (item) => `<li>
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.detail)}</span>
            <span>${esc(item.date)} · ${esc(item.actor)}</span>
          </li>`
        )
        .join("")
    : '<li><strong>No timeline events yet</strong><span>Events will appear as actions are taken.</span></li>';

  const comments = app.comments || [];
  $("#commentList").innerHTML = comments.length
    ? comments
        .map(
          (c) => `<article class="comment-card">
            <header><strong>${esc(c.author)}</strong><span>${esc(c.date)}</span></header>
            <p>${esc(c.text)}</p>
          </article>`
        )
        .join("")
    : '<p class="muted">No comments recorded yet.</p>';
}

function openDetailModal(appId) {
  const app = state.applications.find((a) => a.id === appId);
  if (!app) return;
  activeDetailAppId = appId;
  renderDetailModal(app);
  $("#detailModal").showModal();
}

$("#commentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const app = state.applications.find((a) => a.id === activeDetailAppId);
  const text = $("#commentInput").value.trim();
  if (!app || !text) return;
  if (!Array.isArray(app.comments)) app.comments = [];
  app.comments.unshift({
    author: currentUser?.name || "Underwriter",
    text,
    date: timestampLabel()
  });
  addTimelineEvent(app, "Comment added", text.length > 60 ? text.slice(0, 57) + "..." : text);
  $("#commentInput").value = "";
  saveState();
  renderDetailModal(app);
  showToast("Comment posted to application record.");
});

/* Delete Application Confirmation */
$("#confirmDeleteModal").addEventListener("close", () => {
  const result = $("#confirmDeleteModal").returnValue;
  $("#confirmDeleteModal").returnValue = "";
  if (result === "confirm" && pendingDeleteAppId !== null) {
    const app = state.applications.find((a) => a.id === pendingDeleteAppId);
    state.applications = state.applications.filter((a) => a.id !== pendingDeleteAppId);
    state.decisions = state.decisions.filter((d) => d.id !== pendingDeleteAppId);
    state.policies = state.policies.filter((p) => p.appId !== pendingDeleteAppId && p.app !== app?.number);
    state.documents = state.documents.filter((d) => d.appId !== pendingDeleteAppId);
    saveState();
    render();
    showToast(`${app ? app.number : "Application"} deleted.`);
  }
  pendingDeleteAppId = null;
});

/* Reset Demo Data Confirmation */
$("#resetDemoBtn").addEventListener("click", () => {
  $("#confirmResetModal").showModal();
});

$("#confirmResetModal").addEventListener("close", () => {
  const result = $("#confirmResetModal").returnValue;
  $("#confirmResetModal").returnValue = "";
  if (result === "confirm") {
    state = createInitialState();
    saveState();
    render();
    showToast("Sample demo data restored.");
  }
});

/* Delegated Table & Card Actions */
document.addEventListener("click", (e) => {
  const detailBtn = e.target.closest("[data-detail]");
  if (detailBtn) {
    openDetailModal(Number(detailBtn.dataset.detail));
    return;
  }

  const editBtn = e.target.closest("[data-edit]");
  if (editBtn) {
    const app = state.applications.find((a) => a.id === Number(editBtn.dataset.edit));
    if (app) openApplicationModal(app);
    return;
  }

  const deleteBtn = e.target.closest("[data-delete]");
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.delete);
    const app = state.applications.find((a) => a.id === id);
    if (app) {
      pendingDeleteAppId = id;
      $("#deleteModalDesc").textContent = `Remove ${app.number} (${app.name}) and its timeline/comments from this workspace?`;
      $("#confirmDeleteModal").showModal();
    }
    return;
  }

  const reviewBtn = e.target.closest("[data-review]");
  if (reviewBtn) {
    const app = state.applications.find((x) => x.id === Number(reviewBtn.dataset.review));
    if (app) {
      location.hash = "decisions";
      showToast(`Reviewing ${app.number} · ${app.name} (${riskLevel(app.score)} risk)`);
    }
    return;
  }

  const viewDocBtn = e.target.closest("[data-view-doc]");
  if (viewDocBtn) {
    const doc = state.documents.find((d) => d.id === Number(viewDocBtn.dataset.viewDoc));
    if (doc) {
      $("#docPreviewCategory").textContent = doc.category || "SUPPORTING DOCUMENT";
      $("#docPreviewTitle").textContent = doc.name;
      $("#docPreviewBody").innerHTML = `
        ${
          doc.preview
            ? `<img class="doc-preview-img" src="${esc(doc.preview)}" alt="${esc(doc.name)}">`
            : '<p class="muted">No inline image preview available for this file type (non-image document metadata stored in browser Local Storage).</p>'
        }
        <div class="policy-certificate">
          <div class="policy-certificate-row"><span>Application</span><strong>${esc(doc.app)}</strong></div>
          <div class="policy-certificate-row"><span>Category</span><strong>${esc(doc.category || "General")}</strong></div>
          <div class="policy-certificate-row"><span>File Type</span><strong>${esc(doc.type)}</strong></div>
          <div class="policy-certificate-row"><span>Size</span><strong>${esc(doc.sizeLabel || "—")}</strong></div>
          <div class="policy-certificate-row"><span>Registered On</span><strong>${esc(doc.date)}</strong></div>
        </div>
      `;
      $("#documentPreviewModal").showModal();
    }
    return;
  }

  const editDocBtn = e.target.closest("[data-edit-doc]");
  if (editDocBtn) {
    const doc = state.documents.find((d) => d.id === Number(editDocBtn.dataset.editDoc));
    if (doc) {
      $("#editDocId").value = doc.id;
      if (doc.appId) $("#documentApplication").value = String(doc.appId);
      if (doc.category) $("#documentCategory").value = doc.category;
      $("#selectedFileName").textContent = `Current: ${doc.name} (choose a new file to replace, or keep existing)`;
      if (doc.preview) {
        $("#filePreviewThumb").src = doc.preview;
        $("#filePreviewThumb").hidden = false;
      } else {
        $("#filePreviewThumb").hidden = true;
      }
      $("#docSubmitBtn").textContent = "Update document";
      $("#cancelDocEditBtn").hidden = false;
      $("#documentApplication").focus();
    }
    return;
  }

  const delDocBtn = e.target.closest("[data-delete-doc]");
  if (delDocBtn) {
    const delId = Number(delDocBtn.dataset.deleteDoc);
    state.documents = state.documents.filter((d) => d.id !== delId);
    if (Number($("#editDocId").value) === delId) resetDocumentFormState();
    saveState();
    renderRows();
    showToast("Document removed from register.");
    return;
  }

  const delGuideBtn = e.target.closest("[data-delete-guideline]");
  if (delGuideBtn) {
    state.guidelines = state.guidelines.filter((g) => g.id !== Number(delGuideBtn.dataset.deleteGuideline));
    saveState();
    renderGuidelines();
    showToast("Custom guideline removed.");
    return;
  }

  const policyBtn = e.target.closest("[data-policy]");
  if (policyBtn) {
    const p = state.policies.find((x) => x.number === policyBtn.dataset.policy);
    if (p) {
      $("#policyPreviewBody").innerHTML = `
        <div class="policy-certificate-row"><span>Policy Number</span><strong>${esc(p.number)}</strong></div>
        <div class="policy-certificate-row"><span>Application Ref</span><strong>${esc(p.app)}</strong></div>
        <div class="policy-certificate-row"><span>Policyholder</span><strong>${esc(p.name)}</strong></div>
        <div class="policy-certificate-row"><span>Coverage Plan</span><strong>${esc(p.type)}</strong></div>
        <div class="policy-certificate-row"><span>Sum Assured</span><strong>${money(p.coverage)}</strong></div>
        <div class="policy-certificate-row"><span>Issued On</span><strong>${esc(p.date)}</strong></div>
        <p class="policy-note">Demonstration policy record generated by UnderwritePro (not a legally binding insurance contract).</p>
      `;
      $("#policyModal").showModal();
    }
  }
});

$("#printPolicyBtn").addEventListener("click", () => window.print());

/* Decision Management */
$("#decisionRows").addEventListener("change", (e) => {
  if (!e.target.matches("[data-decision]")) return;
  const id = Number(e.target.dataset.decision);
  const decision = e.target.value;
  const app = state.applications.find((x) => x.id === id);
  if (!decision || !app) return;

  let policyGenerated = false;
  if (decision === "Approve") {
    app.status = "Approved";
    if (!state.policies.some((p) => p.appId === app.id || p.app === app.number)) {
      const policyNumber = `POL-${today.getFullYear()}-${String(state.policies.length + 1).padStart(4, "0")}`;
      state.policies.push({
        number: policyNumber,
        app: app.number,
        appId: app.id,
        name: app.name,
        type: app.type,
        coverage: app.coverage,
        date: todayISO()
      });
      policyGenerated = true;
    }
  } else if (decision === "Decline") {
    app.status = "Declined";
  } else if (decision === "Request More Info") {
    app.status = "More Info Required";
  } else {
    app.status = "Under Review";
  }

  state.decisions = state.decisions.filter((d) => d.id !== id);
  state.decisions.push({ id, decision, date: todayISO() });
  addTimelineEvent(
    app,
    `Decision: ${decision}`,
    policyGenerated ? "Status updated to Approved & policy issued" : `Status updated to ${app.status}`
  );
  saveState();
  render();
  showToast(`Decision saved: ${decision}${policyGenerated ? " · Policy record generated" : ""}`);
});

/* Risk Assessment Calculator */
$("#riskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const age = Number($("#ageFactor").value);
  const health = Number($("#healthFactor").value);
  const occupation = Number($("#occupationFactor").value);
  const coverage = Number($("#coverageFactor").value);
  const score = Math.min(100, age + health + occupation + coverage);
  const level = riskLevel(score);

  $("#riskScore").textContent = score;
  $("#riskLevel").textContent = `${level} risk`;
  $("#riskAdvice").textContent =
    score >= 75
      ? "Critical: refer for senior review and verify all relevant evidence."
      : score >= 50
      ? "High: detailed manual review is recommended."
      : score >= 25
      ? "Medium: review disclosures and apply product guidelines."
      : "Low: continue standard checks before any decision.";
  $("#scoreCircle").style.borderColor = {
    Low: "#21a879",
    Medium: "#e8b447",
    High: "#ed914b",
    Critical: "#d95861"
  }[level];

  const linkedAppId = Number($("#riskApplication").value);
  const linkedApp = linkedAppId ? state.applications.find((a) => a.id === linkedAppId) : null;
  let appLabel = "Standalone";

  if (linkedApp) {
    appLabel = `${linkedApp.number} · ${linkedApp.name}`;
    if ($("#applyRiskToApp").checked) {
      linkedApp.score = score;
      addTimelineEvent(
        linkedApp,
        `Risk score recalculated: ${score}`,
        `Classified as ${level} risk (Age +${age}, Health +${health}, Occupation +${occupation}, Coverage +${coverage})`
      );
    }
  }

  state.assessments.push({
    id: state.assessments.length + 1,
    appLabel,
    score,
    factors: `Age(${age}) + Health(${health}) + Occ(${occupation}) + Cov(${coverage})`,
    date: todayISO()
  });

  saveState();
  render();
  showToast(
    linkedApp && $("#applyRiskToApp").checked
      ? `Risk score ${score} (${level}) applied to ${linkedApp.number}.`
      : `Risk estimate calculated: ${score} (${level}).`
  );
});

$("#riskForm").addEventListener("reset", () => {
  setTimeout(() => {
    $("#riskScore").textContent = "—";
    $("#riskLevel").textContent = "Awaiting assessment";
    $("#riskAdvice").textContent = "Complete the factors and calculate a risk estimate.";
    $("#scoreCircle").style.borderColor = "#dff6f8";
  }, 0);
});

/* Underwriting Guidelines Modal */
$("#addGuidelineBtn").addEventListener("click", () => {
  $("#guidelineForm").reset();
  $("#guidelineCategory").value = "CUSTOM RULE";
  $("#guidelineModal").showModal();
});

$("#guidelineForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("#guidelineTitle").value.trim();
  const category = $("#guidelineCategory").value.trim().toUpperCase() || "CUSTOM RULE";
  const rule = $("#guidelineRule").value.trim();
  if (!title || !rule) return;

  const id = Math.max(0, ...state.guidelines.map((g) => g.id)) + 1;
  state.guidelines.push({ id, title, rule, category, custom: true });
  saveState();
  renderGuidelines();
  $("#guidelineModal").close();
  showToast("Underwriting guideline added.");
});

/* Document Management */
function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readImagePreview(file) {
  return new Promise((resolve) => {
    if (!file || !file.type.startsWith("image/")) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (dataUrl.length <= 220000) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve("");
      img.src = dataUrl;
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

let pendingDocPreview = "";

async function handleSelectedDocFile(file) {
  if (!file) {
    pendingDocPreview = "";
    $("#selectedFileName").textContent = "PDF, JPG, PNG or DOC · image preview supported";
    $("#filePreviewThumb").hidden = true;
    $("#filePreviewThumb").removeAttribute("src");
    return;
  }
  $("#selectedFileName").textContent = `${file.name} (${formatBytes(file.size)})`;
  pendingDocPreview = await readImagePreview(file);
  if (pendingDocPreview) {
    $("#filePreviewThumb").src = pendingDocPreview;
    $("#filePreviewThumb").hidden = false;
  } else {
    $("#filePreviewThumb").hidden = true;
    $("#filePreviewThumb").removeAttribute("src");
  }
}

function resetDocumentFormState() {
  $("#documentForm").reset();
  $("#editDocId").value = "";
  pendingDocPreview = "";
  $("#selectedFileName").textContent = "PDF, JPG, PNG or DOC · image preview supported";
  $("#filePreviewThumb").hidden = true;
  $("#filePreviewThumb").removeAttribute("src");
  $("#docSubmitBtn").textContent = "Register document";
  $("#cancelDocEditBtn").hidden = true;
}

$("#documentFile").addEventListener("change", (e) => {
  handleSelectedDocFile(e.target.files[0]);
});

const fileDropZone = $("#fileDropZone");
["dragenter", "dragover"].forEach((evtName) => {
  fileDropZone.addEventListener(evtName, (e) => {
    e.preventDefault();
    fileDropZone.classList.add("dragover");
  });
});
["dragleave", "drop"].forEach((evtName) => {
  fileDropZone.addEventListener(evtName, (e) => {
    e.preventDefault();
    fileDropZone.classList.remove("dragover");
  });
});
fileDropZone.addEventListener("drop", (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (!file) return;
  const dt = new DataTransfer();
  dt.items.add(file);
  $("#documentFile").files = dt.files;
  handleSelectedDocFile(file);
});

$("#cancelDocEditBtn").addEventListener("click", resetDocumentFormState);

$("#documentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editDocId = Number($("#editDocId").value);
  const file = $("#documentFile").files[0];
  const appSelect = $("#documentApplication");
  const appId = Number(appSelect.value);
  if (!appId) return;

  const appText = appSelect.selectedOptions[0]?.text || `APP-${appId}`;
  const category = $("#documentCategory").value;
  const app = state.applications.find((a) => a.id === appId);

  if (editDocId) {
    const existing = state.documents.find((d) => d.id === editDocId);
    if (!existing) return;
    existing.appId = appId;
    existing.app = appText;
    existing.category = category;
    existing.date = todayISO();
    if (file) {
      const preview = pendingDocPreview || (await readImagePreview(file));
      existing.name = file.name;
      existing.type = file.type || file.name.split(".").pop().toUpperCase();
      existing.sizeLabel = formatBytes(file.size);
      existing.preview = preview;
    }
    if (app) {
      addTimelineEvent(app, "Document updated", `${category}: ${existing.name}`);
    }
    resetDocumentFormState();
    saveState();
    renderRows();
    showToast("Document record updated.");
    return;
  }

  if (!file) {
    showToast("Please choose a file before registering.");
    $("#documentFile").focus();
    return;
  }

  const preview = pendingDocPreview || (await readImagePreview(file));
  state.documents.push({
    id: Date.now(),
    appId,
    name: file.name,
    category,
    app: appText,
    type: file.type || file.name.split(".").pop().toUpperCase(),
    sizeLabel: formatBytes(file.size),
    preview,
    date: todayISO()
  });

  if (app) {
    addTimelineEvent(app, "Document registered", `${category}: ${file.name}`);
  }

  resetDocumentFormState();
  saveState();
  renderRows();
  showToast("Document registered successfully.");
});

/* Reports: CSV Export & Print */
$("#csvBtn").addEventListener("click", () => {
  const rows = [
    ["Application", "Applicant", "Policy Type", "Coverage", "Risk Score", "Risk Level", "Status", "Submitted"],
    ...state.applications.map((a) => [
      a.number,
      a.name,
      a.type,
      a.coverage,
      a.score,
      riskLevel(a.score),
      a.status,
      a.date
    ])
  ];
  const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `underwritepro-report-${todayISO()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("CSV report exported.");
});

$("#printBtn").addEventListener("click", () => window.print());

/* Initialize App */
syncUserUI();
