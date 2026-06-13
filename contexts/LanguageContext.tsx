'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'English' | 'हिंदी' | 'বাংলা' | 'తెలుగు' | 'मराठी' | 'தமிழ்';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('English');

  useEffect(() => {
    let font = 'Inter'; // Default
    if (language === 'हिंदी' || language === 'मराठी') {
      font = '"Noto Sans Devanagari"';
    } else if (language === 'বাংলা') {
      font = '"Noto Sans Bengali"';
    } else if (language === 'తెలుగు') {
      font = '"Noto Sans Telugu"';
    } else if (language === 'தமிழ்') {
      font = '"Noto Sans Tamil"';
    }
    document.documentElement.style.setProperty('--font-primary', font);
    document.body.style.fontFamily = `${font}, sans-serif`;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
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

export const translations = {
  English: {
    heroTitle: "Your Personal Financial Guide",
    heroDesc: "Humara AI aapko paise ki bachat aur sarkaari yojnaon ke baare mein sahi jaankari deta hai. Bilkul ek dost ki tarah.",
    bhasha: "Apni Bhasha Chune",
    talkToAi: "Talk to AI",
    learnAboutMoney: "Learn About Money",
    safeTitle: "100% Safe",
    safeDesc: "Your data is locked like a digital locker.",
    bolKarTitle: "Bol Kar Seekhein",
    bolKarDesc: "Just talk to us. No typing needed. Ask about savings or loans in your voice.",
    yojnaTitle: "Sarkari Yojna",
    yojnaDesc: "Discover benefits you deserve. We help you apply for the right schemes easily.",
    sapneTitle: "Apne Sapne",
    sapneDesc: "Track your savings for a new tractor, child's school, or a home renovation.",
    communityTitle: "Community Progress",
    communityDesc: "Together we are building a stronger Bharat.",
    budgetTitle: "Budget Planner & Goals",
    budgetDesc: "Track your progress and build your future",
    addNewGoal: "Add New Goal",
    schemesTitle: "Government Schemes",
    schemesDesc: "Discover benefits you deserve. We simplify eligibility and help you access government financial support.",
    searchSchemes: "Search schemes...",
    allCategories: "All Categories",
    learningTitle: "Learning Hub",
    learningDesc: "Watch and learn about finance in your own language",
    totalSavings: "Total Savings Goal Met",
    startedIn: "Started in 2023",
    goal10Cr: "Goal: ₹10 Cr",
    footerRights: "© 2024 ArthSaathi AI. Dependable & Transparent Financial Guidance.",
    aboutUs: "About Us",
    privacyPolicy: "Privacy Policy",
    securityBadges: "Security Badges",
    helpCenter: "Help Center"
  },
  'हिंदी': {
    heroTitle: "आपका व्यक्तिगत वित्तीय मार्गदर्शक",
    heroDesc: "हमारा AI आपको पैसे की बचत और सरकारी योजनाओं के बारे में सही जानकारी देता है। बिल्कुल एक दोस्त की तरह।",
    bhasha: "अपनी भाषा चुनें",
    talkToAi: "AI से बात करें",
    learnAboutMoney: "पैसे के बारे में जानें",
    safeTitle: "100% सुरक्षित",
    safeDesc: "आपका डेटा डिजिटल लॉकर की तरह सुरक्षित है।",
    bolKarTitle: "बोल कर सीखें",
    bolKarDesc: "बस हमसे बात करें। टाइप करने की जरूरत नहीं है।",
    yojnaTitle: "सरकारी योजना",
    yojnaDesc: "अपने लिए सही सरकारी योजनाओं का लाभ उठाएं।",
    sapneTitle: "अपने सपने",
    sapneDesc: "नया ट्रैक्टर या बच्चों की पढ़ाई के लिए बचत ट्रैक करें।",
    communityTitle: "सामुदायिक प्रगति",
    communityDesc: "हम सब मिलकर एक मजबूत भारत बना रहे हैं।",
    budgetTitle: "बजट प्लानर और लक्ष्य",
    budgetDesc: "अपनी प्रगति ट्रैक करें और भविष्य संवारें",
    addNewGoal: "नया लक्ष्य जोड़ें",
    schemesTitle: "सरकारी योजनाएं",
    schemesDesc: "अपने लिए सही सरकारी योजनाओं का लाभ उठाएं और वित्तीय सहायता प्राप्त करें।",
    searchSchemes: "योजनाएं खोजें...",
    allCategories: "सभी श्रेणियां",
    learningTitle: "लर्निंग हब",
    learningDesc: "अपनी भाषा में फाइनेंस के बारे में देखें और सीखें",
    totalSavings: "कुल बचत लक्ष्य पूरा हुआ",
    startedIn: "2023 में शुरू हुआ",
    goal10Cr: "लक्ष्य: ₹10 Cr",
    footerRights: "© 2024 अर्थसाथी AI। भरोसेमंद और पारदर्शी वित्तीय मार्गदर्शन।",
    aboutUs: "हमारे बारे में",
    privacyPolicy: "गोपनीयता नीति",
    securityBadges: "सुरक्षा बैज",
    helpCenter: "सहायता केंद्र"
  },
  'বাংলা': {
    heroTitle: "আপনার ব্যক্তিগত আর্থিক গাইড",
    heroDesc: "আমাদের এআই আপনাকে অর্থ সাশ্রয় এবং সরকারী স্কিম সম্পর্কে সঠিক তথ্য দেয়। একেবারে বন্ধুর মতো।",
    bhasha: "আপনার ভাষা চয়ন করুন",
    talkToAi: "AI এর সাথে কথা বলুন",
    learnAboutMoney: "টাকা সম্পর্কে জানুন",
    safeTitle: "100% নিরাপদ",
    safeDesc: "আপনার ডেটা ডিজিটাল লকারের মতো লক করা আছে।",
    bolKarTitle: "বলে শিখুন",
    bolKarDesc: "শুধু আমাদের সাথে কথা বলুন। টাইপ করার দরকার নেই।",
    yojnaTitle: "সরকারী প্রকল্প",
    yojnaDesc: "আপনার প্রাপ্য সুবিধাগুলি আবিষ্কার করুন।",
    sapneTitle: "আপনার স্বপ্ন",
    sapneDesc: "নতুন ট্রাক্টর বা শিশুর স্কুলের জন্য আপনার সঞ্চয় ট্র্যাক করুন।",
    communityTitle: "সম্প্রদায়ের অগ্রগতি",
    communityDesc: "আমরা একসাথে একটি শক্তিশালী ভারত গড়ছি।",
    budgetTitle: "বাজেট প্ল্যানার এবং লক্ষ্য",
    budgetDesc: "আপনার অগ্রগতি ট্র্যাক করুন এবং আপনার ভবিষ্যৎ গড়ে তুলুন",
    addNewGoal: "নতুন লক্ষ্য যোগ করুন",
    schemesTitle: "সরকারি প্রকল্প",
    schemesDesc: "আপনার প্রাপ্য সুবিধাগুলি আবিষ্কার করুন এবং আর্থিক সহায়তা পান।",
    searchSchemes: "প্রকল্প খুঁজুন...",
    allCategories: "সমস্ত বিভাগ",
    learningTitle: "লার্নিং হাব",
    learningDesc: "আপনার নিজের ভাষায় অর্থ সম্পর্কে দেখুন এবং শিখুন",
    totalSavings: "মোট সঞ্চয় লক্ষ্য পূরণ হয়েছে",
    startedIn: "2023 সালে শুরু হয়েছে",
    goal10Cr: "লক্ষ্য: ₹10 Cr",
    footerRights: "© 2024 অর্থসাথী এআই। নির্ভরযোগ্য আর্থিক নির্দেশিকা।",
    aboutUs: "আমাদের সম্পর্কে",
    privacyPolicy: "গোপনীয়তা নীতি",
    securityBadges: "নিরাপত্তা ব্যাজ",
    helpCenter: "সাহায্য কেন্দ্র"
  },
  'తెలుగు': {
    heroTitle: "మీ వ్యక్తిగత ఆర్థిక మార్గదర్శి",
    heroDesc: "మా AI మీకు డబ్బు ఆదా చేయడం మరియు ప్రభుత్వ పథకాల గురించి సరైన సమాచారాన్ని అందిస్తుంది.",
    bhasha: "మీ భాషను ఎంచుకోండి",
    talkToAi: "AI తో మాట్లాడండి",
    learnAboutMoney: "డబ్బు గురించి తెలుసుకోండి",
    safeTitle: "100% సురక్షితం",
    safeDesc: "మీ డేటా డిజిటల్ లాకర్ లాగా లాక్ చేయబడింది.",
    bolKarTitle: "మాట్లాడి నేర్చుకోండి",
    bolKarDesc: "మాతో మాట్లాడండి. టైప్ చేయాల్సిన అవసరం లేదు.",
    yojnaTitle: "ప్రభుత్వ పథకాలు",
    yojnaDesc: "మీకు అర్హత ఉన్న ప్రయోజనాలను కనుగొనండి.",
    sapneTitle: "మీ కలలు",
    sapneDesc: "కొత్త ట్రాక్టర్ లేదా పిల్లల పాఠశాల కోసం మీ పొదుపులను ట్రాక్ చేయండి.",
    communityTitle: "సామాజిక పురోగతి",
    communityDesc: "మనం కలిసి బలమైన భారత్‌ను నిర్మిస్తున్నాము.",
    budgetTitle: "బడ్జెట్ ప్లానర్ & లక్ష్యాలు",
    budgetDesc: "మీ పురోగతిని ట్రాక్ చేయండి మరియు భవిష్యత్తును నిర్మించుకోండి",
    addNewGoal: "కొత్త లక్ష్యాన్ని జోడించండి",
    schemesTitle: "ప్రభుత్వ పథకాలు",
    schemesDesc: "మీకు అర్హత ఉన్న ప్రయోజనాలను కనుగొనండి మరియు ఆర్థిక సహాయాన్ని పొందండి.",
    searchSchemes: "పథకాలను శోధించండి...",
    allCategories: "అన్ని వర్గాలు",
    learningTitle: "లెర్నింగ్ హబ్",
    learningDesc: "మీ స్వంత భాషలో ఆర్థిక విషయాల గురించి చూడండి మరియు నేర్చుకోండి",
    totalSavings: "మొత్తం పొదుపు లక్ష్యం నెరవేరింది",
    startedIn: "2023 లో ప్రారంభించబడింది",
    goal10Cr: "లక్ష్యం: ₹10 Cr",
    footerRights: "© 2024 అర్థసారథి AI. నమ్మదగిన ఆర్థిక మార్గదర్శకత్వం.",
    aboutUs: "మా గురించి",
    privacyPolicy: "గోప్యతా విధానం",
    securityBadges: "భద్రతా బ్యాడ్జీలు",
    helpCenter: "సహాయ కేంద్రం"
  },
  'मराठी': {
    heroTitle: "तुमचा वैयक्तिक आर्थिक मार्गदर्शक",
    heroDesc: "आमचे AI तुम्हाला पैसे वाचवण्याबद्दल आणि सरकारी योजनांबद्दल योग्य माहिती देते. अगदी मित्रासारखे.",
    bhasha: "तुमची भाषा निवडा",
    talkToAi: "AI शी बोला",
    learnAboutMoney: "पैशाबद्दल जाणून घ्या",
    safeTitle: "100% सुरक्षित",
    safeDesc: "तुमचा डेटा डिजिटल लॉकरसारखा सुरक्षित आहे.",
    bolKarTitle: "बोलून शिका",
    bolKarDesc: "फक्त आमच्याशी बोला. टाइप करण्याची गरज नाही.",
    yojnaTitle: "सरकारी योजना",
    yojnaDesc: "तुम्हाला मिळणाऱ्या फायद्यांचा शोध घ्या.",
    sapneTitle: "तुमची स्वप्ने",
    sapneDesc: "नवीन ट्रॅक्टर किंवा मुलाच्या शाळेसाठी तुमच्या बचतीचा मागोवा घ्या.",
    communityTitle: "सामुदायिक प्रगती",
    communityDesc: "आपण एकत्र मिळून एक मजबूत भारत घडवत आहोत.",
    budgetTitle: "बजेट प्लॅनर आणि उद्दिष्टे",
    budgetDesc: "तुमच्या प्रगतीचा मागोवा घ्या आणि भविष्य घडवा",
    addNewGoal: "नवीन उद्दिष्ट जोडा",
    schemesTitle: "सरकारी योजना",
    schemesDesc: "तुम्हाला मिळणाऱ्या फायद्यांचा शोध घ्या आणि आर्थिक मदत मिळवा.",
    searchSchemes: "योजना शोधा...",
    allCategories: "सर्व श्रेणी",
    learningTitle: "लर्निंग हब",
    learningDesc: "तुमच्या स्वतःच्या भाषेत पैशाबद्दल पहा आणि शिका",
    totalSavings: "एकूण बचत उद्दिष्ट पूर्ण",
    startedIn: "2023 मध्ये सुरू",
    goal10Cr: "उद्दिष्ट: ₹10 Cr",
    footerRights: "© 2024 अर्थसाथी AI. विश्वासार्ह आर्थिक मार्गदर्शन.",
    aboutUs: "आमच्याबद्दल",
    privacyPolicy: "गोपनीयता धोरण",
    securityBadges: "सुरक्षा बॅज",
    helpCenter: "मदत केंद्र"
  },
  'தமிழ்': {
    heroTitle: "உங்கள் தனிப்பட்ட நிதி வழிகாட்டி",
    heroDesc: "எங்கள் AI பணத்தை சேமிப்பது மற்றும் அரசு திட்டங்கள் பற்றிய சரியான தகவலை உங்களுக்கு வழங்குகிறது.",
    bhasha: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    talkToAi: "AI உடன் பேசுங்கள்",
    learnAboutMoney: "பணத்தைப் பற்றி அறிக",
    safeTitle: "100% பாதுகாப்பானது",
    safeDesc: "உங்கள் தரவு டிஜிட்டல் லாக்கர் போல பூட்டப்பட்டுள்ளது.",
    bolKarTitle: "பேசி கற்றுக்கொள்ளுங்கள்",
    bolKarDesc: "எங்களுடன் பேசுங்கள். தட்டச்சு செய்யத் தேவையில்லை.",
    yojnaTitle: "அரசு திட்டங்கள்",
    yojnaDesc: "உங்களுக்கு தகுதியான நன்மைகளைக் கண்டறியுங்கள்.",
    sapneTitle: "உங்கள் கனவுகள்",
    sapneDesc: "புதிய டிராக்டர் அல்லது குழந்தையின் பள்ளிக்கான சேமிப்பைக் கண்காணிக்கவும்.",
    communityTitle: "சமூக முன்னேற்றம்",
    communityDesc: "நாங்கள் ஒன்றிணைந்து ஒரு வலுவான பாரதத்தை உருவாக்குகிறோம்.",
    budgetTitle: "பட்ஜெட் திட்டமிடுபவர் & இலக்குகள்",
    budgetDesc: "உங்கள் முன்னேற்றத்தைக் கண்காணித்து உங்கள் எதிர்காலத்தை உருவாக்குங்கள்",
    addNewGoal: "புதிய இலக்கைச் சேர்க்கவும்",
    schemesTitle: "அரசு திட்டங்கள்",
    schemesDesc: "உங்களுக்கு தகுதியான நன்மைகளைக் கண்டறியவும் மற்றும் நிதி உதவியைப் பெறவும்.",
    searchSchemes: "திட்டங்களைத் தேடுங்கள்...",
    allCategories: "அனைத்து பிரிவுகள்",
    learningTitle: "கற்றல் மையம்",
    learningDesc: "உங்கள் சொந்த மொழியில் நிதியைப் பற்றி பாருங்கள் மற்றும் கற்றுக்கொள்ளுங்கள்",
    totalSavings: "மொத்த சேமிப்பு இலக்கு எட்டப்பட்டது",
    startedIn: "2023 இல் தொடங்கப்பட்டது",
    goal10Cr: "இலக்கு: ₹10 Cr",
    footerRights: "© 2024 அர்த்தசாத்தி AI. நம்பகமான நிதி வழிகாட்டுதல்.",
    aboutUs: "எங்களை பற்றி",
    privacyPolicy: "தனியுரிமைக் கொள்கை",
    securityBadges: "பாதுகாப்பு பேட்ஜ்கள்",
    helpCenter: "உதவி மையம்"
  }
};
