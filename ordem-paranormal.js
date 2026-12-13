(() => {
  const cursor = document.querySelector(".paranormal-cursor");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!cursor || !finePointer) return;

  document.documentElement.classList.add("paranormal-cursor-active");
  let frame = 0;
  let x = -100;
  let y = -100;

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      cursor.style.transform = `translate3d(${x - 17}px, ${y - 17}px, 0)`;
      cursor.classList.add("is-visible");
      frame = 0;
    });
  }, { passive: true });

  document.querySelectorAll("a, button, summary, [role='button']").forEach((target) => {
    target.addEventListener("pointerenter", () => cursor.classList.add("is-hovering"));
    target.addEventListener("pointerleave", () => cursor.classList.remove("is-hovering"));
  });

  window.addEventListener("pointerdown", () => {
    cursor.classList.remove("is-pressed");
    void cursor.offsetWidth;
    cursor.classList.add("is-pressed");
  });
  window.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));
  document.documentElement.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
})();
