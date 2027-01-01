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

// زر الجرس الأصلي: الحل الجذري بلمسة واحدة (بدون أرقام وبدون تعقيد)
function enableMobileNotifications() {
  const btn = document.getElementById('notif-btn');
  localStorage.setItem('notifEnabled', 'true');
  if (btn) btn.innerText = "✅";

  // 1. تفعيل إشعارات المتصفح والـ Service Worker في الخلفية
  if ("Notification" in window) {
    Notification.requestPermission().then(function(permission) {
      if (permission === "granted" && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(function(reg) {
          reg.showNotification("تم تفعيل تذكيرات بشرتك 💜", {
            body: `سيتم تذكيركِ يومياً بشرب الماء والروتين المخصص لبشرتك الـ ${skinType} حتى والتطبيق مغلق!`,
            icon: "icon.svg"
          });
        });
      }
    });
  }

  // 2. فتح تقويم Google مباشرة بحدث يومي شامل (يضغط المستخدم "حفظ" مرة واحدة فقط)
  const skinNote = skinType === 'حساسة'
    ? "التزمي بالترطيب الطبي اللطيف الموصى به لبشرتك الحساسة 🌸\n• 8:30 ص: الروتين الصباحي\n• كل ساعتين: شرب الماء\n• 8:30 م: الروتين المسائي\n• 9:30 م: هل أنجزتِ روتينكِ اليوم؟"
    : `تذكير يومي مخصص لبشرتك الـ ${skinType} 💜:\n• 8:30 ص: بدء الروتين الصباحي\n• 10 ص، 2 ظ، 5 ع: تذكير شرب الماء\n• 8:30 م: بدء الروتين المسائي\n• 9:30 م: هل أنجزتِ روتينكِ اليوم؟`;

  const calBase = atob("aHR0cHM6Ly9jYWxlbmRhci5nb29nbGUuY29tL2NhbGVuZGFyL3JlbmRlcj9hY3Rpb249VEVNUExBVEU=");
  const title = "💜💧 تذكير العناية ببشرتك وشرب الماء";
  const url = `${calBase}&text=${encodeURIComponent(title)}&details=${encodeURIComponent(skinNote)}&dates=20270102T083000/20270102T084500&recur=RRULE:FREQ=DAILY&ctz=Asia/Damascus`;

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
