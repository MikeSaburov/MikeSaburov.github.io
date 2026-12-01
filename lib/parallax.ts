/**
 * Параллакс на прокрутке.
 *
 * Один обработчик scroll на всю страницу и один requestAnimationFrame.
 *
 * Ключевой момент — откуда берётся положение блока. Брать
 * getBoundingClientRect() у самого элемента нельзя: он уже сдвинут
 * предыдущим кадром, и блок начинает «догонять сам себя». Брать у родителя
 * тоже нельзя: у всех карточек одной сетки родитель общий, и они получат
 * одинаковое смещение — эффекта не будет.
 *
 * Поэтому положение запоминается один раз в координатах документа
 * (baseTop) и пересчитывается только при изменении размера окна.
 * Дальше смещение зависит от того, насколько блок ушёл от центра экрана.
 */

type Item = {
  el: HTMLElement;
  speed: number;
  /** Положение верхней кромки в координатах документа, без учёта transform */
  baseTop: number;
  height: number;
  /** Смещение, применённое в прошлом кадре */
  applied: number;
};

const items = new Set<Item>();

/**
 * Калибровка силы эффекта через адрес: ?parallax=2 удваивает смещение.
 * Нужна, чтобы подобрать интенсивность на живом экране, а потом зашить
 * найденное значение в скорости по умолчанию. Ни на что больше не влияет.
 */
export function parallaxMultiplier(): number {
  if (typeof window === "undefined") return 1;
  const value = Number(new URLSearchParams(window.location.search).get("parallax"));
  return Number.isFinite(value) && value > 0 ? value : 1;
}
let frame = 0;
let listening = false;

function measure(item: Item) {
  const rect = item.el.getBoundingClientRect();
  // Вычитаем уже применённый сдвиг, чтобы получить «честную» позицию
  item.baseTop = rect.top + window.scrollY - item.applied;
  item.height = rect.height;
}

function update() {
  frame = 0;
  const viewportHeight = window.innerHeight;
  // На узких экранах двигаем меньше — там и так мало места
  const damp = window.innerWidth < 768 ? 0.6 : 1;

  items.forEach((item) => {
    const center = item.baseTop - window.scrollY + item.height / 2;
    const distance = center - viewportHeight / 2;
    const shift = -distance * item.speed * damp;
    const clamped = Math.max(-110, Math.min(110, shift));

    item.applied = clamped;
    item.el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
  });
}

function onScroll() {
  if (frame) return;
  frame = window.requestAnimationFrame(update);
}

function onResize() {
  items.forEach(measure);
  onScroll();
}

export function registerParallax(el: HTMLElement, speed: number): () => void {
  // Системная настройка «уменьшить движение» отключает эффект целиком
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const item: Item = { el, speed: speed * parallaxMultiplier(), baseTop: 0, height: 0, applied: 0 };
  items.add(item);

  if (!listening) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    listening = true;
  }

  measure(item);

  // Шрифты могли догрузиться позже — пересчитаем позицию после этого
  document.fonts?.ready.then(() => {
    if (items.has(item)) {
      measure(item);
      onScroll();
    }
  });

  onScroll();

  return () => {
    items.delete(item);
    el.style.transform = "";
    if (items.size === 0 && listening) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      listening = false;
    }
  };
}
