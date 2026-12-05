import l1 from "@/assets/lawyer1.jpg";
import l2 from "@/assets/lawyer2.jpg";
import l3 from "@/assets/lawyer3.jpg";
import type { Key } from "./i18n";

export type Jurisdiction = "federal" | "kurdistan";

export const lawyers = [
  { id: "shilan-barzani", name: "Shilan Barzani", specialty: "spec_family" as Key, city: "erbil", jurisdiction: "kurdistan" as Jurisdiction, rating: 4.9, reviews: 312, price: 40000, cases: 210, years: 9, img: l1, languages: ["l_bad", "l_ckb", "l_ar", "l_en"] as Key[], about: "about_shilan" as Key },
  { id: "ahmed-al-jubouri", name: "Ahmed Al-Jubouri", specialty: "spec_business" as Key, city: "baghdad", jurisdiction: "federal" as Jurisdiction, rating: 4.8, reviews: 228, price: 60000, cases: 160, years: 7, img: l2, languages: ["l_ar", "l_en"] as Key[], about: "about_ahmed" as Key },
  { id: "karim-hassan", name: "Karim Hassan", specialty: "spec_criminal" as Key, city: "duhok", jurisdiction: "kurdistan" as Jurisdiction, rating: 4.9, reviews: 540, price: 75000, cases: 420, years: 24, img: l3, languages: ["l_bad", "l_ar", "l_fr"] as Key[], about: "about_karim" as Key },
  { id: "zhilwan-rasul", name: "Zhilwan Rasul", specialty: "spec_family" as Key, city: "sulaymaniyah", jurisdiction: "kurdistan" as Jurisdiction, rating: 4.7, reviews: 188, price: 35000, cases: 140, years: 8, img: l1, languages: ["l_ckb", "l_ar", "l_en"] as Key[], about: "about_shilan" as Key },
  { id: "mustafa-al-basri", name: "Mustafa Al-Basri", specialty: "spec_business" as Key, city: "basra", jurisdiction: "federal" as Jurisdiction, rating: 4.6, reviews: 143, price: 50000, cases: 120, years: 11, img: l2, languages: ["l_ar", "l_en"] as Key[], about: "about_ahmed" as Key },
  { id: "omar-al-mosuli", name: "Omar Al-Mosuli", specialty: "spec_criminal" as Key, city: "mosul", jurisdiction: "federal" as Jurisdiction, rating: 4.8, reviews: 260, price: 55000, cases: 300, years: 18, img: l3, languages: ["l_ar"] as Key[], about: "about_karim" as Key },
  { id: "aras-kirkuki", name: "Aras Kirkuki", specialty: "spec_business" as Key, city: "kirkuk", jurisdiction: "federal" as Jurisdiction, rating: 4.5, reviews: 97, price: 45000, cases: 85, years: 6, img: l2, languages: ["l_ckb", "l_ar", "l_en"] as Key[], about: "about_ahmed" as Key },
  { id: "zainab-al-najafi", name: "Zainab Al-Najafi", specialty: "spec_family" as Key, city: "najaf", jurisdiction: "federal" as Jurisdiction, rating: 4.9, reviews: 205, price: 40000, cases: 190, years: 12, img: l1, languages: ["l_ar", "l_en"] as Key[], about: "about_shilan" as Key },
  { id: "rebwar-zakhoyi", name: "Rebwar Zakhoyi", specialty: "spec_criminal" as Key, city: "zakho", jurisdiction: "kurdistan" as Jurisdiction, rating: 4.6, reviews: 120, price: 30000, cases: 110, years: 10, img: l3, languages: ["l_bad", "l_ar"] as Key[], about: "about_karim" as Key },
  { id: "huda-al-karbalai", name: "Huda Al-Karbalai", specialty: "spec_family" as Key, city: "karbala", jurisdiction: "federal" as Jurisdiction, rating: 4.7, reviews: 156, price: 35000, cases: 130, years: 9, img: l1, languages: ["l_ar"] as Key[], about: "about_shilan" as Key },
  { id: "hiwa-halabjayi", name: "Hiwa Halabjayi", specialty: "spec_business" as Key, city: "halabja", jurisdiction: "kurdistan" as Jurisdiction, rating: 4.4, reviews: 64, price: 30000, cases: 60, years: 5, img: l2, languages: ["l_ckb", "l_en"] as Key[], about: "about_ahmed" as Key },
];

export const laws = [
  { id: "constitution-2005", title: "law_constitution" as Key, year: 2005, jurisdiction: "federal" as Jurisdiction, status: "in_force" as Key, category: "cat_constitutional" as Key, articles: 144, source: "src_parliament" as Key },
  { id: "statut-personnel-188", title: "law_personal" as Key, year: 1959, jurisdiction: "federal" as Jurisdiction, status: "amended" as Key, category: "cat_family" as Key, articles: 94, source: "src_gazette" as Key },
  { id: "krg-amend-15", title: "law_krg15" as Key, year: 2008, jurisdiction: "kurdistan" as Jurisdiction, status: "in_force" as Key, category: "cat_family" as Key, articles: 12, source: "src_krd" as Key },
  { id: "penal-111", title: "law_penal" as Key, year: 1969, jurisdiction: "federal" as Jurisdiction, status: "amended" as Key, category: "cat_criminal" as Key, articles: 506, source: "src_iraqld" as Key },
  { id: "travail-37", title: "law_labour" as Key, year: 2015, jurisdiction: "federal" as Jurisdiction, status: "in_force" as Key, category: "cat_labour" as Key, articles: 172, source: "src_ilo" as Key },
  { id: "krg-investment-4", title: "law_krg_invest" as Key, year: 2006, jurisdiction: "kurdistan" as Jurisdiction, status: "in_force" as Key, category: "cat_business" as Key, articles: 26, source: "src_krd" as Key },
];

export const formatIQD = (n: number) => `${n.toLocaleString("en-US")} IQD`;

export const nextDays = (dayNames: string) => {
  const names = dayNames.split(",");
  const d = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    return { key: x.toISOString().slice(0, 10), day: names[x.getDay()] ?? "", num: x.getDate() };
  });
};
