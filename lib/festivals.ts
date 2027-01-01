// Poya days, religious festivals and national days, with the wish shown on the
// home page that day. Dates are Sri Lankan dates (yyyy-mm-dd).
//
// EVERY YEAR: when the government gazettes next year's holidays, add them to
// DATED below. Poya, Hindu and Islamic dates move each year and cannot be worked
// out by the website. Until they are added, those wishes simply do not show.

export type FestivalArt = "moon" | "lanterns" | "crescent" | "lamps" | "sun" | "christmas" | "fireworks" | "flag" | "dawn";

export type Festival = { title: string; sinhala: string; tamil: string; message: string; art: FestivalArt };

const poya = (name: string, sinhalaName: string, art: FestivalArt = "moon"): Festival => ({
  title: `Blessed ${name} Full Moon Poya Day`,
  sinhala: `පින්බර ${sinhalaName} පුර පසළොස්වක පොහොය දිනයක් වේවා!`,
  tamil: "பௌர்ணமி தின நல்வாழ்த்துக்கள்!",
  message: "May the full moon bring peace, kindness and calm to you and your family.",
  art,
});

const POYA = {
  duruthu: poya("Duruthu", "දුරුතු"),
  navam: poya("Navam", "නවම්"),
  madin: poya("Madin", "මැදින්"),
  bak: poya("Bak", "බක්"),
  vesak: poya("Vesak", "වෙසක්", "lanterns"),
  poson: poya("Poson", "පොසොන්", "lanterns"),
  esala: poya("Esala", "ඇසළ"),
  nikini: poya("Nikini", "නිකිණි"),
  binara: poya("Binara", "බිනර"),
  vap: poya("Vap", "වප්"),
  ill: poya("Ill", "ඉල්"),
  unduvap: poya("Unduvap", "උඳුවප්"),
};

const PONGAL: Festival = {
  title: "Happy Thai Pongal",
  sinhala: "සුබ තෛපොංගල් දිනයක් වේවා!",
  tamil: "இனிய தைப்பொங்கல் நல்வாழ்த்துக்கள்!",
  message: "Wishing you a bright harvest of health, happiness and prosperity.",
  art: "sun",
};
const SIVARATHRI: Festival = {
  title: "Blessed Maha Sivarathri",
  sinhala: "සුබ මහා ශිවරාත්‍රී දිනයක් වේවා!",
  tamil: "மகா சிவராத்திரி நல்வாழ்த்துக்கள்!",
  message: "May this holy night bring light and blessings to your home.",
  art: "lamps",
};
const EID_FITR: Festival = {
  title: "Eid Mubarak - Id-Ul-Fitr",
  sinhala: "සුබ ඊද්-උල්-ෆිතර් උත්සවයක් වේවා!",
  tamil: "இனிய நோன்புப் பெருநாள் நல்வாழ்த்துக்கள்!",
  message: "Wishing you and your family peace, joy and blessings this Ramazan festival.",
  art: "crescent",
};
const EID_ALHA: Festival = {
  title: "Eid Mubarak - Id-Ul-Alha",
  sinhala: "සුබ හජ් උත්සවයක් වේවා!",
  tamil: "இனிய ஹஜ்ஜுப் பெருநாள் நல்வாழ்த்துக்கள்!",
  message: "Wishing you and your family peace and blessings this Hajj festival.",
  art: "crescent",
};
const MILAD: Festival = {
  title: "Milad-Un-Nabi wishes",
  sinhala: "සුබ මීලාද්-උන්-නබි දිනයක් වේවා!",
  tamil: "மீலாதுன் நபி நல்வாழ்த்துக்கள்!",
  message: "Wishing you peace, mercy and blessings on this holy day.",
  art: "crescent",
};
const AVURUDU_EVE: Festival = {
  title: "Sinhala & Tamil New Year wishes",
  sinhala: "සුබ අලුත් අවුරුද්දක් වේවා!",
  tamil: "இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!",
  message: "Wishing you a joyful season with family, good food and good fortune.",
  art: "sun",
};
const AVURUDU: Festival = { ...AVURUDU_EVE, title: "Happy Sinhala & Tamil New Year" };
const GOOD_FRIDAY: Festival = {
  title: "Good Friday",
  sinhala: "මහ සිකුරාදා",
  tamil: "புனித வெள்ளி",
  message: "We join our Christian friends in prayer and reflection today.",
  art: "dawn",
};
const EASTER: Festival = {
  title: "Happy Easter",
  sinhala: "සුබ පාස්කු මංගල්‍යයක් වේවා!",
  tamil: "இனிய உயிர்த்த ஞாயிறு நல்வாழ்த்துக்கள்!",
  message: "Wishing you new hope, peace and joy this Easter.",
  art: "dawn",
};
const DEEPAVALI: Festival = {
  title: "Happy Deepavali",
  sinhala: "සුබ දීපාවලියක් වේවා!",
  tamil: "இனிய தீபாவளி நல்வாழ்த்துக்கள்!",
  message: "May the festival of lights fill your home with joy and prosperity.",
  art: "lamps",
};
const CHRISTMAS: Festival = {
  title: "Merry Christmas",
  sinhala: "සුබ නත්තලක් වේවා!",
  tamil: "இனிய கிறிஸ்துமஸ் நல்வாழ்த்துக்கள்!",
  message: "Wishing you and your family peace, love and joy this Christmas.",
  art: "christmas",
};

