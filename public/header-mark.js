{
  const mark = document.querySelector(".header-mark");
  const canvas = mark?.querySelector("canvas");
  const label = mark?.querySelector("span");
  if (mark && canvas && label) {
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    mask.width = canvas.width;
    mask.height = canvas.height;
    const pen = mask.getContext("2d", { willReadFrequently: true });
    if (ctx && pen) {
      const { width, height } = canvas;
      pen.font = `600 46px ${getComputedStyle(mark).fontFamily}`;
      pen.textBaseline = "middle";
      const words = ["Lifelong Learner", "Creator", "Investor"];
      const shapes = words.map((word) => {
        pen.clearRect(0, 0, width, height);
        pen.fillText(word, 0, height / 2, width);
        const pixels = pen.getImageData(0, 0, width, height).data;
        const dots = [];
        for (let y = 2; y < height; y += 3) {
          for (let x = 2; x < width; x += 3) {
            if (pixels[(y * width + x) * 4 + 3] > 90) {
              dots.push({
                x,
                y,
                dx: Math.random() * width - x,
                dy: Math.random() * height - y,
              });
            }
          }
        }
        return dots;
      });
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      let frame = 0;
      let timer = 0;
      function start() {
        cancelAnimationFrame(frame);
        clearTimeout(timer);
        canvas.hidden = true;
        label.textContent = words[0];
        if (motion.matches) return;
        const begin = performance.now();
        function draw(now) {
          const elapsed = (now - begin) / 1000;
          const phase = elapsed % 6;
          const index = Math.floor(elapsed / 6) % shapes.length;
          if (phase < 5 && (elapsed < 6 || phase >= 0.45)) {
            label.textContent = words[index];
            canvas.hidden = true;
            timer = window.setTimeout(
              () => {
                frame = requestAnimationFrame(draw);
              },
              (5 - phase) * 1000,
            );
            return;
          }
          canvas.hidden = false;
          const scatter =
            phase >= 5 ? (phase - 5) ** 2 : (1 - phase / 0.45) ** 2;
          const dots = shapes[index];
          ctx.clearRect(0, 0, width, height);
          ctx.fillStyle = getComputedStyle(mark).color;
          ctx.globalAlpha = 1 - scatter * 0.8;
          for (const dot of dots) {
            ctx.fillRect(
              dot.x + dot.dx * scatter,
              dot.y + dot.dy * scatter,
              2.5,
              2.5,
            );
          }
          frame = requestAnimationFrame(draw);
        }
        frame = requestAnimationFrame(draw);
      }
      motion.addEventListener("change", start);
      start();
    }
  }
}
