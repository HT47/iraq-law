import type { Lang } from "./i18n";
import type { Jurisdiction } from "./data";

// [id, governorate id, region, en, fr, ar, kurdish (Sorani/Badini share the script name)]
type Row = [string, string, Jurisdiction, string, string, string, string];
const rows: Row[] = [
  ["erbil", "erbil", "kurdistan", "Erbil", "Erbil", "أربيل", "هەولێر"],
  ["soran", "erbil", "kurdistan", "Soran", "Soran", "سوران", "سۆران"],
  ["koya", "erbil", "kurdistan", "Koya", "Koya", "كويسنجق", "کۆیە"],
  ["shaqlawa", "erbil", "kurdistan", "Shaqlawa", "Shaqlawa", "شقلاوة", "شەقڵاوە"],
  ["rawanduz", "erbil", "kurdistan", "Rawanduz", "Rawanduz", "راوندوز", "ڕەواندز"],
  ["sulaymaniyah", "sulaymaniyah", "kurdistan", "Sulaymaniyah", "Souleimaniye", "السليمانية", "سلێمانی"],
  ["ranya", "sulaymaniyah", "kurdistan", "Ranya", "Ranya", "رانية", "ڕانیە"],
  ["kalar", "sulaymaniyah", "kurdistan", "Kalar", "Kalar", "كلار", "کەلار"],
  ["chamchamal", "sulaymaniyah", "kurdistan", "Chamchamal", "Chamchamal", "جمجمال", "چەمچەماڵ"],
  ["penjwen", "sulaymaniyah", "kurdistan", "Penjwen", "Penjwen", "بنجوين", "پێنجوێن"],
  ["duhok", "duhok", "kurdistan", "Duhok", "Duhok", "دهوك", "دهۆک"],
  ["zakho", "duhok", "kurdistan", "Zakho", "Zakho", "زاخو", "زاخۆ"],
  ["amedi", "duhok", "kurdistan", "Amedi", "Amadiya", "العمادية", "ئامێدی"],
  ["akre", "duhok", "kurdistan", "Akre", "Akre", "عقرة", "ئاکرێ"],
  ["semel", "duhok", "kurdistan", "Semel", "Simele", "سميل", "سێمێل"],
  ["halabja", "halabja", "kurdistan", "Halabja", "Halabja", "حلبجة", "هەڵەبجە"],
  ["baghdad", "baghdad", "federal", "Baghdad", "Bagdad", "بغداد", "بەغدا"],
  ["basra", "basra", "federal", "Basra", "Bassorah", "البصرة", "بەسرە"],
  ["zubair", "basra", "federal", "Zubair", "Zoubaïr", "الزبير", "زوبێر"],
  ["mosul", "nineveh", "federal", "Mosul", "Mossoul", "الموصل", "مووسڵ"],
  ["tal-afar", "nineveh", "federal", "Tal Afar", "Tal Afar", "تلعفر", "تەلەعفەر"],
  ["sinjar", "nineveh", "federal", "Sinjar", "Sinjar", "سنجار", "شنگال"],
  ["kirkuk", "kirkuk", "federal", "Kirkuk", "Kirkouk", "كركوك", "کەرکووک"],
  ["ramadi", "anbar", "federal", "Ramadi", "Ramadi", "الرمادي", "ڕومادی"],
  ["fallujah", "anbar", "federal", "Fallujah", "Falloujah", "الفلوجة", "فەللووجە"],
  ["haditha", "anbar", "federal", "Haditha", "Haditha", "حديثة", "حەدیسە"],
  ["hillah", "babil", "federal", "Hillah", "Hilla", "الحلة", "حیللە"],
  ["karbala", "karbala", "federal", "Karbala", "Kerbala", "كربلاء", "کەربەلا"],
  ["najaf", "najaf", "federal", "Najaf", "Nadjaf", "النجف", "نەجەف"],
  ["kufa", "najaf", "federal", "Kufa", "Koufa", "الكوفة", "کووفە"],
  ["baqubah", "diyala", "federal", "Baqubah", "Baqouba", "بعقوبة", "بەعقووبە"],
  ["khanaqin", "diyala", "federal", "Khanaqin", "Khanaqin", "خانقين", "خانەقین"],
  ["kut", "wasit", "federal", "Kut", "Kout", "الكوت", "کووت"],
  ["amarah", "maysan", "federal", "Amarah", "Amara", "العمارة", "عەمارە"],
  ["nasiriyah", "dhi-qar", "federal", "Nasiriyah", "Nassiriya", "الناصرية", "ناسریە"],
  ["samawah", "muthanna", "federal", "Samawah", "Samawa", "السماوة", "سەماوە"],
  ["diwaniyah", "qadisiyah", "federal", "Diwaniyah", "Diwaniya", "الديوانية", "دیوانیە"],
  ["tikrit", "saladin", "federal", "Tikrit", "Tikrit", "تكريت", "تکریت"],
  ["samarra", "saladin", "federal", "Samarra", "Samarra", "سامراء", "سامەڕا"],
  ["baiji", "saladin", "federal", "Baiji", "Baïji", "بيجي", "بێجی"],
  ["tuz-khurmatu", "saladin", "federal", "Tuz Khurmatu", "Touz Khourmatou", "طوز خورماتو", "دووزخورماتوو"],
];

