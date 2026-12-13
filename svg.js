/* Dessins au trait, écrits à la main en SVG (aucune image générée).
   Chaque pictogramme tient dans une grille 64 x 64. Le trait prend la couleur du texte.
   Classes : "f" forme remplie du fond, "p" forme pleine, "s" surligneur jaune, "r" trait orange. */
window.DESSINS = {
  peinture: '<path d="M54 6L36 30"/><path d="M32 27l8 6-3 5c-4 5-11 6-17 4 3-5 4-11 8-14z"/><path d="M10 44h22l-3 14H13z"/><path class="r" d="M10 44c4-4 8 2 11-1s7-3 11 1"/>',
  couleurs: '<circle cx="24" cy="24" r="15"/><circle cx="40" cy="24" r="15"/><circle class="r" cx="32" cy="39" r="15"/>',
  lumiere: '<path d="M4 32c5-16 9-16 13 0s8 16 13 0 8-16 13 0"/><path class="r" d="M43 32c4 16 8 16 12 0M53 26l4 6 4-6"/><path d="M4 50h56" stroke-dasharray="2 5"/>',
  sources: '<path d="M22 38c-6-5-8-10-8-16a18 18 0 0 1 36 0c0 6-2 11-8 16v6H22z"/><path d="M24 50h16M26 56h12"/><path class="r" d="M28 30l4 6 4-6M6 10l5 4M58 10l-5 4"/>',
  photo: '<rect x="6" y="18" width="52" height="36" rx="5"/><path d="M22 18l4-8h12l4 8"/><circle cx="32" cy="36" r="11"/><circle class="r" cx="32" cy="36" r="5"/><path d="M48 25h4"/>',
  invisible: '<rect x="6" y="6" width="40" height="40"/><path d="M12 38l9-12 7 7 9-13" stroke-dasharray="3 4"/><circle class="r" cx="45" cy="45" r="10"/><path class="r" d="M52 52l8 8"/>',
  materiaux: '<rect x="6" y="32" width="24" height="24"/><circle cx="46" cy="44" r="12"/><path class="r" d="M24 6l14 20H10z"/><path d="M6 44h24M18 32v24" stroke-dasharray="2 4"/>',
  carbone: '<path d="M6 40l13-8 13 8 13-8 13 8"/><path class="r" d="M32 40v16M29 56h6"/><circle class="p" cx="19" cy="32" r="3"/><circle class="p" cx="45" cy="32" r="3"/><circle class="p" cx="32" cy="40" r="3"/><path d="M19 32V18M45 32V18"/>',
  polymeres: '<circle cx="10" cy="40" r="5"/><circle cx="24" cy="30" r="5"/><circle cx="38" cy="40" r="5"/><circle class="r" cx="52" cy="30" r="5"/><path d="M14 37l6-4M28 33l6 4M42 37l6-4"/><path d="M4 54c14-6 42-6 56 0" stroke-dasharray="2 5"/>',
  metaux: '<path d="M8 50l8-16h32l8 16z"/><path d="M16 34l4-8h24l4 8"/><path class="r" d="M52 6v10M47 11h10M10 10v6M7 13h6"/>',
  verres: '<path d="M18 6h28l-4 22a10 10 0 0 1-20 0z"/><path d="M32 38v16M22 58h20"/><path class="r" d="M21 16h22"/>',
  innovants: '<path d="M20 8l12 7v14l-12 7-12-7V15z"/><path d="M44 28l12 7v14l-12 7-12-7V35z"/><path class="r" d="M6 58L58 6"/>',
  atelier: '<path d="M32 6C16 6 6 18 6 30c0 14 12 26 26 26 6 0 6-6 2-9-3-3-1-8 4-8h8c8 0 12-5 12-11C58 15 46 6 32 6z"/><circle class="p" cx="20" cy="26" r="4"/><circle class="p" cx="31" cy="17" r="4"/><circle cx="44" cy="20" r="4"/><circle class="r" cx="17" cy="40" r="4"/>',
  mains: '<rect x="18" y="4" width="28" height="48" rx="5"/><path d="M28 10h8"/><path class="r" d="M24 20h16M24 28h16M24 36h10"/><path d="M10 60h44M14 52l4 8M50 52l-4 8"/>',
  test: '<rect x="12" y="6" width="40" height="52" rx="3"/><path d="M20 20l4 4 8-8M20 36l4 4 8-8M38 20h8M38 36h8M20 50h26"/>',
  respire: '<circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="24" stroke-dasharray="3 5"/>',
  telephone: '<rect x="18" y="4" width="28" height="56" rx="5"/><path d="M28 10h8"/><rect x="24" y="18" width="7" height="7" rx="2"/><rect x="33" y="18" width="7" height="7" rx="2"/><rect x="24" y="28" width="7" height="7" rx="2"/><circle cx="32" cy="52" r="2"/>'
};

/* Le dessin de l'accueil : un prisme qui ouvre un rayon blanc en arc-en-ciel, */
window.DESSIN_ACCUEIL = `<svg class="dessin-accueil" viewBox="0 20 420 220" role="img" aria-label="Un prisme dévie un rayon de lumière blanche et le décompose en couleurs">
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M170 34L84 214h172z" stroke="currentColor" stroke-width="4" fill="color-mix(in srgb,currentColor 8%,transparent)"/>
    <path d="M10 160L127 124" stroke="currentColor" stroke-width="7"/>
    <path d="M127 124L213 124" stroke="currentColor" stroke-width="3" stroke-dasharray="3 6"/>
    <g stroke-width="7">
      <path d="M213 124L410 163" stroke="#d63a2a"/>
      <path d="M213 124L410 173" stroke="#ef8a1c"/>
      <path d="M213 124L410 183" stroke="#f2c81e"/>
      <path d="M213 124L410 195" stroke="#3aa45a"/>
      <path d="M213 124L410 207" stroke="#2f6fd1"/>
      <path d="M213 124L410 219" stroke="#7a48c4"/>
    </g>
  </g>
</svg>`;
