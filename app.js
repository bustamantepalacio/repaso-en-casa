const cards = document.querySelector('#cards');
const gameDialog = document.querySelector('#game-dialog');
const gameContent = document.querySelector('#game-content');
const progressDialog = document.querySelector('#progress-dialog');
const progressCount = document.querySelector('#progress-count');
const storageKey = 'repaso-en-casa:estrellas';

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

function showQuestion(activity, index) {
  const question = activity.preguntas[index];
  const heading = element('h2', activity.titulo);
  heading.id = 'game-title';
  const prompt = element('p', question.texto, 'question');
  prompt.tabIndex = -1;
  const answers = element('div', '', 'answers');
  const feedback = element('p', '', 'feedback');
  feedback.setAttribute('role', 'status');
  const last = index === activity.preguntas.length - 1;
  const next = element('button', last ? 'Ver mi estrella' : 'Siguiente', 'primary-button');
  next.type = 'button';
  next.hidden = true;
  let answered = false;

  question.opciones.forEach((choice, option) => {
    const button = element('button', choice, 'answer');
    button.type = 'button';
    button.addEventListener('click', () => {
      if (answered) return;
      if (option !== question.correcta) {
        button.dataset.state = 'incorrect';
        feedback.textContent = 'Prueba con otra respuesta.';
        return;
      }

      answered = true;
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
    if (last) showResult(activity);
    else showQuestion(activity, index + 1);
  });

  gameContent.replaceChildren(
    element('p', `Pregunta ${index + 1} de ${activity.preguntas.length}`, 'step'),
    heading, prompt, answers, feedback, next
  );
  if (!gameDialog.open) gameDialog.showModal();
  prompt.focus();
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
    element('span', `${activity.preguntas.length} retos`, 'question-count'),
    element('span', 'Jugar →')
  );
  card.append(icon, element('span', activity.titulo, 'card-name'),
    element('span', activity.descripcion, 'card-description'), action);
  card.addEventListener('click', () => showQuestion(activity, 0));
  cards.append(card);
}

progressCount.textContent = earned.length;
document.querySelector('#open-progress').addEventListener('click', () => {
  document.querySelector('#progress-summary').textContent =
    `Has conseguido ${earned.length} de ${actividades.length} estrellas.`;
  const list = document.querySelector('#progress-list');
  list.replaceChildren(...actividades.map(activity => {
    const item = element('li', '');
    item.append(
      element('span', activity.titulo),
      element('span', earned.includes(activity.id) ? 'Completada' : 'Por jugar')
    );
    return item;
  }));
  progressDialog.showModal();
});
