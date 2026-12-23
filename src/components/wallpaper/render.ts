import type { ThemeId } from "@/lib/themes";
import { palettes } from "./palettes";
import { fragmentShader, vertexShader } from "./shader";

const names = ["top", "middle", "horizon", "orb", "far", "near", "aurora"] as const;

const toRgb = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);

/** As cores e intensidades de um tema numa lista só, para a transição ser uma conta simples. */
function flatten(theme: ThemeId) {
  const { colors, levels } = palettes[theme];
  return [...names.flatMap((name) => toRgb(colors[name])), levels.stars, levels.aurora, levels.planet, levels.glow, levels.birds, levels.fireflies];
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  if (!gl.isContextLost()) {
    const logs = gl.getAttachedShaders(program)?.map((shader) => gl.getShaderInfoLog(shader));
    console.error("Papel de parede:", gl.getProgramInfoLog(program), logs);
  }
  return null;
}

const INTRO_SECONDS = 2.8;
/** A paisagem anda devagar: 30 quadros por segundo bastam. A folga de 4 ms absorve a variação do monitor. */
const FRAME_MS = 1000 / 30 - 4;
/** Teto de pixels desenhados (cerca de 1520x855); o navegador amplia o resto. */
const MAX_PIXELS = 1_300_000;

type State = { theme: ThemeId; pan: number };

/** Desenha a paisagem no canvas. Devolve null sem WebGL 2: fica só o degradê do CSS. */
export function startWallpaper(canvas: HTMLCanvasElement, initial: State) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  const program = gl && createProgram(gl);
  if (!gl || !program) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  // Um triângulo maior que a tela cobre tudo.
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    size: at("size"),
    time: at("time"),
    pan: at("pan"),
    pointer: at("pointer"),
    levels: at("levels"),
    life: at("life"),
    intro: at("intro"),
    colors: names.map(at),
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let target = flatten(initial.theme);
  const values = [...target];
  let { pan } = initial;
  let panTarget = pan;
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  let time = 40;
  // Negativo: espera a tela de início terminar.
  let intro = "booted" in document.documentElement.dataset ? 0 : -0.6;
  let last = performance.now();
  let frame = 0;
  let quality = 1;
  let slowFrames = 0;

  const draw = () => {
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, time);
    gl.uniform1f(uniforms.pan, pan);
    gl.uniform2f(uniforms.pointer, eased.x, eased.y);
    uniforms.colors.forEach((location, i) => gl.uniform3f(location, values[i * 3], values[i * 3 + 1], values[i * 3 + 2]));
    const l = names.length * 3;
    gl.uniform4f(uniforms.levels, values[l], values[l + 1], values[l + 2], values[l + 3]);
    gl.uniform2f(uniforms.life, values[l + 4], values[l + 5]);
    gl.uniform1f(uniforms.intro, reduced.matches ? 1 : Math.min(1, Math.max(0, intro)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    // A paisagem é suave: resolução acima disso custa caro e não aparece.
    const area = Math.max(1, canvas.clientWidth * canvas.clientHeight);
    const ratio = Math.min(window.devicePixelRatio, 1.5, Math.sqrt(MAX_PIXELS / area)) * quality;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Mudar o tamanho apaga o canvas, então redesenha já.
    draw();
  };

  /** Com uma janela cobrindo tudo, não gasta a placa de vídeo à toa. */
  const isCovered = () => {
    const front = canvas.parentElement?.querySelector<HTMLElement>(".window[data-active]");
    return !!front && front.offsetWidth >= canvas.clientWidth;
  };

  /** Em computador lento, troca nitidez por fluidez. */
  const adapt = (elapsed: number) => {
    slowFrames = elapsed > 0.045 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames < 12 || quality <= 0.35) return;
    slowFrames = 0;
    quality *= 0.7;
    resize();
  };

  const loop = (now: number) => {
    if (now - last < FRAME_MS) {
      frame = requestAnimationFrame(loop);
      return;
    }
    // O relógio do quadro pode estar um pouco antes de performance.now().
    const elapsed = Math.max(now - last, 0) / 1000;
    const delta = Math.min(elapsed, 0.1);
    last = now;
    const still = reduced.matches;
    const ease = (speed: number) => (still ? 1 : 1 - Math.exp(-speed * delta));
    if (!still) time += delta;
    intro = Math.min(1, intro + Math.min(elapsed, 0.5) / INTRO_SECONDS);
    values.forEach((value, i) => (values[i] = value + (target[i] - value) * ease(3.5)));
    pan += (panTarget - pan) * ease(2.2);
    eased.x += ((still ? 0 : pointer.x) - eased.x) * ease(3);
    eased.y += ((still ? 0 : pointer.y) - eased.y) * ease(3);
    if (!isCovered()) {
      draw();
      if (!still) adapt(elapsed);
    }
    // Parado, só redesenha quando algo muda.
    frame = still ? 0 : requestAnimationFrame(loop);
  };

  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
  };

  const observer = new ResizeObserver(() => {
    resize();
    wake();
  });

  observer.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  reduced.addEventListener("change", wake);

  return {
    update(state: State) {
      target = flatten(state.theme);
      panTarget = state.pan;
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      reduced.removeEventListener("change", wake);
      gl.deleteProgram(program);
    },
  };
}
