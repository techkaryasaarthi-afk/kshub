'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageCode = 'en' | 'hi' | 'es' | 'fr' | 'de' | 'ar';

export interface LanguageItem {
  code: LanguageCode;
  label: string;
  flag: string;
  direction?: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageItem[] = [
  { code: 'en', label: 'English', flag: '🇺🇸', direction: 'ltr' },
  { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳', direction: 'ltr' },
  { code: 'es', label: 'Español (Spanish)', flag: '🇪🇸', direction: 'ltr' },
  { code: 'fr', label: 'Français (French)', flag: '🇫🇷', direction: 'ltr' },
  { code: 'de', label: 'Deutsch (German)', flag: '🇩🇪', direction: 'ltr' },
  { code: 'ar', label: 'العربية (Arabic)', flag: '🇦🇪', direction: 'rtl' },
];

const HINDI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function localizeDigits(str: string | number, lang: LanguageCode): string {
  const text = String(str);
  if (lang === 'hi') {
    return text.replace(/[0-9]/g, d => HINDI_DIGITS[Number(d)]);
  }
  if (lang === 'ar') {
    return text.replace(/[0-9]/g, d => ARABIC_DIGITS[Number(d)]);
  }
  return text;
}

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.how_it_works': 'How It Works',
    'nav.categories': 'Categories',
    'nav.express': 'Saarthi Express',
    'nav.estimate': 'Request Resource',
    'nav.sign_in': 'Sign In',
    'nav.sign_up': 'Join KS Hub',
    'nav.search_placeholder': 'Search university thesis & dissertation, Next.js code, research papers...',
    'nav.wishlist': 'Wishlist',
    'nav.cart': 'Cart',
    'nav.dashboard': 'Dashboard',
    'nav.my_orders': 'Purchased Works',
    'nav.creator_studio': 'Creator Studio',
    'nav.logout': 'Sign Out',

    // Hero
    'hero.badge': 'Verified Marketplace Project by Karya Saarthi',
    'hero.title_part1': 'Discover, Buy & Monetize',
    'hero.title_highlight': 'Academic & Software',
    'hero.title_part2': 'Knowledge Works',
    'hero.subtitle': 'Global digital marketplace for university theses, peer-reviewed research papers, full-stack Next.js/Python codebases, and production UI kits.',
    'hero.cta_explore': 'Explore Library',
    'hero.cta_sell': 'Become a Creator',
    'hero.escrow_badge': 'Escrow Protected Checkout',
    'hero.creator_share': '90% Creator Revenue Share',

    // Categories
    'cat.badge': 'Marketplace Taxonomy',
    'cat.title': 'Marketplace Categories',
    'cat.subtitle': 'Explore specialized digital knowledge disciplines across computer science, business, engineering, and creative design.',
    'cat.resources_count': 'Listed Resources',
    'cat.browse': 'Browse',
    'cat.academic': 'Academic',
    'cat.academic_desc': 'Theses, college coursework, assignments, and curriculum resources',
    'cat.tech_coding': 'Tech & Coding',
    'cat.tech_coding_desc': 'Production codebases, Next.js starter kits, ML models, and APIs',
    'cat.business': 'Business',
    'cat.business_desc': 'Market research, pitch decks, financial models, and strategic plans',
    'cat.design': 'Design',
    'cat.design_desc': 'UI/UX kits, 3D assets, vector illustrations, and brand identity templates',
    'cat.research': 'Research Papers',
    'cat.research_desc': 'Peer-reviewed publications, whitepapers, datasets, and preprints',

    // Project Cards
    'card.license': 'License',
    'card.price': 'Price',
    'card.priceRange': 'Price Range',
    'card.free': 'FREE',
    'card.downloads': 'Downloads',
    'card.reviews': 'Reviews',
    'card.instant_access': 'Instant Download',
    'card.buy_now': 'Buy Now',
    'card.add_to_cart': 'Add to Cart',

    // Sections
    'section.trending': 'Trending Across Marketplace',
    'section.verified': 'Verified Peer-Reviewed Works',
    'section.recent': 'Recently Added Projects',

    // Footer
    'footer.description': 'KS Hub is an international digital marketplace project created and maintained by Karya Saarthi.',
    'footer.rights': 'All rights reserved. Karya Saarthi (Project: KS Hub).',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.help': 'Help Center',
  },

