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

function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');
  localStorage.setItem('notifEnabled', 'true');
  if (btn) btn.innerText = "✅";

  if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission();
  }

  const choice = prompt(
    "اختاري رقم التذكير لإضافته مباشرة إلى تقويم جوجل (يكرر يومياً) 💜:\n\n" +
    "1 - ☀️ بدء الروتين الصباحي (8:30 صباحاً)\n" +
    "2 - 💧 تذكير شرب الماء الدائم (10:00 صباحاً)\n" +
    "3 - 💧 تذكير شرب الماء الدائم (2:00 ظهراً)\n" +
    "4 - 💧 تذكير شرب الماء الدائم (5:00 عصراً)\n" +
    "5 - 🌙 بدء الروتين المسائي (8:30 مساءً)\n" +
    "6 - 💜 هل أنجزتِ روتينكِ اليوم؟ (9:30 مساءً)\n\n" +
    "اكتبي الرقم (من 1 إلى 6):"
  );

  const skinNote = skinType === 'حساسة'
    ? "التزمي بالترطيب الطبي اللطيف الموصى به لبشرتك الحساسة 🌸"
    : `تذكير مخصص لبشرتك الـ ${skinType} 💜`;

  const schedules = {
    "1": { title: "☀️ ابدئي روتينكِ الصباحي", details: skinNote, start: "20270101T083000", end: "20270101T084500" },
    "2": { title: "💧 حان موعد شرب الماء (10:00 ص)", details: "اشربي كوباً من الماء لترطيب بشرتكِ الـ " + skinType, start: "20270101T100000", end: "20270101T101000" },
    "3": { title: "💧 حان موعد شرب الماء (2:00 ظ)", details: "اشربي كوباً من الماء لترطيب بشرتكِ الـ " + skinType, start: "20270101T140000", end: "20270101T141000" },
    "4": { title: "💧 حان موعد شرب الماء (5:00 ع)", details: "اشربي كوباً من الماء لترطيب بشرتكِ الـ " + skinType, start: "20270101T170000", end: "20270101T171000" },
    "5": { title: "🌙 ابدئي روتينكِ المسائي", details: skinNote, start: "20270101T203000", end: "20270101T204500" },
    "6": { title: "💜 هل أنجزتِ روتينكِ اليوم؟", details: "تأكدي من إتمام خطواتكِ اليومية وشرب الماء قبل النوم ✅", start: "20270101T213000", end: "20270101T214500" }
  };

  const selected = schedules[choice ? choice.trim() : ""];
  if (!selected) return;

  const calBase = atob("aHR0cHM6Ly9jYWxlbmRhci5nb29nbGUuY29tL2NhbGVuZGFyL3JlbmRlcj9hY3Rpb249VEVNUExBVEU=");
  const url = `${calBase}&text=${encodeURIComponent(selected.title)}&details=${encodeURIComponent(selected.details)}&dates=${selected.start}/${selected.end}&recur=RRULE:FREQ=DAILY&ctz=Asia/Damascus`;

  window.open(url, "_blank");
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
