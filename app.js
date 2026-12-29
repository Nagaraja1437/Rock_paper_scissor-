
const TARGET = 3;
const moves = [
  { name: 'Rock', icon: '✊', beats: 'Scissors' },
  { name: 'Paper', icon: '✋', beats: 'Rock' },
  { name: 'Scissors', icon: '✌️', beats: 'Paper' }
];
let score = { player: 0, computer: 0 };
let record = loadRecord();
let soundOn = true;
let busy = false;
let audio;

function beep(frequency) {
  if (!soundOn) return;
  audio ??= new AudioContext();
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.frequency.value = frequency;
  volume.gain.value = 0.1;
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.15);
}

const isOver = () => score.player === TARGET || score.computer === TARGET;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getResult(player, computer) {
  if (player.name === computer.name) return 'draw';
  return player.beats === computer.name ? 'win' : 'lose';
}

async function play(player) {
  if (busy || isOver()) return;
  busy = true;
  setBusy(true);
  renderHands('✊', '✊');
  renderMessage('Rock, paper, scissors...');
  shakeHands(true);
  await wait(900);
  shakeHands(false);

  const computer = moves[Math.floor(Math.random() * moves.length)];
  const result = getResult(player, computer);
  renderHands(player.icon, computer.icon);

  if (result === 'win') { score.player++; record.wins++; beep(880); }
  else if (result === 'lose') { score.computer++; record.losses++; beep(220); }
  else { record.draws++; beep(440); }

  const text = { win: 'You win the round.', lose: 'Computer wins the round.', draw: 'Draw.' }[result];
  record.history = [`${player.name} vs ${computer.name}: ${result}`, ...record.history].slice(0, 5);
  saveRecord(record);
  renderScore(score);
  renderRecord(record);

  const final = score.player === TARGET ? 'You won the match!' : 'The computer won the match.';
  renderMessage(isOver() ? `${final} Start a new match.` : text, result);
  busy = false;
  setBusy(isOver());
}

function newMatch() {
  if (busy) return;
  score = { player: 0, computer: 0 };
  renderScore(score);
  renderHands('✊', '✊');
  renderMessage(`First to ${TARGET} wins. Pick your move.`);
  setBusy(false);
}

function init() {
  renderRecord(record);
  document.getElementById('new-match').addEventListener('click', newMatch);
  document.getElementById('clear').addEventListener('click', () => {
    record = clearRecord();
    renderRecord(record);
  });
  document.getElementById('sound').addEventListener('click', (event) => {
    soundOn = !soundOn;
    event.target.textContent = `Sound: ${soundOn ? 'on' : 'off'}`;
  });
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey) return;
    const move = moves.find((m) => m.name[0].toLowerCase() === event.key.toLowerCase());
    if (move) play(move);
  });

  renderChoices(moves, play);
}

init();
