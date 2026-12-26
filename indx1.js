const skinType = localStorage.getItem('userSkinType') || 'عادية';
const skinLabel = document.getElementById('current-skin-label');
if (skinLabel) {
  skinLabel.innerText = `بشرتك: ${skinType}`;
}

let weatherNotifTitle = "تذكير العناية ببشرتك 💜";
let weatherNotifBody = `حان موعد شرب الماء للحفاظ على ترطيب بشرتك الـ ${skinType}!`;

let currentLat = localStorage.getItem('savedLat') || 33.5567;
let currentLon = localStorage.getItem('savedLon') || 36.3653;

// تجهيز خانة وقت التحديث تحت درجة الحرارة
const tempCard = document.querySelector('.temp-card');
let timeBadge = document.getElementById('last-update-time');
if (tempCard && !timeBadge) {
  tempCard.style.flexDirection = "column";
  tempCard.style.gap = "6px";
  
  const topRow = document.createElement('div');
  topRow.style.display = "flex";
  topRow.style.alignItems = "center";
  topRow.style.gap = "16px";
  
  const iconEl = document.getElementById('weather-icon');
  const tempEl = document.getElementById('temp-value');
  topRow.appendChild(iconEl);
  topRow.appendChild(tempEl);
  
  timeBadge = document.createElement('span');
  timeBadge.id = 'last-update-time';
  timeBadge.style.fontSize = "12px";
  timeBadge.style.color = "#7e22ce";
  timeBadge.style.fontWeight = "600";
  
  tempCard.innerHTML = '';
  tempCard.appendChild(topRow);
  tempCard.appendChild(timeBadge);
}

// 1. طلب الموقع وجلب الطقس
function initLiveWeather() {
  fetchLiveTemperature(currentLat, currentLon);

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        currentLat = position.coords.latitude;
        currentLon = position.coords.longitude;
        localStorage.setItem('savedLat', currentLat);
        localStorage.setItem('savedLon', currentLon);
        fetchLiveTemperature(currentLat, currentLon);
      },
      () => {},
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 }
    );
  }
}

// 2. الاتصال بالسيرفر برابط مشفر سليم 100%
async function fetchLiveTemperature(lat, lon) {
  const timeEl = document.getElementById('last-update-time');
  if (timeEl) timeEl.innerText = "جاري تحديث الطقس...";

  const cleanEndpoint = atob("aHR0cHM6Ly9hcGkub3Blbi1tZXRlby5jb20vdjEvZm9yZWNhc3Q=");
  const fullUrl = `${cleanEndpoint}?latitude=${lat}&longitude=${lon}&current=temperature_2m,is_day&timezone=auto&nocache=${Date.now()}`;

  try {
    const response = await fetch(fullUrl);
    if (!response.ok) throw new Error("Server error");
    
    const data = await response.json();
    const exactTemp = Math.round(data.current.temperature_2m);
    const isDay = data.current.is_day;

    updateWeatherScreen(exactTemp, isDay);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' });
    if (timeEl) timeEl.innerText = `محدّث الآن • ${timeString}`;

  } catch (error) {
    if (timeEl) timeEl.innerText = "تعذر الاتصال بالسيرفر";
  }
}

// 3. تحديث الشاشة والتنبيهات
function updateWeatherScreen(temp, isDay) {
  const tempEl = document.getElementById('temp-value');
  const iconEl = document.getElementById('weather-icon');

  tempEl.innerText = `${temp}°C`;

  if (temp >= 28) {
    iconEl.innerText = isDay ? "☀️" : "🌡️";
    weatherNotifTitle = "الجو حار الآن ☀️💧";
    weatherNotifBody = `اشربي كوباً من الماء الآن للحفاظ على ترطيب بشرتك الـ ${skinType}.`;
  } else if (temp <= 15) {
    iconEl.innerText = "❄️";
    weatherNotifTitle = "الجو بارد الآن ❄️🧴";
    weatherNotifBody = `الهواء البارد يجفف البشرة الـ ${skinType}، ضعي لمسة من المرطب الآن.`;
  } else {
    iconEl.innerText = isDay ? "🌤️" : "🌙";
    weatherNotifTitle = "تذكير الترطيب الدوري ✨";
    weatherNotifBody = `حان وقت شرب الماء وتجديد العناية ببشرتك الـ ${skinType}.`;
  }

  if (skinType === 'حساسة') {
    weatherNotifTitle = "عناية لطيفة ببشرتك الحساسة 🌸";
    weatherNotifBody = "تذكري استشارة طبيبك المختص والالتزام بالترطيب الطبي اللطيف وشرب الماء.";
  }
}

// 4. // التحقق التلقائي عند فتح الصفحة: إذا كانت الإشعارات مفعلة مسبقاً، نغيّر الجرس إلى ✅
if (localStorage.getItem('notifEnabled') === 'true' && ("Notification" in window && Notification.permission === "granted")) {
  const btn = document.getElementById('notif-btn');
  if (btn) btn.innerText = "✅";
}

// دالة زر الجرس: تفعيل فوري ومضمون 100%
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

      // 1. إرسال إشعار فوري مباشر للهاتف
      try {
        new Notification("تم تفعيل التنبيهات بنجاح 💜", {
          body: `سنذكركِ بشرب الماء والعناية ببشرتك الـ ${skinType} باستمرار!`
        });
      } catch (e) {}

      // 2. إرسال إشعار إضافي عبر نظام الأندرويد إذا كان جاهزاً
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(function(reg) {
          reg.showNotification("تذكير بشرتك نشط ✨", {
            body: `أهلاً بكِ! إشعارات الترطيب مفعلة لبشرتك الـ ${skinType}.`
          });
        });
      }

      // 3. رسالة تأكيد فورية على الشاشة
      alert("تم تفعيل التنبيهات بنجاح 💜\nسيتم تذكيركِ بشرب الماء والروتين المخصص لبشرتك الـ " + skinType + ".");
    } else {
      alert("تم حظر الإشعارات في المتصفح. افتحي إعدادات المتصفح واسمحي بالإشعارات لهذا الموقع.");
    }
  });
}

      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(function(reg) {
          reg.showNotification("تذكير العناية ببشرتك ✨", {
            body: `أهلاً بكِ! الإشعارات نشطة الآن لبشرتك الـ ${skinType}.`
          });
        });
      }
    } else {
      alert("تم حظر الإشعارات من المتصفح. يرجى السماح بها من إعدادات Chrome.");
    }
  });
}

// 5. التحديث الدوري والتذكيرات كل ساعتين
function startAutoSystem() {
  setInterval(() => {
    fetchLiveTemperature(currentLat, currentLon);
  }, 5 * 60 * 1000);

  setInterval(() => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(weatherNotifTitle, { body: weatherNotifBody });
    }
  }, 2 * 60 * 60 * 1000);
}
function enableMobileNotifications() {
  if (!("Notification" in window)) return;
  Notification.requestPermission().then(function(permission) {
    if (permission === "granted") {
      const btn = document.getElementById('notif-btn');
      if (btn) btn.innerText = "✅";
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(function(reg) {
          reg.showNotification("تم تفعيل التنبيهات بنجاح 💜", {
            body: `سنذكركِ بشرب الماء والروتين المخصص لبشرتك الـ ${skinType} كل ساعتين!`
          });
        });
      }
    }
  });
}

// 6. التنقل
function openRoutine(type) {
  if (type === 'daily') {
    window.location.href = 'indx2.html';
  } else {
    window.location.href = 'indx3.html';
  }
}

initLiveWeather();
startAutoSystem();
