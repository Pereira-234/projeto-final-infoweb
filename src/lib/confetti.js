/**
 * Efeito de confete em JavaScript puro (HTML5 Canvas)
 * Usado na página surpresa de homenagem aos professores (/homenagem).
 */
export function launchConfetti(canvas, durationMs = 4500) {
  if (!canvas || typeof window === "undefined") return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const colors = ["#C8A26B", "#FFD166", "#FFFFFF", "#7B5EA7", "#48CAE4", "#EF476F"];
  const pieces = [];
  const total = 150;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < total; i += 1) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3.2 + 2,
      speedX: (Math.random() - 0.5) * 2.4,
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 8,
      opacity: 1,
    });
  }

  const startTime = performance.now();
  let animationId = 0;

  function draw(now) {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    pieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.02) * 0.7;
      p.angle += p.spin;

      if (elapsed > durationMs) {
        p.opacity = Math.max(0, p.opacity - 0.02);
      }

      if (p.opacity > 0.02) {
        alive = true;
      }

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });

    if (alive) {
      animationId = window.requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animationId = window.requestAnimationFrame(draw);

  return () => {
    window.cancelAnimationFrame(animationId);
    window.removeEventListener("resize", resize);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
