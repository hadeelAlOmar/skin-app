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

function createEventBlock(uid, title, desc, startStr, endStr) {
  return [
    "BEGIN:VEVENT",
    `UID:${uid}@dawratbashratk`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    `DTSTART:20270101T${startStr}`,
    `DTEND:20270101T${endStr}`,
    "RRULE:FREQ=DAILY",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${title}`,
    "END:VALARM",
    "END:VEVENT"
  ].join("\r\n");
}

function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');

  if ("Notification" in window) {
    Notification.requestPermission().then(function(permission) {
      if (permission === "granted") {
        localStorage.setItem('notifEnabled', 'true');
        if (btn) btn.innerText = "✅";
      }
    });
  }

  const skinNote = skinType === 'حساسة' 
    ? "التزمي بالترطيب الطبي اللطيف الموصى به لبشرتك الحساسة 🌸" 
    : `تذكير مخصص لبشرتك الـ ${skinType} 💜`;

  const waterNote = `الماء سر نضارة بشرتكِ الـ ${skinType}، اشربي كوباً من الماء الآن!`;

  const events = [
    createEventBlock("routine-am", "☀️ ابدئي روتينكِ الصباحي", skinNote, "083000", "083500"),
    createEventBlock("routine-pm", "🌙 ابدئي روتينكِ المسائي", skinNote, "203000", "203500"),
    createEventBlock("daily-check", "💜 هل أنجزتِ روتينكِ اليوم؟", "تأكدي من إتمام خطواتكِ اليومية وشرب الماء قبل النوم ✅", "213000", "213500"),

    createEventBlock("water-10", "💧 حان موعد شرب الماء (10:00 ص)", waterNote, "100000", "100500"),
    createEventBlock("water-12", "💧 حان موعد شرب الماء (12:00 ظ)", waterNote, "120000", "120500"),
    createEventBlock("water-14", "💧 حان موعد شرب الماء (2:00 ظ)", waterNote, "140000", "140500"),
    createEventBlock("water-16", "💧 حان موعد شرب الماء (4:00 ع)", waterNote, "160000", "160500"),
    createEventBlock("water-18", "💧 حان موعد شرب الماء (6:00 م)", waterNote, "180000", "180500"),
    createEventBlock("water-20", "💧 حان موعد شرب الماء (8:00 م)", waterNote, "200000", "200500")
  ];

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dawrat Bashratk//Water & Routine//AR",
    ...events,
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "skin-water-schedule.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  localStorage.setItem('notifEnabled', 'true');
  if (btn) btn.innerText = "✅";
  alert("تم تجهيز الملف المحدّث 💜\nافتحي الملف الذي نزل الآن واضغطي (إضافة) في التقويم.");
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

startWeather();
