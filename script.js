// script.js

const logo = document.getElementById('logo');
const terminal = document.getElementById('terminal');
const hum = document.getElementById('hum');

let humStarted = false;

logo.addEventListener('click', async () => {
  if (!humStarted) {
    hum.volume = 0.4;
    hum.play().catch(() => {});
    humStarted = true;
  }

    // show red flash before shutdown
    logo.classList.add('shutdown-flash');
    await new Promise(resolve => setTimeout(resolve, 400));
    logo.classList.remove('shutdown-flash');

    // continue shutdown sequence
    logo.style.pointerEvents = 'none';
    hum.volume = 0;

  logo.style.pointerEvents = 'none';
  hum.volume = 0;

  const lines = [
    'disconnecting humanity...\n',
    'terminating signal...\n',
    'closing ports...\n',
    'power down initiated.\n',
  ];

  terminal.classList.remove('hidden');
  terminal.style.opacity = 1;

  for (let i = 0; i < lines.length; i++) {
    await typeLine(lines[i]);
  }

  document.body.classList.add('fade-out');

  setTimeout(() => {
    document.body.innerHTML = '<div class="final-text">We had a good run.</div>';
  }, 4000);
});

function typeLine(line) {
  return new Promise((resolve) => {
    let i = 0;
    const interval = setInterval(() => {
      terminal.textContent += line[i];
      i++;
      if (i >= line.length) {
        clearInterval(interval);
        setTimeout(resolve, 400);
      }
    }, 60);
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'r') {
    location.reload();
  }
});
