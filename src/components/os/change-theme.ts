import type { ThemeId } from "@/lib/themes";
import { setTheme } from "@/lib/use-theme";

/** Troca o tema com um círculo que abre a partir do elemento usado. */
export function changeTheme(theme: ThemeId, origin: HTMLElement) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reducedMotion) {
    setTheme(theme);
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document
    .startViewTransition(() => setTheme(theme))
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {
      // Transição interrompida por outro clique: o tema já foi aplicado.
    });
}
