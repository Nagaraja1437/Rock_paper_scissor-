const $ = (id) => document.getElementById(id);

function renderChoices(moves, onPick) {
  $('choices').replaceChildren(...moves.map((move) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `${move.icon}<small>${move.name}</small>`;
    button.addEventListener('click', () => onPick(move));
    return button;
  }));
}

function setBusy(busy) {
  document.querySelectorAll('#choices button').forEach((b) => { b.disabled = busy; });
}

function renderHands(player, computer) {
  $('player-hand').textContent = player;
  $('computer-hand').textContent = computer;
}

function shakeHands(on) {
  document.querySelectorAll('.hand').forEach((h) => h.classList.toggle('shake', on));
}

function renderScore(score) {
  $('player-score').textContent = score.player;
  $('computer-score').textContent = score.computer;
}

function renderMessage(text, type = '') {
  $('message').textContent = text;
  $('message').className = type;
}

function renderRecord({ wins, losses, draws, history }) {
  $('stats').textContent = `Rounds won: ${wins}, lost: ${losses}, drawn: ${draws}`;
  $('history').replaceChildren(...history.map((line) => {
    const item = document.createElement('li');
    item.textContent = line;
    return item;
  }));
}
