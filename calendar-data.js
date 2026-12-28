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
  const below100 = (n) => (tens[Math.floor(n / 10)] || "") + (ones[n % 10] || "");
  if (num < 100) return below100(num);
  if (num < 10000) {
    const h = Math.floor(num / 100);
    const rem = num % 100;
    return (h === 1 ? "" : below100(h)) + "፻" + (rem ? below100(rem) : "");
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

export function getFastingInfo(ethYear, ethMonth, ethDay, jdn) {
  const dow = (jdn + 1) % 7; // 0=Sun, 3=Wed, 5=Fri
  const fasika = getFasikaEthDate(ethYear);
  const fasikaJDN = ethiopianToJDN(fasika.year, fasika.month, fasika.day);
  const diffFromFasika = jdn - fasikaJDN;

  // ዐቢይ ጾም (55 days before Fasika up to day before Fasika)
  if (diffFromFasika >= -55 && diffFromFasika < 0) {
    return { isFast: true, labelAm: "ጾም (ዐቢይ ጾም)", labelEn: "Fast (Great Lent)" };
  }
  // ጾመ ፍልሰታ (Nehase 1 - 15)
  if (ethMonth === 12 && ethDay >= 1 && ethDay <= 15) {
    return { isFast: true, labelAm: "ጾም (ፍልሰታ)", labelEn: "Fast (Assumption)" };
  }
  // ጾመ ነቢያት / ገና (Hidar 15 - Tahsas 28)
  if ((ethMonth === 3 && ethDay >= 15) || (ethMonth === 4 && ethDay <= 28)) {
    return { isFast: true, labelAm: "ጾም (ነቢያት / ገና)", labelEn: "Fast (Nativity)" };
  }
  // Weekly Wednesday & Friday fast (except Fasika itself)
  if ((dow === 3 || dow === 5) && diffFromFasika !== 0) {
    return { isFast: true, labelAm: "ጾም (ረቡዕ/ዓርብ)", labelEn: "Fast (Wed/Fri)" };
  }
  return { isFast: false, labelAm: "ፍስክ", labelEn: "Non-fasting" };
}

export const FIXED_ETH_HOLIDAYS = {
  "1-1": { am: "እንቁጣጣሽ (አዲስ ዓመት)", en: "Enkutatash", type: "holiday" },
  "1-17": { am: "መስቀል", en: "Meskel", type: "holiday" },
  "4-29": { am: "ገና (ልደት)", en: "Genna / Christmas", type: "holiday" },
  "5-11": { am: "ጥምቀት", en: "Timkat / Epiphany", type: "holiday" },
  "5-12": { am: "ቃና ዘገሊላ", en: "Qana Zegelila", type: "holiday" },
  "6-23": { am: "የዓድዋ ድል በዓል", en: "Adwa Victory Day", type: "holiday" },
  "8-27": { am: "የአርበኞች ቀን", en: "Patriots Day", type: "holiday" },
  "9-20": { am: "ግንቦት 20", en: "Ginbot 20", type: "holiday" }
};

export const MONTHLY_COMMEMORATIONS = {
  1: { am: "ልደታ", en: "Lidata", type: "commemoration" },
  2: { am: "ታዴዎስ", en: "Thaddeus", type: "commemoration" },
  3: { am: "በዓለ እግዚአብሔር አብ", en: "God the Father", type: "commemoration" },
  4: { am: "ዮሐንስ ወልደ ነጎድጓድ", en: "St. John the Evangelist", type: "commemoration" },
  5: { am: "አቡነ ገብረ መንፈስ ቅዱስ", en: "Abune Gebre Menfes Kidus", type: "commemoration" },
  6: { am: "ቁስቋም · ቅድስት አርሴማ", en: "Kuskwam · St. Arsima", type: "commemoration" },
  7: { am: "ሥላሴ", en: "Selassie (Trinity)", type: "commemoration" },
  8: { am: "አባ ኪሮስ", en: "Abba Kiros", type: "commemoration" },
  9: { am: "አስተርእዮ / ቶማስ", en: "Thomas", type: "commemoration" },
  10: { am: "መስቀለ ኢየሱስ", en: "Cross of Jesus", type: "commemoration" },
  11: { am: "ሐና እና ኢያቄም", en: "Hannah & Joachim", type: "commemoration" },
  12: { am: "ቅዱስ ሚካኤል", en: "St. Michael", type: "commemoration" },
  13: { am: "እግዚአብሔር አብ / ዘካርያስ", en: "God the Father / Zechariah", type: "commemoration" },
  14: { am: "አቡነ አረጋዊ / ገብረ ክርስቶስ", en: "Abune Aregawi", type: "commemoration" },
  15: { am: "ቂርቆስ", en: "Kirkos", type: "commemoration" },
  16: { am: "ኪዳነ ምሕረት", en: "Kidane Mehret", type: "commemoration" },
  17: { am: "እስጢፋኖስ", en: "Stephen", type: "commemoration" },
  18: { am: "ኤውስጣቴዎስ", en: "Ewostatewos", type: "commemoration" },
  19: { am: "ቅዱስ ገብርኤል", en: "St. Gabriel", type: "commemoration" },
  20: { am: "ሕንጸተ ቤተክርስቲያን", en: "Consecration of Church", type: "commemoration" },
  21: { am: "ቅድስት ማርያም", en: "St. Mary", type: "commemoration" },
  22: { am: "ቅዱስ ዑራኤል / ደቅስዮስ", en: "St. Urael", type: "commemoration" },
  23: { am: "ቅዱስ ጊዮርጊስ", en: "St. George", type: "commemoration" },
  24: { am: "ተክለ ሃይማኖት", en: "Tekle Haymanot", type: "commemoration" },
  25: { am: "መርቆሬዎስ", en: "Merkorios", type: "commemoration" },
  26: { am: "አባ ሰላማ / ዮሴፍ", en: "Abba Selama", type: "commemoration" },
  27: { am: "መድኃኔዓለም", en: "Medhane Alem", type: "commemoration" },
  28: { am: "አማኑኤል", en: "Emmanuel", type: "commemoration" },
  29: { am: "በዓለ ወልድ / አርሴማ", en: "Feast of the Son / Arsima", type: "commemoration" },
  30: { am: "መጥምቁ ዮሐንስ", en: "St. John the Baptist", type: "commemoration" }
};

export const PAGUME_COMMEMORATION = {
  am: "ጳጉሜ — ዓመታዊ የመሰናበቻ/የተስፋ ቀናት",
  en: "Pagume — Epagomenal Days",
  type: "commemoration"
};

export const SPECIAL_OVERRIDES = {
  "12-4": { am: "ቅድስት አርሴማ (ዓመታዊ)", en: "St. Arsima (Annual)", type: "holiday" },
  "3-3": { am: "እግዚአብሔር አብ (ዓመታዊ)", en: "God the Father (Annual)", type: "holiday" }
};

export function getEventsForEthDate(year, month, day, showMonthly = true) {
  const key = `${month}-${day}`;
  const out = [];
  if (FIXED_ETH_HOLIDAYS[key]) out.push(FIXED_ETH_HOLIDAYS[key]);
  if (SPECIAL_OVERRIDES[key]) out.push(SPECIAL_OVERRIDES[key]);

  const fasika = getFasikaEthDate(year);
  if (fasika.month === month && fasika.day === day) {
    out.push({ am: "ፋሲካ (ትንሣኤ)", en: "Fasika (Easter)", type: "holiday" });
  }

  if (showMonthly) {
    if (month === 13) out.push(PAGUME_COMMEMORATION);
    else if (MONTHLY_COMMEMORATIONS[day]) out.push(MONTHLY_COMMEMORATIONS[day]);
  }
  return out;
}