// Same date every year (mm-dd)
const YEARLY: Record<string, Festival> = {
  "01-01": {
    title: "Happy New Year",
    sinhala: "සුබ නව වසරක් වේවා!",
    tamil: "இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!",
    message: "Thank you for being with Denula. Wishing you health, happiness and success this year.",
    art: "fireworks",
  },
  "02-04": {
    title: "Happy Independence Day, Sri Lanka",
    sinhala: "සුබ නිදහස් දිනයක් වේවා!",
    tamil: "இனிய சுதந்திர தின நல்வாழ்த்துக்கள்!",
    message: "Celebrating our motherland together, as one nation.",
    art: "flag",
  },
  "05-01": {
    title: "Happy May Day",
    sinhala: "සුබ කම්කරු දිනයක් වේවා!",
    tamil: "இனிய தொழிலாளர் தின நல்வாழ்த்துக்கள்!",
    message: "Thank you to every worker who builds our country.",
    art: "flag",
  },
  "12-24": { ...CHRISTMAS, title: "Christmas Eve wishes" },
  "12-25": CHRISTMAS,
};

const DATED: Record<string, Festival> = {
  // 2027 - public holiday list
  "2027-01-15": PONGAL,
  "2027-01-22": POYA.duruthu,
  "2027-02-20": POYA.navam,
  "2027-03-06": SIVARATHRI,
  "2027-03-10": EID_FITR,
  "2027-03-22": POYA.madin,
  "2027-03-26": GOOD_FRIDAY,
  "2027-03-28": EASTER,
  "2027-04-13": AVURUDU_EVE,
  "2027-04-14": AVURUDU,
  "2027-04-20": POYA.bak,
  "2027-05-17": EID_ALHA,
  "2027-05-19": POYA.vesak,
  "2027-05-20": { ...POYA.vesak, title: "Happy Vesak" },
  "2027-06-18": POYA.poson,
  "2027-07-18": POYA.esala,
  "2027-08-15": MILAD,
  "2027-08-16": POYA.nikini,
  "2027-09-15": POYA.binara,
  "2027-10-15": POYA.vap,
  "2027-10-28": DEEPAVALI,
  "2027-11-13": POYA.ill,
  "2027-12-13": POYA.unduvap,
  // 2028 - add from the gazette when it is published
};

export const festivalOn = (day: string): Festival | null => DATED[day] ?? YEARLY[day.slice(5)] ?? null;
