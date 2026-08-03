(() => {
  const screen = document.getElementById("boot-screen");
  const fill = document.getElementById("boot-fill");
  const percent = document.getElementById("boot-percent");
  const log = document.getElementById("boot-log");
  const lines = [
    "[SYS] initializing secure node",
    "[NET] ghost tunnel handshake: success",
    "[KEY] rotating entropy seed",
    "[FW ] masking account signal",
    "[DB ] syncing hidden game feed",
    "[ENC] decrypt capsule online",
    "[MUX] redirect matrix stabilized"
  ];

  if (!screen || !fill || !percent || !log) return;

  let value = 0;
  let step = 0;
  const addLog = () => {
    const row = document.createElement("p");
    row.textContent = lines[step % lines.length];
    log.appendChild(row);
    while (log.children.length > 5) log.removeChild(log.firstElementChild);
    step += 1;
  };

  addLog();
  const timer = window.setInterval(() => {
    value = Math.min(100, value + 3.4 + Math.random() * 7.2);
    fill.style.width = `${value}%`;
    percent.textContent = value.toFixed(2);
    if (Math.random() > 0.45) addLog();

    if (value >= 100) {
      window.clearInterval(timer);
      percent.textContent = "100.00";
      window.setTimeout(() => {
        document.body.classList.remove("booting");
        document.body.classList.add("boot-done");
        window.setTimeout(() => {
          screen.hidden = true;
        }, 650);
      }, 450);
    }
  }, 115);
})();