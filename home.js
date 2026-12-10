const translations = {
  en: {
    features:"Features",how:"How it works",adminLogin:"Admin Login",eyebrow:"MAKE EVERY MOMENT MEMORABLE",
    heroTitle:'Beautiful invitations.<br><em>Unforgettable moments.</em>',
    heroText:"Create elegant, interactive digital invitations for weddings, birthdays, church programs and every celebration.",
    getStarted:"Get started",explore:"Explore features ↓",proof:"One simple place for every occasion",
    builtFor:"BUILT FOR EVERY OCCASION",featureTitle:"Everything your invitation needs.",featureText:"A flexible invitation experience, designed around your event.",
    f1:"Beautiful templates",f1d:"Elegant designs for weddings, birthdays, church events and more.",
    f2:"Make it yours",f2d:"Personalize colors, photos, fonts, music and event details.",
    f3:"Interactive moments",f3d:"Add countdowns, RSVP, maps and shareable event links.",
    f4:"Share anywhere",f4d:"Send your invitation to friends and family in seconds.",
    simple:"SIMPLE BY DESIGN",howTitle:"From idea to invitation.",step1:"Choose a style",step1d:"Start with a design that suits your occasion.",
    step2:"Personalize it",step2d:"Add your event details and make it your own.",
    step3:"Publish & share",step3d:"Share a beautiful invitation link with everyone."
  },
  ne: {
    features:"सुविधाहरू",how:"कसरी काम गर्छ",adminLogin:"एडमिन लगइन",eyebrow:"हरेक पललाई यादगार बनाउनुहोस्",
    heroTitle:'सुन्दर निमन्त्रणा।<br><em>अविस्मरणीय क्षणहरू।</em>',
    heroText:"विवाह, जन्मदिन, चर्च कार्यक्रम तथा हरेक उत्सवका लागि आकर्षक र Interactive Digital Invitation बनाउनुहोस्।",
    getStarted:"सुरु गर्नुहोस्",explore:"सुविधाहरू हेर्नुहोस् ↓",proof:"हरेक अवसरका लागि एउटै सजिलो ठाउँ",
    builtFor:"हरेक अवसरका लागि",featureTitle:"तपाईंको निमन्त्रणाका लागि आवश्यक सबै कुरा।",featureText:"तपाईंको कार्यक्रमअनुसार तयार पारिएको लचिलो निमन्त्रणा अनुभव।",
    f1:"सुन्दर टेम्प्लेटहरू",f1d:"विवाह, जन्मदिन, चर्च कार्यक्रम र अन्य अवसरका आकर्षक डिजाइन।",
    f2:"आफ्नै शैलीमा बनाउनुहोस्",f2d:"रङ, फोटो, फन्ट, संगीत र कार्यक्रम विवरण परिवर्तन गर्नुहोस्।",
    f3:"Interactive सुविधाहरू",f3d:"Countdown, RSVP, Map र Share Link राख्नुहोस्।",
    f4:"जहाँसुकै शेयर गर्नुहोस्",f4d:"केही सेकेन्डमै साथीभाइ र परिवारलाई निमन्त्रणा पठाउनुहोस्।",
    simple:"सरल प्रयोग",howTitle:"विचारदेखि निमन्त्रणासम्म।",step1:"डिजाइन छान्नुहोस्",step1d:"कार्यक्रम सुहाउँदो डिजाइनबाट सुरु गर्नुहोस्।",
    step2:"आफ्नै विवरण राख्नुहोस्",step2d:"कार्यक्रमको विवरण थपेर आफ्नै शैली दिनुहोस्।",
    step3:"प्रकाशित र शेयर गर्नुहोस्",step3d:"सुन्दर निमन्त्रणा लिंक सबैसँग शेयर गर्नुहोस्।"
  }
};
let language = localStorage.getItem("dim-language") || "en";
function applyLanguage() {
  document.documentElement.lang = language === "ne" ? "ne" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[language][el.dataset.i18n];
    if (value) el.innerHTML = value;
  });
  document.querySelector("#languageToggle").textContent = language === "en" ? "नेपाली" : "English";
}
document.querySelector("#languageToggle").addEventListener("click", () => {
  language = language === "en" ? "ne" : "en";
  localStorage.setItem("dim-language", language);
  applyLanguage();
});
document.querySelector("#year").textContent = new Date().getFullYear();
applyLanguage();
