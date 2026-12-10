const copy = {
  en: {
    welcomeBack:"Welcome back", loginIntro:"Sign in to manage your digital invitations.",
    emailLabel:"Email address", passwordLabel:"Password", signIn:"Sign in",
    secureNote:"Private admin access. Guest accounts are not available.", backHome:"Back to website",
    dashboard:"Dashboard", workspace:"YOUR WORKSPACE", welcome:"Welcome to your invitation studio.",
    signOut:"Sign out", invitations:"My Invitations", templates:"Templates", settings:"Settings"
  },
  ne: {
    welcomeBack:"फेरि स्वागत छ", loginIntro:"आफ्ना डिजिटल निमन्त्रणाहरू व्यवस्थापन गर्न लगइन गर्नुहोस्।",
    emailLabel:"इमेल ठेगाना", passwordLabel:"पासवर्ड", signIn:"लगइन गर्नुहोस्",
    secureNote:"यो निजी एडमिन पहुँच हो। अतिथिका लागि खाता उपलब्ध छैन।", backHome:"वेबसाइटमा फर्कनुहोस्",
    dashboard:"ड्यासबोर्ड", workspace:"तपाईंको कार्यक्षेत्र", welcome:"तपाईंको निमन्त्रणा स्टुडियोमा स्वागत छ।",
    signOut:"लगआउट", invitations:"मेरा निमन्त्रणाहरू", templates:"टेम्प्लेटहरू", settings:"सेटिङ"
  }
};
let lang = localStorage.getItem("dim-language") || "en";
function apply() {
  document.documentElement.lang = lang === "ne" ? "ne" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = copy[lang][el.dataset.i18n];
    if (value) el.textContent = value;
  });
  const toggle = document.querySelector("#languageToggle");
  if (toggle) toggle.textContent = lang === "en" ? "नेपाली" : "English";
}
const toggle = document.querySelector("#languageToggle");
if (toggle) toggle.addEventListener("click", () => {
  lang = lang === "en" ? "ne" : "en";
  localStorage.setItem("dim-language", lang);
  apply();
});
apply();
