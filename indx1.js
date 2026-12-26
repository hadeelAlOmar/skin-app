const skinType = localStorage.getItem('userSkinType') || 'عادية';

try {
  const skinLabel = document.getElementById('current-skin-label');
  if (skinLabel) skinLabel.innerText = `بشرتك: ${skinType}`;
} catch (e) {}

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

function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');

  if ("Notification" in window) {
    Notification.requestPermission().then(function(permission) {
      if (permission === "granted") {
        localStorage.setItem('notifEnabled', 'true');
        if (btn) btn.innerText = "✅";
        try {
          new Notification("تم تحديث المنبهات بنجاح 💜", {
            body: `جدول منبهاتكِ اليومية المخصص لبشرتكِ جاهز الآن!`
          });
        } catch (e) {}
      }
    });
  }

  const skinNote = skinType === 'حساسة' 
    ? "عناية لطيفة ببشرتك الحساسة: اشربي كوب ماء والتزمي بتوصيات طبيبك المختص 🌸" 
    : `عناية بشرتك الـ ${skinType}: اشربي كوباً من الماء والتزمي بخطواتك اليومية 💜`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dawrat Bashratk//Smart Reminder//AR",
    "BEGIN:VEVENT",
    "SUMMARY:☀️✨ ابدئي روتينكِ الصباحي الآن",
    "DESCRIPTION:" + skinNote,
    "DTSTART:20261227T083000",
    "DTEND:20261227T084500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:صباح الجمال! حان وقت بدء روتينكِ الصباحي.",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:💧☀️ تذكير الصباح: اشربي كوباً من الماء",
    "DESCRIPTION:ابدئي يومكِ بنشاط وترطيب لبشرتكِ الـ " + skinType + "!",
    "DTSTART:20261227T100000",
    "DTEND:20261227T101500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:حان موعد شرب الماء في الصباح لترطيب بشرتك!",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:💧💙 تذكير الظهر: اشربي كوباً من الماء",
    "DESCRIPTION:الماء سر نضارة بشرتكِ الـ " + skinType + "، اشربي كوباً منعشاً الآن!",
    "DTSTART:20261227T140000",
    "DTEND:20261227T141500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:حان موعد شرب الماء في منتصف النهار لترطيب بشرتك!",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:💧✨ تذكير العصر: اشربي كوباً من الماء",
    "DESCRIPTION:جددي ترطيب بشرتكِ الـ " + skinType + " بكوب من الماء الآن!",
    "DTSTART:20261227T170000",
    "DTEND:20261227T171500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:حان موعد شرب الماء في العصر للحفاظ على نضارتك!",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:🌙✨ ابدئي روتينكِ المسائي الآن",
    "DESCRIPTION:" + skinNote,
    "DTSTART:20261227T203000",
    "DTEND:20261227T204500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:مساء النضارة! حان وقت بدء روتينكِ المسائي.",
    "END:VALARM",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "SUMMARY:💜✅ هل أنجزتِ روتينكِ اليوم؟",
    "DESCRIPTION:تأكدي من إتمام خطواتكِ اليومية وشرب الماء وعلّمي عليها في التطبيق!",
    "DTSTART:20261227T210000",
    "DTEND:20261227T211500",
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:هل أنجزتِ روتينكِ اليوم؟ افتحي التطبيق وتحققي من خطواتك!",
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
  alert("تم تجهيز جدول المنبهات اليومية الكامل 💜\nافتحي الملف الذي نزل الآن واضغطي (إضافة) لتفعيل:\n• 8:30 ص: بدء الروتين الصباحي\n• 10:00 ص: تذكير شرب الماء\n• 2:00 ظهراً: تذكير شرب الماء\n• 5:00 عصراً: تذكير شرب الماء\n• 8:30 م: بدء الروتين المسائي\n• 9:00 م: هل أنجزتِ روتينكِ اليوم؟");
}

function openRoutine(type) {
  if (type === 'daily') {
    window.location.href = 'indx2.html';
  } else {
    window.location.href = 'indx3.html';
  }
}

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

startWeather();
