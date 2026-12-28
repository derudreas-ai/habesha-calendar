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
  tens[7] = "፯"; // keep clean below
  const gTens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፯", "፰", "፺"];
  gTens[7] = "፯";
  const properTens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፰", "፰", "፺"];
  // Standard Ge'ez tens: 10=፲, 20=፳, 30=፴, 40=፵, 50=፶, 60=፷, 70=፯, 80=፰, 90=፺
  const stdTens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፯", "፰", "፺"];

  const below100 = (n) => {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return (stdTens[t] || "") + (ones[o] || "");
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

// Compute Orthodox Easter (Fasika) in Ethiopian calendar using Gauss/JDN approximation
export function getFasikaEthDate(ethYear) {
  const gregYear = ethYear + 7;
  const a = gregYear % 19;
  const b = gregYear % 7;
  const c = gregYear % 4;
  const d = (19 * a + 16) % 30;
  const e = (2 * c + 4 * b + 6 * d) % 7;
  const julianDay = 22 + d + e; // March/April Julian
  const jMonth = julianDay > 31 ? 4 : 3;
  const jDay = julianDay > 31 ? julianDay - 31 : julianDay;
  // Julian to JDN
  const aj = Math.floor((14 - jMonth) / 12);
  const yj = gregYear + 4800 - aj;
  const mj = jMonth + 12 * aj - 3;
  const jdn = jDay + Math.floor((153 * mj + 2) / 5) + 365 * yj + Math.floor(yj / 4) - 32083;
  return jdnToEthiopian(jdn);
}

export const FIXED_ETH_HOLIDAYS = {
  "1-1": { am: "እንቁጣጣሽ (አዲስ ዓመት)", en: "Enkutatash", type: "holiday", icon: "sun" },
  "1-17": { am: "መስቀል", en: "Meskel", type: "holiday", icon: "cross_fire" },
  "4-29": { am: "ገና (ልደት)", en: "Genna / Christmas", type: "holiday", icon: "star" },
  "5-11": { am: "ጥምቀት", en: "Timkat / Epiphany", type: "holiday", icon: "cross_water" },
  "5-12": { am: "ቃና ዘገሊላ", en: "Qana Zegelila", type: "holiday", icon: "chalice" },
  "6-23": { am: "የዓድዋ ድል በዓል", en: "Adwa Victory Day", type: "holiday", icon: "crown" },
  "8-27": { am: "የአርበኞች ቀን", en: "Patriots Day", type: "holiday", icon: "crown" },
  "9-20": { am: "ግንቦት 20", en: "Ginbot 20", type: "holiday", icon: "sun" }
};

export const MONTHLY_COMMEMORATIONS = {
  1: { am: "ልደታ", en: "Lidata", type: "commemoration", icon: "star" },
  3: { am: "በዓለ እግዚአብሔር አብ", en: "God the Father", type: "commemoration", icon: "trinity" },
  5: { am: "አቡነ ገብረ መንፈስ ቅዱስ", en: "Abune Gebre Menfes Kidus", type: "commemoration", icon: "book" },
  7: { am: "ሥላሴ", en: "Selassie / Trinity", type: "commemoration", icon: "trinity" },
  12: { am: "ቅዱስ ሚካኤል", en: "St. Michael", type: "commemoration", icon: "wings" },
  13: { am: "እግዚአብሔር አብ", en: "God the Father", type: "commemoration", icon: "trinity" },
  14: { am: "አቡነ አረጋዊ", en: "Abune Aregawi", type: "commemoration", icon: "book" },
  16: { am: "ኪዳነ ምሕረት", en: "Kidane Mehret", type: "commemoration", icon: "cross" },
  19: { am: "ቅዱስ ገብርኤል", en: "St. Gabriel", type: "commemoration", icon: "wings" },
  21: { am: "ቅድስት ማርያም", en: "St. Mary", type: "commemoration", icon: "crown" },
  23: { am: "ቅዱስ ጊዮርጊስ", en: "St. George", type: "commemoration", icon: "cross" },
  24: { am: "ተክለ ሃይማኖት", en: "Tekle Haymanot", type: "commemoration", icon: "book" },
  27: { am: "መድኃኔዓለም", en: "Medhane Alem", type: "commemoration", icon: "cross_fire" },
  29: { am: "በዓለ ወልድ / አርሴማ", en: "Feast of the Son / Arsima", type: "commemoration", icon: "crown" },
  30: { am: "መጥምቁ ዮሐንስ", en: "St. John", type: "commemoration", icon: "cross_water" }
};

export const SPECIAL_OVERRIDES = {
  "12-4": { am: "ቅድስት አርሴማ", en: "St. Arsima", type: "holiday", icon: "crown" },
  "3-3": { am: "እግዚአብሔር አብ (ዓመታዊ)", en: "God the Father (Annual)", type: "holiday", icon: "trinity" }
};

export function getEventsForEthDate(year, month, day, showMonthly = true) {
  const key = `${month}-${day}`;
  const out = [];
  if (FIXED_ETH_HOLIDAYS[key]) out.push(FIXED_ETH_HOLIDAYS[key]);
  if (SPECIAL_OVERRIDES[key]) out.push(SPECIAL_OVERRIDES[key]);

  const fasika = getFasikaEthDate(year);
  if (fasika.month === month && fasika.day === day) {
    out.push({ am: "ፋሲካ (ትንሣኤ)", en: "Fasika (Easter)", type: "holiday", icon: "fasika" });
  }

  if (showMonthly && MONTHLY_COMMEMORATIONS[day]) {
    out.push(MONTHLY_COMMEMORATIONS[day]);
  }
  return out;
}

// Inline SVG art generator (no external image files needed)
export function getSvgMarkup(iconKey, isHoliday = false) {
  const stroke = isHoliday ? "var(--gold)" : "var(--teal)";
  const map = {
    cross_fire: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round"><path d="M12 3v18M5 9h14"/><circle cx="12" cy="5" r="2" fill="${stroke}"/></svg>`,
    cross_water: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round"><path d="M12 3v18M6 10h12"/><path d="M5 19c2-1.5 4-1.5 7 0s5 1.5 7 0"/></svg>`,
    fasika: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M6 8h12"/><circle cx="12" cy="14" r="5" stroke-dasharray="2 2"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"><path d="M3 18l2-10 5 5 2-7 2 7 5-5 2 10H3z"/><path d="M4 21h16"/></svg>`,
    trinity: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2"><circle cx="12" cy="8" r="4"/><circle cx="8" cy="15" r="4"/><circle cx="16" cy="15" r="4"/></svg>`,
    star: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2"><path d="M12 2l2.8 6.4L22 9.3l-5.4 4.7L18.2 21 12 17.3 5.8 21l1.6-7L2 9.3l7.2-.9L12 2z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>`,
    wings: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"><path d="M12 6v14M12 8C8 5 4 6 2 9c3 1 5 3 6 6M12 8c4-3 8-2 10 1-3 1-5 3-6 6"/></svg>`,
    book: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"><path d="M4 6a2 2 0 0 1 2-2h6v16H6a2 2 0 0 1-2-2V6zm16 0a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 0 2-2V6z"/></svg>`,
    chalice: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"><path d="M6 4h12v3a6 6 0 0 1-12 0V4zM12 13v7M8 20h8"/></svg>`,
    cross: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v18M5 10h14"/></svg>`
  };
  return map[iconKey] || map.cross;
}
