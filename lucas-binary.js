(() => {
  const canvas = document.querySelector("[data-binary-rain]");
  const context = canvas?.getContext("2d", { alpha: true });
  if (!canvas || !context) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glyphSize = 15;
  const columnGap = 24;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let columns = [];
  let animation = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    columns = Array.from({ length: Math.ceil(width / columnGap) }, () =>
      Math.random() * (height / glyphSize)
    );
    if (reduceMotion) drawStatic();
  }

  function glyph() { return Math.random() > .5 ? "1" : "0"; }

  function drawStatic() {
    context.clearRect(0, 0, width, height);
    context.font = `${glyphSize}px "JetBrains Mono", monospace`;
    context.textAlign = "center";
    columns.forEach((position, index) => {
      const x = index * columnGap + columnGap / 2;
      for (let row = 0; row < 16; row += 1) {
        const y = ((position + row) * glyphSize) % height;
        context.fillStyle = row === 0 ? "rgba(168,255,229,.85)" : "rgba(52,224,170,.43)";
        context.fillText(glyph(), x, y);
      }
    });
  }

  function draw() {
    if (document.hidden) {
      animation = window.requestAnimationFrame(draw);
      return;
    }
    context.fillStyle = "rgba(2, 7, 8, .16)";
    context.fillRect(0, 0, width, height);
    context.font = `${glyphSize}px "JetBrains Mono", monospace`;
    context.textAlign = "center";
    columns.forEach((position, index) => {
      const x = index * columnGap + columnGap / 2;
      const y = position * glyphSize;
      context.fillStyle = "rgba(194,255,235,.9)";
      context.fillText(glyph(), x, y);
      context.fillStyle = "rgba(50,218,161,.54)";
      context.fillText(glyph(), x, y - glyphSize * 2);
      position += .36 + Math.random() * .48;
      if (y > height && Math.random() > .975) position = 0;
      columns[index] = position;
    });
    animation = window.requestAnimationFrame(draw);
  }

  resize();
  if (!reduceMotion) animation = window.requestAnimationFrame(draw);
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduceMotion && !animation) animation = window.requestAnimationFrame(draw);
  });
})();
