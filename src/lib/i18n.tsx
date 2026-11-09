import type React from "react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en" | "ar" | "ckb" | "bad";

export const languages: { code: Lang; name: string; flag: string; rtl: boolean }[] = [
  { code: "ar", name: "العربية", flag: "https://img.icons8.com/color/48/iraq.png", rtl: true },
  { code: "bad", name: "کوردی (بادینی)", flag: "https://img.icons8.com/color/48/kurdistan.png", rtl: true },
  { code: "ckb", name: "کوردی (سۆرانی)", flag: "https://img.icons8.com/color/48/kurdistan.png", rtl: true },
  { code: "en", name: "English", flag: "https://img.icons8.com/color/48/great-britain.png", rtl: false },
  { code: "fr", name: "Français", flag: "https://img.icons8.com/color/48/france.png", rtl: false },
];

const en = {
  change_photo: "Change photo", photo_saved: "Profile photo saved",
  nav_home: "Home", nav_laws: "Laws", nav_assistant: "Assistant", nav_lawyers: "Lawyers", nav_profile: "Profile",
  back: "Back", notifications: "Notifications", ok: "OK",
  greet_morning: "Good morning!", greet_evening: "Good evening!", how_help: "How can I help you today?",
  search_ph: "Law, article or question…",
  chip_laws: "Laws", chip_ask: "Ask AI", chip_cases: "Recent cases", chip_lawyers: "Lawyers",
  tile1_t: "Iraqi laws", tile1_s: "The full legal framework", tile2_t: "Case law", tile2_s: "Rulings & precedents",
  tile3_t: "Legal updates", tile3_s: "Stay informed", tile4_t: "Ask AI", tile4_s: "Instant answer",
  services: "Popular services", svc1_t: "Consultation", svc1_s: "Book a session", svc2_t: "Document review", svc2_s: "Check your papers",
  svc3_t: "Case tracking", svc3_s: "Follow your file",
  near_you: "Lawyers near you", see_all: "See all →", chat: "Chat", video: "Video",
  library: "Library", lib_search_ph: "Title, number, field…", all: "All", federal: "Federal", kurdistan: "Kurdistan",
  texts_found: "{n} texts found", articles: "articles", year: "Year", status: "Status",
  in_force: "In force", amended: "Amended", official_source: "Official source", article_1: "Article 1",
  article_1_body: "The full text will be imported from the official source. Each article will show its current version, amendments and date.",
  explain: "Explain this text with the assistant", saved: "Text saved", unsaved: "Removed from saved",
  cat_constitutional: "Constitutional", cat_family: "Family", cat_criminal: "Criminal", cat_civil: "Civil",
  cat_property: "Property", cat_labour: "Labour", cat_business: "Business",
  find_lawyer: "Find a lawyer", lawyer_search_ph: "Specialty, city, name…", lawyers_found: "{n} lawyers found",
  per_hour: "/h", hour: "/hour", lawyer_details: "Lawyer details", favorite: "Favorite", call: "Call", message: "Message",
  reviews: "{n} reviews", cases: "Cases", experience: "Experience", years: "{n} yrs", langs_count: "Languages",
  about: "About", spoken: "Languages: {list}", choose_slot: "Choose a time slot",
  book: "Book consultation", sent: "Request sent", booked: "Appointment requested with {name} at {slot}",
  asst_title: "Legal assistant", asst_sub: "Federal · Kurdistan",
  asst_hello: "Hello! I explain Iraqi federal law and Kurdistan law, citing the articles. This is not legal advice.",
  sugg1: "Legal marriage age in Kurdistan?", sugg2: "Notice period for dismissal?", sugg3: "How to register a company in Erbil?",
  thinking: "Searching the texts…", ask_ph: "Ask your question…", send: "Send",
  demo_answer: "Demo answer: the answer will compare federal and Kurdistan provisions, without treating them as interchangeable.",
  ref1: "Law No. 188/1959 — art. 7", ref2: "KRG Law No. 15/2008 — art. 3",
  profile: "Profile", guest: "Guest", free_member: "Free member",
  m_appointments: "My appointments", m_cases: "My cases", m_documents: "Legal documents", m_settings: "Settings",
  m_language: "Language", m_help: "Help & support", m_about: "About IRAQ LAW 2027",
  settings_soon: "Settings coming soon", about_msg: "IRAQ LAW 2027 — the legal platform for Iraq and Kurdistan",
  logout: "Log out", logged_out: "You are logged out", choose_language: "Choose language",
  n1_t: "New Official Gazette issue", n1_d: "Al-Waqai Al-Iraqiya No. 4881",
  n2_t: "Kurdistan amendment", n2_d: "Personal status — Law No. 15 updated",
  n3_t: "Appointment reminder", n3_d: "Consultation with Shilan Barzani tomorrow",
  days: "Sun,Mon,Tue,Wed,Thu,Fri,Sat",
  // data
  spec_family: "Family law", spec_business: "Business law", spec_criminal: "Criminal law",
  city_erbil: "Erbil", city_baghdad: "Baghdad", city_duhok: "Duhok",
  l_ar: "Arabic", l_en: "English", l_fr: "French", l_bad: "Badini", l_ckb: "Sorani",
  about_shilan: "Lawyer specialised in family and personal status law in Kurdistan: divorce, custody, alimony and inheritance. Guides clients with clarity and discretion.",
  about_ahmed: "Advises companies: incorporation, commercial contracts, foreign investment and federal labour law.",
  about_karim: "Former judge, pleads before federal and Kurdistan criminal courts. Criminal defence, appeals and cassation.",
  law_constitution: "Constitution of the Republic of Iraq", law_personal: "Personal Status Law No. 188",
  law_krg15: "Kurdistan Personal Status Amendment No. 15", law_penal: "Penal Code No. 111",
  law_labour: "Labour Law No. 37", law_krg_invest: "Kurdistan Investment Law No. 4",
  src_parliament: "Iraqi Parliament", src_gazette: "Al-Waqai Al-Iraqiya", src_krd: "Kurdistan Parliament",
  src_iraqld: "Iraqi Legislation Database", src_ilo: "ILO NATLEX",
};
export type Key = keyof typeof en;

