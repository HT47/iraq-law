import l1 from "@/assets/lawyer1.jpg";
import l2 from "@/assets/lawyer2.jpg";
import l3 from "@/assets/lawyer3.jpg";

export type Jurisdiction = "Fédéral" | "Kurdistan";

export const lawyers = [
  { id: "shilan-barzani", name: "Shilan Barzani", specialty: "Droit de la famille", city: "Erbil", jurisdiction: "Kurdistan" as Jurisdiction, rating: 4.9, reviews: 312, price: 40000, cases: 210, years: 9, img: l1, languages: ["Badini", "Sorani", "Arabe", "Anglais"], about: "Avocate spécialisée en droit de la famille et statut personnel au Kurdistan : divorce, garde, pension et successions. Accompagne ses clients avec clarté et discrétion." },
  { id: "ahmed-al-jubouri", name: "Ahmed Al-Jubouri", specialty: "Droit des affaires", city: "Bagdad", jurisdiction: "Fédéral" as Jurisdiction, rating: 4.8, reviews: 228, price: 60000, cases: 160, years: 7, img: l2, languages: ["Arabe", "Anglais"], about: "Conseil aux entreprises : création de sociétés, contrats commerciaux, investissement étranger et droit du travail fédéral." },
  { id: "karim-hassan", name: "Karim Hassan", specialty: "Droit pénal", city: "Duhok", jurisdiction: "Kurdistan" as Jurisdiction, rating: 4.9, reviews: 540, price: 75000, cases: 420, years: 24, img: l3, languages: ["Badini", "Arabe", "Français"], about: "Ancien magistrat, plaide devant les juridictions pénales fédérales et du Kurdistan. Défense pénale, appels et cassation." },
];

export const categories = [
  { key: "Pénal", icon: "⚖️" },
  { key: "Famille", icon: "👨‍👩‍👧" },
  { key: "Civil", icon: "📜" },
  { key: "Immobilier", icon: "🏠" },
  { key: "Travail", icon: "💼" },
  { key: "Affaires", icon: "🏢" },
];

export const laws = [
  { id: "constitution-2005", title: "Constitution de la République d'Irak", ar: "دستور جمهورية العراق", year: 2005, jurisdiction: "Fédéral" as Jurisdiction, status: "En vigueur", category: "Constitutionnel", articles: 144, source: "Parlement irakien" },
  { id: "statut-personnel-188", title: "Loi sur le statut personnel n° 188", ar: "قانون الأحوال الشخصية رقم 188", year: 1959, jurisdiction: "Fédéral" as Jurisdiction, status: "Modifiée", category: "Famille", articles: 94, source: "Al-Waqai Al-Iraqiya" },
  { id: "krg-amend-15", title: "Amendement du statut personnel (Kurdistan) n° 15", ar: "قانون تعديل الأحوال الشخصية في إقليم كوردستان رقم 15", year: 2008, jurisdiction: "Kurdistan" as Jurisdiction, status: "En vigueur", category: "Famille", articles: 12, source: "Parlement du Kurdistan" },
  { id: "penal-111", title: "Code pénal n° 111", ar: "قانون العقوبات رقم 111", year: 1969, jurisdiction: "Fédéral" as Jurisdiction, status: "Modifiée", category: "Pénal", articles: 506, source: "Base de législation irakienne" },
  { id: "travail-37", title: "Code du travail n° 37", ar: "قانون العمل رقم 37", year: 2015, jurisdiction: "Fédéral" as Jurisdiction, status: "En vigueur", category: "Travail", articles: 172, source: "ILO NATLEX" },
  { id: "krg-investment-4", title: "Loi sur l'investissement du Kurdistan n° 4", ar: "قانون الاستثمار في إقليم كوردستان رقم 4", year: 2006, jurisdiction: "Kurdistan" as Jurisdiction, status: "En vigueur", category: "Affaires", articles: 26, source: "Parlement du Kurdistan" },
];

export const formatIQD = (n: number) => `${n.toLocaleString("fr-FR")} IQD`;

export const nextDays = () => {
  const d = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    return { key: x.toISOString().slice(0, 10), day: x.toLocaleDateString("fr-FR", { weekday: "short" }).replace(".", ""), num: x.getDate() };
  });
};
