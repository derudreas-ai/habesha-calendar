import {
  ETH_MONTHS_AM,
  ETH_MONTHS_EN,
  WEEKDAYS_AM,
  gregorianToJDN,
  jdnToGregorian,
  ethiopianToJDN,
  jdnToEthiopian,
  ethiopianMonthDays,
  getEventsForEthDate,
  getSvgMarkup,
  toGeez
} from "./calendar-data.js";

const $ = (id) => document.getElementById(id);
const NOTES_KEY = "habesha_cal_notes_v1";
const THEME_KEY = "habesha_cal_theme_v1";
const CROSS_KEY = "habesha_cal_cross_v1";

let useGeez = true;
let showMonthly = true;
let notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");

const savedTheme = localStorage.getItem(THEME_KEY) || "habesha";
document.documentElement.dataset.theme = savedTheme;
$("themeSelect").value = savedTheme;

let crossStyle = localStorage.getItem(CROSS_KEY) || "cross";
$("crossStyleSelect").value = crossStyle;

const now = new Date();
const todayJDN = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
const todayEth = jdnToEthiopian(todayJDN);

let viewYear = todayEth.year;
let viewMonth = todayEth.month;
let selectedKey = `${todayEth.year}-${todayEth.month}-${todayEth.day}`;

const fmtNum = (n) => (useGeez ? toGeez(n) : String(n));

function renderTodayStrip() {
  const evs = getEventsForEthDate(todayEth.year, todayEth.month, todayEth.day, showMonthly);
  const label = evs.length ? evs.map((e) => e.am).join(" · ") : "ዕለታዊ ቀን";
  $("todayStrip").innerHTML = `
    <div>
      <strong>ዛሬ: ${ETH_MONTHS_AM[todayEth.month - 1]} ${fmtNum(todayEth.day)}, ${fmtNum(todayEth.year)} ዓ.ም</strong>
      <div style="color:var(--muted);font-size:0.88rem;">${now.toDateString()}</div>
    </div>
    <div style="color:var(--gold);font-weight:600;">${label}</div>
  `;
}

function renderWeekdays() {
  $("weekdaysRow").innerHTML = WEEKDAYS_AM.map((d) => `<div>${d}</div>`).join("");
}

function renderCalendar() {
  const totalDays = ethiopianMonthDays(viewYear, viewMonth);
  const firstJDN = ethiopianToJDN(viewYear, viewMonth, 1);
  const lastJDN = ethiopianToJDN(viewYear, viewMonth, totalDays);
  const firstGreg = jdnToGregorian(firstJDN);
  const lastGreg = jdnToGregorian(lastJDN);

  $("monthHeading").textContent = `${ETH_MONTHS_AM[viewMonth - 1]} ${fmtNum(viewYear)} ዓ.ም`;
  $("monthSubHeading").textContent = `${ETH_MONTHS_EN[viewMonth - 1]} · ${firstGreg.month}/${firstGreg.day}/${firstGreg.year} – ${lastGreg.month}/${lastGreg.day}/${lastGreg.year}`;

  const startDow = (firstJDN + 1) % 7;
  const grid = $("daysGrid");
  grid.innerHTML = "";

  for (let i = 0; i < startDow; i++) {
    const empty = document.createElement("div");
    empty.className = "day-cell empty";
    grid.appendChild(empty);
  }

  for (let d = 1; d <= totalDays; d++) {
    const jdn = ethiopianToJDN(viewYear, viewMonth, d);
    const g = jdnToGregorian(jdn);
    const key = `${viewYear}-${viewMonth}-${d}`;
    const events = getEventsForEthDate(viewYear, viewMonth, d, showMonthly);
    const primary = events.find((e) => e.type === "holiday") || events[0];
    const hasHoliday = events.some((e) => e.type === "holiday");
    const hasComm = events.some((e) => e.type === "commemoration");
    const hasNote = Boolean(notes[key]);

    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "day-cell" + (jdn === todayJDN ? " today" : "") + (hasHoliday ? " holiday" : "");
    cell.innerHTML = `
      <div class="day-top">
        <span class="day-num">${fmtNum(d)}</span>
        <span class="greg-sub">${g.month}/${g.day}</span>
      </div>
      <div class="day-bottom">
        <div class="dots">
          ${hasHoliday ? '<span class="dot holiday"></span>' : ""}
          ${hasComm ? '<span class="dot"></span>' : ""}
          ${hasNote ? '<span class="dot note"></span>' : ""}
        </div>
        ${getSvgMarkup(primary?.icon || "cross", hasHoliday, crossStyle)}
      </div>
    `;
    cell.addEventListener("click", () => openDaySheet(viewYear, viewMonth, d, g));
    grid.appendChild(cell);
  }
}

