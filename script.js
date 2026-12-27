const sections = [...document.querySelectorAll(".scene[id]")];
const storyCards = [...document.querySelectorAll(".story-card")];
const momentLinks = [...document.querySelectorAll(".moment-link")];
const currentStep = document.querySelector("#current-step");
const revealItems = document.querySelectorAll("[data-reveal]");

const revealVariants = {
  ".intro-photo": "reveal-right",
  ".method-image": "reveal-left",
  ".contact-details": "reveal-right",
  ".services-art": "reveal-left",
  ".services-heading": "reveal-down",
  ".reviews-heading": "reveal-down"
};

revealItems.forEach((item) => {
  const matchedVariant = Object.entries(revealVariants).find(([selector]) => item.matches(selector));
  if (matchedVariant) {
    item.classList.add(matchedVariant[1]);
  } else if (item.matches(".scene-copy")) {
    item.classList.add("reveal-up");
  } else if (item.matches(".service-card")) {
    const index = [...item.parentElement.children].indexOf(item);
    item.classList.add(["reveal-left", "reveal-down", "reveal-right", "reveal-rise-scale", "reveal-scale"][index] || "reveal-up");
  } else {
    item.classList.add("reveal-up");
  }
});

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

const cardSizes = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    target.style.setProperty("--card-height", target.offsetHeight + "px");
  }
  scheduleActiveSectionUpdate();
});
storyCards.forEach((card) => cardSizes.observe(card));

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

const legalDialog = document.querySelector("#legal-dialog");
const legalTitle = document.querySelector("#legal-title");
const legalContent = document.querySelector("#legal-content");
const legalClose = document.querySelector(".legal-close");

const legalSections = {
  aviso: {
    title: "Aviso legal",
    content: `
      <p>En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se informa de lo siguiente:</p>
      <h3>Titular del sitio web</h3>
      <ul>
        <li><strong>Denominación social:</strong> Germán González Ramírez</li>
        <li><strong>NIF:</strong> 09205521R</li>
        <li><strong>Domicilio:</strong> C. Sta. Lucía, 16, 06800 Mérida, Badajoz</li>
        <li><strong>Correo electrónico:</strong> info@profitnessmerida.es</li>
        <li><strong>Teléfono:</strong> 687 67 78 02</li>
      </ul>
      <h3>Responsabilidad</h3>
      <p>Con los límites establecidos en la ley, el titular no asume responsabilidad derivada de la falta de veracidad, integridad, actualización o precisión de los datos o informaciones contenidos en sus páginas. Los contenidos e información no vinculan ni constituyen opiniones, consejos o asesoramiento legal de ningún tipo.</p>
      <p>Este sitio puede contener enlaces a páginas de terceros cuyo contenido no puede controlar el titular. Por ello, no asume responsabilidad por el contenido que pueda aparecer en páginas externas.</p>
      <h3>Propiedad intelectual</h3>
      <p>Los textos, imágenes, sonidos, animaciones, software y demás contenidos incluidos en este sitio web son propiedad de sus titulares o licenciantes. Su transmisión, distribución, cesión, reproducción, almacenamiento o comunicación pública total o parcial requiere consentimiento expreso, salvo para usos privados permitidos por la ley.</p>
      <h3>Protección de datos personales</h3>
      <p>Los datos facilitados mediante formularios quedarán incorporados a los ficheros de Profitness Mérida para prestar y ofrecer sus servicios e informar sobre mejoras del sitio web, de acuerdo con el Reglamento (UE) 2016/679.</p>
      <p>Puede ejercer los derechos de acceso, rectificación, cancelación, oposición, limitación y portabilidad mediante correo electrónico a info@profitnessmerida.es o por escrito a la dirección indicada anteriormente.</p>
    `
  },
  privacidad: {
    title: "Política de privacidad",
    content: `
      <p>Profitness Mérida informa a los usuarios que los datos personales recogidos a través de los formularios de este sitio se incluyen en ficheros automatizados específicos de usuarios de sus servicios.</p>
      <h3>Responsable del tratamiento</h3>
      <ul>
        <li><strong>Responsable:</strong> Germán González Ramírez</li>
        <li><strong>Finalidad:</strong> mantener la relación comercial y prestar actividades de información, formación, asesoramiento y servicios propios de Profitness Mérida.</li>
        <li><strong>Legitimación:</strong> solicitud de información o contratación y consentimiento libre, específico e informado del usuario.</li>
        <li><strong>Destinatarios:</strong> los datos no se comunicarán a terceros ajenos, salvo obligación legal.</li>
      </ul>
      <h3>Conservación</h3>
      <p>Los datos se conservarán mientras se mantenga la relación comercial o no se solicite su supresión, y durante el plazo necesario para atender posibles responsabilidades derivadas de los servicios prestados.</p>
      <h3>Derechos</h3>
      <p>Puede ejercer sus derechos de acceso, rectificación, cancelación, oposición, limitación y portabilidad enviando un correo electrónico a info@profitnessmerida.es o una solicitud escrita a C. Sta. Lucía, 16, 06800 Mérida, Badajoz.</p>
      <h3>Comunicaciones comerciales</h3>
      <p>No se enviarán comunicaciones publicitarias o promocionales por correo electrónico sin haber sido solicitadas o autorizadas previamente. Los usuarios con relación contractual pueden recibir comunicaciones sobre servicios similares a los contratados, siempre pudiendo solicitar que no se les envíe más información comercial.</p>
      <h3>Propiedad intelectual del contenido</h3>
      <p>Queda prohibida la reproducción, publicación o uso no estrictamente privado de los contenidos de este sitio sin autorización previa y por escrito de sus titulares. El usuario se compromete a respetar la normativa vigente y a no utilizar los servicios para vulnerar derechos de terceros.</p>
    `
  }
};