const fr: Record<Key, string> = {
  change_photo: "Changer la photo", photo_saved: "Photo de profil enregistrée",
  nav_home: "Accueil", nav_laws: "Lois", nav_assistant: "Assistant", nav_lawyers: "Avocats", nav_profile: "Profil",
  back: "Retour", notifications: "Notifications", ok: "OK",
  greet_morning: "Bonjour !", greet_evening: "Bonsoir !", how_help: "Comment puis-je vous aider ?",
  search_ph: "Loi, article ou question…",
  chip_laws: "Lois", chip_ask: "Demander à l'IA", chip_cases: "Affaires récentes", chip_lawyers: "Avocats",
  tile1_t: "Lois irakiennes", tile1_s: "Tout le cadre juridique", tile2_t: "Jurisprudence", tile2_s: "Décisions et précédents",
  tile3_t: "Actualités", tile3_s: "Restez informé", tile4_t: "Demander à l'IA", tile4_s: "Réponse immédiate",
  services: "Services populaires", svc1_t: "Consultation", svc1_s: "Réserver une séance", svc2_t: "Revue de documents", svc2_s: "Vérifier vos papiers",
  svc3_t: "Suivi d'affaire", svc3_s: "Suivre votre dossier",
  near_you: "Avocats près de vous", see_all: "Voir tout →", chat: "Chat", video: "Vidéo",
  library: "Bibliothèque", lib_search_ph: "Titre, numéro, domaine…", all: "Tous", federal: "Fédéral", kurdistan: "Kurdistan",
  texts_found: "{n} textes trouvés", articles: "articles", year: "Année", status: "Statut",
  in_force: "En vigueur", amended: "Modifiée", official_source: "Source officielle", article_1: "Article 1",
  article_1_body: "Le texte intégral sera importé depuis la source officielle. Chaque article affichera sa version en vigueur, ses modifications et sa date.",
  explain: "Expliquer ce texte avec l'assistant", saved: "Texte enregistré", unsaved: "Retiré des favoris",
  cat_constitutional: "Constitutionnel", cat_family: "Famille", cat_criminal: "Pénal", cat_civil: "Civil",
  cat_property: "Immobilier", cat_labour: "Travail", cat_business: "Affaires",
  find_lawyer: "Trouver un avocat", lawyer_search_ph: "Spécialité, ville, nom…", lawyers_found: "{n} avocats trouvés",
  per_hour: "/h", hour: "/heure", lawyer_details: "Détails de l'avocat", favorite: "Favori", call: "Appeler", message: "Message",
  reviews: "{n} avis", cases: "Affaires", experience: "Expérience", years: "{n} ans", langs_count: "Langues",
  about: "À propos", spoken: "Langues : {list}", choose_slot: "Choisir un créneau",
  book: "Réserver la consultation", sent: "Demande envoyée", booked: "Rendez-vous demandé avec {name} à {slot}",
  asst_title: "Assistant juridique", asst_sub: "Fédéral · Kurdistan",
  asst_hello: "Bonjour ! Je vous explique le droit fédéral irakien et le droit du Kurdistan, en citant les articles. Ceci n'est pas un avis juridique.",
  sugg1: "Âge légal du mariage au Kurdistan ?", sugg2: "Durée du préavis de licenciement ?", sugg3: "Comment créer une société à Erbil ?",
  thinking: "Recherche dans les textes…", ask_ph: "Posez votre question…", send: "Envoyer",
  demo_answer: "Réponse de démonstration : la réponse comparera les dispositions fédérales et celles du Kurdistan, sans les présenter comme interchangeables.",
  ref1: "Loi n° 188/1959 — art. 7", ref2: "Loi KRG n° 15/2008 — art. 3",
  profile: "Profil", guest: "Invité", free_member: "Membre gratuit",
  m_appointments: "Mes rendez-vous", m_cases: "Mes affaires", m_documents: "Documents juridiques", m_settings: "Réglages",
  m_language: "Langue", m_help: "Aide et support", m_about: "À propos d'IRAQ LAW 2027",
  settings_soon: "Les réglages arrivent bientôt", about_msg: "IRAQ LAW 2027 — la plateforme juridique de l'Irak et du Kurdistan",
  logout: "Déconnexion", logged_out: "Vous êtes déconnecté", choose_language: "Choisir la langue",
  n1_t: "Nouvelle publication au Journal officiel", n1_d: "Al-Waqai Al-Iraqiya n° 4881",
  n2_t: "Amendement au Kurdistan", n2_d: "Statut personnel — loi n° 15 mise à jour",
  n3_t: "Rappel de rendez-vous", n3_d: "Consultation avec Shilan Barzani demain",
  days: "dim,lun,mar,mer,jeu,ven,sam",
  spec_family: "Droit de la famille", spec_business: "Droit des affaires", spec_criminal: "Droit pénal",
  city_erbil: "Erbil", city_baghdad: "Bagdad", city_duhok: "Duhok",
  l_ar: "Arabe", l_en: "Anglais", l_fr: "Français", l_bad: "Badini", l_ckb: "Sorani",
  about_shilan: "Avocate spécialisée en droit de la famille et statut personnel au Kurdistan : divorce, garde, pension et successions. Accompagne ses clients avec clarté et discrétion.",
  about_ahmed: "Conseil aux entreprises : création de sociétés, contrats commerciaux, investissement étranger et droit du travail fédéral.",
  about_karim: "Ancien magistrat, plaide devant les juridictions pénales fédérales et du Kurdistan. Défense pénale, appels et cassation.",
  law_constitution: "Constitution de la République d'Irak", law_personal: "Loi sur le statut personnel n° 188",
  law_krg15: "Amendement du statut personnel (Kurdistan) n° 15", law_penal: "Code pénal n° 111",
  law_labour: "Code du travail n° 37", law_krg_invest: "Loi sur l'investissement du Kurdistan n° 4",
  src_parliament: "Parlement irakien", src_gazette: "Al-Waqai Al-Iraqiya", src_krd: "Parlement du Kurdistan",
  src_iraqld: "Base de législation irakienne", src_ilo: "ILO NATLEX",
};

