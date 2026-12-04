const statements = [
  ['Земля', 'Земля — третья планета от Солнца.', true, 'Да, это правда: по порядку от Солнца идут Меркурий, Венера, Земля и Марс.'],
  ['Земля', 'Земля плоская, как лист бумаги.', false, 'Нет, это ложь: Земля имеет форму шара, немного сплюснутого у полюсов.'],
  ['Земля', 'Земля делает один полный оборот вокруг своей оси примерно за 24 часа.', true, 'Да, это правда: благодаря этому вращению сменяются день и ночь.'],
  ['Земля', 'У Земли есть один естественный спутник — Луна.', true, 'Да, это правда: Луна вращается вокруг Земли.'],
  ['Земля', 'Большая часть поверхности Земли покрыта водой.', true, 'Да, это правда: вода занимает около 71% поверхности Земли.'],
  ['Земля', 'Земля притягивает к себе предметы, поэтому мы не улетаем в космос.', true, 'Да, это правда: это действие силы притяжения (гравитации) Земли.'],
  ['Земля', 'Вокруг Земли есть воздушная оболочка — атмосфера.', true, 'Да, это правда: атмосфера защищает планету и помогает дышать живым существам.'],
  ['Земля', 'Земля сама светится в космосе, как лампочка или звезда.', false, 'Нет, это ложь: Земля не светится сама, она лишь отражает солнечный свет.'],
  ['Земля', 'Земля движется вокруг Солнца.', true, 'Да, это правда: полный круг вокруг Солнца Земля проходит примерно за один год.'],
  ['Земля', 'Внутри Земли очень горячо.', true, 'Да, это правда: чем глубже к центру Земли, тем выше температура.'],
  ['Земля', 'На Земле есть жизнь, вода и воздух.', true, 'Да, это правда: именно благодаря этим условиям на Земле могут жить люди, животные и растения.'],
  ['Земля', 'На всей Земле всегда одинаковая температура воздуха.', false, 'Нет, это ложь: в одних местах Земли бывает жарко, а в других — морозно.'],
  ['Земля', 'Смена времён года связана с тем, что Земля вращается вокруг Солнца и её ось наклонена.', true, 'Да, это правда: из-за наклона оси и движения по орбите меняются зима, весна, лето и осень.'],
  ['Земля', 'Вся вода на Земле пригодная для питья.', false, 'Нет, это ложь: большая часть воды на Земле солёная, а пресной воды намного меньше.'],
  ['Земля', 'Магнитное поле Земли защищает её от части вредного излучения из космоса.', true, 'Да, это правда: оно работает как невидимый щит вокруг планеты.'],
  ['Земля', 'Вулканы на Земле могут выбрасывать горячую лаву.', true, 'Да, это правда: при извержении расплавленная порода выходит на поверхность.'],
  ['Земля', 'На Земле бывают землетрясения, когда слои породы сдвигаются.', true, 'Да, это правда: из-за этого поверхность земли начинает дрожать.'],
  ['Земля', 'Земля самая маленькая планета в Солнечной системе.', false, 'Нет, это ложь: Земля не самая маленькая — она входит в четвёрку крупнейших планет земной группы.'],
  ['Земля', 'Растения на Земле помогают вырабатывать кислород.', true, 'Да, это правда: зелёные растения выделяют кислород, которым дышат живые организмы.'],
  ['Земля', 'На Земле есть облака, дожди, ветер и снег.', true, 'Да, это правда: это разные природные явления, которые происходят на нашей планете.'],
  ['Земля', 'Если подбросить мяч вверх на Земле, он всегда упадёт вниз.', true, 'Да, это правда: притяжение Земли тянет предметы вниз.'],
  ['Земля', 'На Земле нет никаких гор и впадин — поверхность абсолютно ровная.', false, 'Нет, это ложь: на Земле есть высокие горы, долины и глубокие впадины.'],
  ['Земля', 'Беречь природу Земли важно для всех людей.', true, 'Да, это правда: чистые вода, воздух и леса нужны для жизни на планете.'],
  ['Земля', 'Земля — наш общий дом в космосе.', true, 'Да, это правда: это единственная известная нам планета, где есть жизнь.']
];

const names = ['Команда 1', 'Команда 2'];
let scores = [0, 0];
let turn = 0;
let used = [];
let current = -1;
let picked = null;
let revealed = false;
let isAnimatingCard = false;