  hi: {
    // Navigation
    'nav.home': 'होम (Home)',
    'nav.about': 'हमारे बारे में (About)',
    'nav.how_it_works': 'यह कैसे काम करता है (How It Works)',
    'nav.categories': 'श्रेणियाँ (Categories)',
    'nav.express': 'सारथी एक्सप्रेस',
    'nav.estimate': 'संसाधन अनुरोध करें',
    'nav.sign_in': 'लॉग इन करें',
    'nav.sign_up': 'केएस हब से जुड़ें',
    'nav.search_placeholder': 'शोध पत्र, थीसिस, सोर्स कोड, डिज़ाइन खोजें...',
    'nav.wishlist': 'इच्छा सूची',
    'nav.cart': 'कार्ट',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.my_orders': 'खरीदी गई सामग्री',
    'nav.creator_studio': 'क्रिएटर स्टूडियो',
    'nav.logout': 'लॉग आउट',

    // Hero
    'hero.badge': 'कार्य सारथी द्वारा सत्यापित डिजिटल मार्केटप्लेस',
    'hero.title_part1': 'खोजें, खरीदें और बेचें',
    'hero.title_highlight': 'शैक्षणिक और सॉफ्टवेयर',
    'hero.title_part2': 'ज्ञान संपदा',
    'hero.subtitle': 'विश्वविद्यालय थीसिस, शोध पत्र, फुल-स्टैक कोडबेस और उत्पादन UI किट के लिए वैश्विक डिजिटल मार्केटप्लेस।',
    'hero.cta_explore': 'लाइब्रेरी देखें',
    'hero.cta_sell': 'क्रिएटर बनें',
    'hero.escrow_badge': 'एस्क्रो सुरक्षित भुगतान',
    'hero.creator_share': '९०% क्रिएटर राजस्व हिस्सा',

    // Categories
    'cat.badge': 'मार्केटप्लेस वर्गीकरण',
    'cat.title': 'मार्केटप्लेस श्रेणियाँ',
    'cat.subtitle': 'कंप्यूटर साइंस, बिजनेस, इंजीनियरिंग और रचनात्मक डिज़ाइन के विशेष डिजिटल ज्ञान की खोज करें।',
    'cat.resources_count': 'सूचीबद्ध संसाधन',
    'cat.browse': 'देखें',
    'cat.academic': 'शैक्षणिक (Academic)',
    'cat.academic_desc': 'थीसिस, कॉलेज असाइनमेंट, पाठ्यक्रम सामग्री और अध्ययन नोट्स',
    'cat.tech_coding': 'तकनीक और कोडिंग (Tech & Coding)',
    'cat.tech_coding_desc': 'उत्पादन कोडबेस, नेक्स्ट.जेएस स्टार्टर किट, एमएल मॉडल और एपीआई',
    'cat.business': 'व्यवसाय और वित्त (Business)',
    'cat.business_desc': 'बाजार अनुसंधान, वित्तीय मॉडल, पिच डेक और रणनीतिक योजनाएं',
    'cat.design': 'डिज़ाइन और यूआई (Design)',
    'cat.design_desc': 'यूआई/यूएक्स किट, 3D एसेट्स, वेक्टर चित्र और ब्रांड टेम्पलेट',
    'cat.research': 'शोध पत्र (Research Papers)',
    'cat.research_desc': 'सत्यापित प्रकाशन, श्वेतपत्र, डेटासेट और अकादमिक लेख',

    // Project Cards
    'card.license': 'लाइसेंस',
    'card.price': 'मूल्य',
    'card.priceRange': 'मूल्य सीमा',
    'card.free': 'मुफ़्त',
    'card.downloads': 'डाउनलोड',
    'card.reviews': 'समीक्षाएं',
    'card.instant_access': 'त्वरित डाउनलोड',
    'card.buy_now': 'अभी खरीदें',
    'card.add_to_cart': 'कार्ट में जोड़ें',

    // Sections
    'section.trending': 'मार्केटप्लेस पर ट्रेंडिंग प्रोजेक्ट्स',
    'section.verified': 'सत्यापित एवं समीक्षित कार्य',
    'section.recent': 'हाल ही में जोड़े गए प्रोजेक्ट्स',

    // Footer
    'footer.description': 'केएस हब कार्य सारथी द्वारा संचालित एक अंतरराष्ट्रीय डिजिटल ज्ञान मार्केटप्लेस है।',
    'footer.rights': 'सर्वाधिकार सुरक्षित। कार्य सारथी (केएस हब)।',
    'footer.privacy': 'गोपनीयता नीति',
    'footer.terms': 'सेवा की शर्तें',
    'footer.help': 'सहायता केंद्र',
  },

  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Sobre Nosotros',
    'nav.how_it_works': 'Cómo Funciona',
    'nav.categories': 'Categorías',
    'nav.express': 'Saarthi Express',
    'nav.estimate': 'Solicitar Recurso',
    'nav.sign_in': 'Iniciar Sesión',
    'nav.sign_up': 'Unirse a KS Hub',
    'nav.search_placeholder': 'Buscar tesis universitaria, código Next.js, investigaciones...',
    'nav.wishlist': 'Lista de Deseos',
    'nav.cart': 'Carrito',
    'nav.dashboard': 'Panel',
    'nav.my_orders': 'Trabajos Comprados',
    'nav.creator_studio': 'Estudio del Creador',
    'nav.logout': 'Cerrar Sesión',

