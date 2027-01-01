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

// زر تفعيل سهل بلمسة واحدة لأي مستخدمة جديدة (بدون قوائم معقدة)
function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');

  if (!("Notification" in window)) {
    alert("تذكري شرب الماء والالتزام بروتين بشرتك الـ " + skinType + " يومياً 💜");
    return;
  }

  Notification.requestPermission().then(function(permission) {
    if (permission === "granted") {
      localStorage.setItem('notifEnabled', 'true');
      if (btn) btn.innerText = "✅";

      const msg = skinType === 'حساسة'
        ? "تذكير لطيف لبشرتك الحساسة: اشربي كوب ماء والتزمي بتوصيات طبيبك المختص 🌸"
        : `تذكير العناية ببشرتك الـ ${skinType}: اشربي كوباً من الماء وابدئي روتينكِ اليوم 💜`;

      try {
        new Notification("تم تفعيل تذكيرات بشرتك 💜", { body: msg });
      } catch (e) {}

      alert("تم تفعيل التنبيهات بنجاح 💜\nسيذكركِ التطبيق بشرب الماء والعناية المخصصة لبشرتك الـ " + skinType + ".");
    } else {
      alert("يرجى السماح بالإشعارات من إعدادات المتصفح لتصلكِ التذكيرات.");
    }
  });
}

// تذكير تلقائي لطيف داخل التطبيق في المساء: "هل أنجزتِ روتينكِ اليوم؟"
function checkEveningFollowUp() {
  const hour = new Date().getHours();
  const todayStr = new Date().toDateString();
  if (hour >= 20 && localStorage.getItem('checkedToday') !== todayStr) {
    setTimeout(function() {
      const done = confirm("مساء الجمال 💜\nهل أنجزتِ روتينكِ اليوم وشربتِ الماء؟\n\nاضغطي (موافق) لتسجيل إنجازكِ اليوم ✅");
      if (done) {
        localStorage.setItem('checkedToday', todayStr);
        alert("رائعة! استمري في الحفاظ على نضارة بشرتكِ ✨");
      }
    }, 2000);
  }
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
checkEveningFollowUp();
