// Base names & patterns
const bases = ["abrish", "abrishrajpoot", "abrish rajpoot", "zarlish", "usman", "rajpoot"];
const extras = ["123","1234","12345","123456","1122","0000","786","2005","2006","2007","love","baby","queen","king","pakistan","allah","!","@","#","$","abrish123","zarlish123","usman123","!@#","abrish_","zarlish_","_123"];

function generatePasswords(count = 1500) {
  const passwords = new Set();

  // Systematic combinations
  for (let base of bases) {
    passwords.add(base);
    for (let ex of extras) {
      passwords.add(base + ex);
      passwords.add(base + " " + ex);
      passwords.add(ex + base);
      passwords.add(base.toUpperCase() + ex);
    }
    // Swap abrish <-> zarlish
    if (base.includes("abrish")) {
      let swapped = base.replace(/abrish/gi, "zarlish");
      passwords.add(swapped);
      for (let ex of extras) {
        passwords.add(swapped + ex);
      }
    }
  }

  // Fill random extras
  while (passwords.size < count) {
    const randBase = bases[Math.floor(Math.random() * bases.length)];
    const randNum = Math.random() < 0.6 
      ? Math.floor(Math.random() * 999999) 
      : Math.floor(Math.random() * 9999);
    passwords.add(randBase + randNum);
  }

  return Array.from(passwords).slice(0, count);
}

const passwords = generatePasswords(1500);
console.log(`Generated ${passwords.length} fake passwords`);

const startBtn = document.getElementById('startBtn');
const statusEl = document.getElementById('status');
const loader = document.getElementById('loader');
const log = document.getElementById('log');
const targetInput = document.getElementById('target');

startBtn.addEventListener('click', () => {
  const target = targetInput.value.trim();
  if (!target) {
    alert("BHAI USERNAME TO DAAL DE 😂");
    return;
  }

  startBtn.disabled = true;
  startBtn.textContent = "HACKING...";
  statusEl.textContent = `TARGET LOCKED: ${target} • BRUTEFORCING...`;
  loader.style.display = 'block';
  log.style.display = 'block';
  log.innerHTML = '<div class="line success">[+] CONNECTION ESTABLISHED</div>';

  let i = 0;
  const speed = 60; // ms per attempt

  const interval = setInterval(() => {
    if (i >= passwords.length) {
      clearInterval(interval);
      finish("Password not cracked • Target is too strong (or this is fake lol)");
      return;
    }

    const pass = passwords[i];
    const chance = Math.random();

    let line = `<div class="line ${chance < 0.98 ? 'fail' : 'success'}">
      [${String(i+1).padStart(4,'0')}/${passwords.length}] TRYING → ${pass}
      ${chance < 0.005 ? ' → ACCESS GRANTED!' : ''}
    </div>`;

    log.innerHTML += line;
    log.scrollTop = log.scrollHeight;

    // Random fake success
    if (chance < 0.005) {
      clearInterval(interval);
      finish(`PASSWORD CRACKED: ${pass} 🔥🔥 (abrish@@@)`);
      return;
    }

    i++;
    if (i % 50 === 0) {
      statusEl.textContent = `Tried ${i} passwords • ${Math.round((i/passwords.length)*100)}%`;
    }
  }, speed);

  function finish(msg) {
    loader.style.display = 'none';
    statusEl.innerHTML = `<span style="color:#f00;font-size:1.6rem">${msg}</span><br><br>THIS WAS A PRANK SIMULATOR`;
    startBtn.disabled = false;
    startBtn.textContent = "RESTART HACK";
  }
});
