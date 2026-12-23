// Lightweight twinkling star background + shared helpers.
(function () {
  const c = document.getElementById("stars");
  if (c) {
    const ctx = c.getContext("2d");
    let stars = [];
    const resize = () => {
      c.width = innerWidth * devicePixelRatio;
      c.height = innerHeight * devicePixelRatio;
      const n = Math.min(260, Math.floor((innerWidth * innerHeight) / 6000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: (Math.random() * 1.3 + 0.2) * devicePixelRatio,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.02 + 0.005
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const s of stars) {
        s.p += s.s;
        ctx.globalAlpha = 0.35 + Math.sin(s.p) * 0.35;
        ctx.fillStyle = "#fff6dc";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    addEventListener("resize", resize);
    resize();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
  }

  const cfg = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-price]").forEach(el => (el.textContent = cfg.price));
  document.querySelectorAll("[data-contact]").forEach(el => {
    if (cfg.contactEmail) {
      el.textContent = cfg.contactEmail;
      el.href = "mailto:" + cfg.contactEmail;
    } else {
      el.closest("[data-contact-wrap]")?.remove();
    }
  });
})();
