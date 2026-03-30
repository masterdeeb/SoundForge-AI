"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    "nav.studio": "Studio",
    "nav.features": "Features",
    "nav.library": "Library",
    "nav.account": "Account Settings",
    "nav.works": "My Works",
    "nav.logout": "Log Out",
    "nav.login": "Log in",
    "nav.signup": "Sign up",
    
    // Auth
    "auth.welcome": "Welcome to SoundForge",
    "auth.subtitle": "Enter your details below to continue",
    "auth.login_tab": "Login",
    "auth.register_tab": "Sign Up",
    "auth.email_username": "Email or Username",
    "auth.password": "Password",
    "auth.forgot_password": "Forgot password?",
    "auth.signin": "Sign In",
    "auth.username": "Username",
    "auth.email": "Email",
    "auth.create_account": "Create Account",
    "auth.username_taken": "This username is already taken",
    "auth.not_found": "Username not found",
    "auth.failed_login": "Failed to login",
    "auth.failed_register": "Failed to register",
    "auth.operation_not_allowed": "Email/Password authentication is not enabled. Please enable it in the Firebase Console.",

    // Account
    "account.title": "Account Settings",
    "account.subtitle": "Manage your profile and generated works",
    "account.profile": "Profile",
    "account.my_works": "My Works",
    "account.new_password": "New Password (Optional)",
    "account.new_password_placeholder": "Leave blank to keep current",
    "account.update_profile": "Update Profile",
    "account.danger_zone": "Danger Zone",
    "account.delete_account": "Delete Account",
    "account.delete_account_desc": "Once you delete your account, there is no going back. Please be certain.",
    "account.works_empty": "You haven't generated any works yet.",
    "account.create_first": "Create your first sound",
    "account.delete_work": "Delete Work",
    "account.delete_work_desc": "Are you sure you want to delete this audio? This action cannot be undone.",
    "account.cancel": "Cancel",
    "account.delete": "Delete",
    "account.download": "Download",
    "account.reuse_prompt": "Reuse Prompt",
    "account.success_update": "Account updated successfully",

    // Create / Studio
    "create.title": "AI Sound Studio",
    "create.subtitle": "Describe the sound you want, and our AI will generate it in seconds.",
    "create.prompt_placeholder": "Describe the sound (e.g., 'A cinematic bass drop with a sci-fi riser')",
    "create.duration": "Duration",
    "create.seconds": "seconds",
    "create.loop": "Loopable",
    "create.loop_desc": "Generate audio that loops seamlessly",
    "create.enhance": "Enhance Prompt",
    "create.enhance_desc": "Use AI to improve your prompt for better results",
    "create.reference": "Reference Audio (Optional)",
    "create.upload_desc": "Upload a sound to guide the generation (max 5MB)",
    "create.generate": "Generate Sound",
    "create.generating": "Generating...",
    "create.result": "Generated Result",
    "create.edit_prompt": "Edit prompt to refine...",
    "create.refine": "Refine Audio",
    "create.refining": "Refining...",
    "create.categories": "Categories",
    "create.history": "Session History",
    
    // Landing Page
    "landing.hero_badge": "Next-Gen Audio AI",
    "landing.hero_title": "Transform Text into",
    "landing.hero_title_highlight": "Studio-Quality Sound",
    "landing.hero_subtitle": "Generate sound effects, ambient tracks, and foley from simple text descriptions. Powered by advanced AI models.",
    "landing.start_creating": "Start Creating Free",
    "landing.view_library": "View Library",
    "landing.features_title": "Everything you need to create perfect audio",
    "landing.features_subtitle": "Professional tools designed for creators, game developers, and filmmakers.",
    "landing.f1_title": "Text to Audio",
    "landing.f1_desc": "Describe any sound and generate it instantly with high fidelity.",
    "landing.f2_title": "Audio to Audio",
    "landing.f2_desc": "Upload a reference sound to guide the style and structure.",
    "landing.f3_title": "Seamless Looping",
    "landing.f3_desc": "Generate perfect loops for games and background ambience.",
    "landing.f4_title": "Prompt Enhancement",
    "landing.f4_desc": "Let our AI optimize your prompts for the best possible results.",
    "landing.cta_title": "Ready to shape your sound?",
    "landing.cta_subtitle": "Join thousands of creators using SoundForge to bring their projects to life.",
    "landing.cta_button": "Open Studio Now",
    "landing.categories_title": "25 Professional Sound Categories",
    "landing.categories_subtitle": "Not sure what to write? Choose from our curated list of categories and let the AI instantly generate a unique sound effect for you.",
    "landing.bento_title": "25 Neural Audio Categories",
    "landing.bento_desc": "From \"Cyberpunk Ambience\" to \"Hyper-Realistic Impacts,\" our engine spans the entire acoustic spectrum with dedicated models for every genre.",
    "landing.bento_export": "Instant Export",
    "landing.bento_export_desc": "Seamlessly drag and drop generated SFX directly into your DAW or video editor with zero latency.",
    "landing.bento_history": "Workspace History",
    "landing.bento_history_desc": "Never lose a sound. Every generation is saved in your lab workspace with full parameter recall.",
    "landing.bento_presets": "Smart Presets",
    "landing.bento_presets_desc": "Quick-start with studio-curated templates designed for game developers and sound designers.",
    "landing.bento_api": "Lab Workspace API",
    "landing.bento_api_desc": "Integrate our neural audio engine directly into your games or apps with our high-performance API.",
    "landing.infra_title": "Built on Enterprise Infrastructure",
    "landing.infra_desc": "Our platform is powered by a distributed network of high-performance GPUs, ensuring your audio is generated quickly and reliably, no matter the complexity.",
    "landing.infra_uptime": "Uptime",
    "landing.infra_latency": "Avg. Latency",
    "landing.infra_quality": "Audio Quality",
    "landing.infra_item1_title": "Ultra-Low Latency Inference",
    "landing.infra_item1_desc": "Our custom H100 clusters render complex 48kHz audio in under 2 seconds. Zero waiting, pure creativity.",
    "landing.infra_item2_title": "Lossless Mastering Export",
    "landing.infra_item2_desc": "Automatic DC offset correction and peak normalization on every export. Ready for immediate broadcast.",
    "landing.infra_item3_title": "Dynamic Workspace API",
    "landing.infra_item3_desc": "Seamlessly integrate the Sonic Lab engine into Unity, Unreal, or your proprietary media pipeline.",
    "landing.footer_desc": "The next generation of AI-powered sound design.",
    "landing.footer_product": "Product",
    "landing.footer_resources": "Resources",
    "landing.footer_legal": "Legal",
    "landing.footer_rights": "All rights reserved.",
  },
  ar: {
    // Header
    "nav.studio": "الاستوديو",
    "nav.features": "المميزات",
    "nav.library": "المكتبة",
    "nav.account": "إعدادات الحساب",
    "nav.works": "أعمالي",
    "nav.logout": "تسجيل الخروج",
    "nav.login": "تسجيل الدخول",
    "nav.signup": "إنشاء حساب",
    
    // Auth
    "auth.welcome": "مرحباً بك في SoundForge",
    "auth.subtitle": "أدخل بياناتك أدناه للمتابعة",
    "auth.login_tab": "تسجيل الدخول",
    "auth.register_tab": "حساب جديد",
    "auth.email_username": "البريد الإلكتروني أو اسم المستخدم",
    "auth.password": "كلمة المرور",
    "auth.forgot_password": "نسيت كلمة المرور؟",
    "auth.signin": "تسجيل الدخول",
    "auth.username": "اسم المستخدم",
    "auth.email": "البريد الإلكتروني",
    "auth.create_account": "إنشاء حساب",
    "auth.username_taken": "اسم المستخدم هذا مستخدم بالفعل",
    "auth.not_found": "اسم المستخدم غير موجود",
    "auth.failed_login": "فشل تسجيل الدخول",
    "auth.failed_register": "فشل إنشاء الحساب",
    "auth.operation_not_allowed": "تسجيل الدخول بالبريد الإلكتروني وكلمة المرور غير مفعل. يرجى تفعيله من لوحة تحكم Firebase.",

    // Account
    "account.title": "إعدادات الحساب",
    "account.subtitle": "إدارة ملفك الشخصي والأعمال التي قمت بإنشائها",
    "account.profile": "الملف الشخصي",
    "account.my_works": "أعمالي",
    "account.new_password": "كلمة المرور الجديدة (اختياري)",
    "account.new_password_placeholder": "اترك الحقل فارغاً إذا لم ترغب بتغييرها",
    "account.update_profile": "تحديث الحساب",
    "account.danger_zone": "منطقة الخطر",
    "account.delete_account": "حذف الحساب",
    "account.delete_account_desc": "بمجرد حذف حسابك، لا يمكن التراجع عن هذا الإجراء. يرجى التأكد.",
    "account.works_empty": "لم تقم بإنشاء أي أعمال بعد.",
    "account.create_first": "أنشئ مقطعك الصوتي الأول",
    "account.delete_work": "حذف العمل",
    "account.delete_work_desc": "هل أنت متأكد أنك تريد حذف هذا المقطع الصوتي؟ لا يمكن التراجع عن هذا الإجراء.",
    "account.cancel": "إلغاء",
    "account.delete": "حذف",
    "account.download": "تحميل",
    "account.reuse_prompt": "إعادة استخدام الوصف",
    "account.success_update": "تم تحديث الحساب بنجاح",

    // Create / Studio
    "create.title": "استوديو الصوت بالذكاء الاصطناعي",
    "create.subtitle": "صف الصوت الذي تريده، وسيقوم الذكاء الاصطناعي بإنشائه في ثوانٍ.",
    "create.prompt_placeholder": "صف الصوت (مثال: 'صوت انفجار سينمائي مع تأثير خيال علمي')",
    "create.duration": "المدة",
    "create.seconds": "ثواني",
    "create.loop": "تكرار مستمر",
    "create.loop_desc": "إنشاء صوت يتكرر بسلاسة بدون انقطاع",
    "create.enhance": "تحسين الوصف",
    "create.enhance_desc": "استخدم الذكاء الاصطناعي لتحسين وصفك للحصول على نتائج أفضل",
    "create.reference": "صوت مرجعي (اختياري)",
    "create.upload_desc": "ارفع صوتاً لتوجيه عملية الإنشاء (الحد الأقصى 5 ميجابايت)",
    "create.generate": "توليد الصوت",
    "create.generating": "جاري التوليد...",
    "create.result": "النتيجة",
    "create.edit_prompt": "عدل الوصف لتحسين النتيجة...",
    "create.refine": "تحسين الصوت",
    "create.refining": "جاري التحسين...",
    "create.categories": "التصنيفات",
    "create.history": "سجل الجلسة",
    
    // Landing Page
    "landing.hero_badge": "الجيل القادم من الصوتيات",
    "landing.hero_title": "حوّل النص إلى",
    "landing.hero_title_highlight": "صوت بجودة الاستوديو",
    "landing.hero_subtitle": "قم بتوليد المؤثرات الصوتية والمقاطع المحيطية من أوصاف نصية بسيطة، مدعوماً بنماذج ذكاء اصطناعي متقدمة.",
    "landing.start_creating": "ابدأ الإبداع مجاناً",
    "landing.view_library": "تصفح المكتبة",
    "landing.features_title": "كل ما تحتاجه لإنشاء صوتيات مثالية",
    "landing.features_subtitle": "أدوات احترافية مصممة للمبدعين ومطوري الألعاب وصناع الأفلام.",
    "landing.f1_title": "من نص إلى صوت",
    "landing.f1_desc": "صف أي صوت وقم بتوليده فوراً بدقة عالية.",
    "landing.f2_title": "من صوت إلى صوت",
    "landing.f2_desc": "ارفع صوتاً مرجعياً لتوجيه النمط والهيكل.",
    "landing.f3_title": "تكرار سلس",
    "landing.f3_desc": "أنشئ مقاطع تتكرر بسلاسة للألعاب والخلفيات.",
    "landing.f4_title": "تحسين الوصف",
    "landing.f4_desc": "دع الذكاء الاصطناعي يحسن وصفك للحصول على أفضل النتائج الممكنة.",
    "landing.cta_title": "هل أنت مستعد لتشكيل صوتك؟",
    "landing.cta_subtitle": "انضم إلى آلاف المبدعين الذين يستخدمون SoundForge لإحياء مشاريعهم.",
    "landing.cta_button": "افتح الاستوديو الآن",
    "landing.categories_title": "25 تصنيفاً صوتياً احترافياً",
    "landing.categories_subtitle": "لست متأكداً ماذا تكتب؟ اختر من قائمتنا المنسقة من التصنيفات ودع الذكاء الاصطناعي يولد لك تأثيراً صوتياً فريداً فوراً.",
    "landing.bento_title": "25 تصنيفاً صوتياً عصبياً",
    "landing.bento_desc": "من \"أجواء السايبربانك\" إلى \"التأثيرات فائقة الواقعية\"، يغطي محركنا الطيف الصوتي بأكمله مع نماذج مخصصة لكل نوع.",
    "landing.bento_export": "تصدير فوري",
    "landing.bento_export_desc": "اسحب وأفلت المؤثرات الصوتية المولدة مباشرة إلى برنامج الصوتيات أو محرر الفيديو الخاص بك بدون أي تأخير.",
    "landing.bento_history": "سجل مساحة العمل",
    "landing.bento_history_desc": "لا تفقد أي صوت أبداً. يتم حفظ كل عملية توليد في مساحة عمل المختبر الخاصة بك مع استدعاء كامل للمعلمات.",
    "landing.bento_presets": "إعدادات مسبقة ذكية",
    "landing.bento_presets_desc": "ابدأ بسرعة مع قوالب منسقة في الاستوديو مصممة لمطوري الألعاب ومصممي الصوت.",
    "landing.bento_api": "واجهة برمجة تطبيقات المختبر",
    "landing.bento_api_desc": "ادمج محرك الصوت العصبي الخاص بنا مباشرة في ألعابك أو تطبيقاتك باستخدام واجهة برمجة التطبيقات عالية الأداء الخاصة بنا.",
    "landing.infra_title": "مبني على بنية تحتية للمؤسسات",
    "landing.infra_desc": "منصتنا مدعومة بشبكة موزعة من وحدات معالجة الرسومات عالية الأداء، مما يضمن توليد الصوت الخاص بك بسرعة وموثوقية، بغض النظر عن مدى تعقيده.",
    "landing.infra_uptime": "وقت التشغيل",
    "landing.infra_latency": "متوسط وقت الاستجابة",
    "landing.infra_quality": "جودة الصوت",
    "landing.infra_item1_title": "استدلال بزمن انتقال منخفض للغاية",
    "landing.infra_item1_desc": "تقوم مجموعات H100 المخصصة لدينا بعرض صوت 48 كيلو هرتز المعقد في أقل من ثانيتين. لا يوجد انتظار، إبداع خالص.",
    "landing.infra_item2_title": "تصدير إتقان بدون فقدان",
    "landing.infra_item2_desc": "تصحيح إزاحة التيار المستمر التلقائي وتطبيع الذروة في كل عملية تصدير. جاهز للبث الفوري.",
    "landing.infra_item3_title": "واجهة برمجة تطبيقات مساحة العمل الديناميكية",
    "landing.infra_item3_desc": "ادمج محرك Sonic Lab بسلاسة في Unity أو Unreal أو خط أنابيب الوسائط الخاص بك.",
    "landing.footer_desc": "الجيل القادم من تصميم الصوت بالذكاء الاصطناعي.",
    "landing.footer_product": "المنتج",
    "landing.footer_resources": "الموارد",
    "landing.footer_legal": "قانوني",
    "landing.footer_rights": "جميع الحقوق محفوظة.",
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    // Load from local storage
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && (savedLang === "en" || savedLang === "ar")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguageState(savedLang);
    } else {
      // Check browser language
      const browserLang = navigator.language;
      if (browserLang.startsWith("ar")) {
        setLanguageState("ar");
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