    // Hero
    'hero.badge': 'Proyecto de Marketplace Verificado por Karya Saarthi',
    'hero.title_part1': 'Descubre, Compra y Monetiza',
    'hero.title_highlight': 'Obras Académicas y Software',
    'hero.title_part2': 'Digital',
    'hero.subtitle': 'Mercado digital global para tesis universitarias, artículos revisados por pares, código Next.js/Python y kits UI.',
    'hero.cta_explore': 'Explorar Biblioteca',
    'hero.cta_sell': 'Conviértete en Creador',
    'hero.escrow_badge': 'Pago Seguro con Escrow',
    'hero.creator_share': '90% de Ingresos para Creadores',

    // Categories
    'cat.badge': 'Taxonomía del Mercado',
    'cat.title': 'Categorías del Mercado',
    'cat.subtitle': 'Explora disciplinas especializadas en informática, negocios, ingeniería y diseño creativo.',
    'cat.resources_count': 'Recursos Publicados',
    'cat.browse': 'Explorar',
    'cat.academic': 'Académico',
    'cat.academic_desc': 'Tesis, cursos universitarios, tareas y recursos curriculares',
    'cat.tech_coding': 'Tecnología y Código',
    'cat.tech_coding_desc': 'Código de producción, plantillas Next.js, modelos ML y APIs',
    'cat.business': 'Negocios',
    'cat.business_desc': 'Investigación de mercado, planes financieros y modelos estratégicos',
    'cat.design': 'Diseño',
    'cat.design_desc': 'Kits UI/UX, activos 3D, vectores y plantillas de identidad',
    'cat.research': 'Investigaciones',
    'cat.research_desc': 'Publicaciones revisadas, documentos técnicos y conjuntos de datos',

    // Project Cards
    'card.license': 'Licencia',
    'card.price': 'Precio',
    'card.priceRange': 'Rango de precio',
    'card.free': 'GRATIS',
    'card.downloads': 'Descargas',
    'card.reviews': 'Reseñas',
    'card.instant_access': 'Descarga Inmediata',
    'card.buy_now': 'Comprar Ahora',
    'card.add_to_cart': 'Añadir al Carrito',

    // Sections
    'section.trending': 'Tendencias en el Mercado',
    'section.verified': 'Trabajos Verificados por Pares',
    'section.recent': 'Proyectos Agregados Recientemente',

