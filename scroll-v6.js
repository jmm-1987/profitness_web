(() => {
  const cards = document.querySelectorAll(".story-card");
  const meter = document.querySelector(".service-progress");
  const label = meter.querySelector("strong");
  const list = document.querySelector(".service-list");
  const section = document.querySelector("#servicios");

  function updateMeter() {
    const viewport = window.innerHeight;
    const start = section.getBoundingClientRect().top;
    const end = list.getBoundingClientRect().bottom;
    const distance = end - start - viewport * .85;
    const ratio = end <= viewport * .85 ? 1 : Math.min(1, Math.max(0, -start / Math.max(1, distance)));
    const value = Math.floor(ratio * 100);
    meter.style.setProperty("--progress", ratio);
    if (Number(meter.getAttribute("aria-valuenow")) !== value) {
      meter.setAttribute("aria-valuenow", value);
      label.textContent = value + "%";
    }
  }

  function measureCards() {
    for (const card of cards) {
      card.classList.toggle("is-tall", card.offsetHeight > window.innerHeight - 12);
    }
    updateMeter();
  }

  const observer = new ResizeObserver(measureCards);
  cards.forEach(card => observer.observe(card));
  window.addEventListener("resize", measureCards);
  window.addEventListener("scroll", updateMeter, { passive: true });
  measureCards();
})();
