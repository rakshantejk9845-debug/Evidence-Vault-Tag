// =========================================================
// EVIDENCE VAULT TAG MONITOR - JAVASCRIPT
// Simple, beginner-friendly logic using simulated sensor data
// =========================================================

// 1. Current Container & Simulated Sensor State
let isContainerOpen = false;
let ldrLux = 12; // Low lux = dark inside the closed container
let isMagnetIntact = true;
let activityLog = [];

// 2. Get References to HTML Elements
const liveBadge = document.getElementById("liveBadge");
const liveBadgeText = document.getElementById("liveBadgeText");
const headerClock = document.getElementById("headerClock");

const alertBanner = document.getElementById("alertBanner");
const alertIcon = document.getElementById("alertIcon");
const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");

const containerCard = document.getElementById("containerCard");
const containerIcon = document.getElementById("containerIcon");
const containerStatusText = document.getElementById("containerStatusText");
const sealStatusText = document.getElementById("sealStatusText");
const lastUpdatedText = document.getElementById("lastUpdatedText");

const ldrCard = document.getElementById("ldrCard");
const ldrBadge = document.getElementById("ldrBadge");
const ldrStatusText = document.getElementById("ldrStatusText");
const ldrValueText = document.getElementById("ldrValueText");
const ldrMeterBar = document.getElementById("ldrMeterBar");

const magneticCard = document.getElementById("magneticCard");
const magneticBadge = document.getElementById("magneticBadge");
const magneticStatusText = document.getElementById("magneticStatusText");
const magneticValueText = document.getElementById("magneticValueText");
const magneticMeterBar = document.getElementById("magneticMeterBar");

const tamperBtn = document.getElementById("tamperBtn");
const closeBtn = document.getElementById("closeBtn");
const clearLogBtn = document.getElementById("clearLogBtn");

const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");

// 3. Reusable SVG Icons
const ICONS = {
  lockClosed: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>`,
  lockOpen: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 7.5-1.9" />
    </svg>`,
  checkCircle: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
         stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>`,
  warningTriangle: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
         stroke-linecap="round" stroke-linejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>`
};

// 4. Helper Function: Format current date and time
function getTimestamp() {
  const now = new Date();
  return {
    date: now.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit"
    }),
    time: now.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })
  };
}

// 5. Update the Live Clock in the Header
function updateClock() {
  const { time } = getTimestamp();
  headerClock.textContent = time;
}

// 6. Display Success or Warning Message Banner
function showMessage(type, title, message) {
  alertBanner.className = "alert-banner " + (type === "warning" ? "alert-warning" : "alert-success");
  alertIcon.innerHTML = type === "warning" ? ICONS.warningTriangle : ICONS.checkCircle;
  alertTitle.textContent = title;
  alertMessage.textContent = message;
}

// 7. Refresh All Status & Sensor Cards
function updateDashboard() {
  const { time } = getTimestamp();
  lastUpdatedText.textContent = time;

  // Update Header Badge & Container Card
  if (isContainerOpen) {
    liveBadge.className = "live-badge live-danger";
    liveBadgeText.textContent = "Tamper Alert";

    containerCard.className = "card status-card card-open";
    containerIcon.innerHTML = ICONS.lockOpen;
    containerStatusText.textContent = "OPEN";
    sealStatusText.textContent = "Breached";
  } else {
    liveBadge.className = "live-badge live-safe";
    liveBadgeText.textContent = "Monitoring Active";

    containerCard.className = "card status-card card-closed";
    containerIcon.innerHTML = ICONS.lockClosed;
    containerStatusText.textContent = "CLOSED";
    sealStatusText.textContent = "Secured";
  }

  // Update LDR Light Sensor Card
  ldrValueText.textContent = ldrLux + " lux";
  const lightPercent = Math.min(100, Math.max(5, Math.round((ldrLux / 600) * 100)));
  ldrMeterBar.style.width = lightPercent + "%";

  if (ldrLux > 150) {
    ldrCard.className = "card sensor-card sensor-alert";
    ldrBadge.className = "mini-badge badge-danger";
    ldrBadge.textContent = "ALERT";
    ldrStatusText.textContent = "Light Detected";
    ldrMeterBar.className = "meter-fill meter-danger";
  } else {
    ldrCard.className = "card sensor-card sensor-normal";
    ldrBadge.className = "mini-badge badge-safe";
    ldrBadge.textContent = "NORMAL";
    ldrStatusText.textContent = "Dark (Safe)";
    ldrMeterBar.className = "meter-fill meter-safe";
  }

  // Update Magnetic Sensor Card
  if (isMagnetIntact) {
    magneticCard.className = "card sensor-card sensor-normal";
    magneticBadge.className = "mini-badge badge-safe";
    magneticBadge.textContent = "INTACT";
    magneticStatusText.textContent = "Closed (Locked)";
    magneticValueText.textContent = "Detected";
    magneticMeterBar.className = "meter-fill meter-safe";
    magneticMeterBar.style.width = "100%";
  } else {
    magneticCard.className = "card sensor-card sensor-alert";
    magneticBadge.className = "mini-badge badge-danger";
    magneticBadge.textContent = "BROKEN";
    magneticStatusText.textContent = "Open (Separated)";
    magneticValueText.textContent = "Lost";
    magneticMeterBar.className = "meter-fill meter-danger";
    magneticMeterBar.style.width = "15%";
  }
}

