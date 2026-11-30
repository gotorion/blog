{
  // Chrome 不播放 SVG favicon 内的动画，这里逐帧替换图标来「漏沙」。
  const rows = [
    { y: 14, xs: [12, 22, 32, 42, 52] },
    { y: 23, xs: [22, 32, 42] },
    { y: 32, xs: [32] },
    { y: 41, xs: [22, 32, 42] },
    { y: 50, xs: [12, 22, 32, 42, 52] },
  ];
  // 每一行在每一帧的不透明度：上斗逐行漏空，下斗逐行积起。
  const frames = [
    [1, 1, 1, 0.18, 0.18],
    [0.18, 1, 1, 0.18, 1],
    [0.18, 0.18, 1, 1, 1],
    [0.18, 0.18, 0.18, 1, 1],
  ];
  const icon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');

  if (icon) {
    const render = (opacities) => {
      const groups = rows
        .map((row, index) => {
          const dots = row.xs
            .map((x) => `<circle cx="${x}" cy="${row.y}" r="3.5"/>`)
            .join("");
          return `<g opacity="${opacities[index] ?? 1}">${dots}</g>`;
        })
        .join("");
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<rect width="64" height="64" rx="12" fill="#1b365d"/>' +
        `<g fill="#faf9f5">${groups}</g></svg>`;
      icon.setAttribute(
        "href",
        `data:image/svg+xml,${encodeURIComponent(svg)}`,
      );
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer = 0;

    const paint = () => {
      render(frames[frame] ?? frames[0] ?? []);
      frame = (frame + 1) % frames.length;
    };

    const start = () => {
      if (timer || reduced.matches) return;
      paint();
      timer = window.setInterval(paint, 1500);
    };

    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
    reduced.addEventListener("change", () => {
      stop();
      if (reduced.matches) render(frames[0] ?? []);
      else start();
    });

    if (reduced.matches) render(frames[0] ?? []);
    else start();
  }
}
