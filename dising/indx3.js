


  const skinType = localStorage.getItem('userSkinType') || 'عادية';

  const allWeeklyRoutines = {
    'جافة': [
      { day: 'السبت', short: 'سبت', icon: '🧴', title: 'تقشير لطيف جداً', desc: 'استخدمي مقشراً ناعماً بحمض اللاكتيك لإزالة القشور بلطف دون تجفيف البشرة.' },
      { day: 'الأحد', short: 'أحد', icon: '💧', title: 'ترطيب عميق', desc: 'عودي للروتين المسائي الغني (هيالورونيك أسيد + كريم سيراميد) لتهدئة البشرة.' },
      { day: 'الاثنين', short: 'اثنين', icon: '🍯', title: 'ماسك التغذية', desc: 'ضعي ماسك مرطب ومغذي غني بالعسل أو الألوفيرا لمدة 15 دقيقة لتعويض الرطوبة.' },
      { day: 'الثلاثاء', short: 'ثلاثاء', icon: '🌿', title: 'راحة وتهدئة', desc: 'روتين مسائي لطيف مع التركيز على ترطيب البشرة وهي رطبة.' },
      { day: 'الأربعاء', short: 'أربعاء', icon: '✨', title: 'ترميم الحاجز', desc: 'استخدمي سيروم البانثينول مع طبقة مرطب كثيفة لحماية حاجز الجلد.' },
      { day: 'الخميس', short: 'خميس', icon: '🌸', title: 'تغذية ليلية', desc: 'روتين مسائي مغذي مع عناية إضافية لمحيط العين والشفاه.' },
      { day: 'الجمعة', short: 'جمعة', icon: '💦', title: 'قفل الرطوبة', desc: 'ضعي سيروم الهيالورونيك أسيد ثم المرطب الغني لمنح بشرتك نعومة فائقة.' }
    ],
    'عادية': [
      { day: 'السبت', short: 'سبت', icon: '✨', title: 'تقشير وتجديد', desc: 'استخدمي مقشراً لطيفاً بأحماض الفواكه لتجديد الخلايا والحفاظ على إشراقة البشرة.' },
      { day: 'الأحد', short: 'أحد', icon: '🌿', title: 'راحة وتوازن', desc: 'عودي للروتين المسائي العادي (نياسيناميد + مرطب) للحفاظ على استقرار البشرة.' },
      { day: 'الاثنين', short: 'اثنين', icon: '🥒', title: 'ماسك النضارة', desc: 'ضعي ماسك مرطب ومنعش لمدة 15 دقيقة لتعزيز حيوية ومرونة الجلد.' },
      { day: 'الثلاثاء', short: 'ثلاثاء', icon: '⚖️', title: 'موازنة', desc: 'روتين مسائي عادي (نياسيناميد + مرطب).' },
      { day: 'الأربعاء', short: 'أربعاء', icon: '💆‍♀️', title: 'تنشيط الدورة الدموية', desc: 'دلكي بشرتك بلطف لمدة 5 دقائق مع سيروم مرطب لتعزيز التوهج الطبيعي.' },
      { day: 'الخميس', short: 'خميس', icon: '🌸', title: 'تهدئة', desc: 'روتين مسائي عادي (نياسيناميد + مرطب).' },
      { day: 'الجمعة', short: 'جمعة', icon: '💧', title: 'ترطيب مكثف', desc: 'استخدمي سيروم الهيالورونيك أسيد مع المرطب للحفاظ على نعومة البشرة طوال الأسبوع.' }
    ],
    'دهنية': [
      { day: 'السبت', short: 'سبت', icon: '🧪', title: 'تنظيف عميق', desc: 'استخدمي مقشراً كيميائياً (حمض الساليسيليك) لإذابة الدهون داخل المسام.' },
      { day: 'الأحد', short: 'أحد', icon: '🌿', title: 'راحة', desc: 'عودي للروتين المسائي العادي (نياسيناميد + مرطب) لتهدئة البشرة.' },
      { day: 'الاثنين', short: 'اثنين', icon: '🏺', title: 'تحكم باللمعان', desc: 'ضعي ماسك طيني لمدة 10 دقائق لامتصاص الزيوت الزائدة، ثم اغسليه ورطبي وجهك.' },
      { day: 'الثلاثاء', short: 'ثلاثاء', icon: '⚖️', title: 'موازنة', desc: 'روتين مسائي عادي (نياسيناميد + مرطب).' },
      { day: 'الأربعاء', short: 'أربعاء', icon: '✨', title: 'تنقية المسام', desc: 'كرري المقشر الكيميائي (حمض الساليسيليك) لمنع الرؤوس السوداء.' },
      { day: 'الخميس', short: 'خميس', icon: '🌸', title: 'تهدئة', desc: 'روتين مسائي عادي (نياسيناميد + مرطب).' },
      { day: 'الجمعة', short: 'جمعة', icon: '💧', title: 'ترطيب مكثف', desc: 'استخدمي سيروم هيالورونيك أسيد مع المرطب لتعويض الماء ومنع الجفاف.' }
    ],
    'حساسة': [
      { day: 'السبت', short: 'سبت', icon: '🩺', title: 'مراجعة الطبيب والمنتجات', desc: 'تجنبي المقشرات القوية وتأكدي مع طبيبك من خلو منتجاتك من العطور والكحول.' },
      { day: 'الأحد', short: 'أحد', icon: '🌿', title: 'تهدئة وترطيب', desc: 'اكتفي بالروتين الطبي المهدئ والمرطب الموصوف لك فقط.' },
      { day: 'الاثنين', short: 'اثنين', icon: '💦', title: 'تهدئة الاحمرار', desc: 'استخدمي رذاذ المياه الحرارية المهدئة لتبريد البشرة وتقليل التحسس.' },
      { day: 'الثلاثاء', short: 'ثلاثاء', icon: '⚖️', title: 'راحة تامة للبشرة', desc: 'التزمي بالغسول اللطيف والمرطب الطبي فقط دون إضافة أي مستحضر جديد.' },
      { day: 'الأربعاء', short: 'أربعاء', icon: '🌸', title: 'ترميم الحاجز الجلدي', desc: 'ضعي طبقة من كريم الترميم الطبي (مثل البانثينول أو السيكا) ليلاً.' },
      { day: 'الخميس', short: 'خميس', icon: '✨', title: 'حماية لطيفة', desc: 'تأكدي من تجديد واقي الشمس الفيزيائي عند الخروج نهاراً.' },
      { day: 'الجمعة', short: 'جمعة', icon: '💧', title: 'ترطيب داخلي وخارجي', desc: 'اشربي كميات كافية من الماء وحافظي على ترطيب بشرتك بهدوء.' }
    ]
  };

  const weeklyRoutine = allWeeklyRoutines[skinType] || allWeeklyRoutines['عادية'];

  function getCurrentWeekId() {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diffToSaturday = (dayOfWeek + 1) % 7;
    
    const lastSaturday = new Date(now);
    lastSaturday.setDate(now.getDate() - diffToSaturday);
    lastSaturday.setHours(0, 0, 0, 0);

    return `${lastSaturday.getFullYear()}-${lastSaturday.getMonth() + 1}-${lastSaturday.getDate()}`;
  }

  const currentWeek = getCurrentWeekId();
  if (localStorage.getItem('savedWeekId') !== currentWeek) {
    localStorage.setItem('savedWeekId', currentWeek);
    localStorage.setItem('weeklyCompleted', JSON.stringify([]));
  }

  let selectedIndex = 0;
  let completedDays = JSON.parse(localStorage.getItem('weeklyCompleted')) || [];

  function renderDaysBar() {
    const bar = document.getElementById('days-bar');
    bar.innerHTML = weeklyRoutine.map((item, idx) => {
      const isActive = idx === selectedIndex ? 'active-day' : '';
      const isDone = completedDays.includes(idx) ? 'done-day' : '';
      return `
        <div class="day-pill ${isActive} ${isDone}" onclick="selectDay(${idx})">
          <span>${item.short}</span>
          <div class="dot"></div>
        </div>
      `;
    }).join('');
  }

  function selectDay(index) {
    selectedIndex = index;
    const data = weeklyRoutine[index];

    document.getElementById('day-icon').innerText = data.icon;
    document.getElementById('day-tag').innerText = data.day;
    document.getElementById('day-title').innerText = data.title;
    document.getElementById('day-desc').innerText = data.desc;

    const btn = document.getElementById('done-btn');
    if (completedDays.includes(index)) {
      btn.innerText = "✅ تم إنجاز هذا اليوم";
      btn.classList.add('completed');
    } else {
      btn.innerText = "تم الإنجاز ✨";
      btn.classList.remove('completed');
    }

    renderDaysBar();
    updateProgress();
  }

  function toggleDayDone() {
    if (completedDays.includes(selectedIndex)) {
      completedDays = completedDays.filter(i => i !== selectedIndex);
    } else {
      completedDays.push(selectedIndex);
    }
    localStorage.setItem('weeklyCompleted', JSON.stringify(completedDays));
    selectDay(selectedIndex);
  }

  function updateProgress() {
    const count = completedDays.length;
    document.getElementById('progress-text').innerText = `${count} / 7 أيام`;
    document.getElementById('progress-fill').style.width = `${(count / 7) * 100}%`;
  }

  selectDay(selectedIndex);
