const PERIOD_SECONDS = 25 * 60;

const statsConfig = [
  { key: 'shotsOnTarget', label: 'Tiros a puerta' },
  { key: 'shotsOffTarget', label: 'Tiros fuera' },
  { key: 'foulsCommitted', label: 'Faltas cometidas' },
  { key: 'foulsReceived', label: 'Faltas recibidas' },
  { key: 'doublePenalty', label: 'Doble penalti' },
  { key: 'yellowCards', label: 'Tarjetas amarillas' },
  { key: 'redCards', label: 'Tarjetas rojas' },
  { key: 'saves', label: 'Paradas del portero' },
  { key: 'goalsFor', label: 'Goles a favor' },
  { key: 'goalsAgainst', label: 'Goles en contra' },
  { key: 'timeouts', label: 'Tiempos muertos' }
];

const state = {
  period: 1,
  remainingSeconds: PERIOD_SECONDS,
  running: false,
  players: [],
  stats: Object.fromEntries(statsConfig.map((item) => [item.key, 0]))
};

let intervalId = null;

const periodEl = document.getElementById('period');
const clockEl = document.getElementById('clock');
const startPauseBtn = document.getElementById('startPauseBtn');
const nextPeriodBtn = document.getElementById('nextPeriodBtn');
const resetMatchBtn = document.getElementById('resetMatchBtn');
const playerForm = document.getElementById('playerForm');
const playerNameInput = document.getElementById('playerName');
const playerTableBody = document.getElementById('playerTableBody');
const statsGrid = document.getElementById('statsGrid');
const statCardTemplate = document.getElementById('statCardTemplate');

function formatTime(totalSeconds) {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const sec = String(totalSeconds % 60).padStart(2, '0');
  return `${min}:${sec}`;
}

function renderClock() {
  periodEl.textContent = state.period === 1 ? '1ª Parte' : '2ª Parte';
  clockEl.textContent = formatTime(state.remainingSeconds);
}

function renderPlayers() {
  playerTableBody.innerHTML = '';

  state.players.forEach((player, index) => {
    const row = document.createElement('tr');

    const onCourtCell = document.createElement('td');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = player.onCourt;
    checkbox.addEventListener('change', () => {
      player.onCourt = checkbox.checked;
      enforceCourtLimit();
    });
    onCourtCell.appendChild(checkbox);

    const nameCell = document.createElement('td');
    nameCell.textContent = player.name;

    const timeCell = document.createElement('td');
    timeCell.textContent = `${(player.secondsPlayed / 60).toFixed(1)} min`;

    row.append(onCourtCell, nameCell, timeCell);
    playerTableBody.appendChild(row);
  });
}

function enforceCourtLimit() {
  const onCourtPlayers = state.players.filter((p) => p.onCourt);
  if (onCourtPlayers.length <= 5) {
    renderPlayers();
    return;
  }

  onCourtPlayers.slice(5).forEach((player) => {
    player.onCourt = false;
  });
  alert('Solo puede haber 5 jugadores en pista al mismo tiempo.');
  renderPlayers();
}

function tick() {
  if (!state.running || state.remainingSeconds <= 0) {
    return;
  }

  state.remainingSeconds -= 1;
  state.players.forEach((player) => {
    if (player.onCourt) {
      player.secondsPlayed += 1;
    }
  });

  renderClock();
  renderPlayers();

  if (state.remainingSeconds === 0) {
    state.running = false;
    clearInterval(intervalId);
    intervalId = null;
    startPauseBtn.textContent = 'Iniciar';
  }
}

function updateStartPauseBtn() {
  startPauseBtn.textContent = state.running ? 'Pausar' : 'Iniciar';
}

function renderStats() {
  statsGrid.innerHTML = '';
  statsConfig.forEach((item) => {
    const node = statCardTemplate.content.cloneNode(true);
    const card = node.querySelector('.stat-card');
    card.dataset.key = item.key;

    node.querySelector('h3').textContent = item.label;
    node.querySelector('.value').textContent = state.stats[item.key];

    node.querySelector('.plus').addEventListener('click', () => {
      state.stats[item.key] += 1;
      renderStats();
    });

    node.querySelector('.minus').addEventListener('click', () => {
      state.stats[item.key] = Math.max(0, state.stats[item.key] - 1);
      renderStats();
    });

    statsGrid.appendChild(node);
  });
}

startPauseBtn.addEventListener('click', () => {
  state.running = !state.running;
  updateStartPauseBtn();

  if (state.running && !intervalId) {
    intervalId = setInterval(tick, 1000);
  }

  if (!state.running && intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
});

nextPeriodBtn.addEventListener('click', () => {
  if (state.period === 2) {
    return;
  }

  state.period = 2;
  state.remainingSeconds = PERIOD_SECONDS;
  state.running = false;
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  updateStartPauseBtn();
  renderClock();
});

resetMatchBtn.addEventListener('click', () => {
  state.period = 1;
  state.remainingSeconds = PERIOD_SECONDS;
  state.running = false;
  state.players.forEach((player) => {
    player.secondsPlayed = 0;
    player.onCourt = false;
  });
  state.stats = Object.fromEntries(statsConfig.map((item) => [item.key, 0]));

  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }

  updateStartPauseBtn();
  renderClock();
  renderPlayers();
  renderStats();
});

playerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = playerNameInput.value.trim();
  if (!name) {
    return;
  }

  state.players.push({
    name,
    onCourt: state.players.filter((p) => p.onCourt).length < 5,
    secondsPlayed: 0
  });

  playerNameInput.value = '';
  renderPlayers();
});

renderClock();
updateStartPauseBtn();
renderPlayers();
renderStats();