const ar: Record<Key, string> = {
  change_photo: "تغيير الصورة", photo_saved: "تم حفظ صورة الملف الشخصي",
  nav_home: "الرئيسية", nav_laws: "القوانين", nav_assistant: "المساعد", nav_lawyers: "المحامون", nav_profile: "حسابي",
  back: "رجوع", notifications: "الإشعارات", ok: "بحث",
  greet_morning: "صباح الخير!", greet_evening: "مساء الخير!", how_help: "كيف يمكنني مساعدتك اليوم؟",
  search_ph: "قانون، مادة أو سؤال…",
  chip_laws: "القوانين", chip_ask: "اسأل الذكاء الاصطناعي", chip_cases: "القضايا الأخيرة", chip_lawyers: "المحامون",
  tile1_t: "القوانين العراقية", tile1_s: "الإطار القانوني الكامل", tile2_t: "السوابق القضائية", tile2_s: "الأحكام والمبادئ",
  tile3_t: "المستجدات", tile3_s: "ابقَ على اطلاع", tile4_t: "اسأل الذكاء", tile4_s: "إجابة فورية",
  services: "الخدمات الشائعة", svc1_t: "استشارة", svc1_s: "احجز جلسة", svc2_t: "مراجعة المستندات", svc2_s: "افحص أوراقك",
  svc3_t: "متابعة القضية", svc3_s: "تابع ملفك",
  near_you: "محامون بالقرب منك", see_all: "عرض الكل ←", chat: "محادثة", video: "فيديو",
  library: "المكتبة", lib_search_ph: "العنوان، الرقم، المجال…", all: "الكل", federal: "اتحادي", kurdistan: "كوردستان",
  texts_found: "تم العثور على {n} نصوص", articles: "مادة", year: "السنة", status: "الحالة",
  in_force: "نافذ", amended: "معدّل", official_source: "المصدر الرسمي", article_1: "المادة 1",
  article_1_body: "سيتم استيراد النص الكامل من المصدر الرسمي. ستعرض كل مادة نسختها النافذة وتعديلاتها وتاريخها.",
  explain: "اشرح هذا النص مع المساعد", saved: "تم حفظ النص", unsaved: "تمت الإزالة من المحفوظات",
  cat_constitutional: "دستوري", cat_family: "الأسرة", cat_criminal: "جنائي", cat_civil: "مدني",
  cat_property: "عقارات", cat_labour: "العمل", cat_business: "تجاري",
  find_lawyer: "ابحث عن محامٍ", lawyer_search_ph: "التخصص، المدينة، الاسم…", lawyers_found: "تم العثور على {n} محامين",
  per_hour: "/ساعة", hour: "/ساعة", lawyer_details: "تفاصيل المحامي", favorite: "المفضلة", call: "اتصال", message: "رسالة",
  reviews: "{n} تقييم", cases: "قضايا", experience: "الخبرة", years: "{n} سنة", langs_count: "اللغات",
  about: "نبذة", spoken: "اللغات: {list}", choose_slot: "اختر موعداً",
  book: "احجز الاستشارة", sent: "تم إرسال الطلب", booked: "تم طلب موعد مع {name} الساعة {slot}",
  asst_title: "المساعد القانوني", asst_sub: "اتحادي · كوردستان",
  asst_hello: "مرحباً! أشرح القانون الاتحادي العراقي وقانون إقليم كوردستان مع ذكر المواد. هذه ليست استشارة قانونية.",
  sugg1: "ما هو سن الزواج القانوني في كوردستان؟", sugg2: "ما مدة الإنذار قبل الفصل من العمل؟", sugg3: "كيف أسجل شركة في أربيل؟",
  thinking: "جارٍ البحث في النصوص…", ask_ph: "اكتب سؤالك…", send: "إرسال",
  demo_answer: "إجابة تجريبية: ستقارن الإجابة بين الأحكام الاتحادية وأحكام إقليم كوردستان دون اعتبارها متطابقة.",
  ref1: "القانون رقم 188 لسنة 1959 — المادة 7", ref2: "قانون الإقليم رقم 15 لسنة 2008 — المادة 3",
  profile: "حسابي", guest: "زائر", free_member: "عضو مجاني",
  m_appointments: "مواعيدي", m_cases: "قضاياي", m_documents: "المستندات القانونية", m_settings: "الإعدادات",
  m_language: "اللغة", m_help: "المساعدة والدعم", m_about: "حول IRAQ LAW 2027",
  settings_soon: "الإعدادات قريباً", about_msg: "IRAQ LAW 2027 — المنصة القانونية للعراق وإقليم كوردستان",
  logout: "تسجيل الخروج", logged_out: "تم تسجيل خروجك", choose_language: "اختر اللغة",
  n1_t: "عدد جديد من الجريدة الرسمية", n1_d: "الوقائع العراقية العدد 4881",
  n2_t: "تعديل في إقليم كوردستان", n2_d: "الأحوال الشخصية — تحديث القانون رقم 15",
  n3_t: "تذكير بموعد", n3_d: "استشارة مع شيلان بارزاني غداً",
  days: "الأحد,الاثنين,الثلاثاء,الأربعاء,الخميس,الجمعة,السبت",
  spec_family: "قانون الأسرة", spec_business: "القانون التجاري", spec_criminal: "القانون الجنائي",
  city_erbil: "أربيل", city_baghdad: "بغداد", city_duhok: "دهوك",
  l_ar: "العربية", l_en: "الإنجليزية", l_fr: "الفرنسية", l_bad: "البادينية", l_ckb: "السورانية",
  about_shilan: "محامية متخصصة في قانون الأسرة والأحوال الشخصية في إقليم كوردستان: الطلاق والحضانة والنفقة والميراث. ترافق موكليها بوضوح وسرية.",
  about_ahmed: "استشارات للشركات: التأسيس والعقود التجارية والاستثمار الأجنبي وقانون العمل الاتحادي.",
  about_karim: "قاضٍ سابق، يترافع أمام المحاكم الجزائية الاتحادية ومحاكم الإقليم. دفاع جنائي واستئناف وتمييز.",
  law_constitution: "دستور جمهورية العراق", law_personal: "قانون الأحوال الشخصية رقم 188",
  law_krg15: "قانون تعديل الأحوال الشخصية في إقليم كوردستان رقم 15", law_penal: "قانون العقوبات رقم 111",
  law_labour: "قانون العمل رقم 37", law_krg_invest: "قانون الاستثمار في إقليم كوردستان رقم 4",
  src_parliament: "مجلس النواب العراقي", src_gazette: "الوقائع العراقية", src_krd: "برلمان كوردستان",
  src_iraqld: "قاعدة التشريعات العراقية", src_ilo: "قاعدة NATLEX لمنظمة العمل الدولية",
};

