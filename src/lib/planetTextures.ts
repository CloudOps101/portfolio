/**
 * Procedural planet surfaces, generated once in the browser as equirectangular
 * textures. Noise is sampled on the unit sphere so the maps wrap seamlessly and
 * do not pinch at the poles.
 */

export type PlanetKind = "mars" | "saturn" | "neptune" | "earth";

export const TW = 384;
export const TH = 192;

export type PlanetTexture = {
  /** RGB packed 0xRRGGBB per texel */
  color: Uint32Array;
  /** optional second layer (clouds), 0–255 coverage */
  clouds?: Uint8Array;
  /** optional night-side city lights, 0–255 */
  lights?: Uint8Array;
};

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed: number) {
  const rand = rng(seed);
  const perm = new Uint8Array(512);
  const vals = new Float32Array(256);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  for (let i = 0; i < 256; i++) vals[i] = rand();
  const h = (x: number, y: number, z: number) => vals[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

  const noise = (x: number, y: number, z: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const zi = Math.floor(z);
    const u = fade(x - xi);
    const v = fade(y - yi);
    const w = fade(z - zi);
    const l = (a: number, b: number, t: number) => a + (b - a) * t;
    return l(
      l(l(h(xi, yi, zi), h(xi + 1, yi, zi), u), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
      l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v),
      w,
    );
  };

  /** fractal noise in 0..1 */
  return (x: number, y: number, z: number, octaves = 5, lac = 2.03, gain = 0.5) => {
    let amp = 0.5;
    let f = 1;
    let sum = 0;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += amp * noise(x * f + o * 17.1, y * f - o * 9.3, z * f + o * 3.7);
      norm += amp;
      amp *= gain;
      f *= lac;
    }
    return sum / norm;
  };
}

type Ctx = { x: number; y: number; z: number; lat: number; u: number; v: number };

function forEachTexel(fn: (c: Ctx, i: number) => void) {
  const c: Ctx = { x: 0, y: 0, z: 0, lat: 0, u: 0, v: 0 };
  for (let j = 0; j < TH; j++) {
    const v = (j + 0.5) / TH;
    const lat = (0.5 - v) * Math.PI;
    const cl = Math.cos(lat);
    c.y = Math.sin(lat);
    c.lat = lat;
    c.v = v;
    for (let i = 0; i < TW; i++) {
      const u = (i + 0.5) / TW;
      const lon = (u - 0.5) * Math.PI * 2;
      c.x = cl * Math.sin(lon);
      c.z = cl * Math.cos(lon);
      c.u = u;
      fn(c, j * TW + i);
    }
  }
}

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const pack = (c: number[]) => (clamp(Math.round(c[0]), 0, 255) << 16) | (clamp(Math.round(c[1]), 0, 255) << 8) | clamp(Math.round(c[2]), 0, 255);

/** Ramp through colour stops [t, [r,g,b]] */
function ramp(stops: [number, number[]][], t: number) {
  if (t <= stops[0][0]) return stops[0][1];
  for (let k = 1; k < stops.length; k++) {
    if (t <= stops[k][0]) {
      const [t0, c0] = stops[k - 1];
      const [t1, c1] = stops[k];
      return mix(c0, c1, (t - t0) / (t1 - t0));
    }
  }
  return stops[stops.length - 1][1];
}

function mars(): PlanetTexture {
  const n = makeNoise(11);
  const n2 = makeNoise(23);
  const color = new Uint32Array(TW * TH);
  const rand = rng(5);
  const craters = Array.from({ length: 70 }, () => {
    const a = rand() * Math.PI * 2;
    const y = rand() * 1.7 - 0.85;
    const r = Math.sqrt(1 - y * y);
    return { x: r * Math.sin(a), y, z: r * Math.cos(a), s: 0.02 + Math.pow(rand(), 3) * 0.11 };
  });
  forEachTexel((c, i) => {
    const base = n(c.x * 2.2, c.y * 2.2, c.z * 2.2, 6);
    const dark = smooth(0.5, 0.66, n2(c.x * 1.6 + 4, c.y * 1.6, c.z * 1.6, 4)); // dark albedo regions
    const fine = n(c.x * 9, c.y * 9, c.z * 9, 3);
    let col = ramp(
      [
        [0.25, [96, 40, 22]],
        [0.45, [158, 72, 38]],
        [0.6, [196, 106, 60]],
        [0.75, [222, 150, 98]],
      ],
      base + (fine - 0.5) * 0.18,
    );
    col = mix(col, [74, 36, 26], dark * 0.55);
    // craters: darker floor, bright rim
    let shade = 0;
    for (const k of craters) {
      const d = Math.hypot(c.x - k.x, c.y - k.y, c.z - k.z) / k.s;
      if (d < 1.25) {
        if (d < 0.85) shade -= 0.22 * (1 - d / 0.85) + 0.06;
        else shade += 0.14 * (1 - Math.abs(d - 1.02) / 0.23);
      }
    }
    col = col.map((v) => v * (1 + shade));
    // polar ice caps with ragged edges
    const cap = smooth(0.86, 0.9, Math.abs(c.y) + (n2(c.x * 6, c.y * 6, c.z * 6, 3) - 0.5) * 0.12);
    col = mix(col, [238, 232, 226], cap);
    color[i] = pack(col);
  });
  return { color };
}

