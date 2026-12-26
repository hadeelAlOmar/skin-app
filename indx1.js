const skinType = localStorage.getItem('userSkinType') || 'عادية';

// 1. تحديث اسم البشرة في الشريط العلوي
try {
  const skinLabel = document.getElementById('current-skin-label');
  if (skinLabel) skinLabel.innerText = `بشرتك: ${skinType}`;
} catch (e) {}

// 2. التحقق التلقائي من حالة زر الجرس
try {
  if (localStorage.getItem('notifEnabled') === 'true' && ("Notification" in window && Notification.permission === "granted")) {
    const btn = document.getElementById('notif-btn');
    if (btn) btn.innerText = "✅";
  }
} catch (e) {}

let weatherNotifTitle = "تذكير العناية ببشرتك 💜";
let weatherNotifBody = `حان موعد شرب الماء للحفاظ على ترطيب بشرتك الـ ${skinType}!`;

let currentLat = localStorage.getItem('savedLat') || 33.5567;
let currentLon = localStorage.getItem('savedLon') || 36.3653;

// 3. جلب الطقس الحقيقي بأبسط وأضمن طريقة دون تغيير عناصر الصفحة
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

// 5. زر الجرس لتفعيل التنبيهات فوراً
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

      try {
        new Notification("تم تفعيل التنبيهات بنجاح 💜", {
          body: `سنذكركِ بشرب الماء والعناية ببشرتك الـ ${skinType} باستمرار!`
        });
      } catch (e) {}

      alert("تم تفعيل التنبيهات بنجاح 💜\nسيتم تذكيركِ بشرب الماء والروتين المخصص لبشرتك الـ " + skinType + ".");
    } else {
      alert("تم حظر الإشعارات. يرجى السماح بها من إعدادات المتصفح.");
    }
  });
}

// 6. الانتقال عند النقر على الدائرتين
function openRoutine(type) {
  if (type === 'daily') {
    window.location.href = 'indx2.html';
  } else {
    window.location.href = 'indx3.html';
  }
}

// 7. مؤقت التحديث والتنبيهات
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