function openDaySheet(y, m, d, g) {
  selectedKey = `${y}-${m}-${d}`;
  $("sheetTitle").textContent = `${ETH_MONTHS_AM[m - 1]} ${fmtNum(d)}, ${fmtNum(y)} ዓ.ም`;
  $("sheetSub").textContent = `Gregorian: ${g.year}-${String(g.month).padStart(2, "0")}-${String(g.day).padStart(2, "0")}`;

  const events = getEventsForEthDate(y, m, d, showMonthly);
  $("sheetEvents").innerHTML = events.length
    ? events
        .map(
          (e) => `
            <div class="event-chip ${e.type}">
              ${getSvgMarkup(e.icon || "cross", e.type === "holiday", crossStyle)}
              <div><strong>${e.am}</strong><br><small style="color:var(--muted);">${e.en}</small></div>
            </div>`
        )
        .join("")
    : `<div class="event-chip">${getSvgMarkup("cross", false, crossStyle)}<small>በዚህ ቀን የተመዘገበ ልዩ በዓል የለም።</small></div>`;

  $("noteInput").value = notes[selectedKey] || "";
  $("daySheet").classList.add("open");
}

$("themeSelect").addEventListener("change", (e) => {
  const val = e.target.value;
  document.documentElement.dataset.theme = val;
  localStorage.setItem(THEME_KEY, val);
});

$("crossStyleSelect").addEventListener("change", (e) => {
  crossStyle = e.target.value;
  localStorage.setItem(CROSS_KEY, crossStyle);
  renderCalendar();
});

$("btnCloseSheet").addEventListener("click", () => $("daySheet").classList.remove("open"));
$("daySheet").addEventListener("click", (e) => {
  if (e.target === $("daySheet")) $("daySheet").classList.remove("open");
});

$("btnSaveNote").addEventListener("click", () => {
  const val = $("noteInput").value.trim();
  if (val) notes[selectedKey] = val;
  else delete notes[selectedKey];
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  renderCalendar();
  $("daySheet").classList.remove("open");
});

$("btnDeleteNote").addEventListener("click", () => {
  delete notes[selectedKey];
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  $("noteInput").value = "";
  renderCalendar();
});

$("btnPrevMonth").addEventListener("click", () => {
  viewMonth--;
  if (viewMonth < 1) { viewMonth = 13; viewYear--; }
  renderCalendar();
});

$("btnNextMonth").addEventListener("click", () => {
  viewMonth++;
  if (viewMonth > 13) { viewMonth = 1; viewYear++; }
  renderCalendar();
});

$("btnToday").addEventListener("click", () => {
  viewYear = todayEth.year; viewMonth = todayEth.month;
  renderCalendar();
});

$("btnToggleGeez").addEventListener("click", (e) => {
  useGeez = !useGeez;
  e.target.textContent = `ግዕዝ: ${useGeez ? "ON" : "OFF"}`;
  renderTodayStrip(); renderCalendar();
});

$("btnToggleMonthly").addEventListener("click", (e) => {
  showMonthly = !showMonthly;
  e.target.textContent = `መታሰቢያ: ${showMonthly ? "ON" : "OFF"}`;
  e.target.classList.toggle("active", showMonthly);
  renderTodayStrip(); renderCalendar();
});

$("btnExportNotes").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "habesha-calendar-notes.json";
  a.click();
  URL.revokeObjectURL(url);
});

$("btnToGreg").addEventListener("click", () => {
  const parts = ($("convEthDate").value || "").trim().split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    $("convResult").textContent = "ቅርጸት: 2019-01-01";
    return;
  }
  const jdn = ethiopianToJDN(parts[0], parts[1], parts[2]);
  const g = jdnToGregorian(jdn);
  $("convResult").textContent = `${g.year}-${String(g.month).padStart(2, "0")}-${String(g.day).padStart(2, "0")}`;
});

renderWeekdays();
renderTodayStrip();
renderCalendar();