function draw(animateEntrance = false) {
  for (let i = 0; i < 2; i++) {
    document.getElementById('name' + i).textContent = names[i];
    document.getElementById('points' + i).textContent = scores[i];
    document.getElementById('score' + i).classList.toggle('active', used.length < 24 && turn === i);
  }

  document.getElementById('turnText').textContent = used.length < 24
    ? 'Ход: ' + names[turn]
    : 'Все утверждения открыты';
  document.getElementById('remaining').textContent = 'Осталось: ' + (24 - used.length);

  const board = document.getElementById('board');
  board.innerHTML = '';
  for (let i = 0; i < 24; i++) {
    const isUsed = used.includes(i);
    const btn = document.createElement('button');
    btn.className = 'cell' + (isUsed ? ' used' : '');
    btn.textContent = isUsed ? '—' : String(i + 1);
    btn.disabled = isUsed;

    if (animateEntrance && !isUsed) {
      btn.style.animationDelay = (i * 18) + 'ms';
    } else {
      btn.style.animation = 'none';
    }

    btn.onclick = (e) => choose(i, e.currentTarget);
    board.appendChild(btn);
  }

  if (used.length === 24) {
    document.getElementById('finish').classList.remove('hidden');
    document.getElementById('winner').textContent = scores[0] === scores[1]
      ? 'Ничья'
      : 'Победила команда: ' + names[scores[0] > scores[1] ? 0 : 1];
    document.getElementById('finalScore').textContent =
      names[0] + ' — ' + scores[0] + ' : ' + scores[1] + ' — ' + names[1];
  } else {
    document.getElementById('finish').classList.add('hidden');
  }
}

function choose(i, cellEl) {
  if (used.includes(i) || isAnimatingCard) return;
  isAnimatingCard = true;

  if (cellEl) {
    cellEl.style.animation = '';
    cellEl.classList.add('flipping');
  }

  setTimeout(() => {
    isAnimatingCard = false;
    openQuestionModal(i);
  }, 260);
}

function openQuestionModal(i) {
  current = i;
  picked = null;
  revealed = false;
  const q = statements[i];

  document.getElementById('questionPanel').style.display = 'flex';
  document.getElementById('qmeta').textContent =
    '№' + (i + 1) + ' · ' + q[0] + ' · ' + names[turn] + ' · Правда или ложь';
  document.getElementById('question').textContent = q[1];

  const btnTrue = document.getElementById('btnTrue');
  const btnFalse = document.getElementById('btnFalse');
  btnTrue.className = 'tf-btn';
  btnFalse.className = 'tf-btn';
  btnTrue.disabled = false;
  btnFalse.disabled = false;

  const ans = document.getElementById('answer');
  ans.style.display = 'none';
  ans.className = 'ans-box';
  ans.innerHTML = '';

  const revealBtn = document.getElementById('revealBtn');
  const awardBtn = document.getElementById('awardTurnBtn');
  const noPointBtn = document.getElementById('noPoint');

  revealBtn.classList.remove('hidden');
  awardBtn.classList.add('hidden');
  noPointBtn.classList.add('hidden');
  awardBtn.classList.remove('btn-reveal-pop');
  noPointBtn.classList.remove('btn-reveal-pop');
}

function pickTF(val) {
  if (revealed) return;
  picked = val;

  const btnTrue = document.getElementById('btnTrue');
  const btnFalse = document.getElementById('btnFalse');
  btnTrue.classList.toggle('picked-true', val === true);
  btnFalse.classList.toggle('picked-false', val === false);
}

function reveal() {
  if (current === -1 || revealed) return;
  revealed = true;

  const q = statements[current];
  const isTrueStatement = q[2];
  const ans = document.getElementById('answer');

  document.getElementById('btnTrue').disabled = true;
  document.getElementById('btnFalse').disabled = true;

  ans.className = 'ans-box';
  ans.style.display = 'block';
  void ans.offsetWidth;

  if (isTrueStatement) {
    ans.classList.add('show-true');
  } else {
    ans.classList.add('is-false', 'show-false');
  }

  const userNote = picked === null
    ? ''
    : `<br><small>Выбор команды: <strong>${picked ? 'Правда' : 'Ложь'}</strong></small>`;

  ans.innerHTML = `<strong>${isTrueStatement ? 'ПРАВДА' : 'ЛОЖЬ'}:</strong> ${q[3]}${userNote}`;

  document.getElementById('revealBtn').classList.add('hidden');

  const awardBtn = document.getElementById('awardTurnBtn');
  const noPointBtn = document.getElementById('noPoint');
  awardBtn.classList.remove('hidden');
  noPointBtn.classList.remove('hidden');
  awardBtn.classList.add('btn-reveal-pop');
  noPointBtn.classList.add('btn-reveal-pop');
}

function awardCurrentTurn() {
  const scoredTeam = turn;
  scores[scoredTeam] += 1;
  finishQuestion();

  const ptsEl = document.getElementById('points' + scoredTeam);
  if (ptsEl) {
    ptsEl.classList.remove('score-bump');
    void ptsEl.offsetWidth;
    ptsEl.classList.add('score-bump');
  }
}

function finishQuestion() {
  if (current !== -1 && !used.includes(current)) {
    used.push(current);
  }
  current = -1;
  picked = null;
  revealed = false;
  turn = turn === 0 ? 1 : 0;
  document.getElementById('questionPanel').style.display = 'none';
  draw(false);
}

function resetGame() {
  scores = [0, 0];
  turn = 0;
  used = [];
  current = -1;
  picked = null;
  revealed = false;
  isAnimatingCard = false;
  document.getElementById('questionPanel').style.display = 'none';
  draw(true);
}

draw(true);