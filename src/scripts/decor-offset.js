// Układ strony głównej opiera się na stałych wysokościach i pozycjach w pikselach:
//  - <main> ma stałą wysokość, a kolejne bloki mają dopasowany do niej margines,
//  - dekoracje w sekcji "Dzieje się!" mają position: absolute i stały "top".
// Teksty SEO wstawione w <main> powiększają treść, więc powiększamy <main>
// i przesuwamy dekoracje o dokładnie tę samą wysokość.
const main = document.querySelector('main');
const decor = ['runa1', 'runa2', 'galazka', 'misa']
  .map(id => document.getElementById(id))
  .filter(Boolean);
const blocks = main ? Array.from(main.querySelectorAll('.intro-seo')) : [];

const outerHeight = el => {
  const style = getComputedStyle(el);
  return el.getBoundingClientRect().height + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
};

// Sześciokąty wystają poza swój wiersz, więc blok tekstu zaraz za ofertą odsuwamy poniżej nich.
const clearHexagons = () => {
  blocks.forEach(block => {
    block.style.marginTop = '';
    const previous = block.previousElementSibling;
    if (!previous) return;
    const bottoms = Array.from(previous.querySelectorAll('.hexagon img'))
      .map(img => img.getBoundingClientRect().bottom);
    if (!bottoms.length) return;
    const baseMargin = parseFloat(getComputedStyle(block).marginTop);
    const overflow = Math.max(...bottoms) - block.getBoundingClientRect().top;
    if (overflow > 0) {
      // zwykły margines + wysunięcie sześciokątów + drugi margines nad tekstem
      block.style.marginTop = `${Math.ceil(overflow + 2 * baseMargin)}px`;
    }
  });
};

const update = () => {
  if (!main || !blocks.length) return;
  main.style.height = '';
  clearHexagons();
  const baseHeight = parseFloat(getComputedStyle(main).height);
  const extra = Math.round(blocks.reduce((sum, el) => sum + outerHeight(el), 0));
  main.style.height = `${baseHeight + extra}px`;
  decor.forEach(el => { el.style.translate = `0 ${extra}px`; });
};

update();
window.addEventListener('load', update);
window.addEventListener('resize', update);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
