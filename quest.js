const questLevels = [
  {
    title: "Рівень 1: Знайди невідоме",
    xp: "+20 XP",
    desc: "Просте рівняння біля входу у фортецю. Знайди x:",
    problem: "4x - 5 = 19",
    answer: 6
  },
  {
    title: "Рівень 2: Відкрий двері",
    xp: "+30 XP",
    desc: "Середнє рівняння на кодовому замку дверей. Знайди x:",
    problem: "3(x + 4) = 2x + 17",
    answer: 5
  },
  {
    title: "Рівень 3: Міст через річку",
    xp: "+40 XP",
    desc: "Текстова задача: Дробеншмирц поклав на одну шальку терезів 3 однакові гирі та ще 4 кг, а на іншу — 25 кг. Тепер міст у рівновазі. Скільки важить одна гиря?",
    problem: "Знайди вагу гирі (в кг):",
    answer: 7
  },
  {
    title: "Рівень 4: Математичний виклик",
    xp: "+50 XP",
    desc: "Складне рівняння охоронця вежі. Знайди x:",
    problem: "5(2x - 3) - 3(x + 2) = 14",
    answer: 5
  },
  {
    title: "Рівень 5: Математичний бос — Перні в небезпеці!",
    xp: "+100 XP",
    desc: "Фінальний замок клітки! Знайди додатний корінь рівняння:",
    problem: "x² - 4x - 21 = 0",
    answer: 7
  }
];

let currentStep = 0;

function openQuest() {
  currentStep = 0;
  document.getElementById('taskContainer').style.display = 'block';
  document.getElementById('storyBox').style.display = 'block';
  document.getElementById('victoryContainer').style.display = 'none';
  renderLevel();
  document.getElementById('questModal').style.display = 'flex';
}

function closeQuest() {
  document.getElementById('questModal').style.display = 'none';
}

function renderLevel() {
  const level = questLevels[currentStep];
  document.getElementById('levelTitle').innerText = level.title;
  document.getElementById('levelXp').innerText = level.xp;
  document.getElementById('taskDesc').innerText = level.desc;
  document.getElementById('mathProblem').innerText = level.problem;
  document.getElementById('userAnswer').value = '';
  document.getElementById('feedbackMsg').innerText = '';
  document.getElementById('userAnswer').focus();

  const steps = document.querySelectorAll('#stepsIndicator .step');
  steps.forEach((el, index) => {
    el.classList.remove('active', 'completed');
    if (index < currentStep) el.classList.add('completed');
    if (index === currentStep) el.classList.add('active');
  });
}

function checkAnswer() {
  const userVal = parseFloat(document.getElementById('userAnswer').value);
  const correctVal = questLevels[currentStep].answer;
  const feedback = document.getElementById('feedbackMsg');

  if (isNaN(userVal)) {
    feedback.style.color = '#d9534f';
    feedback.innerText = 'Введи число!';
    return;
  }

  if (userVal === correctVal) {
    currentStep++;
    if (currentStep < questLevels.length) {
      feedback.style.color = '#54723b';
      feedback.innerText = '✅ Код вірний! Відкриваємо наступний рівень...';
      setTimeout(renderLevel, 700);
    } else {
      document.querySelectorAll('#stepsIndicator .step').forEach(el => {
        el.classList.remove('active');
        el.classList.add('completed');
      });
      document.getElementById('taskContainer').style.display = 'none';
      document.getElementById('storyBox').style.display = 'none';
      document.getElementById('victoryContainer').style.display = 'block';
    }
  } else {
    feedback.style.color = '#d9534f';
    feedback.innerText = '❌ Невірний код! Спробуй порахувати ще раз.';
  }
}