// 8. Add a New Entry to the Activity History
function addHistoryEntry(title, detail, level) {
  const { date, time } = getTimestamp();

  // Add new event to the beginning of the list
  activityLog.unshift({ title, detail, level, date, time });

  // Keep only the latest 30 events so the list stays fast and clean
  if (activityLog.length > 30) {
    activityLog.pop();
  }

  renderHistory();
}

// 9. Draw the Activity History List on the Page
function renderHistory() {
  historyList.innerHTML = "";

  const total = activityLog.length;
  historyCount.textContent = total === 1 ? "1 event" : total + " events";

  if (total === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "history-empty";
    emptyItem.textContent = "No activity recorded yet. Use the buttons above to simulate events.";
    historyList.appendChild(emptyItem);
    return;
  }

  activityLog.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "history-item";

    const dotClass =
      entry.level === "warning" ? "dot-warning" :
      entry.level === "safe" ? "dot-safe" : "dot-info";

    item.innerHTML = `
      <div class="history-left">
        <span class="history-dot ${dotClass}" aria-hidden="true"></span>
        <div>
          <div class="history-title">${entry.title}</div>
          <div class="history-detail">${entry.detail}</div>
        </div>
      </div>
      <div class="history-right">
        <span class="history-time">${entry.time}</span>
        <span class="history-date">${entry.date}</span>
      </div>
    `;

    historyList.appendChild(item);
  });
}

// 10. Button Action: Simulate Tampering
function simulateTampering() {
  isContainerOpen = true;
  isMagnetIntact = false;
  // Simulate bright external light entering the container (420 - 540 lux)
  ldrLux = 420 + Math.floor(Math.random() * 121);

  updateDashboard();
  showMessage(
    "warning",
    "Warning: Possible Tampering Detected!",
    "Container EVT-001 was opened unexpectedly. LDR sensor detected light (" +
      ldrLux + " lux) and the magnetic seal is broken."
  );
  addHistoryEntry(
    "Possible Tampering Detected",
    "Container status changed to OPEN • LDR: " + ldrLux + " lux • Magnetic sensor: Broken",
    "warning"
  );
}

// 11. Button Action: Close Container
function closeContainer() {
  const wasOpen = isContainerOpen;

  isContainerOpen = false;
  isMagnetIntact = true;
  // Simulate dark interior readings (8 - 18 lux)
  ldrLux = 8 + Math.floor(Math.random() * 11);

  updateDashboard();

  if (wasOpen) {
    showMessage(
      "success",
      "Container Closed Successfully",
      "Container EVT-001 is now CLOSED and re-secured. LDR and magnetic sensors are back to normal."
    );
    addHistoryEntry(
      "Container Closed & Re-secured",
      "Container status changed to CLOSED • LDR: " + ldrLux + " lux • Magnetic sensor: Intact",
      "safe"
    );
  } else {
    showMessage(
      "success",
      "Container Already Closed",
      "Security check complete: container EVT-001 remains CLOSED and all sensors are normal."
    );
    addHistoryEntry(
      "Security Check Confirmed",
      "Container verified CLOSED • LDR: " + ldrLux + " lux • Magnetic sensor: Intact",
      "safe"
    );
  }
}

// 12. Button Action: Clear Activity History
function clearHistory() {
  activityLog = [];
  renderHistory();
  showMessage(
    "success",
    "Activity History Cleared",
    "The activity log has been reset. Container monitoring continues normally."
  );
}

// 13. Connect Button Click Events
tamperBtn.addEventListener("click", simulateTampering);
closeBtn.addEventListener("click", closeContainer);
clearLogBtn.addEventListener("click", clearHistory);

// 14. Subtle Live Sensor Simulation (updates LDR value slightly every 4 seconds)
setInterval(() => {
  if (isContainerOpen) {
    ldrLux = 430 + Math.floor(Math.random() * 90);
  } else {
    ldrLux = 8 + Math.floor(Math.random() * 10);
  }
  ldrValueText.textContent = ldrLux + " lux";
  const lightPercent = Math.min(100, Math.max(5, Math.round((ldrLux / 600) * 100)));
  ldrMeterBar.style.width = lightPercent + "%";
}, 4000);

// 15. Initialize the App When the Page Loads
updateClock();
setInterval(updateClock, 1000);
updateDashboard();
addHistoryEntry(
  "System Initialized",
  "Monitoring started for EVT-001 • Container CLOSED • Simulated sensors online",
  "info"
);