    // Footer
    'footer.description': 'KS Hub es un proyecto de mercado digital internacional creado por Karya Saarthi.',
    'footer.rights': 'Todos los derechos reservados. Karya Saarthi (KS Hub).',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.help': 'Centro de Ayuda',
  },

  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À Propos',
    'nav.how_it_works': 'Comment Ça Marche',
    'nav.categories': 'Catégories',
    'nav.express': 'Saarthi Express',
    'nav.estimate': 'Demander une Ressource',
    'nav.sign_in': 'Se Connecter',
    'nav.sign_up': 'Rejoindre KS Hub',
    'nav.search_placeholder': 'Rechercher thèses, code Next.js, publications...',
    'nav.wishlist': 'Favoris',
    'nav.cart': 'Panier',
    'nav.dashboard': 'Tableau de Bord',
    'nav.my_orders': 'Achats Téléchargés',
    'nav.creator_studio': 'Studio Créateur',
    'nav.logout': 'Déconnexion',

    // Hero
    'hero.badge': 'Marché Numérique Vérifié par Karya Saarthi',
    'hero.title_part1': 'Découvrez, Achetez et Monétisez',
    'hero.title_highlight': 'Savoir Académique et Logiciel',
    'hero.title_part2': 'Numérique',
    'hero.subtitle': 'Place de marché numérique mondiale pour thèses, articles scientifiques, bases de code et kits UI.',
    'hero.cta_explore': 'Explorer la Bibliothèque',
    'hero.cta_sell': 'Devenir Créateur',
    'hero.escrow_badge': 'Paiement Sécurisé avec Escrow',
    'hero.creator_share': '90% Reversés aux Créateurs',

    // Categories
    'cat.badge': 'Taxonomie du Marché',
    'cat.title': 'Catégories du Marché',
    'cat.subtitle': 'Explorez les connaissances spécialisées en informatique, affaires, ingénierie et design.',
    'cat.resources_count': 'Ressources Disponibles',
    'cat.browse': 'Parcourir',
    'cat.academic': 'Académique',
    'cat.academic_desc': 'Thèses, devoirs universitaires, cours et ressources pédagogiques',
    'cat.tech_coding': 'Technologie et Code',
    'cat.tech_coding_desc': 'Code de production, kits Next.js, modèles IA et API',
    'cat.business': 'Affaires & Finance',
    'cat.business_desc': 'Études de marché, modèles financiers et plans stratégiques',
    'cat.design': 'Design & UI',
    'cat.design_desc': 'Kits UI/UX, modèles 3D, illustrations vectorielles et chartes',
    'cat.research': 'Articles Scientifiques',
    'cat.research_desc': 'Publications évaluées par des pairs, livres blancs et données',

    // Project Cards
    'card.license': 'Licence',
    'card.price': 'Prix',
    'card.priceRange': 'Fourchette de prix',
    'card.free': 'GRATUIT',
    'card.downloads': 'Téléchargements',
    'card.reviews': 'Avis',
    'card.instant_access': 'Accès Immédiat',
    'card.buy_now': 'Acheter',
    'card.add_to_cart': 'Ajouter au Panier',

    // Sections
    'section.trending': 'Populaire sur le Marché',
    'section.verified': 'Projets Vérifiés et Audités',
    'section.recent': 'Ajoutés Récemment',

    // Footer
    'footer.description': 'KS Hub est une plateforme de marché numérique internationale opérée par Karya Saarthi.',
    'footer.rights': 'Tous droits réservés. Karya Saarthi (KS Hub).',
    'footer.privacy': 'Politique de Confidentialité',
    'footer.terms': "Conditions d'Utilisation",
    'footer.help': "Centre d'Aide",
  },

  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.about': 'Über Uns',
    'nav.how_it_works': 'So Funktioniert Es',
    'nav.categories': 'Kategorien',
    'nav.express': 'Saarthi Express',
    'nav.estimate': 'Ressource anfordern',
    'nav.sign_in': 'Anmelden',
    'nav.sign_up': 'KS Hub Beitreten',
    'nav.search_placeholder': 'Masterarbeiten, Next.js Code, Forschungspapiere suchen...',
    'nav.wishlist': 'Wunschliste',
    'nav.cart': 'Warenkorb',
    'nav.dashboard': 'Dashboard',
    'nav.my_orders': 'Gekaufte Werke',
    'nav.creator_studio': 'Creator Studio',
    'nav.logout': 'Abmelden',

    // Hero
    'hero.badge': 'Verifizierter Marktplatz von Karya Saarthi',
    'hero.title_part1': 'Entdecken, Kaufen & Monetarisieren',
    'hero.title_highlight': 'Akademisches & Software',
    'hero.title_part2': 'Wissen',
    'hero.subtitle': 'Globaler digitaler Marktplatz für universitäre Abschlussarbeiten, Forschungsberichte, Next.js-Codebases und UI-Kits.',
    'hero.cta_explore': 'Bibliothek Entdecken',
    'hero.cta_sell': 'Creator Werden',
    'hero.escrow_badge': 'Treuhandgesicherte Zahlung',
    'hero.creator_share': '90% Umsatzbeteiligung für Autoren',

    // Categories
    'cat.badge': 'Marktplatz-Taxonomie',
    'cat.title': 'Marktplatz-Kategorien',
    'cat.subtitle': 'Entdecken Sie digitale Wissensdisziplinen in Informatik, Wirtschaft, Ingenieurwesen und Design.',
    'cat.resources_count': 'Gelistete Ressourcen',
    'cat.browse': 'Durchsuchen',
    'cat.academic': 'Akademisch',
    'cat.academic_desc': 'Abschlussarbeiten, Vorlesungsskripte, Übungen und Lehrpläne',
    'cat.tech_coding': 'Technologie & Code',
    'cat.tech_coding_desc': 'Produktions-Codebases, Next.js Starter-Kits, KI-Modelle & APIs',
    'cat.business': 'Wirtschaft & Finanzen',
    'cat.business_desc': 'Marktforschung, Pitch-Decks, Finanzmodelle und Strategien',
    'cat.design': 'Design & UI/UX',
    'cat.design_desc': 'UI/UX-Kits, 3D-Assets, Vektoren und Markenidentitätsvorlagen',
    'cat.research': 'Forschung & Studien',
    'cat.research_desc': 'Peer-Review-Publikationen, Whitepapers und Datensätze',

    // Project Cards
    'card.license': 'Lizenz',
    'card.price': 'Preis',
    'card.priceRange': 'Preisspanne',
    'card.free': 'KOSTENLOS',
    'card.downloads': 'Downloads',
    'card.reviews': 'Bewertungen',
    'card.instant_access': 'Sofortiger Download',
    'card.buy_now': 'Jetzt Kaufen',
    'card.add_to_cart': 'In den Warenkorb',

    // Sections
    'section.trending': 'Aktuell Beliebt',
    'section.verified': 'Geprüfte Facharbeiten',
    'section.recent': 'Neueste Veröffentlichungen',

    // Footer
    'footer.description': 'KS Hub ist ein internationaler Marktplatz für digitales Wissen von Karya Saarthi.',
    'footer.rights': 'Alle Rechte vorbehalten. Karya Saarthi (KS Hub).',
    'footer.privacy': 'Datenschutzrichtlinie',
    'footer.terms': 'Nutzungsbedingungen',
    'footer.help': 'Hilfezentrum',
  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.how_it_works': 'كيف يعمل',
    'nav.categories': 'التصنيفات',
    'nav.express': 'سارثي إكسبريس',
    'nav.estimate': 'طلب مورد',
    'nav.sign_in': 'تسجيل الدخول',
    'nav.sign_up': 'انضم إلى كي إس هب',
    'nav.search_placeholder': 'ابحث عن أطروحة جامعية، أكواد، أوراق بحثية...',
    'nav.wishlist': 'المفضلة',
    'nav.cart': 'السلة',
    'nav.dashboard': 'لوحة التحكم',
    'nav.my_orders': 'مشترياتي',
    'nav.creator_studio': 'استوديو المبدع',
    'nav.logout': 'تسجيل الخروج',

    // Hero
    'hero.badge': 'سوق رقمي موثق من كاريا سارثي',
    'hero.title_part1': 'اكتشف، اشترِ وحقق أرباحاً من',
    'hero.title_highlight': 'الأعمال الأكاديمية والبرمجية',
    'hero.title_part2': 'الرقمية',
    'hero.subtitle': 'سوق رقمي عالمي للأطروحات الجامعية، الأوراق البحثية، الأكواد البرمجية، وتصميمات واجهات المستخدم.',
    'hero.cta_explore': 'تصفح المكتبة',
    'hero.cta_sell': 'كن منشئ محتوى',
    'hero.escrow_badge': 'دفع آمن بنظام الضمان المالي',
    'hero.creator_share': '٩٠٪ حصة أرباح المنشئ',

    // Categories
    'cat.badge': 'تصنيف السوق',
    'cat.title': 'تصنيفات السوق',
    'cat.subtitle': 'استكشف التخصصات الرقمية في علوم الحاسب، إدارة الأعمال، الهندسة والتصميم الإبداعي.',
    'cat.resources_count': 'موارد مدرجة',
    'cat.browse': 'تصفح',
    'cat.academic': 'أكاديمي',
    'cat.academic_desc': 'رسائل ماجستير، مشاريع جامعية ومناهج تعليمية',
    'cat.tech_coding': 'التقنية والبرمجة',
    'cat.tech_coding_desc': 'أكواد برمجية جاهزة للإنتاج، نماذج ذكاء اصطناعي وواجهات برمجة',
    'cat.business': 'الأعمال والمالية',
    'cat.business_desc': 'أبحاث السوق، دراسات الجدوى، والخطط الاستراتيجية',
    'cat.design': 'التصميم',
    'cat.design_desc': 'حزم UI/UX، مجسمات ثلاثية الأبعاد وهوية بصرية',
    'cat.research': 'أوراق بحثية',
    'cat.research_desc': 'منشورات محكّمة، أوراق بيضاء وقواعد بيانات',

    // Project Cards
    'card.license': 'الترخيص',
    'card.price': 'السعر',
    'card.priceRange': 'نطاق السعر',
    'card.free': 'مجاني',
    'card.downloads': 'التحميلات',
    'card.reviews': 'التقييمات',
    'card.instant_access': 'تحميل فوري',
    'card.buy_now': 'شراء الآن',
    'card.add_to_cart': 'إضافة إلى السلة',

    // Sections
    'section.trending': 'الأكثر رواجاً في السوق',
    'section.verified': 'أعمال موثقة وخاضعة للمراجعة',
    'section.recent': 'أحدث المشاريع المضافة',

    // Footer
    'footer.description': 'كي إس هب هو مشروع سوق رقمي دولي تم إنشاؤه بواسطة كاريا سارثي.',
    'footer.rights': 'جميع الحقوق محفوظة. كاريا سارثي (كي إس هب).',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.help': 'مركز المساعدة',
  },
};

