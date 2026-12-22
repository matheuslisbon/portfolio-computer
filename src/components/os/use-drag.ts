import { useEffect, useLayoutEffect, useRef, type PointerEvent, type RefObject } from "react";

/** Distância entre janelas em cascata e largura mínima que fica visível ao arrastar. */
const CASCADE = 28;
const GRIP = 160;

type Position = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

/**
 * Desloca a janela a partir da posição dada pelo CSS. A barra de título nunca sai do alcance;
 * com `inside`, a janela inteira fica dentro da área.
 */
function place(win: HTMLElement, { x, y }: Position, inside = false): Position {
  const area = win.offsetParent;
  // Fechada ou ocupando a tela toda: a posição fica guardada para depois.
  if (!area || win.offsetWidth >= area.clientWidth) return { x, y };

  const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = win;
  const grip = inside ? width : Math.min(GRIP, width);
  const bar = inside ? height : (win.querySelector("header")?.clientHeight ?? 0);
  const position = {
    x: clamp(x, grip - width - left, area.clientWidth - grip - left),
    y: clamp(y, -top, area.clientHeight - bar - top),
  };
  win.style.translate = `${position.x}px ${position.y}px`;
  return position;
}

/** Arrasta a janela mexendo direto no estilo, sem renderizar a cada movimento. */
export function useDrag(ref: RefObject<HTMLElement | null>, open: boolean, side: "right" | "center") {
  const position = useRef<Position>({ x: 0, y: 0 });
  const grab = useRef<Position | null>(null);

  // Ao abrir, um degrau para cada janela que já está na tela.
  useLayoutEffect(() => {
    const win = ref.current;
    if (!open || !win) return;
    const others = win.parentElement?.querySelectorAll(".window:not([hidden])").length ?? 1;
    const step = (others - 1) * CASCADE;
    position.current = place(win, { x: side === "right" ? -step : step, y: step }, true);
  }, [ref, open, side]);

  // A tela mudou de tamanho, ou a janela deixou de estar maximizada.
  useEffect(() => {
    const win = ref.current;
    if (!win?.parentElement) return;
    const observer = new ResizeObserver(() => {
      position.current = place(win, position.current);
    });
    observer.observe(win.parentElement);
    observer.observe(win);
    return () => observer.disconnect();
  }, [ref]);

  const release = () => {
    grab.current = null;
  };

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0 || (event.target as Element).closest("button")) return;
      const win = ref.current;
      if (!win?.offsetParent || win.offsetWidth >= win.offsetParent.clientWidth) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      grab.current = { x: event.clientX - position.current.x, y: event.clientY - position.current.y };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (!grab.current || !ref.current) return;
      position.current = place(ref.current, {
        x: event.clientX - grab.current.x,
        y: event.clientY - grab.current.y,
      });
    },
    onPointerUp: release,
    onPointerCancel: release,
  };
}
