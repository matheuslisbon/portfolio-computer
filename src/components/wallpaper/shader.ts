export const vertexShader = /* glsl */ `#version 300 es
  in vec2 corner;
  void main() {
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`;

/** Paisagem em camadas: céu, estrelas, astro, aurora, montanhas com névoa e pinheiros. */
export const fragmentShader = /* glsl */ `#version 300 es
  precision highp float;

  uniform vec2 size;
  uniform float time;
  uniform float pan;
  uniform vec2 pointer;
  uniform vec3 top, middle, horizon, orb, far, near, aurora;
  // x: estrelas, y: aurora, z: planeta, w: brilho do astro
  uniform vec4 levels;
  // x: pássaros, y: vaga-lumes
  uniform vec2 life;
  // Entrada: 0 com as montanhas abaixo da tela, 1 com todas no lugar
  uniform float intro;
  out vec4 color;

  float hash(float n) {
    return fract(sin(n * 127.1) * 43758.5453);
  }

  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(float x) {
    float i = floor(x);
    float f = fract(x);
    return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f));
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash2(i), hash2(i + vec2(1, 0)), f.x),
      mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x),
      f.y
    );
  }

  float fbm2(vec2 p) {
    float sum = 0.0;
    float amount = 0.5;
    for (int i = 0; i < 4; i++) {
      sum += amount * noise2(p);
      p = p * 2.03 + 17.0;
      amount *= 0.5;
    }
    return sum;
  }

  // Perfil de montanha: picos agudos, com detalhes menores somados.
  float ridge(float x, float seed) {
    float sum = 0.0;
    float amount = 0.55;
    float total = 0.0;
    for (int i = 0; i < 6; i++) {
      float n = noise(x + seed);
      n = 1.0 - abs(n * 2.0 - 1.0);
      sum += amount * n;
      total += amount;
      x = x * 2.07 + 5.3;
      amount *= 0.46;
    }
    return sum / total;
  }

  vec3 starField(vec2 p, float scale, float density) {
    vec2 cell = floor(p * scale);
    vec2 local = fract(p * scale) - 0.5;
    float seed = hash2(cell);
    if (seed > density) return vec3(0.0);
    vec2 offset = (vec2(hash2(cell + 3.1), hash2(cell + 7.7)) - 0.5) * 0.7;
    float distance = length(local - offset) / scale * size.y;
    float radius = 0.5 + 1.0 * hash2(cell + 1.7);
    float twinkle = 0.7 + 0.3 * sin(time * (0.6 + seed * 20.0) + seed * 900.0);
    return mix(vec3(1.0), orb, hash2(cell + 9.2)) * smoothstep(radius + 0.7, radius - 0.4, distance) * twinkle * (0.35 + 0.65 * hash2(cell + 5.5));
  }

  // Pinheiros na borda da montanha: galhos em degraus.
  float pines(vec2 p, float ground, float scale, float seed) {
    float inside = 0.0;
    for (int k = 0; k < 2; k++) {
      float x = p.x * scale + seed + float(k) * 0.53;
      float cell = floor(x);
      float height = (0.75 + 1.25 * hash(cell + seed * 3.0)) / scale * 1.7;
      float t = (p.y - ground + 0.006) / height;
      // O vento balança mais a ponta do que a base.
      float wind = sin(time * 1.1 + cell * 0.7 + p.x * 3.0) + 0.5 * sin(time * 2.3 + cell * 1.9);
      x += max(t, 0.0) * max(t, 0.0) * wind * 0.035;
      if (t > 1.0 || t < -0.5) continue;
      float center = 0.5 + (hash(cell + 41.0) - 0.5) * 0.3;
      float branch = 0.55 + 0.45 * fract(-t * 6.0);
      float halfWidth = max(0.02, (1.0 - t) * 0.42 * branch);
      float edge = scale / size.y;
      inside = max(inside, smoothstep(halfWidth + edge, halfWidth - edge, abs(x - cell - center)));
    }
    return inside;
  }

  // Estrela cadente: risca o céu no começo de cada ciclo de 6 segundos.
  float meteor(vec2 p, float aspect) {
    float cycle = floor(time / 6.0);
    float t = fract(time / 6.0) / 0.13;
    if (t > 1.0) return 0.0;
    vec2 start = vec2(aspect * (0.15 + 0.7 * hash(cycle)), 0.8 + 0.16 * hash(cycle + 5.0));
    vec2 way = normalize(vec2(hash(cycle + 9.0) > 0.5 ? 1.0 : -1.0, -0.42));
    vec2 q = p - start - way * t * 0.55;
    float along = dot(q, -way);
    float across = length(q + way * clamp(along, 0.0, 0.16));
    return smoothstep(0.0022, 0.0, across) * (1.0 - clamp(along / 0.16, 0.0, 1.0)) * sin(t * 3.1416);
  }

  // Bando de pássaros que atravessa a tela batendo as asas.
  float birds(vec2 p, float aspect) {
    float sum = 0.0;
    float travel = fract(time / 48.0) * (aspect + 0.6) - 0.3;
    for (int i = 0; i < 7; i++) {
      float n = float(i);
      float rank = ceil(n / 2.0);
      float wing = mod(n, 2.0) * 2.0 - 1.0;
      vec2 place = vec2(travel - rank * 0.034, 0.6 + 0.02 * sin(time * 0.3) + (n == 0.0 ? 0.0 : wing) * rank * 0.02);
      place += 0.006 * vec2(sin(time * 0.7 + n * 2.0), cos(time * 0.9 + n * 1.3));
      vec2 q = (p - place) / (0.0105 + 0.003 * hash(n + 2.0));
      float x = abs(q.x);
      if (x > 1.2 || abs(q.y) > 1.5) continue;
      float flap = sin(time * (5.0 + hash(n)) + n * 1.7);
      float curve = flap * 0.55 * x - 0.3 * x * x;
      float width = 0.16 * (1.0 - x) + 0.03;
      sum = max(sum, smoothstep(width + 0.12, width - 0.02, abs(q.y - curve)) * smoothstep(1.05, 0.95, x));
    }
    return sum;
  }

  // Vaga-lumes sobre os pinheiros, cada um no seu ritmo.
  float fireflies(vec2 p, float aspect) {
    if (p.y > 0.36) return 0.0;
    float sum = 0.0;
    for (int i = 0; i < 16; i++) {
      float n = float(i);
      vec2 place = vec2(aspect * hash(n + 31.0), 0.07 + 0.2 * hash(n + 57.0));
      place += vec2(sin(time * 0.21 + n * 4.0) * 0.05, sin(time * 0.33 + n * 2.0) * 0.025);
      float pulse = smoothstep(0.1, 1.0, sin(time * (0.6 + 0.5 * hash(n)) + n * 5.0));
      vec2 q = p - place;
      sum += pulse * (exp(-dot(q, q) * 90000.0 / 1.6) + 0.22 * exp(-dot(q, q) * 5000.0));
    }
    return sum;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / size.y;
    float aspect = size.x / size.y;
    float pixel = 1.5 / size.y;
    vec2 drift = pointer * vec2(0.012, 0.006);
    // Em telas em pé o astro sobe, para ficar acima do texto.
    float wide = smoothstep(0.9, 1.3, aspect);
    vec2 center = vec2(aspect * mix(0.82, 0.83, wide), mix(0.945, 0.79, wide)) + drift * 0.6 - vec2(pan * 0.02, 0.0);
    float radius = mix(0.085, 0.12, wide) * mix(0.62, 1.0, levels.z);

    // Céu
    vec3 sky = mix(horizon, middle, smoothstep(0.24, 0.62, uv.y));
    sky = mix(sky, top, smoothstep(0.5, 1.05, uv.y));
    float cloud = fbm2(vec2(uv.x * 1.6 + time * 0.006, uv.y * 3.4 + 4.0));
    sky = mix(sky, mix(horizon, middle, 0.45), smoothstep(0.45, 0.85, cloud) * 0.45 * smoothstep(1.0, 0.45, uv.y));
    vec2 starPlace = uv + drift * 0.3;
    vec3 stars = starField(starPlace, 24.0, 0.2) + starField(starPlace + 4.0, 62.0, 0.2) * 0.5;
    sky += stars * levels.x * smoothstep(0.36, 0.7, uv.y);
    sky += mix(orb, vec3(1.0), 0.6) * meteor(uv, aspect) * levels.x;

    // Aurora: cortinas de luz com raios verticais
    for (int i = 0; i < 3 && levels.y > 0.001; i++) {
      float n = float(i);
      float x = uv.x * (1.1 + n * 0.35) + n * 7.0;
      float base = 0.58 + n * 0.09 + 0.09 * sin(x * 1.7 + time * 0.09 + n) + 0.05 * sin(x * 4.1 - time * 0.13);
      float above = uv.y - base;
      float curtain = smoothstep(-0.025, 0.02, above) * exp(-max(above, 0.0) * (7.0 - n));
      float rays = 0.45 + 0.55 * noise(x * 16.0 + sin(time * 0.15 + n) * 2.0) * (0.6 + 0.4 * noise(x * 47.0 - time * 0.3));
      sky += mix(aurora, middle * 2.0, clamp(above * 2.6, 0.0, 1.0)) * curtain * rays * levels.y * (0.75 - n * 0.15);
    }

    // Astro
    vec2 q = uv - center;
    float d = length(q);
    sky += orb * levels.w * (0.55 * exp(-max(d - radius, 0.0) * 7.0) + 0.35 * exp(-max(d - radius, 0.0) * 26.0));
    float disc = smoothstep(radius + pixel, radius - pixel, d);
    vec3 normal = vec3(q / radius, sqrt(max(0.0, 1.0 - dot(q, q) / (radius * radius))));
    float light = clamp(dot(normal, normalize(vec3(-0.65, 0.55, 0.5))), 0.0, 1.0);
    vec2 tilted = mat2(0.94, -0.34, 0.34, 0.94) * normal.xy;
    float bands = fbm2(vec2(tilted.x * 1.4 + time * 0.01, tilted.y * 7.0 + 2.0 * noise2(tilted * 2.5)));
    vec3 planet = mix(middle * 1.5, orb, smoothstep(0.25, 0.75, bands)) * (0.05 + 1.05 * pow(light, 0.8));
    planet += orb * pow(1.0 - normal.z, 3.0) * (0.15 + light) * 0.7;
    vec3 star = mix(orb, vec3(1.0), 0.45 * normal.z);
    sky = mix(sky, mix(star, planet, levels.z), disc);

    // Anel: a metade de trás fica escondida pelo planeta, que faz sombra nela
    vec2 r = mat2(0.94, -0.34, 0.34, 0.94) * q / radius;
    float ring = length(vec2(r.x, r.y * 4.6));
    float ringBand = smoothstep(1.4, 1.46, ring) * smoothstep(2.25, 2.1, ring);
    ringBand *= 0.35 + 0.65 * noise(ring * 26.0);
    ringBand *= 1.0 - 0.85 * smoothstep(1.79, 1.81, ring) * smoothstep(1.87, 1.85, ring);
    float front = step(r.y, 0.0);
    float shade = mix(1.0, 0.25, smoothstep(0.1, 0.9, r.x) * smoothstep(2.0, 1.2, r.x) * (1.0 - front));
    sky = mix(sky, mix(orb, vec3(1.0), 0.25) * shade, ringBand * 0.75 * levels.z * max(front, 1.0 - disc));

    // Montanhas, de trás para a frente
    sky = mix(sky, mix(near, middle, 0.25), birds(uv, aspect) * life.x * 0.85);
    vec3 scene = sky;
    for (int i = 0; i < 6; i++) {
      float n = float(i);
      float depth = n / 5.0;
      float slide = (pan * 0.05 + drift.x * 1.5) * (0.3 + depth * 2.2);
      // A câmera anda devagar para o lado: as montanhas da frente passam mais rápido.
      float x = uv.x + slide + time * mix(0.0008, 0.0065, depth * depth);
      float shape = ridge(x * mix(2.3, 1.1, depth), n * 13.7 + 2.0);
      float height = mix(0.24, 0.015, depth) + mix(0.3, 0.13, depth) * shape + drift.y * depth;
      // Na entrada, cada camada sobe um pouco depois da anterior.
      float risen = smoothstep(n * 0.09, 0.5 + n * 0.1, intro);
      height -= (1.0 - risen) * (0.3 + 0.25 * depth);
      float under = height - uv.y;

      float mask = smoothstep(-pixel, pixel, under);
      if (i >= 4) mask = max(mask, pines(vec2(x, uv.y), height, mix(46.0, 26.0, depth * 5.0 - 4.0), n * 11.0));
      // Acima da montanha não há rocha: pula a parte cara.
      if (mask <= 0.0) continue;

      vec3 rock = mix(far, near, pow(depth, 0.75));
      // Encostas viradas para o astro recebem luz.
      // O deslocamento com a altura desenha esporões na diagonal, e não listras.
      float spur = x + under * (noise(x * 7.0 + n) - 0.5) * 2.4 + 0.02 * fbm2(vec2(x, uv.y) * 14.0);
      float slope = ridge((spur + 0.012) * mix(2.3, 1.1, depth), n * 13.7 + 2.0) - ridge(spur * mix(2.3, 1.1, depth), n * 13.7 + 2.0);
      float facing = clamp(slope * clamp((center.x - uv.x) * 4.0, -1.0, 1.0) * 12.0, -1.0, 1.0);
      float texture = fbm2(vec2(x * 9.0 + n * 5.0, under * 16.0));
      // Sombras de nuvens que atravessam as encostas.
      rock *= 0.88 + 0.24 * smoothstep(0.3, 0.7, noise(x * 2.2 - time * 0.05 + n * 3.0));
      rock += orb * (0.16 * max(facing, 0.0) + 0.05 * (texture - 0.5)) * (1.0 - depth * 0.85) * smoothstep(0.3, 0.0, under);
      rock *= 1.0 + 0.28 * min(facing, 0.0) * (1.0 - depth);
      rock += orb * 0.22 * smoothstep(0.008, 0.0, under) * (1.0 - depth) * exp(-abs(center.x - uv.x) * 1.6);
      // Névoa no pé de cada montanha
      float fog = fbm2(vec2(x * 2.4 - time * 0.035 * (1.0 + n * 0.5), uv.y * 5.0 + n));
      rock = mix(rock, mix(horizon, far, 0.35), (1.0 - depth) * smoothstep(0.02, 0.24, under) * (0.45 + 0.5 * fog));

      scene = mix(scene, rock, mask);
    }

    scene += mix(orb, vec3(1.0, 0.85, 0.45), 0.65) * fireflies(uv, aspect) * life.y * intro;

    // Granulado leve: evita faixas visíveis no degradê.
    scene += (hash2(gl_FragCoord.xy + fract(time)) - 0.5) / 128.0;
    color = vec4(scene, 1.0);
  }
`;
