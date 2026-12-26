const skinType = localStorage.getItem('userSkinType') || 'عادية';

// 1. تحديث اسم البشرة في الشريط العلوي
try {
  const skinLabel = document.getElementById('current-skin-label');
  if (skinLabel) skinLabel.innerText = `بشرتك: ${skinType}`;
} catch (e) {}

// 2. التحقق التلقائي من حالة زر الجرس
try {
  if (localStorage.getItem('notifEnabled') === 'true') {
    const btn = document.getElementById('notif-btn');
    if (btn) btn.innerText = "✅";
  }
} catch (e) {}

let weatherNotifTitle = "تذكير العناية ببشرتك 💜";
let weatherNotifBody = `حان موعد شرب الماء للحفاظ على ترطيب بشرتك الـ ${skinType}!`;

let currentLat = localStorage.getItem('savedLat') || 33.5567;
let currentLon = localStorage.getItem('savedLon') || 36.3653;

// 3. جلب الطقس الحقيقي بأبسط وأضمن طريقة
async function getWeatherNow(lat, lon) {
  const tempEl = document.getElementById('temp-value');
  const iconEl = document.getElementById('weather-icon');
  if (!tempEl) return;

  const cleanEndpoint = atob("aHR0cHM6Ly9hcGkub3Blbi1tZXRlby5jb20vdjEvZm9yZWNhc3Q=");
  const fullUrl = `${cleanEndpoint}?latitude=${lat}&longitude=${lon}&current=temperature_2m,is_day&timezone=auto&nocache=${Date.now()}`;

  try {
    const response = await fetch(fullUrl);
    const data = await response.json();
    const temp = Math.round(data.current.temperature_2m);
    const isDay = data.current.is_day;

    tempEl.innerText = `${temp}°C`;

    if (iconEl) {
      if (temp >= 28) iconEl.innerText = isDay ? "☀️" : "🌡️";
      else if (temp <= 15) iconEl.innerText = "❄️";
      else iconEl.innerText = isDay ? "🌤️" : "🌙";
    }

    if (temp >= 28) {
      weatherNotifTitle = "الجو حار الآن ☀️💧";
      weatherNotifBody = `اشربي كوباً من الماء الآن للحفاظ على ترطيب بشرتك الـ ${skinType}.`;
    } else if (temp <= 15) {
      weatherNotifTitle = "الجو بارد الآن ❄️🧴";
      weatherNotifBody = `الهواء البارد يجفف البشرة الـ ${skinType}، ضعي لمسة من المرطب الآن.`;
    }

    if (skinType === 'حساسة') {
      weatherNotifTitle = "عناية لطيفة ببشرتك الحساسة 🌸";
      weatherNotifBody = "تذكري استشارة طبيبك المختص والالتزام بالترطيب الطبي اللطيف وشرب الماء.";
    }
  } catch (err) {
    tempEl.innerText = "--°C";
  }
}

// 4. تحديد الموقع تلقائياً وتشغيل الطقس
function startWeather() {
  getWeatherNow(currentLat, currentLon);

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        currentLat = pos.coords.latitude;
        currentLon = pos.coords.longitude;
        localStorage.setItem('savedLat', currentLat);
        localStorage.setItem('savedLon', currentLon);
        getWeatherNow(currentLat, currentLon);
      },
      function() {},
      { timeout: 6000 }
    );
  }
}

// 5. زر الجرس: يفعّل الإشعارات + ينشئ منبهاً يومياً رسمياً في تقويم الجوال يعمل حتى والتطبيق مغلق
function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');

  if ("Notification" in window) {
    Notification.requestPermission().then(function(permission) {
      if (permission === "granted") {
        localStorage.setItem('notifEnabled', 'true');
        if (btn) btn.innerText = "✅";
        try {
          new Notification("تم تفعيل التنبيهات بنجاح 💜", {
            body: `سنضيف الآن منبهاً يومياً لجوالكِ ليعمل حتى والتطبيق مغلق!`
          });
        } catch (e) {}
      }
    });
  }

  const skinNote = skinType === 'حساسة' 
    ? "تذكير لطيف لبشرتك الحساسة: اشربي كوب ماء والتزمي بمنتجات طبيبك المختص 🌸" 
    : `تذكير العناية ببشرتك الـ ${skinType}: اشربي كوباً من الماء وابدئي روتينك اليومي 💜`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dawrat Bashratk//Smart Reminder//AR",
    "BEGIN:VEVENT",
    "SUMMARY:💧💜 تذكير شرب الماء والعناية ببشرتك",
    "DESCRIPTION:" + skinNote,
    "DTSTART:20261227T090000",
    "DTEND:20261227T091500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:حان موعد شرب الماء والعناية ببشرتك!",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:🌙✨ موعد الروتين المسائي لبشرتك",
    "DESCRIPTION:" + skinNote,
    "DTSTART:20261227T210000",
    "DTEND:20261227T211500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:حان موعد الروتين المسائي وشرب الماء!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "skin-routine-reminder.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  localStorage.setItem('notifEnabled', 'true');
  if (btn) btn.innerText = "✅";
  alert("تم تجهيز ملف المنبه اليومي لجوالكِ 💜\nافتحي الملف الذي نزل الآن واضغطي (حفظ) ليذكركِ جوالكِ يومياً الساعة 9 صباحاً و 9 مساءً حتى والتطبيق مغلق!");
}

// 6. الانتقال عند النقر على الدائرتين
function openRoutine(type) {
  if (type === 'daily') {
    window.location.href = 'indx2.html';
  } else {
    window.location.href = 'indx3.html';
  }
}

// 7. مؤقت التحديث والتنبيهات داخل التطبيق
setInterval(function() {
  getWeatherNow(currentLat, currentLon);
}, 5 * 60 * 1000);

setInterval(function() {
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(weatherNotifTitle, { body: weatherNotifBody });
    } catch (e) {}
  }
}, 2 * 60 * 60 * 1000);

// التشغيل الفوري
startWeather();
