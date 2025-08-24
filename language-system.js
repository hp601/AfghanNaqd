<!-- انتخاب زبان -->
<div id="language-bar" style="background:#0077cc; color:#fff; padding:10px 20px; text-align:center; font-family:'Vazirmatn', sans-serif;">
  🌐 انتخاب زبان:
  <select id="language-select" onchange="changeLanguage()" style="padding:6px; border-radius:6px; font-size:14px;">
    <option value="fa">فارسی</option>
    <option value="ps">پشتو</option>
    <option value="en">English</option>
  </select>
</div>

<script>
  const translations = {
    fa: {
      home: "خانه",
      dashboard: "داشبورد مرکزی",
      admin: "پنل مدیریت",
      skills: "مهارت‌ها",
      art: "آثار هنری",
      items: "اجناس دست‌دوم",
      ads: "تبلیغات",
      consulting: "مشاوره",
      survey: "نظرسنجی",
      login: "ورود",
      register: "ثبت‌نام",
      logout: "خروج",
      welcome: "👋 خوش آمدید!",
      intro: "به افغان‌نقد خوش آمدید – جایگاهی برای معرفی مهارت‌ها، فروش آثار، دریافت مشاوره و کسب درآمد دیجیتال.",
      quran: "وَاللهُ خَیْرُ الرَّازِقِینَ"
    },
    ps: {
      home: "کورپاڼه",
      dashboard: "مرکزي ډشبورډ",
      admin: "د مدیریت پینل",
      skills: "مهارتونه",
      art: "هنري آثار",
      items: "دوهم لاس توکي",
      ads: "اعلانونه",
      consulting: "مشورې",
      survey: "نظرسنجۍ",
      login: "ننوتل",
      register: "ثبت‌نام",
      logout: "وتل",
      welcome: "👋 ښه راغلاست!",
      intro: "افغان‌نقد ته ښه راغلاست – د افغانانو لپاره یو ملي پلاتفورم د مهارتونو، هنرونو او مشورو لپاره.",
      quran: "او الله بهترین رزق ورکونکی دی"
    },
    en: {
      home: "Home",
      dashboard: "Dashboard",
      admin: "Admin Panel",
      skills: "Skills",
      art: "Art",
      items: "Used Items",
      ads: "Advertisements",
      consulting: "Consulting",
      survey: "Survey",
      login: "Login",
      register: "Register",
      logout: "Logout",
      welcome: "👋 Welcome!",
      intro: "Welcome to AfghanCash – A national platform for Afghan skills, creativity, and digital earning.",
      quran: "And Allah is the best of providers"
    }
  };

  function changeLanguage() {
    const lang = document.getElementById("language-select").value;
    localStorage.setItem("afghancash-lang", lang);
    applyTranslations(lang);
  }

  function applyTranslations(lang) {
    const t = translations[lang];
    for (const key in t) {
      const el = document.getElementById(key);
      if (el) el.innerText = t[key];
    }
  }

  window.onload = function() {
    const lang = localStorage.getItem("afghancash-lang") || "fa";
    document.getElementById("language-select").value = lang;
    applyTranslations(lang);
  };
</script>
