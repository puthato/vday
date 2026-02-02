(function () {
  const continueBtn = document.getElementById("continueBtn");
  if (!continueBtn) return;

  continueBtn.addEventListener("click", (e) => {
    e.preventDefault();

    // Start FX then navigate
    startCelebrationFx({
      durationMs: 1200,
      intensity: 1.0,
      onDone: () => {
        window.location.href = continueBtn.getAttribute("href") || "page2.html";
      }
    });
  });

  function startCelebrationFx({ durationMs, intensity, onDone }) {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    let w = 0, h = 0;
    function resize() {
      w = Math.floor(window.innerWidth);
      h = Math.floor(window.innerHeight);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const confetti = [];
    const sparks = [];

    function rand(min, max) { return Math.random() * (max - min) + min; }
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    const colors = [
      "rgba(255, 90, 90, 0.95)",
      "rgba(255, 210, 80, 0.95)",
      "rgba(120, 220, 255, 0.95)",
      "rgba(170, 120, 255, 0.95)",
      "rgba(80, 255, 170, 0.95)",
      "rgba(255, 140, 220, 0.95)",
      "rgba(255, 255, 255, 0.95)"
    ];

    function spawnConfettiBurst(cx, cy, count) {
      for (let i = 0; i < count; i++) {
        const size = rand(4, 9);
        confetti.push({
          x: cx + rand(-12, 12),
          y: cy + rand(-12, 12),
          vx: rand(-6, 6) * intensity,
          vy: rand(-10, -4) * intensity,
          g: rand(0.16, 0.26),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.2, 0.2),
          w: size,
          h: size * rand(0.6, 1.6),
          color: pick(colors),
          life: rand(50, 90)
        });
      }
    }

    function spawnFirework(cx, cy) {
      const count = Math.floor(rand(90, 150) * intensity);
      const baseColor = pick(colors);
      for (let i = 0; i < count; i++) {
        const a = rand(0, Math.PI * 2);
        const speed = rand(2.2, 8.6) * intensity;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          g: 0.06,
          drag: 0.985,
          r: rand(1.2, 2.6),
          color: baseColor,
          life: rand(35, 65)
        });
      }
      // bonus confetti at same point
      spawnConfettiBurst(cx, cy, Math.floor(70 * intensity));
    }

    // Schedule repeated fireworks around the screen
    const startTime = performance.now();
    let lastBurst = 0;

    function loop(now) {
      const elapsed = now - startTime;

      // Fade trail
      ctx.fillStyle = "rgba(0,0,0,0.20)";
      ctx.fillRect(0, 0, w, h);

      // burst every ~180ms
      if (elapsed < durationMs && now - lastBurst > 180) {
        lastBurst = now;
        spawnFirework(rand(w * 0.15, w * 0.85), rand(h * 0.12, h * 0.55));
      }

      // Update sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0 || p.x < -50 || p.x > w + 50 || p.y > h + 80) {
          sparks.splice(i, 1);
        }
      }

      // Update confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.vy += c.g;
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vr;
        c.life -= 1;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();

        if (c.life <= 0 || c.y > h + 100) confetti.splice(i, 1);
      }

      if (elapsed < durationMs || sparks.length > 0 || confetti.length > 0) {
        requestAnimationFrame(loop);
      } else {
        window.removeEventListener("resize", resize);
        canvas.remove();
        if (typeof onDone === "function") onDone();
      }
    }

    window.addEventListener("resize", resize);
    requestAnimationFrame(loop);
  }
})();