const ckb: Record<Key, string> = {
  change_photo: "گۆڕینی وێنە", photo_saved: "وێنەی پرۆفایل پاشەکەوت کرا",
  nav_home: "سەرەکی", nav_laws: "یاساکان", nav_assistant: "یاریدەدەر", nav_lawyers: "پارێزەران", nav_profile: "پرۆفایل",
  back: "گەڕانەوە", notifications: "ئاگادارکردنەوەکان", ok: "گەڕان",
  greet_morning: "بەیانیت باش!", greet_evening: "ئێوارەت باش!", how_help: "ئەمڕۆ چۆن یارمەتیت بدەم؟",
  search_ph: "یاسا، ماددە یان پرسیار…",
  chip_laws: "یاساکان", chip_ask: "لە زیرەکی دەستکرد بپرسە", chip_cases: "دۆسیە نوێیەکان", chip_lawyers: "پارێزەران",
  tile1_t: "یاساکانی عێراق", tile1_s: "تەواوی چوارچێوەی یاسایی", tile2_t: "بڕیارە دادوەرییەکان", tile2_s: "بڕیار و نموونەکان",
  tile3_t: "نوێکارییەکان", tile3_s: "ئاگادار بە", tile4_t: "بپرسە", tile4_s: "وەڵامی خێرا",
  services: "خزمەتگوزارییە بەناوبانگەکان", svc1_t: "ڕاوێژ", svc1_s: "دانیشتنێک حجز بکە", svc2_t: "پشکنینی بەڵگەنامە", svc2_s: "بەڵگەکانت بپشکنە",
  svc3_t: "بەدواداچوونی دۆسیە", svc3_s: "دۆسیەکەت بەدوادا بچۆ",
  near_you: "پارێزەرانی نزیک تۆ", see_all: "هەمووی ببینە ←", chat: "چات", video: "ڤیدیۆ",
  library: "کتێبخانە", lib_search_ph: "ناونیشان، ژمارە، بوار…", all: "هەموو", federal: "فیدراڵ", kurdistan: "کوردستان",
  texts_found: "{n} دەق دۆزرایەوە", articles: "ماددە", year: "ساڵ", status: "دۆخ",
  in_force: "کارپێکراو", amended: "هەموارکراو", official_source: "سەرچاوەی فەرمی", article_1: "ماددەی 1",
  article_1_body: "دەقی تەواو لە سەرچاوەی فەرمییەوە هاوردە دەکرێت. هەر ماددەیەک وەشانی کارپێکراو، هەموارکردنەکان و بەرواری خۆی پیشان دەدات.",
  explain: "ئەم دەقە لەگەڵ یاریدەدەر ڕوون بکەرەوە", saved: "دەقەکە پاشەکەوت کرا", unsaved: "لە پاشەکەوتکراوەکان لابرا",
  cat_constitutional: "دەستووری", cat_family: "خێزان", cat_criminal: "سزایی", cat_civil: "مەدەنی",
  cat_property: "موڵک", cat_labour: "کار", cat_business: "بازرگانی",
  find_lawyer: "پارێزەرێک بدۆزەرەوە", lawyer_search_ph: "پسپۆڕی، شار، ناو…", lawyers_found: "{n} پارێزەر دۆزرانەوە",
  per_hour: "/کاتژمێر", hour: "/کاتژمێر", lawyer_details: "زانیاری پارێزەر", favorite: "دڵخواز", call: "پەیوەندی", message: "نامە",
  reviews: "{n} هەڵسەنگاندن", cases: "دۆسیە", experience: "ئەزموون", years: "{n} ساڵ", langs_count: "زمانەکان",
  about: "دەربارە", spoken: "زمانەکان: {list}", choose_slot: "کاتێک هەڵبژێرە",
  book: "ڕاوێژ حجز بکە", sent: "داواکاری نێردرا", booked: "کاتی چاوپێکەوتن لەگەڵ {name} لە {slot} داواکرا",
  asst_title: "یاریدەدەری یاسایی", asst_sub: "فیدراڵ · کوردستان",
  asst_hello: "سڵاو! یاسای فیدراڵی عێراق و یاسای هەرێمی کوردستان ڕوون دەکەمەوە و ماددەکان دەهێنمەوە. ئەمە ڕاوێژی یاسایی نییە.",
  sugg1: "تەمەنی یاسایی هاوسەرگیری لە کوردستان چەندە؟", sugg2: "ماوەی ئاگادارکردنەوە پێش دەرکردن لە کار چەندە؟", sugg3: "چۆن کۆمپانیایەک لە هەولێر تۆمار بکەم؟",
  thinking: "گەڕان لە دەقەکاندا…", ask_ph: "پرسیارەکەت بنووسە…", send: "ناردن",
  demo_answer: "وەڵامی تاقیکاری: وەڵامەکە بڕگە فیدراڵییەکان و هی هەرێمی کوردستان بەراورد دەکات، بەبێ ئەوەی وەک یەک دایانبنێت.",
  ref1: "یاسای ژمارە 188ی ساڵی 1959 — ماددەی 7", ref2: "یاسای هەرێم ژمارە 15ی ساڵی 2008 — ماددەی 3",
  profile: "پرۆفایل", guest: "میوان", free_member: "ئەندامی بێبەرامبەر",
  m_appointments: "چاوپێکەوتنەکانم", m_cases: "دۆسیەکانم", m_documents: "بەڵگەنامە یاساییەکان", m_settings: "ڕێکخستنەکان",
  m_language: "زمان", m_help: "یارمەتی و پشتگیری", m_about: "دەربارەی IRAQ LAW 2027",
  settings_soon: "ڕێکخستنەکان بەم زووانە", about_msg: "IRAQ LAW 2027 — سەکۆی یاسایی عێراق و هەرێمی کوردستان",
  logout: "چوونەدەرەوە", logged_out: "چوویتە دەرەوە", choose_language: "زمان هەڵبژێرە",
  n1_t: "ژمارەیەکی نوێی ڕۆژنامەی فەرمی", n1_d: "الوقائع العراقية ژمارە 4881",
  n2_t: "هەموارکردنێک لە کوردستان", n2_d: "باری کەسی — یاسای ژمارە 15 نوێکرایەوە",
  n3_t: "بیرخستنەوەی چاوپێکەوتن", n3_d: "ڕاوێژ لەگەڵ شیلان بارزانی بەیانی",
  days: "یەکشەممە,دووشەممە,سێشەممە,چوارشەممە,پێنجشەممە,هەینی,شەممە",
  spec_family: "یاسای خێزان", spec_business: "یاسای بازرگانی", spec_criminal: "یاسای سزادان",
  city_erbil: "هەولێر", city_baghdad: "بەغدا", city_duhok: "دهۆک",
  l_ar: "عەرەبی", l_en: "ئینگلیزی", l_fr: "فەرەنسی", l_bad: "بادینی", l_ckb: "سۆرانی",
  about_shilan: "پارێزەرێکی پسپۆڕ لە یاسای خێزان و باری کەسی لە کوردستان: جیابوونەوە، بەخێوکردنی منداڵ، نەفەقە و میرات. بە ڕوونی و نهێنیپارێزی لەگەڵ موکەلەکانی کار دەکات.",
  about_ahmed: "ڕاوێژ بە کۆمپانیاکان: دامەزراندن، گرێبەستی بازرگانی، وەبەرهێنانی بیانی و یاسای کاری فیدراڵ.",
  about_karim: "دادوەری پێشوو، لە دادگا سزاییەکانی فیدراڵ و هەرێمدا داکۆکی دەکات. بەرگری سزایی، تێهەڵچوونەوە و تەمیز.",
  law_constitution: "دەستووری کۆماری عێراق", law_personal: "یاسای باری کەسی ژمارە 188",
  law_krg15: "یاسای هەموارکردنی باری کەسی لە هەرێمی کوردستان ژمارە 15", law_penal: "یاسای سزادانی ژمارە 111",
  law_labour: "یاسای کاری ژمارە 37", law_krg_invest: "یاسای وەبەرهێنان لە هەرێمی کوردستان ژمارە 4",
  src_parliament: "ئەنجومەنی نوێنەرانی عێراق", src_gazette: "الوقائع العراقية", src_krd: "پەرلەمانی کوردستان",
  src_iraqld: "بنکەی یاساکانی عێراق", src_ilo: "ILO NATLEX",
};

