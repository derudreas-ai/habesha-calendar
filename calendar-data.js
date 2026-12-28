export const ETH_MONTHS_AM = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

export const ETH_MONTHS_EN = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit",
  "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"
];

export const WEEKDAYS_AM = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"];

export function toGeez(num) {
  num = Math.floor(Number(num) || 0);
  if (num <= 0) return String(num);
  const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
  const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፯", "፰", "፺"];

  const below100 = (n) => {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return (tens[t] || "") + (ones[o] || "");
  };

  if (num < 100) return below100(num);
  if (num < 10000) {
    const h = Math.floor(num / 100);
    const rem = num % 100;
    const hStr = (h === 1 ? "" : below100(h)) + "፻";
    return hStr + (rem ? below100(rem) : "");
  }
  return String(num);
}

export function gregorianToJDN(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export function jdnToGregorian(jdn) {
  const f = jdn + 1401 + Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38;
  const e = 4 * f + 3;
  const g = Math.floor((e % 1461) / 4);
  const h = 5 * g + 2;
  const day = Math.floor((h % 153) / 5) + 1;
  const month = ((Math.floor(h / 153) + 2) % 12) + 1;
  const year = Math.floor(e / 1461) - 4716 + Math.floor((14 - month) / 12);
  return { year, month, day };
}

const ETH_EPOCH = 1724221;

export function ethiopianToJDN(year, month, day) {
  return ETH_EPOCH + 365 * (year - 1) + Math.floor(year / 4) + 30 * (month - 1) + (day - 1);
}

export function jdnToEthiopian(jdn) {
  const r = (jdn - ETH_EPOCH) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year = 4 * Math.floor((jdn - ETH_EPOCH) / 1461) + Math.floor(r / 365) + 1 - Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  return { year, month, day };
}

export function ethiopianMonthDays(year, month) {
  if (month >= 1 && month <= 12) return 30;
  return year % 4 === 3 ? 6 : 5;
}

export function getFasikaEthDate(ethYear) {
  const gregYear = ethYear + 7;
  const a = gregYear % 19;
  const b = gregYear % 7;
  const c = gregYear % 4;
  const d = (19 * a + 16) % 30;
  const e = (2 * c + 4 * b + 6 * d) % 7;
  const julianDay = 22 + d + e;
  const jMonth = julianDay > 31 ? 4 : 3;
  const jDay = julianDay > 31 ? julianDay - 31 : julianDay;
  const aj = Math.floor((14 - jMonth) / 12);
  const yj = gregYear + 4800 - aj;
  const mj = jMonth + 12 * aj - 3;
  const jdn = jDay + Math.floor((153 * mj + 2) / 5) + 365 * yj + Math.floor(yj / 4) - 32083;
  return jdnToEthiopian(jdn);
}

export const FIXED_ETH_HOLIDAYS = {
  "1-1": { am: "እንቁጣጣሽ (አዲስ ዓመት)", en: "Enkutatash", type: "holiday", icon: "cross_gold" },
  "1-17": { am: "መስቀል", en: "Meskel", type: "holiday", icon: "cross_fire" },
  "4-29": { am: "ገና (ልደት)", en: "Genna / Christmas", type: "holiday", icon: "cross_gold" },
  "5-11": { am: "ጥምቀት", en: "Timkat / Epiphany", type: "holiday", icon: "cross_gold" },
  "5-12": { am: "ቃና ዘገሊላ", en: "Qana Zegelila", type: "holiday", icon: "cross_gold" },
  "6-23": { am: "የዓድዋ ድል በዓል", en: "Adwa Victory Day", type: "holiday", icon: "cross_gold" },
  "8-27": { am: "የአርበኞች ቀን", en: "Patriots Day", type: "holiday", icon: "cross_gold" },
  "9-20": { am: "ግንቦት 20", en: "Ginbot 20", type: "holiday", icon: "cross_gold" }
};

export const MONTHLY_COMMEMORATIONS = {
  1: { am: "ልደታ", en: "Lidata", type: "commemoration", icon: "cross" },
  3: { am: "በዓለ እግዚአብሔር አብ", en: "God the Father", type: "commemoration", icon: "cross" },
  5: { am: "አቡነ ገብረ መንፈስ ቅዱስ", en: "Abune Gebre Menfes Kidus", type: "commemoration", icon: "cross" },
  7: { am: "ሥላሴ", en: "Selassie", type: "commemoration", icon: "cross" },
  12: { am: "ቅዱስ ሚካኤል", en: "St. Michael", type: "commemoration", icon: "cross" },
  13: { am: "እግዚአብሔር አብ", en: "God the Father", type: "commemoration", icon: "cross" },
  14: { am: "አቡነ አረጋዊ", en: "Abune Aregawi", type: "commemoration", icon: "cross" },
  16: { am: "ኪዳነ ምሕረት", en: "Kidane Mehret", type: "commemoration", icon: "cross" },
  19: { am: "ቅዱስ ገብርኤል", en: "St. Gabriel", type: "commemoration", icon: "cross" },
  21: { am: "ቅድስት ማርያም", en: "St. Mary", type: "commemoration", icon: "cross" },
  23: { am: "ቅዱስ ጊዮርጊስ", en: "St. George", type: "commemoration", icon: "cross" },
  24: { am: "ተክለ ሃይማኖት", en: "Tekle Haymanot", type: "commemoration", icon: "cross" },
  27: { am: "መድኃኔዓለም", en: "Medhane Alem", type: "commemoration", icon: "cross_fire" },
  29: { am: "በዓለ ወልድ / አርሴማ", en: "Feast of the Son / Arsima", type: "commemoration", icon: "cross" },
  30: { am: "መጥምቁ ዮሐንስ", en: "St. John", type: "commemoration", icon: "cross" }
};

export const SPECIAL_OVERRIDES = {
  "12-4": { am: "ቅድስት አርሴማ", en: "St. Arsima", type: "holiday", icon: "cross_gold" },
  "3-3": { am: "እግዚአብሔር አብ (ዓመታዊ)", en: "God the Father (Annual)", type: "holiday", icon: "cross_gold" }
};

export function getEventsForEthDate(year, month, day, showMonthly = true) {
  const key = `${month}-${day}`;
  const out = [];
  if (FIXED_ETH_HOLIDAYS[key]) out.push(FIXED_ETH_HOLIDAYS[key]);
  if (SPECIAL_OVERRIDES[key]) out.push(SPECIAL_OVERRIDES[key]);

  const fasika = getFasikaEthDate(year);
  if (fasika.month === month && fasika.day === day) {
    out.push({ am: "ፋሲካ (ትንሣኤ)", en: "Fasika (Easter)", type: "holiday", icon: "cross_fire" });
  }

  if (showMonthly && MONTHLY_COMMEMORATIONS[day]) {
    out.push(MONTHLY_COMMEMORATIONS[day]);
  }
  return out;
}

export function getSvgMarkup(iconKey = "cross", isHoliday = false, styleMode = "cross") {
  if (styleMode === "clean") return "";

  const accent = isHoliday || iconKey === "cross_gold" || iconKey === "cross_fire"
    ? "var(--gold)"
    : "var(--teal)";
  const fillSoft = isHoliday || iconKey === "cross_gold" || iconKey === "cross_fire"
    ? "rgba(229, 184, 75, 0.14)"
    : "rgba(31, 163, 139, 0.12)";

  if (styleMode === "minimal") {
    return `
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M12 4v16M5 12h14"/>
      </svg>
    `;
  }

  const rays = iconKey === "cross_fire"
    ? `<path d="M8.2 8.2l2.1 2.1M23.8 8.2l-2.1 2.1M8.2 23.8l2.1-2.1M23.8 23.8l-2.1-2.1" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>`
    : "";

  return `
    <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="${fillSoft}" stroke="${accent}" stroke-width="1.3"/>
      <path
        d="M14.2 5.5h3.6v5.2h5.2v3.6h-5.2v5.2h-3.6v-5.2H9v-3.6h5.2V5.5z"
        fill="${accent}"
      />
      <circle cx="16" cy="16" r="2.2" fill="var(--surface)"/>
      ${rays}
    </svg>
  `;
}
