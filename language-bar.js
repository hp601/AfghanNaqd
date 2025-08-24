<!-- انتخاب زبان و ترجمه زنده -->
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
      welcome: "👋 خوش آمدید!",
      intro: "به افغان‌نقد خوش آمدید – جایگاهی برای معرفی مهارت‌ها، فروش آثار، دریافت مشاوره و کسب درآمد دیجیتال.",
      quran: "وَاللهُ خَیْرُ الرَّازِقِینَ",
      login: "ورود کاربران",
      register: "ثبت‌نام کاربران"
    },
    ps: {
      welcome: "👋 ښه راغلاست!",
      intro: "افغان‌نقد ته ښه راغلاست – د افغانانو لپاره یو ملي پلاتفورم د مهارتونو، هنرونو او مشورو لپاره.",
      quran: "او الله بهترین رزق ورکونکی دی",
      login: "د کاروونکو ننوتل",
      register: "د کاروونکو ثبت‌نام"
    },
    en: {
      welcome: "👋 Welcome!",
      intro: "Welcome to AfghanCash – A national platform for Afghan skills, creativity, and digital earning.",
      quran: "And Allah is the best of providers",
      login: "User Login",
      register: "User Registration"
    }
  };

  function changeLanguage() {
    const lang = document.getElementById("language-select").value;
    localStorage.setItem("afghancash-lang", lang);
    applyTranslations(lang);
  }

  function applyTranslations(lang) {
    const t = translations[lang];
    document.getElementById("welcome").innerText = t.welcome;
    document.getElementById("intro").innerText = t.intro;
    document.getElementById("quran").innerText = t.quran;
    document.getElementById("login-btn").innerText = t.login;
    document.getElementById("register-btn").innerText = t.register;
  }

  window.onload = function() {
    const lang = localStorage.getItem("afghancash-lang") || "fa";
    document.getElementById("language-select").value = lang;
    applyTranslations(lang);
  };
</script>
