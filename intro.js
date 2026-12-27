/* Recortes del símbolo y del nombre en el logo original de 721 x 328. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || location.hash) return;

  const intro = document.createElement("div");
  intro.className = "brand-intro";
  intro.setAttribute("aria-hidden", "true");
  const edges = [84, 154, 221, 296, 359, 388, 450, 523, 584, 645, 710];
  const letters = Array.from("PROFITNESS", (_, i) => {
    const x = edges[i];
    const width = edges[i + 1] - x;
    return `<g class="intro-letter" style="--i:${i}">
      <svg x="${x}" y="141" width="${width}" height="58" viewBox="${x} 141 ${width} 58" overflow="hidden">
        <image href="assets/logo.png" width="721" height="328"/>
      </svg>
    </g>`;
  });
  intro.innerHTML = `
    <div class="intro-logo">
      <svg class="intro-symbol" viewBox="10 20 168 208">
        <clipPath id="intro-pf"><path d="M10 20H178V140H81L28 228H10Z"/></clipPath>
        <image href="assets/logo.png" width="721" height="328" clip-path="url(#intro-pf)"/>
      </svg>
      <svg class="intro-name" viewBox="0 0 721 328" overflow="visible">
        ${letters.join("")}
        <svg class="intro-tagline" x="150" y="200" width="500" height="42" viewBox="150 200 500 42" overflow="hidden">
          <image href="assets/logo.png" width="721" height="328"/>
        </svg>
        <g class="intro-stamp">
          <svg x="150" y="242" width="500" height="86" viewBox="150 242 500 86" overflow="hidden">
            <image href="assets/logo.png" width="721" height="328"/>
          </svg>
        </g>
      </svg>
    </div>`;

  const dismiss = () => {
    clearTimeout(timeout);
    document.removeEventListener("keydown", skip);
    intro.remove();
  };
  const skip = event => {
    if (["Escape", "Tab", " "].includes(event.key)) dismiss();
  };
  const timeout = setTimeout(dismiss, 5000);
  document.addEventListener("keydown", skip);
  intro.addEventListener("click", dismiss);
  intro.addEventListener("animationend", event => {
    if (event.target === intro) dismiss();
  });
  document.body.prepend(intro);
})();