function saturn(): PlanetTexture {
  const n = makeNoise(31);
  const color = new Uint32Array(TW * TH);
  forEachTexel((c, i) => {
    const warp = (n(c.x * 3, c.y * 3, c.z * 3, 4) - 0.5) * 0.06;
    const lat = c.y + warp;
    const bands = Math.sin(lat * 26) * 0.5 + Math.sin(lat * 61 + 1.3) * 0.25 + Math.sin(lat * 9) * 0.35;
    let col = ramp(
      [
        [-1, [176, 142, 98]],
        [-0.3, [205, 176, 128]],
        [0.3, [228, 207, 160]],
        [1, [242, 226, 188]],
      ],
      bands,
    );
    // warmer equator, bluish-grey north pole like Cassini images
    col = mix(col, [236, 210, 158], smooth(0.35, 0, Math.abs(c.y)) * 0.35);
    col = mix(col, [126, 140, 150], smooth(0.75, 0.98, c.y) * 0.7);
    const grain = (n(c.x * 14, c.y * 40, c.z * 14, 2) - 0.5) * 16;
    color[i] = pack(col.map((v) => v + grain));
  });
  return { color };
}

function neptune(): PlanetTexture {
  const n = makeNoise(47);
  const color = new Uint32Array(TW * TH);
  forEachTexel((c, i) => {
    const warp = (n(c.x * 2.5, c.y * 2.5, c.z * 2.5, 4) - 0.5) * 0.12;
    const lat = c.y + warp;
    const bands = Math.sin(lat * 14) * 0.5 + Math.sin(lat * 37 + 0.7) * 0.2;
    let col = ramp(
      [
        [-0.8, [30, 62, 160]],
        [0, [52, 102, 206]],
        [0.7, [88, 146, 232]],
      ],
      bands,
    );
    col = mix(col, [22, 44, 120], smooth(0.55, 0.95, Math.abs(c.y)) * 0.6);
    // Great Dark Spot with a bright companion cloud
    const dx = (c.u - 0.32) * 2.2;
    const dy = (c.v - 0.64) * 4.2;
    const spot = smooth(0.13, 0.06, Math.hypot(dx, dy));
    col = mix(col, [16, 34, 96], spot * 0.85);
    // high white cirrus streaks
    const streak = smooth(0.62, 0.78, n(c.x * 3, c.y * 22, c.z * 3, 4)) * smooth(0.75, 0.2, Math.abs(c.y));
    const comp = smooth(0.09, 0.02, Math.hypot((c.u - 0.36) * 3, (c.v - 0.705) * 7));
    col = mix(col, [226, 238, 255], Math.min(1, streak * 0.75 + comp * 0.9));
    color[i] = pack(col);
  });
  return { color };
}

function earth(): PlanetTexture {
  const land = makeNoise(3);
  const det = makeNoise(9);
  const cl = makeNoise(77);
  const color = new Uint32Array(TW * TH);
  const clouds = new Uint8Array(TW * TH);
  const lights = new Uint8Array(TW * TH);
  forEachTexel((c, i) => {
    const h = land(c.x * 1.5, c.y * 1.5, c.z * 1.5, 7) + (det(c.x * 6, c.y * 6, c.z * 6, 3) - 0.5) * 0.08;
    const sea = 0.52;
    const absLat = Math.abs(c.y);
    let col: number[];
    if (h < sea) {
      const depth = smooth(sea, 0.3, h);
      col = mix([38, 110, 168], [8, 30, 78], depth);
    } else {
      const e = smooth(sea, 0.78, h);
      const dry = smooth(0.15, 0.35, absLat) * smooth(0.55, 0.3, absLat) * det(c.x * 3, c.y * 3, c.z * 3, 3);
      col = ramp(
        [
          [0, [58, 104, 52]],
          [0.35, [86, 122, 62]],
          [0.65, [132, 118, 80]],
          [1, [168, 156, 138]],
        ],
        e,
      );
      col = mix(col, [196, 168, 112], smooth(0.35, 0.6, dry));
      const city = det(c.x * 40, c.y * 40, c.z * 40, 2);
      lights[i] = Math.round(255 * smooth(0.62, 0.8, city) * smooth(0.75, 0.2, absLat) * smooth(sea, sea + 0.04, h));
    }
    const ice = smooth(0.82, 0.88, absLat + (det(c.x * 5, c.y * 5, c.z * 5, 3) - 0.5) * 0.1);
    col = mix(col, [236, 242, 248], ice);
    color[i] = pack(col);
    // swirling cloud bands, denser at mid latitudes and the ITCZ
    const sw = cl(c.x * 2 + c.y, c.y * 5, c.z * 2 - c.y, 6);
    const band = 0.6 + 0.4 * Math.cos(c.lat * 6);
    clouds[i] = Math.round(255 * smooth(0.5, 0.72, sw * (0.85 + 0.2 * band)));
  });
  return { color, clouds, lights };
}

const cache = new Map<PlanetKind, PlanetTexture>();

export function getTexture(kind: PlanetKind) {
  let t = cache.get(kind);
  if (!t) {
    t = kind === "mars" ? mars() : kind === "saturn" ? saturn() : kind === "neptune" ? neptune() : earth();
    cache.set(kind, t);
  }
  return t;
}
