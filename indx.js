
    let skin = "";

    function choose(type, el) {
      skin = type;
      document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
      el.classList.add('selected');
      document.getElementById('nextBtn').disabled = false;
    }

    function submitChoice() {
      if (!skin) return;
      localStorage.setItem('userSkinType', skin);

      // إذا اختارت بشرة حساسة، نظهر النافذة الزجاجية أولاً
      if (skin === 'حساسة') {
        document.getElementById('doctor-modal').classList.remove('hidden');
      } else {
        window.location.href = 'indx1.html';
      }
    }

    function confirmAndGo() {
      window.location.href = 'indx1.html';
    }
 