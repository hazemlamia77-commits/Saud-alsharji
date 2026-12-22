"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";

const en = {
  meta: {
    title: "Saud Alsharji Bureau — Architectural Design & Engineering Consultancy",
    description:
      "Saud Alsharji Bureau — Architectural Design. Engineering Consultancy. Design & Supervision. Muscat, Sultanate of Oman. Where Vision Meets Precision.",
  },
  nav: {
    about: "About",
    services: "Services",
    projects: "Projects",
    process: "Process",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    cta: "Start Your Project",
    switchLang: "العربية",
    brandRole: "Architecture · Engineering",
  },
  hero: {
    eyebrow: "Muscat · Sultanate of Oman",
    headline: "Where Vision Meets Precision",
    sub: "Architectural Design. Engineering Excellence. Exceptional Spaces.",
    primary: "Explore Our Projects",
    secondary: "Start Your Project",
    scroll: "Scroll",
    marquee:
      "Architectural Design — Engineering Consultancy — Design & Supervision",
    imageAlt:
      "Contemporary Omani villa at dusk with warm limestone facade and glowing interiors",
  },
  about: {
    label: "The Bureau",
    title: "An architectural practice built on clarity, craft and precision.",
    lead: "Saud Alsharji Bureau is an architectural design and engineering consultancy based in Muscat, Sultanate of Oman.",
    verified: "Architectural Design & Engineering Consultancy — Design and Supervision.",
    body1: "We believe a building earns its presence through proportion, material honesty and the disciplined resolution of detail. Every line we draw is measured against a single question — does it serve the vision?",
    body2: "From the first sketch to the final inspection on site, the bureau brings design and engineering into one continuous conversation, so that intent survives all the way to the built form.",
    quote: "Where Vision Meets Precision",
    quoteNote: "The philosophy behind every commission we accept.",
    principles: [
      { t: "Vision", d: "Ideas with clarity of intent — architecture that says one thing, precisely." },
      { t: "Precision", d: "Drawings, details and coordination resolved to the millimetre." },
      { t: "Context", d: "Climate, culture and place shaping every material decision." },
    ],
    imageAlt: "Architectural drawings and massing model on a design studio desk",
    caption: "Design studio — Muscat",
  },
  services: {
    label: "What We Do",
    title: "Three disciplines, one standard.",
    intro:
      "The bureau operates across the full arc of a project — from the first design idea to supervision of its execution on site.",
    cta: "Discuss this service",
    items: [
      {
        n: "01",
        title: "Architectural Design",
        desc: "From the first sketch to fully resolved drawings, we shape buildings with clarity, proportion and a deep sensitivity to context, climate and craft.",
        imageAlt: "Architectural drawings and massing model on a studio desk",
      },
      {
        n: "02",
        title: "Engineering Consultancy",
        desc: "Structural and technical coordination that gives a design its integrity — precise, buildable, and resolved in service of the architecture.",
        imageAlt: "Structural blueprints, reinforcement and concrete samples",
      },
      {
        n: "03",
        title: "Design & Supervision",
        desc: "We stay with the project on site — protecting the design intent through construction and supervising its execution with care.",
        imageAlt: "Villa construction site under supervision at golden hour",
      },
    ],
  },
  projects: {
    label: "Selected Work",
    title: "Signature Projects",
    intro:
      "Highlights from the bureau's portfolio — a collection of work spanning coast, highland, desert and city.",
    view: "View Project",
    close: "Close gallery",
    previous: "Previous image",
    next: "Next image",
    items: {
      zanzibar: {
        name: "Zanzibar",
        tag: "Coastal",
        blurb:
          "An island study in shade, timber and horizon — architecture tuned to the rhythm of the Indian Ocean.",
        alt: "Contemporary coastal villa with infinity pool on Zanzibar",
      },
      burundi: {
        name: "Burundi",
        tag: "Highland",
        blurb:
          "A hillside composition of stone terraces and long views, set gently into the land.",
        alt: "Modern hillside residence with stone terraces overlooking a lake",
      },
      desert: {
        name: "Desert House",
        tag: "Desert",
        blurb:
          "A monolithic desert dwelling where mass, shadow and silence shape the living space.",
        alt: "Minimalist desert house at dusk with sand-coloured stone walls",
      },
      muscat: {
        name: "Muscat",
        tag: "Urban",
        blurb:
          "Courtyard geometry and filtered Omani sun — privacy composed in brass, stone and light.",
        alt: "Contemporary Muscat courtyard with geometric bronze screens",
      },
    },
  },
  process: {
    label: "How We Work",
    title: "From Concept to Reality",
    intro:
      "An illustrative journey — from the first conversation to the final detail on site.",
    note: "An illustrative workflow. Every commission finds its own path from vision to built form.",
    steps: [
      { n: "01", title: "Initial Vision", desc: "We begin with listening — to the client, the site, the climate and the culture that will shape the building." },
      { n: "02", title: "Concept Development", desc: "Ideas are tested through massing studies, sketches and material directions until a clear concept emerges." },
      { n: "03", title: "Architectural Design", desc: "The concept is developed into resolved drawings — plans, elevations and details, each one precise." },
      { n: "04", title: "Engineering Coordination", desc: "Structural and technical systems are coordinated with the design so intent and performance move together." },
      { n: "05", title: "Project Supervision", desc: "Through construction, we supervise execution to protect quality, detail and the original design intent." },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's Bring Your Vision to Life.",
    intro:
      "Tell us about your project. The quickest way to reach us is WhatsApp — we will respond at your convenience.",
    whatsapp: "Chat on WhatsApp",
    call: "Call now",
    visit: "Visit the bureau",
    addressLine: "Al Kuleiah Street / Al Khuwair",
    addressCity: "Muscat, Sultanate of Oman",
    instagram: "Instagram",
    handle: "@saudsharji_bureau",
    form: {
      title: "Project Inquiry",
      name: "Full name",
      namePh: "Your name",
      phone: "Phone number",
      phonePh: "+968 0000 0000",
      type: "Project type",
      description: "Project description",
      descriptionPh: "Tell us about the site, the scope and the ambitions of your project…",
      submit: "Send Inquiry via WhatsApp",
      required: "Please enter your name and phone number.",
      success: "Opening WhatsApp — we look forward to hearing from you.",
      types: {
        design: "Architectural Design",
        engineering: "Engineering Consultancy",
        supervision: "Design & Supervision",
        general: "General Inquiry",
      },
    },
  },
  blueprint: {
    label: "Experience",
    title: "Blueprint to Reality",
    intro: "Scroll to watch an idea resolve — from line, to form, to material.",
    phases: [
      { k: "phase1", t: "01 — Blueprint", d: "Every project begins as a system of lines, grids and intentions." },
      { k: "phase2", t: "02 — Form", d: "Massing emerges. Space, light and proportion take shape." },
      { k: "phase3", t: "03 — Reality", d: "Materials arrive — stone, glass, concrete — and the building becomes real." },
    ],
    materials: "Material",
    materialNames: { stone: "Stone", glass: "Glass", concrete: "Concrete" },
    hint: "Drag your cursor to shift the view",
  },
  footer: {
    tagline: "Where Vision Meets Precision.",
    description:
      "Architectural Design & Engineering Consultancy — Design and Supervision.",
    navigate: "Navigate",
    reach: "Reach us",
    rights: "© 2026 Saud Alsharji Bureau. All rights reserved.",
    location: "Muscat, Sultanate of Oman",
    backToTop: "Back to top",
  },
};

export type Dict = typeof en;

const ar: Dict = {
  meta: {
    title: "مكتب سعود الشرجي — التصميم المعماري والاستشارات الهندسية",
    description:
      "مكتب سعود الشرجي — تصميم معماري. استشارات هندسية. تصميم وإشراف. مسقط، سلطنة عُمان. حيث تلتقي الرؤية بالدقة.",
  },
  nav: {
    about: "عن المكتب",
    services: "الخدمات",
    projects: "المشاريع",
    process: "آلية العمل",
    contact: "تواصل معنا",
    menu: "القائمة",
    close: "إغلاق",
    cta: "ابدأ مشروعك",
    switchLang: "English",
    brandRole: "عمارة · هندسة",
  },
  hero: {
    eyebrow: "مسقط · سلطنة عُمان",
    headline: "حيث تلتقي الرؤية بالدقة",
    sub: "التصميم المعماري. الهندسة المتقنة. استثنائية المساحات.",
    primary: "استعرض مشاريعنا",
    secondary: "ابدأ مشروعك",
    scroll: "تابع",
    marquee: "التصميم المعماري — الاستشارات الهندسية — تصميم وإشراف",
    imageAlt: "فيلا معاصرة عُمانية عند الغروب بواجهة حجرية دافئة وإضاءة داخلية",
  },
  about: {
    label: "المكتب",
    title: "ممارسة معمارية تُبنى على الوضوح والحرفة والدقة.",
    lead: "مكتب سعود الشرجي للتصميم المعماري والاستشارات الهندسية، مقرّه مسقط بسلطنة عُمان.",
    verified: "تصميم معماري واستشارات هندسية — تصميم وإشراف.",
    body1: "نؤمن أن المبنى يستحق حضوره بالنسب وصدق المادة ودقّة تفصيل المُحكم. كل خط نرسمه يُقاس بسؤال واحد — هل يخدم الرؤية؟",
    body2: "من المسودّة الأولى إلى آخر تفتيش في الموقع، يجمع المكتب التصميم والهندسة في حوارٍ متّصل، كي تبقى الفكرة حيّة حتى تتحقق في البناء.",
    quote: "حيث تلتقي الرؤية بالدقة",
    quoteNote: "الفلسفة التي توجّه كل مشروع نقبله.",
    principles: [
      { t: "الرؤية", d: "أفكار واضحة النية — عمارة تقول شيئًا واحدًا بدقّة." },
      { t: "الدقة", d: "رسومات وتفاصيل وتنسيق مُحكَم حتى أصغر وحدة." },
      { t: "السياق", d: "المناخ والثقافة والمكان يوجّهان كل قرار مادي." },
    ],
    imageAlt: "رسومات معمارية ونموذج كتلة على طاولة الاستوديو التصميمي",
    caption: "الاستوديو التصميمي — مسقط",
  },
  services: {
    label: "خدماتنا",
    title: "ثلاثة تخصصات، بمعيار واحد.",
    intro: "يعمل المكتب عبر مراحل المشروع كاملة — من أول فكرة تصميمية إلى الإشراف على تنفيذها في الموقع.",
    cta: "ناقش هذه الخدمة",
    items: [
      {
        n: "01",
        title: "التصميم المعماري",
        desc: "من الفكرة الأولى إلى رسومات مكتملة الحل، نُصمّم مبانٍ تتسم بالنسب وصدق المادة ووعيٍ بالسياق والمناخ والحرف.",
        imageAlt: "رسومات معمارية ونموذج كتلة على طاولة الاستوديو",
      },
      {
        n: "02",
        title: "الاستشارات الهندسية",
        desc: "تنسيق إنشائي وتقني يمنح التصميم متانته — دقيق، قابل للتنفيذ، ومُحكَم في خدمة اللغة المعمارية.",
        imageAlt: "مخططات إنشائية وعيارات تسليح وعينات خرسانة",
      },
      {
        n: "03",
        title: "التصميم والإشراف",
        desc: "نبقى مع المشروع في الموقع — نحمي الفكرة التصميمية عبر مراحل الإنشاء ونُشرف على تنفيذها بعناية.",
        imageAlt: "موقع إنشاء فيلا تحت الإشراف وقت الغروب",
      },
    ],
  },
  projects: {
    label: "أعمال مختارة",
    title: "مشاريع بارزة",
    intro: "مختارات من أعمال المكتب — مجموعة تمتدّ بين الساحل والمرتفعات والصحراء والمدينة.",
    view: "عرض المشروع",
    close: "إغلاق المعرض",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    items: {
      zanzibar: {
        name: "زنجبار",
        tag: "ساحلي",
        blurb: "دراسة جزيرية في الظلّ والسعود والأفق — عمارة تنسجم مع إيقاع المحيط الهندي.",
        alt: "فيلا ساحلية معاصرة بحوض سباحة متجاوّف في زنجبار",
      },
      burundi: {
        name: "بوروندي",
        tag: "مرتفعات",
        blurb: "تركيب جبلي من الشرفات الحجرية والاطّلاعات الممتدة، مُركّبٌ برفقٍ في الأرض.",
        alt: "مبنى حديث على المنحدر بشرفات حجرية يطلّ على بحيرة",
      },
      desert: {
        name: "بيت الصحراء",
        tag: "صحراوي",
        blurb: "مسكن صحراوي أحادي الكتلة تُشكّله الكتلة والظلّ والسكينة.",
        alt: "بيت صحراوي بسيط عند الغروب بجدران حجرية بلون الرمل",
      },
      muscat: {
        name: "مسقط",
        tag: "حضري",
        blurb: "هندسة الفناء وشمس عُمان المُصفّاة — خصوصية مركّبة من النحاس والحجر والضوء.",
        alt: "فناء مسقط معاصر بشبكات نحاسية هندسية",
      },
    },
  },
  process: {
    label: "كيف نعمل",
    title: "من المفهوم إلى الواقع",
    intro: "رحلة توضيحية — من أول حوار إلى آخر تفصيل في الموقع.",
    note: "آلية عمل توضيحية. لكل مشروع مساره الخاص من الرؤية إلى البناء.",
    steps: [
      { n: "01", title: "الرؤية الأولى", desc: "نبدأ بالإنصات — للعميل، وللموقع، وللمناخ والثقافة التي ستشكل المبنى." },
      { n: "02", title: "تطوير المفهوم", desc: "تُختبر الأفكار عبر دراسات الكتلة والمسودّات واتجاهات المادة حتى يتشكّل مفهوم واضح." },
      { n: "03", title: "التصميم المعماري", desc: "يُطوَّر المفهوم إلى رسومات مضبوطة — مخططات وواجهات وتفاصيل، كلٌّ منها دقيق." },
      { n: "04", title: "التنسيق الهندسي", desc: "تُنسَق الأنظمة الإنشائية والتقنية مع التصميم كي تسير الفكرة والأداء معًا." },
      { n: "05", title: "الإشراف على المشروع", desc: "خلال التنفيذ، نُشرف على العمل لحماية الجودة والتفصيل وإرادة التصميم الأصلية." },
    ],
  },
  contact: {
    label: "تواصل معنا",
    title: "لنُحضر رؤيتك إلى الوجود.",
    intro: "حدّثنا عن مشروعك. أسرع وسيلة للتواصل معنا هي واتساب — وسنردّ في الوقت الذي يناسبك.",
    whatsapp: "تواصل عبر واتساب",
    call: "اتصل الآن",
    visit: "زُر المكتب",
    addressLine: "شارع الكليّة / الخوّير",
    addressCity: "مسقط، سلطنة عُمان",
    instagram: "إنستغرام",
    handle: "@saudsharji_bureau",
    form: {
      title: "طلب مشروع",
      name: "الاسم الكامل",
      namePh: "اسمك",
      phone: "رقم الهاتف",
      phonePh: "+968 0000 0000",
      type: "نوع المشروع",
      description: "وصف المشروع",
      descriptionPh: "حدّثنا عن الموقع ونطاق العمل وطموحات مشروعك…",
      submit: "أرسل الطلب عبر واتساب",
      required: "يرجى إدخال الاسم ورقم الهاتف.",
      success: "جارٍ فتح واتساب — يسعدنا أن نسمع منك.",
      types: {
        design: "تصميم معماري",
        engineering: "استشارات هندسية",
        supervision: "تصميم وإشراف",
        general: "استفسار عام",
      },
    },
  },
  blueprint: {
    label: "تجربة",
    title: "من المخطط إلى الواقع",
    intro: "تابع التمرير لتشاهد فكرة تتشكّل — من خطّ، إلى كتلة، إلى مادة.",
    phases: [
      { k: "phase1", t: "٠١ — المخطط", d: "كل مشروع يبدأ نظامًا من الخطوط والشبكات والنوايا." },
      { k: "phase2", t: "٠٢ — الكتلة", d: "تبرز الكتلة. تأخذ المساحة والضوء والنسب شكلها." },
      { k: "phase3", t: "٠٣ — الواقع", d: "تصل المواد — الحجر والزجاج والخرسانة — فيصبح المبنى حقيقيًا." },
    ],
    materials: "المادة",
    materialNames: { stone: "حجر", glass: "زجاج", concrete: "خرسانة" },
    hint: "حرّك المؤشر لتغيير زاوية العرض",
  },
  footer: {
    tagline: "حيث تلتقي الرؤية بالدقة.",
    description: "تصميم معماري واستشارات هندسية — تصميم وإشراف.",
    navigate: "تصفّح",
    reach: "للتواصل",
    rights: "© 2026 مكتب سعود الشرجي. جميع الحقوق محفوظة.",
    location: "مسقط، سلطنة عُمان",
    backToTop: "إلى الأعلى",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, ar };

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  dir: "ltr" | "rtl";
  isRTL: boolean;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sab-lang");
      if (saved === "ar" || saved === "en") setLangState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("sab-lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const value: LangContextValue = {
    lang,
    setLang,
    t: dictionaries[lang],
    dir: lang === "ar" ? "rtl" : "ltr",
    isRTL: lang === "ar",
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
