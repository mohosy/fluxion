const ui = document.getElementById('ui');
const out = document.getElementById('out');

ui.innerHTML =
  '<input id="flow" type="range" min="20" max="300" value="120" />' +
  '<input id="decay" type="range" min="1" max="40" value="12" />' +
  '<button id="tick">Tick</button>' +
  '<button id="burst">Burst</button>' +
  '<div class="meter"><div id="fill" class="fill"></div></div>';

const fill = document.getElementById('fill');
let value = 0;
let history = [];

function step(extra = 0) {
  const flow = Number(document.getElementById('flow').value);
  const decay = Number(document.getElementById('decay').value) / 100;
  value = value * (1 - decay) + flow / 3 + extra;
  value = Math.max(0, Math.min(1000, value));

  history.push(value);
  if (history.length > 24) history.shift();

  const pct = Math.min(100, (value / 1000) * 100);
  fill.style.width = `${pct}%`;

  const avg = history.reduce((a, b) => a + b, 0) / history.length;
  const peak = Math.max(...history);
  out.textContent = [
    'Fluxion stream meter',
    `Current load: ${value.toFixed(1)}`,
    `Rolling avg (24): ${avg.toFixed(1)}`,
    `Rolling peak (24): ${peak.toFixed(1)}`,
  ].join('\n');
}

ui.addEventListener('click', (e) => {
  if (e.target.id === 'tick') step();
  if (e.target.id === 'burst') step(220);
});

ui.addEventListener('input', () => step());

setInterval(() => step(), 900);
step();
