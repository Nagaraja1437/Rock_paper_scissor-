const KEY = 'rps-record';
const empty = () => ({ wins: 0, losses: 0, draws: 0, history: [] });

function loadRecord() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? empty();
  } catch {
    return empty();
  }
}

function saveRecord(record) {
  localStorage.setItem(KEY, JSON.stringify(record));
}

function clearRecord() {
  localStorage.removeItem(KEY);
  return empty();
}
