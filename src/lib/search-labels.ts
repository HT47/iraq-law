import type { Lang } from "./i18n";
const L = {
  filters: ["Filters", "Filtres", "الفلاتر", "فلتەرەکان", "فلتەر"],
  region: ["Region", "Région", "المنطقة", "ناوچە", "دەڤەر"],
  gov: ["Governorate", "Gouvernorat", "المحافظة", "پارێزگا", "پارێزگەه"],
  city: ["City", "Ville", "المدينة", "شار", "باژێر"],
  all: ["All", "Toutes", "الكل", "هەموو", "هەمی"],
  spec: ["Specialty", "Spécialité", "التخصص", "پسپۆڕی", "پسپۆری"],
  lang: ["Language", "Langue", "اللغة", "زمان", "زمان"],
  rating: ["Min. rating", "Note min.", "أدنى تقييم", "کەمترین هەڵسەنگاندن", "کێمترین نرخاندن"],
  price: ["Max. price / h", "Prix max / h", "أقصى سعر / ساعة", "زۆرترین نرخ / کاتژمێر", "زێدەترین بها / دەمژمێر"],
  sort: ["Sort", "Trier", "ترتيب", "ڕیزکردن", "ریزکرن"],
  s_rating: ["Best rated", "Mieux notés", "الأعلى تقييماً", "باشترین هەڵسەنگاندن", "باشترین نرخاندن"],
  s_price: ["Lowest price", "Prix croissant", "الأقل سعراً", "هەرزانترین", "هەرزانترین"],
  s_exp: ["Most experienced", "Plus expérimentés", "الأكثر خبرة", "زۆرترین ئەزموون", "زێدەترین ئەزموون"],
  reset: ["Reset", "Réinitialiser", "إعادة تعيين", "سڕینەوە", "ژێبرن"],
  none: ["No lawyer matches these filters.", "Aucun avocat ne correspond à ces filtres.", "لا يوجد محامٍ يطابق هذه الفلاتر.", "هیچ پارێزەرێک لەگەڵ ئەم فلتەرانە ناگونجێت.", "چ پارێزەر د گەل ڤان فلتەران ناگونجیت."],
} as const;
const i = { en: 0, fr: 1, ar: 2, ckb: 3, bad: 4 } as const;
export const sl = (k: keyof typeof L, lang: Lang) => L[k][i[lang]];
