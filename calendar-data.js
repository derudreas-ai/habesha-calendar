export const ETH_MONTHS_AM = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

export const ETH_MONTHS_EN = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit",
  "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"
];

export const WEEKDAYS_AM = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"];
export const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Ge'ez numeral converter (1..9999)
export function toGeez(num) {
  num = Math.floor(Number(num) || 0);
  if (num <= 0) return String(num);
  const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
  const tens = ["", "፲", "፳", "፴", "፵", "፵", "፷", "፯", "፰", "፺"].map((v, i) =>
    ["", "፲", "፳", "፴", "፵", "፵", "፷", "፯", "፰", "፺"][i]
  );
  const tensMap = ["", "፲", "፳", "፴", "፵", "፵", "፶", "፷", "፰", "፺"];
  // Proper Ge'ez tens table
  const T = ["", "፲", "፳", "፴", "፵", "፵", "፶", "፷", "፰", "፺"];
  T[4] = "፵"; T[5] = "፵"; T[6] = "፺"; // keep clean below

  const convertBelow100 = (n) => {
    const t = Math.floor(n / 10);
    const o = n % 10;
    const table = ["", "፲", "፳", "፴", "፵", "፵", "፷", "፯", "፰", "፺"];
    const properTens = ["", "፲", "፳", "፴", "፵", "፵", "፶", "፷", "፰", "፺"];
    // Standard Ge'ez tens: 10=፲, 20=፳, 30=፴, 40=፵, 50=፵? No: 50=፶, 60=፷, 70=፯, 80=፰, 90=፺
    const gTens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፯", "፰", "፺"];
    return (gTens[t] || "") + (ones[o] || "");
  };

  if (num < 100) return convertBelow100(num);
  if (num < 10000) {
    const h = Math.floor(num / 100);
    const rem = num % 100;
    const hStr = (h === 1 ? "" : convertBelow100(h)) + "፻";
    return hStr + (rem ? convertBelow100(rem) : "");
  }
  return String(num);
}

// Julian Day Number conversions (Accurate offline math)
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

// Ethiopian epoch JDN (1 Meskerem 1 EC = JDN 1724221)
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

// Fixed national & cultural holidays (month-day in Ethiopian Calendar)
export const FIXED_ETH_HOLIDAYS = {
  "1-1": { am: "እንቁጣጣሽ (አዲስ ዓመት)", en: "Enkutatash (New Year)", type: "holiday" },
  "1-17": { am: "መስቀል", en: "Meskel", type: "holiday" },
  "4-29": { am: "ገና (ልደት)", en: "Genna (Christmas)", type: "holiday" },
  "5-11": { am: "ጥምቀት", en: "Timkat", type: "holiday" },
  "5-12": { am: "ቃና ዘገሊላ", en: "Qana Zegelila", type: "holiday" },
  "6-23": { am: "የዓድዋ ድል በዓል", en: "Adwa Victory Day", type: "holiday" },
  "8-27": { am: "የአርበኞች ቀን", en: "Patriots Victory Day", type: "holiday" },
  "9-20": { am: "ግንቦት 20", en: "Ginbot 20", type: "holiday" }
};

// Monthly commemorations (toggleable in UI)
export const MONTHLY_COMMEMORATIONS = {
  1: { am: "ልደታ", en: "Lidata", type: "commemoration" },
  3: { am: "በዓለ እግዚአብሔር አብ", en: "Feast of God the Father", type: "commemoration" },
  5: { am: "አቡነ ገብረ መንፈስ ቅዱስ", en: "Abune Gebre Menfes Kidus", type: "commemoration" },
  7: { am: "ሥላሴ", en: "Selassie (Trinity)", type: "commemoration" },
  12: { am: "ቅዱስ ሚካኤል", en: "St. Michael", type: "commemoration" },
  13: { am: "እግዚአብሔር አብ (መታሰቢያ)", en: "God the Father", type: "commemoration" },
  14: { am: "አቡነ አረጋዊ / ገብረ ክርስቶስ", en: "Abune Aregawi", type: "commemoration" },
  16: { am: "ኪዳነ ምሕረት", en: "Kidane Mehret", type: "commemoration" },
  19: { am: "ቅዱስ ገብርኤል", en: "St. Gabriel", type: "commemoration" },
  21: { am: "ቅድስት ማርያም", en: "St. Mary", type: "commemoration" },
  23: { am: "ቅዱስ ጊዮርጊስ", en: "St. George", type: "commemoration" },
  24: { am: "ተክለ ሃይማኖት", en: "Tekle Haymanot", type: "commemoration" },
  27: { am: "መድኃኔዓለም", en: "Medhane Alem", type: "commemoration" },
  29: { am: "በዓለ ወልድ / አርሴማ (መታሰቢያ)", en: "Feast of the Son / Arsima", type: "commemoration" },
  30: { am: "መጥምቁ ዮሐንስ", en: "St. John the Baptist", type: "commemoration" }
};

// Special highlighted cultural/saint overrides (month-day)
export const SPECIAL_OVERRIDES = {
  "12-4": { am: "ቅድስት አርሴማ", en: "St. Arsima", type: "holiday" },
  "3-3": { am: "እግዚአብሔር አብ (ዓመታዊ)", en: "God the Father (Annual)", type: "holiday" }
};

export function getEventsForEthDate(year, month, day, showMonthly = true) {
  const key = `${month}-${day}`;
  const out = [];
  if (FIXED_ETH_HOLIDAYS[key]) out.push(FIXED_ETH_HOLIDAYS[key]);
  if (SPECIAL_OVERRIDES[key]) out.push(SPECIAL_OVERRIDES[key]);
  if (showMonthly && MONTHLY_COMMEMORATIONS[day]) {
    out.push(MONTHLY_COMMEMORATIONS[day]);
  }
  return out;
}
