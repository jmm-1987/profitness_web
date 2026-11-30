const sections = [...document.querySelectorAll(".scene[id]")];
const storyCards = [...document.querySelectorAll(".story-card")];
const momentLinks = [...document.querySelectorAll(".moment-link")];
const currentStep = document.querySelector("#current-step");
const revealItems = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const updateActiveSection = () => {
  const marker = window.innerHeight * 0.42;
  const currentSection = [...sections].reverse().find((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= marker && bounds.bottom > marker;
  });

  if (!currentSection) return;

  const activeSectionId = currentSection.id;
  const activeIndex = momentLinks.findIndex((link) => link.dataset.section === activeSectionId);
  momentLinks.forEach((link) => {
    const active = link.dataset.section === activeSectionId;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  if (currentStep) currentStep.textContent = String(Math.max(activeIndex, 0) + 1).padStart(2, "0");
};

const updateStoryStack = () => {
  const viewportHeight = window.innerHeight;
  storyCards.forEach((card, index) => {
    const nextCard = storyCards[index + 1];
    if (!nextCard) return;

    const stickyTop = parseFloat(window.getComputedStyle(card).top) || 0;
    const nextTop = nextCard.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (viewportHeight - nextTop) / (viewportHeight - stickyTop)));
    card.style.setProperty("--stack-scale", String(1 - progress * 0.055));
    card.style.setProperty("--stack-y", `${-progress * 16}px`);
  });
};

let scrollUpdateScheduled = false;
const scheduleActiveSectionUpdate = () => {
  if (scrollUpdateScheduled) return;
  scrollUpdateScheduled = true;
  window.requestAnimationFrame(() => {
    updateActiveSection();
    updateStoryStack();
    scrollUpdateScheduled = false;
  });
};

window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleActiveSectionUpdate);
updateActiveSection();
updateStoryStack();

