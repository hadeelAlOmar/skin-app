

  
  const skinType = localStorage.getItem('userSkinType') || 'عادية';

  const allDailyRoutines = {
    'جافة': {
      morning: [
        { title: "الغسول الكريمي المرطب", desc: "اغسلي وجهك بغسول لطيف خالٍ من الصابون والرغوة القاسية للحفاظ على زيوت البشرة الطبيعية." },
        { title: "سيروم الهيالورونيك أسيد", desc: "ضعي 2-3 قطرات على بشرة رطبة قليلاً لامتصاص الماء ومنح البشرة امتلاءً ونعومة فورية." },
        { title: "المرطب الغني بالسيراميد", desc: "استخدمي كريماً مرطباً كثيفاً لحبس الرطوبة داخل الجلد ومنع التقشر طوال اليوم." },
        { title: "واقي الشمس المرطب", desc: "" }
      ],
      evening: [
        { title: "التنظيف الزيتي اللطيف", desc: "ابدئي بمزيل مكياج زيتي أو حليب منظف لإذابة الشوائب والواقي دون تجفيف البشرة." },
        { title: "الغسول المرطب", desc: "" },
        { title: "السيروم المرمم", desc: "استخدمي سيروم البانثينول أو السيراميد لتهدئة الجفاف وإصلاح حاجز البشرة المتضرر أثناء النوم." },
        { title: "الكريم الليلي المغذي", desc: "" }
      ]
    },
    'عادية': {
      morning: [
        { title: "الغسول المتوازن", desc: "اغسلي وجهك بغسول لطيف يحافظ على توازن البشرة الطبيعي دون أن يسبب جفافاً أو لمعاناً." },
        { title: "سيروم فيتامين C", desc: "ضعي قطرات من فيتامين C لتعزيز إشراقة البشرة وحمايتها من العوامل الخارجية." },
        { title: "المرطب المتوسط", desc: "" },
        { title: "واقي الشمس", desc: "" }
      ],
      evening: [
        { title: "التنظيف", desc: "استخدمي ماء ميسيلار لإزالة آثار الغبار وواقي الشمس بلطف قبل الغسول." },
        { title: "الغسول اليومي", desc: "" },
        { title: "سيروم النضارة", desc: "ضعي سيروم النياسيناميد أو الهيالورونيك أسيد للحفاظ على مرونة البشرة وتوحيد لونها." },
        { title: "المرطب الليلي", desc: "" }
      ]
    },
    'دهنية': {
      morning: [
        { title: "الغسول اللطيف", desc: "اغسلي وجهك بغسول جل أو رغوي خالٍ من الزيوت." },
        { title: "سيروم النياسيناميد", desc: "ضعي 2-3 قطرات بتركيز 5% إلى 10% لتنظيم إفراز الزهم وتقليل مظهر المسام الواسعة." },
        { title: "المرطب الخفيف", desc: "" },
        { title: "واقي الشمس", desc: "" }
      ],
      evening: [
        { title: "التنظيف", desc: "ابدئي بماء ميسيلار أو مزيل لطيف لإذابة بقايا الواقي والمكياج قبل الغسول." },
        { title: "الغسول اليومي", desc: "" },
        { title: "السيروم العلاجي", desc: "استخدام سيروم يحتوي على النياسيناميد لتهدئة البشرة، أو إدخال الريتينول تدريجياً (ليلتين إلى ثلاث أسبوعياً) لتجديد الخلايا وتقليل الحبوب والمسام." },
        { title: "المرطب الليلي", desc: "" }
      ]
    },
    'حساسة': {
      morning: [
        { title: "الغسول الطبي اللطيف", desc: "اغسلي وجهك بماء فاتر وغسول خالٍ تماماً من العطور والصابون حسب توصية طبيبك." },
        { title: "المرطب المهدئ", desc: "استخدمي مرطباً طبياً لطيفاً لتقوية حاجز البشرة وتهدئة الاحمرار." },
        { title: "واقي شمس فيزيائي (معدني)", desc: "ضعي واقي شمس مخصص للبشرة الحساسة لحمايتها دون تهيج." }
      ],
      evening: [
        { title: "التنظيف اللطيف", desc: "استخدمي ماء ميسيلار مخصص للبشرة الحساسة بقطنة ناعمة دون فرك." },
        { title: "الغسول المهدئ", desc: "" },
        { title: "كريم الترميم الطبي", desc: "ضعي كريماً مهدئاً يحتوي على البانثينول أو السيكا وفق استشارة طبيب الجلدية." }
      ]
    }
  };

  const selectedRoutine = allDailyRoutines[skinType] || allDailyRoutines['عادية'];

  function renderSteps(listId, steps) {
    const ul = document.getElementById(listId);
    ul.innerHTML = steps.map(step => `
      <li class="step-item" onclick="this.classList.toggle('done')">
        <span class="check-circle">✓</span>
        <div class="step-content">
          <strong class="step-title">${step.title}</strong>
          ${step.desc ? `<p class="step-desc">${step.desc}</p>` : ''}
        </div>
      </li>
    `).join('');
  }

  renderSteps('morning-steps', selectedRoutine.morning);
  renderSteps('evening-steps', selectedRoutine.evening);

  function toggleRoutine(time) {
    const morningCard = document.getElementById('card-morning');
    const eveningCard = document.getElementById('card-evening');

    if (time === 'morning') {
      morningCard.classList.toggle('open');
      eveningCard.classList.remove('open');
    } else {
      eveningCard.classList.toggle('open');
      morningCard.classList.remove('open');
    }
  }