const govNames: Record<string, [string, string, string, string]> = {
  erbil: ["Erbil", "Erbil", "أربيل", "هەولێر"], sulaymaniyah: ["Sulaymaniyah", "Souleimaniye", "السليمانية", "سلێمانی"],
  duhok: ["Duhok", "Duhok", "دهوك", "دهۆک"], halabja: ["Halabja", "Halabja", "حلبجة", "هەڵەبجە"],
  baghdad: ["Baghdad", "Bagdad", "بغداد", "بەغدا"], basra: ["Basra", "Bassorah", "البصرة", "بەسرە"],
  nineveh: ["Nineveh", "Ninive", "نينوى", "نەینەوا"], kirkuk: ["Kirkuk", "Kirkouk", "كركوك", "کەرکووک"],
  anbar: ["Anbar", "Al-Anbar", "الأنبار", "ئەنبار"], babil: ["Babylon", "Babil", "بابل", "بابل"],
  karbala: ["Karbala", "Kerbala", "كربلاء", "کەربەلا"], najaf: ["Najaf", "Nadjaf", "النجف", "نەجەف"],
  diyala: ["Diyala", "Diyala", "ديالى", "دیالە"], wasit: ["Wasit", "Wasit", "واسط", "واست"],
  maysan: ["Maysan", "Maysan", "ميسان", "مەیسان"], "dhi-qar": ["Dhi Qar", "Dhi Qar", "ذي قار", "زیقار"],
  muthanna: ["Muthanna", "Muthanna", "المثنى", "موسەننا"], qadisiyah: ["Al-Qadisiyah", "Qadisiya", "القادسية", "قادسیە"],
  saladin: ["Saladin", "Salah ad-Din", "صلاح الدين", "سەلاحەدین"],
};

const pick = (v: [string, string, string, string], lang: Lang) =>
  lang === "en" ? v[0] : lang === "fr" ? v[1] : lang === "ar" ? v[2] : v[3];

export const cities = rows.map(([id, gov, region, en, fr, ar, ku]) => ({ id, gov, region, names: [en, fr, ar, ku] as [string, string, string, string] }));
export const governorates = Object.keys(govNames).map((id) => ({ id, region: rows.find((r) => r[1] === id)![2] }));
export const cityById = (id: string) => cities.find((c) => c.id === id);
export const cityName = (id: string, lang: Lang) => { const c = cityById(id); return c ? pick(c.names, lang) : id; };
export const govName = (id: string, lang: Lang) => (govNames[id] ? pick(govNames[id], lang) : id);
export const cityAllNames = (id: string) => [...(cityById(id)?.names ?? []), ...(govNames[cityById(id)?.gov ?? ""] ?? [])].join(" ");
