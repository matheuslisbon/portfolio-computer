"use client";

import { useEffect, useRef } from "react";
import { readTheme, useTheme } from "@/lib/use-theme";
import { startWallpaper } from "./wallpaper/render";

/** Papel de parede: uma paisagem animada nas cores do tema, que se desloca a cada app aberto. */
export default function SceneBackground({ section }: { section: number }) {
  const theme = useTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const wallpaper = useRef<ReturnType<typeof startWallpaper>>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    // O efeito abaixo cuida do resto; aqui o tema vem do <html> para já começar na cor certa.
    const start = () => {
      wallpaper.current = startWallpaper(element, { theme: readTheme(), pan: 0 });
    };
    const stop = () => {
      wallpaper.current?.stop();
      wallpaper.current = null;
    };
    // A placa de vídeo pode reiniciar; sem o preventDefault o navegador não devolve o WebGL.
    const onLost = (event: Event) => {
      event.preventDefault();
      stop();
    };

    start();
    element.addEventListener("webglcontextlost", onLost);
    element.addEventListener("webglcontextrestored", start);
    return () => {
      element.removeEventListener("webglcontextlost", onLost);
      element.removeEventListener("webglcontextrestored", start);
      stop();
    };
  }, []);

  useEffect(() => {
    wallpaper.current?.update({ theme, pan: section });
  }, [theme, section]);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