const bad: Record<Key, string> = {
  change_photo: "گوهۆڕینا وێنەی", photo_saved: "وێنەیێ پرۆفایلێ هاتە پاراستن",
  nav_home: "سەرەکی", nav_laws: "یاسا", nav_assistant: "هاریکار", nav_lawyers: "پارێزەر", nav_profile: "پرۆفایل",
  back: "زڤڕین", notifications: "ئاگەهداری", ok: "لێگەڕیان",
  greet_morning: "سپێدە باش!", greet_evening: "ئێڤار باش!", how_help: "ئەڤرۆ ئەز چاوا دشێم هاریکاریا تە بکەم؟",
  search_ph: "یاسا، مادە یان پسیار…",
  chip_laws: "یاسا", chip_ask: "ژ ژیریا دەستکرد بپسیارە", chip_cases: "دۆسیێن نوی", chip_lawyers: "پارێزەر",
  tile1_t: "یاسایێن عیراقێ", tile1_s: "هەمی چارچووڤێ یاسایی", tile2_t: "بڕیارێن دادگەهێ", tile2_s: "بڕیار و نموونە",
  tile3_t: "نووچە", tile3_s: "ئاگەهدار ببە", tile4_t: "بپسیارە", tile4_s: "بەرسڤا لەز",
  services: "خزمەتێن بەربەلاڤ", svc1_t: "شێوردن", svc1_s: "دانیشتنەکێ حجز بکە", svc2_t: "پشکنینا بەلگەنامەیان", svc2_s: "بەلگەیێن خۆ بپشکنە",
  svc3_t: "بدویڤداچوونا دۆسیێ", svc3_s: "دۆسیا خۆ بدویڤدا بچە",
  near_you: "پارێزەرێن نێزیکی تە", see_all: "هەمیان ببینە ←", chat: "چات", video: "ڤیدیۆ",
  library: "پەرتووکخانە", lib_search_ph: "ناڤ، ژمارە، بوار…", all: "هەمی", federal: "فیدڕاڵ", kurdistan: "کوردستان",
  texts_found: "{n} دەق هاتنە دیتن", articles: "مادە", year: "ساڵ", status: "رەوش",
  in_force: "کارپێکری", amended: "هەموارکری", official_source: "ژێدەرێ فەرمی", article_1: "مادا 1",
  article_1_body: "دەقێ تەمام دێ ژ ژێدەرێ فەرمی هێتە ئینان. هەر مادەیەک دێ وەشانا کارپێکری، هەموارکرن و دیرۆکا خۆ نیشان دەت.",
  explain: "ڤی دەقی دگەل هاریکاری روون بکە", saved: "دەق هاتە پاراستن", unsaved: "ژ پاراستیان هاتە لادان",
  cat_constitutional: "دەستووری", cat_family: "خێزان", cat_criminal: "سزایی", cat_civil: "مەدەنی",
  cat_property: "مولک", cat_labour: "کار", cat_business: "بازرگانی",
  find_lawyer: "پارێزەرەکی ببینە", lawyer_search_ph: "پسپۆری، باژێر، ناڤ…", lawyers_found: "{n} پارێزەر هاتنە دیتن",
  per_hour: "/دەمژمێر", hour: "/دەمژمێر", lawyer_details: "پێزانینێن پارێزەری", favorite: "حەزژێکری", call: "پەیوەندی", message: "نامە",
  reviews: "{n} هەلسەنگاندن", cases: "دۆسیە", experience: "سەرهاتی", years: "{n} ساڵ", langs_count: "زمان",
  about: "دەربارە", spoken: "زمان: {list}", choose_slot: "دەمەکی هەلبژێرە",
  book: "شێوردنێ حجز بکە", sent: "داخوازی هاتە هنارتن", booked: "دەمێ دیتنێ دگەل {name} ل {slot} هاتە داخوازکرن",
  asst_title: "هاریکارێ یاسایی", asst_sub: "فیدڕاڵ · کوردستان",
  asst_hello: "سلاڤ! ئەز یاسایا فیدڕاڵا عیراقێ و یاسایا هەرێما کوردستانێ روون دکەم و مادەیان دئینم. ئەڤە شێوردنا یاسایی نینە.",
  sugg1: "تەمەنێ یاسایی یێ هەڤژینیێ ل کوردستانێ چەندە؟", sugg2: "ماوێ ئاگەهداریێ بەری دەرئێخستنێ ژ کاری چەندە؟", sugg3: "ئەز چاوا کۆمپانیەکێ ل هەولێرێ تۆمار بکەم؟",
  thinking: "لێگەڕیان د دەقاندا…", ask_ph: "پسیارا خۆ بنڤیسە…", send: "هنارتن",
  demo_answer: "بەرسڤا تاقیکرنێ: بەرسڤ دێ بڕگێن فیدڕاڵ و یێن هەرێما کوردستانێ بەراورد کەت، بێی کو وەک ئێک دانیت.",
  ref1: "یاسا ژمارە 188 یا ساڵا 1959 — مادا 7", ref2: "یاسایا هەرێمێ ژمارە 15 یا ساڵا 2008 — مادا 3",
  profile: "پرۆفایل", guest: "مێهڤان", free_member: "ئەندامێ بێبەرامبەر",
  m_appointments: "دەمێن دیتنا من", m_cases: "دۆسیێن من", m_documents: "بەلگەنامێن یاسایی", m_settings: "رێکخستن",
  m_language: "زمان", m_help: "هاریکاری و پشتەڤانی", m_about: "دەربارەی IRAQ LAW 2027",
  settings_soon: "رێکخستن دێ زوو هێن", about_msg: "IRAQ LAW 2027 — پلاتفۆرما یاسایی یا عیراقێ و کوردستانێ",
  logout: "دەرکەفتن", logged_out: "تو دەرکەفتی", choose_language: "زمانی هەلبژێرە",
  n1_t: "ژمارەکا نوی یا رۆژناما فەرمی", n1_d: "الوقائع العراقية ژمارە 4881",
  n2_t: "هەموارکرنەک ل کوردستانێ", n2_d: "رەوشا کەسی — یاسا ژمارە 15 هاتە نویکرن",
  n3_t: "بیرئینانا دەمێ دیتنێ", n3_d: "شێوردن دگەل شیلان بارزانی سوبەهی",
  days: "یەکشەمب,دووشەمب,سێشەمب,چارشەمب,پێنجشەمب,ئەینی,شەمبی",
  spec_family: "یاسایا خێزانێ", spec_business: "یاسایا بازرگانیێ", spec_criminal: "یاسایا سزایی",
  city_erbil: "هەولێر", city_baghdad: "بەغدا", city_duhok: "دهۆک",
  l_ar: "عەرەبی", l_en: "ئینگلیزی", l_fr: "فەرەنسی", l_bad: "بادینی", l_ckb: "سۆرانی",
  about_shilan: "پارێزەرەکا پسپۆر د یاسایا خێزانێ و رەوشا کەسی ل کوردستانێ: تەڵاق، خودانکرنا زارۆکان، نەفەقە و میرات. ب روونی و نهێنی دگەل موکەلێن خۆ کار دکەت.",
  about_ahmed: "شێوردن بۆ کۆمپانیان: دامەزراندن، گرێبەستێن بازرگانی، وەبەرهێنانا بیانی و یاسایا کارێ فیدڕاڵ.",
  about_karim: "دادوەرێ بەرێ، ل دادگەهێن سزایی یێن فیدڕاڵ و هەرێمێ بەرەڤانیێ دکەت. بەرەڤانیا سزایی، تێهەلچوون و تەمیز.",
  law_constitution: "دەستوورێ کۆمارا عیراقێ", law_personal: "یاسایا رەوشا کەسی ژمارە 188",
  law_krg15: "یاسایا هەموارکرنا رەوشا کەسی ل هەرێما کوردستانێ ژمارە 15", law_penal: "یاسایا سزادانێ ژمارە 111",
  law_labour: "یاسایا کاری ژمارە 37", law_krg_invest: "یاسایا وەبەرهێنانێ ل هەرێما کوردستانێ ژمارە 4",
  src_parliament: "ئەنجومەنێ نوێنەرێن عیراقێ", src_gazette: "الوقائع العراقية", src_krd: "پەرلەمانێ کوردستانێ",
  src_iraqld: "بنکەیا یاسایێن عیراقێ", src_ilo: "ILO NATLEX",
};