interface LanguageContextType {
  language: LanguageItem;
  setLanguage: (lang: LanguageItem) => void;
  setLanguageByCode: (code: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
  formatNumber: (num: number | string) => string;
}

const defaultLang = LANGUAGES[0]; // English

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageItem>(defaultLang);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ks_language');
      if (saved) {
        const found = LANGUAGES.find(l => l.code === saved);
        if (found) setLanguageState(found);
      }
    } catch {}
  }, []);

  const setLanguage = (lang: LanguageItem) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('ks_language', lang.code);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang.code;
        document.documentElement.dir = lang.direction || 'ltr';
      }
    } catch {}
  };

  const setLanguageByCode = (code: LanguageCode) => {
    const found = LANGUAGES.find(l => l.code === code);
    if (found) setLanguage(found);
  };

  const t = (key: string, fallback?: string): string => {
    const dict = TRANSLATIONS[language.code] || TRANSLATIONS.en;
    if (dict[key]) return dict[key];
    const enDict = TRANSLATIONS.en;
    if (enDict[key]) return enDict[key];
    return fallback || key;
  };

  const formatNumber = (num: number | string): string => {
    const n = Number(num);
    if (isNaN(n)) return String(num);

    let locale = 'en-US';
    if (language.code === 'hi') locale = 'hi-IN';
    else if (language.code === 'de') locale = 'de-DE';
    else if (language.code === 'fr') locale = 'fr-FR';
    else if (language.code === 'es') locale = 'es-ES';
    else if (language.code === 'ar') locale = 'ar-EG';

    const formatted = new Intl.NumberFormat(locale).format(n);
    return localizeDigits(formatted, language.code);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        setLanguageByCode,
        t,
        formatNumber,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
