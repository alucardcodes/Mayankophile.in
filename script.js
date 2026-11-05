const preloader = document.querySelector(".preloader");

if (preloader) {
  const greetingElement = document.querySelector("#preloader-hello");
  const greetings = [
    { text: "Hello!", lang: "en" },
    { text: "Hola!", lang: "es" },
    { text: "Bonjour!", lang: "fr" },
    { text: "नमस्ते!", lang: "hi" },
    { text: "こんにちは!", lang: "ja" },
    { text: "你好!", lang: "zh" },
    { text: "안녕하세요!", lang: "ko" },
    { text: "Ciao!", lang: "it" },
    { text: "Olá!", lang: "pt" },
    { text: "Hallo!", lang: "de" },
    { text: "Привет!", lang: "ru" },
    { text: "مرحبا!", lang: "ar" },
    { text: "שלום!", lang: "he" },
    { text: "Merhaba!", lang: "tr" },
    { text: "Xin chào!", lang: "vi" },
    { text: "Habari!", lang: "sw" },
    { text: "Hallo!", lang: "nl" },
    { text: "Hej!", lang: "sv" },
    { text: "Hei!", lang: "no" },
    { text: "Hej!", lang: "da" },
    { text: "Hei!", lang: "fi" },
    { text: "Halló!", lang: "is" },
    { text: "Cześć!", lang: "pl" },
    { text: "Ahoj!", lang: "cs" },
    { text: "Ahoj!", lang: "sk" },
    { text: "Привіт!", lang: "uk" },
    { text: "Здравейте!", lang: "bg" },
    { text: "Здраво!", lang: "sr" },
    { text: "Bok!", lang: "hr" },
    { text: "Živjo!", lang: "sl" },
    { text: "Γεια σου!", lang: "el" },
    { text: "Salut!", lang: "ro" },
    { text: "Szia!", lang: "hu" },
    { text: "Tere!", lang: "et" },
    { text: "Sveiki!", lang: "lv" },
    { text: "Labas!", lang: "lt" },
    { text: "Dia dhuit!", lang: "ga" },
    { text: "Helo!", lang: "cy" },
    { text: "Kaixo!", lang: "eu" },
    { text: "Hola!", lang: "ca" },
    { text: "Olá!", lang: "gl" },
    { text: "Përshëndetje!", lang: "sq" },
    { text: "Здраво!", lang: "mk" },
    { text: "Salam!", lang: "az" },
    { text: "Сәлем!", lang: "kk" },
    { text: "Salom!", lang: "uz" },
    { text: "Բարև!", lang: "hy" },
    { text: "გამარჯობა!", lang: "ka" },
    { text: "سلام!", lang: "fa" },
    { text: "السلام علیکم!", lang: "ur" },
    { text: "নমস্কার!", lang: "bn" },
    { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ!", lang: "pa" },
    { text: "નમસ્તે!", lang: "gu" },
    { text: "नमस्कार!", lang: "mr" },
    { text: "வணக்கம்!", lang: "ta" },
    { text: "నమస్కారం!", lang: "te" },
    { text: "ನಮಸ್ಕಾರ!", lang: "kn" },
    { text: "നമസ്കാരം!", lang: "ml" },
    { text: "สวัสดี!", lang: "th" },
    { text: "ສະບາຍດີ!", lang: "lo" },
    { text: "សួស្តី!", lang: "km" },
    { text: "မင်္ဂလာပါ!", lang: "my" },
    { text: "Halo!", lang: "id" },
    { text: "Hai!", lang: "ms" },
    { text: "Kumusta!", lang: "fil" },
    { text: "ሰላም!", lang: "am" },
    { text: "Iska warran!", lang: "so" },
    { text: "Sannu!", lang: "ha" },
    { text: "Báwo!", lang: "yo" },
    { text: "Ndewo!", lang: "ig" },
    { text: "Sawubona!", lang: "zu" },
    { text: "Molo!", lang: "xh" },
    { text: "Hallo!", lang: "af" },
    { text: "Kia ora!", lang: "mi" },
    { text: "Aloha!", lang: "haw" },
    { text: "Talofa!", lang: "sm" },
    { text: "Bula!", lang: "fj" },
    { text: "Сайн байна уу!", lang: "mn" },
    { text: "नमस्कार!", lang: "ne" },
    { text: "ආයුබෝවන්!", lang: "si" },
    { text: "Салам!", lang: "ky" },
    { text: "Салом!", lang: "tg" },
    { text: "Silav!", lang: "ku" },
    { text: "Manao ahoana!", lang: "mg" },
    { text: "Muraho!", lang: "rw" },
    { text: "Moni!", lang: "ny" },
    { text: "Lumela!", lang: "st" },
    { text: "Dumela!", lang: "tn" },
    { text: "Mhoro!", lang: "sn" },
    { text: "Mbote!", lang: "ln" },
    { text: "Nanga def!", lang: "wo" },
    { text: "Akkam!", lang: "om" },
    { text: "Moien!", lang: "lb" },
    { text: "Bonġu!", lang: "mt" },
    { text: "Demat!", lang: "br" },
    { text: "Salve!", lang: "la" },
    { text: "Saluton!", lang: "eo" },
    { text: "שלום!", lang: "yi" },
    { text: "Rimaykullayki!", lang: "qu" },
    { text: "Maakye!", lang: "ak" },
    { text: "Bwakeye!", lang: "rn" },
    { text: "Oli otya!", lang: "lg" },
    { text: "Avuxeni!", lang: "ts" },
    { text: "ሰላም!", lang: "ti" },
    { text: "བཀྲ་ཤིས་བདེ་ལགས།", lang: "bo" },
  ];
  const minimumVisibleTime = 1200;
  const greetingInterval = 550;
  const startedAt = performance.now();
  let dismissed = false;
  let greetingIndex = 0;
  let greetingSwapTimeout;

  const greetingTimer = greetingElement
    ? window.setInterval(() => {
        greetingElement.classList.add("is-changing");
        greetingSwapTimeout = window.setTimeout(() => {
          greetingIndex = (greetingIndex + 1) % greetings.length;
          const greeting = greetings[greetingIndex];
          greetingElement.textContent = greeting.text;
          greetingElement.lang = greeting.lang;
          greetingElement.classList.remove("is-changing");
        }, 180);
      }, greetingInterval)
    : undefined;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    const remainingTime = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));
    window.setTimeout(() => {
      if (greetingTimer !== undefined) window.clearInterval(greetingTimer);
      window.clearTimeout(greetingSwapTimeout);
      document.documentElement.classList.add("is-loaded");
    }, remainingTime);
  };

  if (document.readyState === "complete") {
    dismiss();
  } else {
    window.addEventListener("load", dismiss, { once: true });
    window.setTimeout(dismiss, 2500);
  }
}
