const cards = document.querySelector('#cards');
const gameDialog = document.querySelector('#game-dialog');
const gameContent = document.querySelector('#game-content');
const progressDialog = document.querySelector('#progress-dialog');
const progressCount = document.querySelector('#progress-count');
const storageKey = 'repaso-en-casa:estrellas';
const roundHistory = new Map();
const unsavedPractice = new Map();
const questionsPerRound = 4;
let stopSpeech;

let earned = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    earned = actividades.filter(activity => saved.includes(activity.id)).map(activity => activity.id);
  }
} catch {
  // El juego también funciona si el navegador bloquea el almacenamiento.
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function practiceKey(activity, level, question) {
  return `repaso-en-casa:ejercicio:${activity.id}:${level.titulo}:${question.texto}`;
}

function readPractice(key) {
  if (unsavedPractice.has(key)) return unsavedPractice.get(key);
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Number.isSafeInteger(saved?.mistakes) && saved.mistakes >= 0) return saved;
  } catch {
    // Los datos de otros ejercicios siguen disponibles.
  }
}

function recordPractice(key, incorrect) {
  const previous = readPractice(key);
  const result = {
    mistakes: (previous?.mistakes ?? 0) + Number(incorrect),
    review: incorrect,
  };
  try {
    localStorage.setItem(key, JSON.stringify(result));
    unsavedPractice.delete(key);
  } catch {
    unsavedPractice.set(key, result);
  }
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

function startRound(activity, level, reviewQuestions = null) {
  const key = `repaso-en-casa:ronda:${activity.id}:${level.titulo}`;
  let previous = roundHistory.get(key);
  try {
    previous = JSON.parse(localStorage.getItem(key)) ?? previous;
  } catch {
    // El historial en memoria también permite variar las rondas.
  }

  const lastQuestions = new Set(Array.isArray(previous?.preguntas) ? previous.preguntas : []);
  const shuffled = shuffle(reviewQuestions ?? level.preguntas);
  const selected = reviewQuestions ? shuffled : shuffled.filter(question => !lastQuestions.has(question.texto))
    .concat(shuffled.filter(question => lastQuestions.has(question.texto)))
    .slice(0, questionsPerRound);
  const orders = { ...previous?.opciones };
  const round = selected.map(question => {
    const original = question.opciones.map((_, index) => index);
    const order = shuffle(original);
    if (JSON.stringify(order) === JSON.stringify(orders[question.texto] ?? original)) {
      order.push(order.shift());
    }
    orders[question.texto] = order;
    return {
      ...question,
      opciones: order.map(index => question.opciones[index]),
      correcta: order.indexOf(question.correcta),
    };
  });

  const history = {
    preguntas: reviewQuestions ? [...lastQuestions] : selected.map(question => question.texto),
    opciones: orders,
  };
  roundHistory.set(key, history);
  try {
    localStorage.setItem(key, JSON.stringify(history));
  } catch {
    // La ronda actual y las siguientes funcionan sin guardar en disco.
  }
  showQuestion({ activity, level, round, reviewing: Boolean(reviewQuestions) }, 0);
}

function showLevels(activity) {
  const heading = element('h2', activity.titulo);
  heading.id = 'game-title';
  const prompt = element('p', 'Elige un nivel.', 'question');
  prompt.tabIndex = -1;
  const choices = element('div', '', 'answers');

  for (const level of activity.niveles) {
    const button = element('button', '', 'answer level-choice');
    button.type = 'button';
    button.append(
      element('strong', level.titulo),
      element('span', level.descripcion, 'level-description')
    );
    button.addEventListener('click', () => startRound(activity, level));
    choices.append(button);
  }

  gameContent.replaceChildren(heading, prompt, choices);
  gameDialog.showModal();
  prompt.focus();
}

function audioControl(text, buttonLabel, disclosure) {
  const control = element('div', '', 'question-audio');
  const button = element('button', '', 'listen-button');
  button.type = 'button';
  const icon = element('span', '🔊');
  icon.setAttribute('aria-hidden', 'true');
  const label = element('span', buttonLabel);
  button.append(icon, label);
  const status = element('p', '', 'audio-status');
  status.setAttribute('role', 'status');
  control.append(button, status);
  let playing = false;

  disclosure?.addEventListener('toggle', () => {
    if (!disclosure.open && playing) stopSpeech?.();
  });

  button.addEventListener('click', () => {
    const wasPlaying = playing;
    stopSpeech?.();
    if (wasPlaying) return;

    const speech = window.speechSynthesis;
    if (!speech || typeof SpeechSynthesisUtterance !== 'function') {
      status.textContent = 'Este navegador no permite leer en voz alta.';
      return;
    }

    const voices = speech.getVoices().filter(voice => /^es(?:-|$)/i.test(voice.lang));
    const googleVoices = voices.filter(voice => /^Google\b/i.test(voice.name));
    const googleVoice = googleVoices.find(voice => voice.lang.toLowerCase() === 'es-es') ?? googleVoices[0];
    const previousVoice = voices.find(voice => voice.localService) ?? voices[0];
    const alternatives = voices.filter(voice => voice !== previousVoice);
    const voice = googleVoice
      ?? alternatives.find(voice => voice.localService && voice.lang === previousVoice.lang)
      ?? alternatives.find(voice => voice.localService)
      ?? alternatives[0]
      ?? previousVoice;
    const utterance = new SpeechSynthesisUtterance(text
      .replaceAll('+', ' más ')
      .replaceAll('−', ' menos ')
      .replaceAll('=', ' igual a ')
      .replaceAll(/_+/g, ', espacio en blanco'));
    utterance.lang = voice?.lang ?? 'es-ES';
    utterance.rate = 0.78;
    if (voice) utterance.voice = voice;

    function finish() {
      if (stopSpeech !== stop) return;
      stopSpeech = undefined;
      playing = false;
      label.textContent = buttonLabel;
    }

    function stop() {
      finish();
      speech.cancel();
    }

    function fail() {
      if (stopSpeech !== stop) return;
      stop();
      status.textContent = 'No se pudo reproducir el audio. Comprueba que el dispositivo tenga una voz en español.';
    }

    status.textContent = '';
    label.textContent = 'Detener audio';
    playing = true;
    stopSpeech = stop;
    utterance.onend = finish;
    utterance.onerror = fail;
    try {
      speech.speak(utterance);
    } catch {
      fail();
    }
  });

  return control;
}

function showQuestion(session, index) {
  const { activity, level, round, reviewing } = session;
  const question = round[index];
  const heading = element('h2', activity.titulo);
  heading.id = 'game-title';
  const prompt = element('p', question.texto, 'question');
  prompt.tabIndex = -1;
  const support = element('div', '', 'question-support');
  const hint = element('details', '', 'question-hint');
  hint.append(element('summary', 'Pista'), element('p', question.pista));
  const drawingVisible = level === activity.niveles[0];

  if (question.dibujo) {
    const drawing = element('p', question.dibujo, 'question-drawing');
    drawing.setAttribute('role', 'img');
    drawing.setAttribute('aria-label', question.alternativa);
    if (drawingVisible) support.append(drawing);
    else hint.append(drawing);
  }
  hint.append(audioControl(question.pista, 'Escuchar pista', hint));
  support.append(hint);

  const answers = element('div', '', 'answers');
  const feedback = element('p', '', 'feedback');
  feedback.setAttribute('role', 'status');
  const last = index === round.length - 1;
  let nextLabel = 'Siguiente';
  if (last) nextLabel = reviewing ? 'Terminar repaso' : 'Ver mi estrella';
  const next = element('button', nextLabel, 'primary-button');
  next.type = 'button';
  next.hidden = true;
  const key = practiceKey(activity, level, question);
  let answered = false;
  let hadMistake = false;

  question.opciones.forEach((choice, option) => {
    const button = element('button', choice, 'answer');
    button.type = 'button';
    button.addEventListener('click', () => {
      if (answered || button.dataset.state === 'incorrect') return;
      if (option !== question.correcta) {
        hadMistake = true;
        recordPractice(key, true);
        button.dataset.state = 'incorrect';
        feedback.textContent = 'Prueba con otra respuesta.';
        return;
      }

      answered = true;
      if (!hadMistake) recordPractice(key, false);
      button.dataset.state = 'correct';
      for (const answer of answers.children) {
        answer.setAttribute('aria-disabled', 'true');
        answer.tabIndex = -1;
      }
      feedback.textContent = '¡Correcto!';
      next.hidden = false;
      next.focus();
    });
    answers.append(button);
  });

  next.addEventListener('click', () => {
    stopSpeech?.();
    if (!last) showQuestion(session, index + 1);
    else if (reviewing) showReviewResult(session);
    else showResult(activity);
  });

  gameContent.replaceChildren(
    element('p', `${reviewing ? 'Repaso · ' : ''}${level.titulo} · Pregunta ${index + 1} de ${round.length}`, 'step'),
    heading, prompt, audioControl(question.texto, 'Escuchar'), support, answers, feedback, next
  );
  if (!gameDialog.open) gameDialog.showModal();
  prompt.focus();
}

function showReviewResult({ activity, level, round }) {
  const pending = round.filter(question => readPractice(practiceKey(activity, level, question))?.review).length;
  const heading = element('h2', '¡Repaso terminado!');
  heading.id = 'game-title';
  const message = element('p', pending
    ? `De esta ronda, ${pending} ${pending === 1 ? 'pregunta sigue pendiente' : 'preguntas siguen pendientes'}.`
    : 'Has superado todas las preguntas de este repaso.');
  const done = element('button', 'Volver a Mi progreso', 'primary-button');
  done.type = 'button';
  done.addEventListener('click', () => gameDialog.close());
  gameContent.replaceChildren(heading, message, done);
  done.focus();
}

function showResult(activity) {
  const firstTime = !earned.includes(activity.id);
  if (firstTime) {
    earned.push(activity.id);
    progressCount.textContent = earned.length;
    try {
      localStorage.setItem(storageKey, JSON.stringify(earned));
    } catch {
      // La estrella sigue visible mientras esta página permanezca abierta.
    }
  }

  const star = element('p', '★', 'result-star');
  star.setAttribute('aria-hidden', 'true');
  const heading = element('h2', '¡Actividad completada!');
  heading.id = 'game-title';
  const message = element('p', firstTime
    ? `Ganaste una estrella en ${activity.titulo}.`
    : `Ya tienes tu estrella en ${activity.titulo}. ¡Buen repaso!`);
  const done = element('button', 'Volver a las actividades', 'primary-button');
  done.type = 'button';
  done.addEventListener('click', () => gameDialog.close());
  gameContent.replaceChildren(star, heading, message, done);
  done.focus();
}

for (const activity of actividades) {
  const card = element('button', '', 'card');
  card.type = 'button';
  card.dataset.activity = activity.id;
  const icon = element('span', activity.icono, 'card-icon');
  icon.setAttribute('aria-hidden', 'true');
  const action = element('span', '', 'card-action');
  action.append(
    element('span', `${activity.niveles.length} niveles`, 'question-count'),
    element('span', 'Jugar →')
  );
  card.append(icon, element('span', activity.titulo, 'card-name'),
    element('span', activity.descripcion, 'card-description'), action);
  card.addEventListener('click', () => showLevels(activity));
  cards.append(card);
}

function showProgress(openLevel = null) {
  document.querySelector('#progress-summary').textContent =
    `Has conseguido ${earned.length} de ${actividades.length} estrellas.`;
  const groups = document.querySelector('#progress-groups');
  let focusTarget;
  groups.replaceChildren(...actividades.map(activity => {
    const group = element('section', '', 'progress-group');
    const heading = element('h3', activity.titulo);
    heading.append(
      element('span', earned.includes(activity.id) ? '★ Estrella ganada' : 'Estrella pendiente', 'progress-star')
    );
    group.append(heading);

    for (const level of activity.niveles) {
      const practiced = level.preguntas.map(question => ({
        text: question.texto,
        result: readPractice(practiceKey(activity, level, question)),
      })).filter(question => question.result);
      const toReview = practiced.filter(question => question.result.review).length;
      const details = element('details', '', 'progress-level');
      const summary = element('summary', level.titulo);
      summary.append(element('span',
        `${practiced.length} de ${level.preguntas.length} practicados · ${toReview} para repasar`,
        'progress-meta'
      ));
      details.append(summary);
      if (level === openLevel) {
        details.open = true;
        focusTarget = summary;
      }

      if (toReview) {
        const button = element('button', 'Practicar pendientes', 'primary-button progress-review');
        button.type = 'button';
        button.addEventListener('click', () => {
          const pending = level.preguntas.filter(question => readPractice(practiceKey(activity, level, question))?.review);
          if (pending.length) {
            progressDialog.close();
            gameDialog.addEventListener('close', () => showProgress(level), { once: true });
            startRound(activity, level, pending);
          } else {
            showProgress(level);
          }
        });
        details.append(button);
      }

      const difficult = practiced.filter(question => question.result.mistakes > 0)
        .sort((left, right) => Number(right.result.review) - Number(left.result.review)
          || right.result.mistakes - left.result.mistakes);
      if (difficult.length) {
        const questions = element('ul', '', 'progress-questions');
        for (const { text, result } of difficult) {
          const item = element('li', text);
          const errors = `${result.mistakes} ${result.mistakes === 1 ? 'error' : 'errores'}`;
          item.append(element('span',
            `${result.review ? 'Para repasar' : 'Superada'} · ${errors}`, 'progress-meta'
          ));
          questions.append(item);
        }
        details.append(questions);
      } else {
        details.append(element('p',
          practiced.length ? 'Sin errores en los ejercicios practicados.' : 'Todavía no hay respuestas registradas.',
          'progress-empty'
        ));
      }
      group.append(details);
    }

    return group;
  }));
  if (!progressDialog.open) progressDialog.showModal();
  focusTarget?.focus();
}

progressCount.textContent = earned.length;
window.speechSynthesis?.getVoices();
gameDialog.addEventListener('close', () => stopSpeech?.());
document.querySelector('#open-progress').addEventListener('click', () => showProgress());