document.querySelectorAll("[data-legal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const section = legalSections[trigger.dataset.legal];
    if (!section || !legalDialog) return;
    legalTitle.textContent = section.title;
    legalContent.innerHTML = section.content;
    legalDialog.showModal();
  });
});

legalClose?.addEventListener("click", () => legalDialog.close());
legalDialog?.addEventListener("click", (event) => {
  if (event.target === legalDialog) legalDialog.close();
});

const whatsappButton = document.querySelector(".whatsapp-float");
const touchInput = window.matchMedia("(hover: none)");

whatsappButton?.addEventListener("click", (event) => {
  if (touchInput.matches && !whatsappButton.classList.contains("is-expanded")) {
    event.preventDefault();
    whatsappButton.classList.add("is-expanded");
  }
});

document.addEventListener("click", (event) => {
  if (whatsappButton && !whatsappButton.contains(event.target)) {
    whatsappButton.classList.remove("is-expanded");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && whatsappButton) {
    whatsappButton.classList.remove("is-expanded");
  }
});


const reviews = document.querySelector("#reviews");
const [previousReview, nextReview] = document.querySelectorAll(".review-controls button");
const reviewStatus = document.querySelector(".review-controls span");
const reviewCount = reviews.children.length;
const reviewStride = () => reviews.children[1].offsetLeft - reviews.children[0].offsetLeft;
const reviewIndex = () => Math.round(reviews.scrollLeft / reviewStride());

function moveReview(direction) {
  const target = (reviewIndex() + direction + reviewCount) % reviewCount;
  reviews.scrollTo({
    left: target * reviewStride(),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}

previousReview.addEventListener("click", () => moveReview(-1));
nextReview.addEventListener("click", () => moveReview(1));
reviews.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  moveReview(event.key === "ArrowLeft" ? -1 : 1);
});
reviews.addEventListener("scroll", () => {
  const label = (reviewIndex() + 1) + " de " + reviewCount;
  if (reviewStatus.textContent !== label) reviewStatus.textContent = label;
});
