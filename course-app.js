(() => {
  const STORE = 'lille-danish-v1';
  const FLAG = 'courseDeckV2';
  const words = window.courseVocab || [];
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORE) || 'null') || {words:[],docs:[],streak:0,lastDay:''};
    } catch (_) {
      return {words:[],docs:[],streak:0,lastDay:''};
    }
  }

  function seedDeck() {
    const state = readState();
    if (state[FLAG]) return false;
    state.words = Array.isArray(state.words) ? state.words : [];
    const known = new Set(state.words.map(word => word.id));
    const now = Date.now();
    words.forEach((word, index) => {
      const id = 'course-v2-' + index;
      if (known.has(id)) return;
      state.words.push({id:id,da:word.da,de:word.de,example:'',note:'',source:'Themenwortschatz',
        collection:word.collection,created:now,correct:0,wrong:0,due:0,last:0});
    });
    state[FLAG] = true;
    localStorage.setItem(STORE, JSON.stringify(state));
    location.reload();
    return true;
  }

  function categories() {
    const data = readState().words || [];
    return [...new Set(data.filter(word => word.source === 'Themenwortschatz')
      .map(word => word.collection).filter(Boolean))]
      .map(name => ({name:name,count:data.filter(word => word.source === 'Themenwortschatz' && word.collection === name).length}));
  }

  function mountCards() {
    const home = document.querySelector('#view-home');
    const anchor = home && home.querySelector('.quick-grid');
    if (!home || !anchor || home.querySelector('#course-themes')) return;
    const cards = categories().map(item =>
      '<button class="theme-card" data-course-category="' + esc(item.name) + '">' +
      '<span class="theme-mark">✳</span><strong>' + esc(item.name) + '</strong>' +
      '<small>' + item.count + ' Wörter · gemischte Runde</small></button>').join('');
    const section = document.createElement('section');
    section.id = 'course-themes';
    section.className = 'course-themes';
    section.innerHTML = '<div class="section-row"><div><h2>Übe nach Thema</h2>' +
      '<p>Eine kurze Runde mit Auswahlfragen und eigenen Antworten.</p></div>' +
      '<span class="course-total">' + words.length + ' Wörter</span></div>' +
      '<div class="theme-grid">' + cards + '</div>';
    anchor.insertAdjacentElement('afterend', section);
  }

  function normalise(value) {
    return String(value || '').toLowerCase().trim().normalize('NFD')
      .replace(/[\u0300-\u036f]/g,'').replace(/\s*\([^)]*\)/g,'')
      .replace(/^(der|die|das|ein|eine|en|et)\s+/,'')
      .replace(/[.,!?;:]/g,'').replace(/\s+/g,' ');
  }

  function isCorrect(answer, target) {
    const answers = String(target || '').split(/[;,/]/).map(normalise).filter(Boolean);
    return answers.includes(normalise(answer));
  }

  function shuffle(list) { return [...list].sort(() => Math.random() - 0.5); }

  function saveAnswer(word, correct) {
    const state = readState();
    const target = state.words.find(item => item.id === word.id);
    if (!target) return;
    const now = Date.now();
    if (correct) {
      target.correct = (target.correct || 0) + 1;
      target.due = now + Math.min(7, Math.max(1, target.correct)) * 86400000;
    } else {
      target.wrong = (target.wrong || 0) + 1;
      target.due = now + 60000;
    }
    target.last = now;
    const today = new Date().toISOString().slice(0,10);
    if (state.lastDay !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
      state.streak = state.lastDay === yesterday ? (state.streak || 0) + 1 : 1;
      state.lastDay = today;
    }
    localStorage.setItem(STORE, JSON.stringify(state));
  }

  function startRound(category) {
    const state = readState();
    const deck = shuffle((state.words || []).filter(word =>
      word.source === 'Themenwortschatz' && word.collection === category));
    if (!deck.length) return;
    const round = deck.slice(0, Math.min(10, deck.length));
    const root = document.querySelector('#view-study');
    document.querySelectorAll('.view').forEach(element => element.classList.remove('active-view'));
    root.classList.add('active-view');
    document.querySelectorAll('.nav-item').forEach(element => element.classList.remove('active'));
    let index = 0, correctCount = 0, answered = false, picked = '', question = null;

    function finish() {
      root.innerHTML = '<div class="study-wrap"><div class="page-head"><div>' +
        '<div class="eyebrow">' + esc(category.toUpperCase()) + '</div><h1>Rigtig godt!</h1>' +
        '<p>Du hast ' + correctCount + ' von ' + round.length + ' Aufgaben richtig gelöst.</p>' +
        '</div></div><div class="study-card finish-card"><div class="finish-icon">✳</div>' +
        '<h2>Dein Übungsmix ist geschafft.</h2><p>Schwierige Wörter sind für die Wiederholung vorgemerkt.</p>' +
        '<div class="study-controls"><button class="button-primary" id="course-again">Noch eine Runde</button>' +
        '<button class="button-quiet" id="course-home">Zur Übersicht</button></div></div></div>';
      root.querySelector('#course-again').onclick = () => startRound(category);
      root.querySelector('#course-home').onclick = () => location.reload();
    }

    function render() {
      if (index >= round.length) return finish();
      const word = round[index];
      const isChoice = index % 2 === 0;
      const reverse = Math.floor(index / 2) % 2 === 1;
      const prompt = reverse ? word.de : word.da;
      const target = reverse ? word.da : word.de;
      let options = [];
      if (isChoice) {
        const distractors = shuffle(deck.filter(item => item.id !== word.id)
          .map(item => reverse ? item.da : item.de)
          .filter(value => normalise(value) !== normalise(target)));
        options = shuffle([...new Set([target,...distractors])].slice(0,4));
      }
      question = {word:word,isChoice:isChoice,reverse:reverse,target:target};
      answered = false;
      picked = '';
      const optionHtml = options.map(value =>
        '<button class="choice-btn" data-course-choice="' + esc(value) + '">' + esc(value) + '</button>').join('');
      root.innerHTML = '<div class="study-wrap"><div class="study-top">' +
        '<button class="text-link" id="course-exit">← Beenden</button><span>FRAGE ' +
        (index + 1) + ' VON ' + round.length + '</span><span>' + esc(category) +
        '</span></div><div class="study-track"><div class="progress-fill" style="width:' +
        (index / round.length * 100) + '%"></div></div><div class="study-card">' +
        '<div class="study-mode">' + (isChoice ? 'Multiple Choice' : 'Selbst antworten') +
        ' · ' + (reverse ? 'Deutsch → Dänisch' : 'Dänisch → Deutsch') +
        '</div><div class="study-prompt">' + esc(prompt) + '</div><p class="study-hint">' +
        (reverse ? 'Wie heißt das auf Dänisch?' : 'Was bedeutet dieses Wort?') + '</p>' +
        (isChoice ? '<div class="choice-list">' + optionHtml + '</div>' :
          '<input id="course-answer" class="field answer-input" autocomplete="off" placeholder="Deine Antwort …">') +
        '<div id="course-feedback" class="feedback" aria-live="polite"></div></div>' +
        '<div class="study-controls"><button id="course-check" class="button-primary">Antwort prüfen</button>' +
        '<button id="course-next" class="button-quiet" hidden>Weiter →</button></div></div>';
      root.querySelector('#course-exit').onclick = () => location.reload();
      root.querySelectorAll('[data-course-choice]').forEach(button => button.onclick = () => {
        if (answered) return;
        picked = button.dataset.courseChoice;
        root.querySelectorAll('[data-course-choice]').forEach(option =>
          option.classList.toggle('picked', option === button));
      });
      const input = root.querySelector('#course-answer');
      if (input) input.onkeydown = event => { if (event.key === 'Enter') check(); };
      root.querySelector('#course-check').onclick = check;
      root.querySelector('#course-next').onclick = () => { index++; render(); };
    }

    function check() {
      if (answered) return;
      const answer = question.isChoice ? picked : root.querySelector('#course-answer').value.trim();
      if (!answer) return;
      const correct = isCorrect(answer, question.target);
      answered = true;
      if (correct) correctCount++;
      saveAnswer(question.word, correct);
      const feedback = root.querySelector('#course-feedback');
      feedback.textContent = correct ? 'Richtig! Flot klaret. ✨' : 'Fast! Gesucht war: ' + question.target;
      feedback.className = 'feedback ' + (correct ? 'good' : 'bad');
      if (question.isChoice) root.querySelectorAll('[data-course-choice]').forEach(button => {
        if (isCorrect(button.dataset.courseChoice, question.target)) button.style.borderColor = '#55a279';
        else if (normalise(button.dataset.courseChoice) === normalise(answer)) button.style.borderColor = '#d98272';
      });
      root.querySelector('#course-check').hidden = true;
      root.querySelector('#course-next').hidden = false;
    }

    render();
  }

  let tries = 0;
  const timer = setInterval(() => {
    tries++;
    mountCards();
    if (document.querySelector('#course-themes') || tries > 40) clearInterval(timer);
  }, 100);

  document.addEventListener('click', event => {
    const categoryButton = event.target.closest('[data-course-category]');
    if (categoryButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      startRound(categoryButton.dataset.courseCategory);
      return;
    }
    const studyButton = event.target.closest('#study-selection');
    const filter = document.querySelector('#source-filter');
    if (studyButton && filter && filter.value !== 'all' &&
        categories().some(item => item.name === filter.value)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      startRound(filter.value);
    }
    if (event.target.closest('.nav-item[data-view="home"]')) setTimeout(mountCards, 50);
  }, true);

  if (seedDeck()) return;
  setTimeout(mountCards, 0);
})();

