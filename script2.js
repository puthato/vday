(function () {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const response = document.getElementById("response");

  if (!yesBtn || !noBtn || !response) return;

  const noMessages = [
    "ayaw ko",
    "sige na please",
    "bawal",
    "wala kang choice",
    "wala na ba talaga?",
    "pwede yan",
    "yes ka na kasi"
  ];

  let noClickCount = 0;

  // YES BUTTON – fireworks only
  yesBtn.addEventListener("click", () => {
    response.className = "response show yes";
    response.textContent =
      "yun pang apat ka na sa Valentine's date ko. let me know kung kailan ka available para makapag plan ako as a BFF";

    yesBtn.disabled = true;
    noBtn.disabled = true;

    startFireworks();
  });

  // NO BUTTON – sad emoji rain
  noBtn.addEventListener("click", () => {
    const msg = noMessages[noClickCount % noMessages.length];
    noClickCount++;

    response.className = "response show no";
    response.textContent = msg;

    startSadEmojiRain();

    const shift = Math.random() > 0.5 ? 10 : -10;
    noBtn.style.transform = `translateX(${shift}px)`;
  });

  noBtn.addEventListener("mouseover", () => {
    const shift = Math.random() > 0.5 ? 8 : -8;
    noBtn.style.transform = `translateX(${shift}px)`;
  });

  // ------------------------------
  // SAD EMOJI RAIN EFFECT
  // ------------------------------
  function startSadEmojiRain() {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let w, h;
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }
    resize();

    const emojis = ["😢", "😭", "🥺", "😔"];
    const drops = [];

    const DROP_COUNT = 55;       // dami ng emoji
    const DURATION_FRAMES = 170; // tagal ng ulan (approx ~3 sec)

    for (let i = 0; i < DROP_COUNT; i++) {
      drops.push({
        x: Math.random() * w,
        y: Math.random() * -h,
        speed: 2 + Math.random() * 4,
        size: 18 + Math.random() * 18,
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }

    let frames = 0;

    function animate() {
      ctx.clearRect(0, 0, w, h);

      for (const d of drops) {
        d.y += d.speed;

        if (d.y > h + 30) {
          d.y = -30;
          d.x = Math.random() * w;
        }

        ctx.font = `${d.size}px Arial`;
        ctx.fillText(d.emoji, d.x, d.y);
      }

      frames++;

      if (frames < DURATION_FRAMES) {
        requestAnimationFrame(animate);
      } else {
        canvas.remove();
      }
    }

    animate();
  }

  // ------------------------------
  // FIREWORKS EFFECT FOR YES
  // ------------------------------
  function startFireworks() {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let w, h;
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }
    resize();

    const particles = [];

    function spawnFirework() {
      const x = Math.random() * w;
      const y = Math.random() * h * 0.55;

      for (let i = 0; i < 90; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 9,
          vy: (Math.random() - 0.5) * 9,
          life: 90,
          color: `hsl(${Math.random() * 360}, 100%, 60%)`
        });
      }
    }

    let bursts = 0;

    function animate() {
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, w, h);

      if (bursts < 12) {
        spawnFirework();
        bursts++;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) particles.splice(i, 1);
      }

      if (particles.length > 0 || bursts < 12) {
        requestAnimationFrame(animate);
      } else {
        canvas.remove();
      }
    }

    animate();
  }
})();
