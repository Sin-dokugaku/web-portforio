// 学習課題：HTML/CSS/JavaScriptで動くポートフォリオ
'use strict';

const themeButton = document.querySelector('#theme-toggle');
const form = document.querySelector('#diagnosis-form');
const result = document.querySelector('#diagnosis-result');
const resultHeading = document.querySelector('#result-heading');
const resultDescription = document.querySelector('#result-description');
const retryButton = document.querySelector('#retry-button');
const year = document.querySelector('#year');

year.textContent = String(new Date().getFullYear());

// デザイン変更はCSSの色変数を切り替えるだけで実現
function setTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
  themeButton.querySelector('span').textContent = isDark ? '☀' : '☾';
}

themeButton.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark'));
});

// 3つの選択肢に合わせて文章を返す。文字列をHTMLとして挿入しないため安全。
const messages = {
  challenge: {
    title: '挑戦する力',
    description: '新しいことに一歩踏み出せるところが、あなたのいいところ。失敗も次の学びに変えられる、その行動力を大切にしてください。'
  },
  steady: {
    title: '積み重ねる力',
    description: '目の前のことに丁寧に取り組めるところが、あなたのいいところ。毎日の小さな努力は、いつか大きな自信につながります。'
  },
  support: {
    title: '周りを支える力',
    description: '周囲の気持ちや状況に目を向けられるところが、あなたのいいところ。相手を思いやる姿勢が、チームを前に進めます。'
  }
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const choice = form.elements.strength.value;
  const nickname = String(form.elements.nickname.value).trim();
  const diagnosis = messages[choice];
  if (!diagnosis) return;
  resultHeading.textContent = (nickname ? `${nickname}さんの強みは「${diagnosis.title}」` : `あなたの強みは「${diagnosis.title}」`);
  resultDescription.textContent = diagnosis.description;
  form.hidden = true;
  result.hidden = false;
  retryButton.focus();
});

retryButton.addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  form.querySelector('input[type=text]').focus();
});
