import type { ThemeId } from "@/lib/themes";

type Color = `#${string}`;

type Palette = {
  colors: { top: Color; middle: Color; horizon: Color; orb: Color; far: Color; near: Color; aurora: Color };
  /** Intensidades de 0 a 1. */
  levels: { stars: number; aurora: number; planet: number; glow: number; birds: number; fireflies: number };
};

/** Cores da paisagem em cada tema. planet: 1 é um planeta com anel; 0, um sol ou lua. */
export const palettes: Record<ThemeId, Palette> = {
  nebula: {
    colors: {
      top: "#070518",
      middle: "#1d1250",
      horizon: "#8a4fc4",
      orb: "#c9a2ff",
      far: "#5b3a9c",
      near: "#080513",
      aurora: "#5b7cff",
    },
    levels: { stars: 1, aurora: 0.12, planet: 1, glow: 0.45, birds: 0, fireflies: 0.8 },
  },
  aurora: {
    colors: {
      top: "#02090f",
      middle: "#05262e",
      horizon: "#1c7a6c",
      orb: "#d8fff0",
      far: "#17594f",
      near: "#020c0b",
      aurora: "#3dffa8",
    },
    levels: { stars: 0.9, aurora: 1, planet: 0, glow: 0.22, birds: 0, fireflies: 1 },
  },
  sunset: {
    colors: {
      top: "#1d0b26",
      middle: "#7a2442",
      horizon: "#ff8a4c",
      orb: "#ffd59a",
      far: "#a23c4a",
      near: "#12060c",
      aurora: "#ff5f7a",
    },
    levels: { stars: 0.35, aurora: 0, planet: 0, glow: 0.8, birds: 1, fireflies: 0.5 },
  },
  black: {
    colors: {
      top: "#000000",
      middle: "#050505",
      horizon: "#242424",
      orb: "#e8e8e8",
      far: "#1c1c1c",
      near: "#000000",
      aurora: "#ffffff",
    },
    levels: { stars: 0.8, aurora: 0, planet: 0, glow: 0.12, birds: 0, fireflies: 0 },
  },
  light: {
    colors: {
      top: "#c3d3f7",
      middle: "#e2e3fb",
      horizon: "#fff1e8",
      orb: "#ffffff",
      far: "#d3cff0",
      near: "#9a91cf",
      aurora: "#ffffff",
    },
    levels: { stars: 0, aurora: 0, planet: 0, glow: 0.22, birds: 1, fireflies: 0 },
  },
};