export const dict: Record<Lang, Record<Key, string>> = { en, fr, ar, ckb, bad };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key, vars?: Record<string, string | number>) => string; rtl: boolean };
// Keep one context instance across hot reloads so provider and consumers always match.
const g = globalThis as unknown as { __i18nCtx?: React.Context<Ctx | null> };
const I18n = (g.__i18nCtx ??= createContext<Ctx | null>(null));

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const s = localStorage.getItem("lang") as Lang | null;
    if (s && s in dict) setLangState(s);
  }, []);
  const rtl = languages.find((l) => l.code === lang)?.rtl ?? false;
  useEffect(() => {
    document.documentElement.lang = lang === "bad" ? "ku" : lang;
    // Layout stays left-to-right in every language (user choice); only the text changes.
    document.documentElement.dir = "ltr";
  }, [lang, rtl]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  const t = (k: Key, vars?: Record<string, string | number>) => {
    let s = dict[lang][k] ?? en[k];
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, String(b));
    return s;
  };
  return <I18n.Provider value={{ lang, setLang, t, rtl }}>{children}</I18n.Provider>;
}

export function useI18n() {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}

export function LanguagePicker({ onPick }: { onPick?: () => void }) {
  const { lang, setLang } = useI18n();
  return (
    <div className="grid gap-2">
      {languages.map((l) => (
        <button key={l.code} onClick={() => { setLang(l.code); onPick?.(); }}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-start ${lang === l.code ? "border-accent bg-accent/15" : "bg-card"}`}>
          <img src={l.flag} alt="" width={32} height={32} className="h-8 w-8" />
          <span className="flex-1 font-semibold">{l.name}</span>
          {lang === l.code && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
        </button>
      ))}
    </div>
  );
}

export function currentFlag(lang: Lang) {
  return languages.find((l) => l.code === lang)!.flag;
}
