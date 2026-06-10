(() => {
  const viewport = document.getElementById("tvViewport");
  const track = document.getElementById("tvTrack");
  const slides = Array.from(track.querySelectorAll(".tv-card"));
  const dots = Array.from(document.querySelectorAll("#tvDots .dot"));
  const toggle = document.getElementById("tvToggle");

  let index = 0;
  let timer = null;
  let autoplay = true;
  const delay = 5000;

  function clampIndex(value) {
    return (value + slides.length) % slides.length;
  }

  function offsetFor(i) {
    const slide = slides[i];
    const viewportCenter = viewport.clientWidth / 2;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    return viewportCenter - slideCenter;
  }

  function render(nextIndex) {
    index = clampIndex(nextIndex);
    track.style.transform = `translateX(${offsetFor(index)}px)`;

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function next() {
    render(index + 1);
  }

  function start() {
    stop();
    if (autoplay) timer = setInterval(next, delay);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      render(Number(dot.dataset.index));
      start();
    });
  });

  toggle.addEventListener("click", () => {
    autoplay = !autoplay;
    toggle.textContent = autoplay ? "Ⅱ" : "▶";
    toggle.setAttribute("aria-label", autoplay ? "Jeda autoplay" : "Mulai autoplay");
    toggle.setAttribute("aria-pressed", String(!autoplay));
    if (autoplay) start();
    else stop();
  });

  viewport.addEventListener("mouseenter", stop);
  viewport.addEventListener("mouseleave", () => {
    if (autoplay) start();
  });

  let startX = 0;
  viewport.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].clientX;
    stop();
  }, { passive: true });

  viewport.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].clientX;
    const diff = endX - startX;

    if (Math.abs(diff) > 40) {
      render(diff < 0 ? index + 1 : index - 1);
    }

    if (autoplay) start();
  }, { passive: true });

  window.addEventListener("resize", () => render(index));

  render(0);
  start();
})();
