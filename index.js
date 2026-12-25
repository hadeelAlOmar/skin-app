let chosenSkin = null;

const startBtn = document.getElementById('start-btn');
const loginScreen = document.getElementById('login-screen');
const skinTypeScreen = document.getElementById('skin-type-screen');
const confirmSkinBtn = document.getElementById('confirm-skin-btn');

// الانتقال من شاشة الدخول إلى شاشة اختيار نوع البشرة
startBtn.addEventListener('click', () => {
  setTimeout(() => {
    loginScreen.classList.remove('active');
    loginScreen.classList.add('hidden');
    
    skinTypeScreen.classList.remove('hidden');
    skinTypeScreen.classList.add('active');
  }, 250);
});

// تحديد الجدول وتفعيل زر المتابعة المنفصل
function selectSkinType(type, element) {
  chosenSkin = type;

  document.querySelectorAll('.skin-table-card').forEach(card => {
    card.classList.remove('selected');
  });

  element.classList.add('selected');

  confirmSkinBtn.disabled = false;
  confirmSkinBtn.classList.remove('btn-disabled');
}

// حفظ الاختيار عند الضغط على زر المتابعة
confirmSkinBtn.addEventListener('click', () => {
  if (!chosenSkin) return;
  
  localStorage.setItem('userSkinType', chosenSkin);
  alert('تم حفظ نوع بشرتك: ' + chosenSkin);
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

