// Generates assets/banner.svg and assets/avatar.svg. Run: node tools/generate.mjs
import { writeFileSync } from "node:fs";

const C = { void: "#030306", cyan: "#00F0FF", magenta: "#FF2A85", violet: "#7B2CBF", gold: "#FF9E00", white: "#FFFFFF" };
const pal = [C.cyan, C.magenta, C.violet, C.gold, C.cyan, C.magenta, C.white];
let seed = 24;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const f = (n) => +n.toFixed(1);

/* ---------------- Banner 1500x500 ---------------- */
function banner() {
  const P = { x: 1130, y: 235 };
  const trails = [];
  const N = 120;
  for (let i = 0; i < N; i++) {
    const s = (i / (N - 1)) * 2 - 1 + (rnd() - 0.5) * 0.03;
    const S = { x: 520 + 160 * Math.abs(s) + rnd() * 60, y: 235 + s * 360 };
    const pinchY = P.y + s * 14;
    const E = { x: 1580, y: 235 - s * 330 + 90 + (rnd() - 0.5) * 20 };
    const k = 180 + rnd() * 80;
    const d =
      `M${f(S.x)} ${f(S.y)}C${f(S.x + 300)} ${f(S.y - s * 70)} ${f(P.x - k)} ${f(pinchY + s * 55)} ${P.x} ${f(pinchY)}` +
      `S${f(E.x - 260)} ${f(E.y + s * 40)} ${f(E.x)} ${f(E.y)}`;
    const color = pal[Math.floor(rnd() * pal.length)];
    trails.push({ d, color, w: 0.5 + rnd() * rnd() * 3, o: 0.35 + rnd() * 0.65, s });
  }
  const glow = trails.filter((_, i) => i % 4 === 0)
    .map((t) => `<path d="${t.d}" stroke="${t.color}" stroke-width="${f(t.w * 5 + 4)}" opacity="${f(t.o * 0.5)}"/>`).join("");
  const lines = trails.map((t) => `<path d="${t.d}" stroke="${t.color}" stroke-width="${f(t.w)}" opacity="${f(t.o)}"/>`).join("");
  const cores = trails.filter((_, i) => i % 3 === 0)
    .map((t) => `<path d="${t.d}" stroke="#fff" stroke-width="${f(Math.max(0.4, t.w * 0.3))}" opacity="${f(t.o * 0.8)}"/>`).join("");
  let stars = "";
  for (let i = 0; i < 90; i++) {
    const x = 760 + rnd() * 740, y = rnd() * 500;
    stars += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.3 + rnd() * 0.9)}" fill="#fff" opacity="${f(0.15 + rnd() * 0.6)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="500" viewBox="0 0 1500 500" role="img" aria-labelledby="t d">
<title id="t">Shaik Abdul Samad</title><desc id="d">Hyperspace light-trail banner for the samm24z GitHub profile</desc>
<defs>
<linearGradient id="fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".38" stop-color="#000"/><stop offset=".6" stop-color="#fff" stop-opacity=".75"/><stop offset=".8" stop-color="#fff"/></linearGradient>
<mask id="m"><rect width="1500" height="500" fill="url(#fade)"/></mask>
<filter id="b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
<radialGradient id="hot"><stop offset="0" stop-color="#fff"/><stop offset=".15" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="${C.cyan}" stop-opacity=".35"/><stop offset=".7" stop-color="${C.violet}" stop-opacity=".15"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity=".015"/></linearGradient>
<linearGradient id="rim" x1="0" x2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".5" stop-color="${C.magenta}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
</defs>
<rect width="1500" height="500" fill="${C.void}"/>
<g mask="url(#m)" fill="none" stroke-linecap="round">
<ellipse cx="${P.x}" cy="${P.y}" rx="460" ry="230" fill="url(#hot)" opacity=".5" stroke="none"/>
<g filter="url(#b1)">${glow}</g>
<g filter="url(#b2)" opacity=".6">${lines}</g>
${lines}${cores}
</g>
<g>${stars}</g>
<circle cx="${P.x}" cy="${P.y}" r="90" fill="url(#hot)"/>
<circle cx="${P.x}" cy="${P.y}" r="4" fill="#fff"/>
<rect x="56" y="96" width="680" height="308" rx="28" fill="url(#glass)" stroke="#fff" stroke-opacity=".1"/>
<rect x="56" y="96" width="680" height="308" rx="28" fill="${C.void}" fill-opacity=".55"/>
<rect x="96" y="146" width="56" height="3" rx="1.5" fill="url(#rim)"/>
<text x="94" y="236" fill="#fff" font-family="'Inter','SF Pro Display','Segoe UI',Helvetica,Arial,sans-serif" font-size="64" font-weight="800" letter-spacing="-1.5">Shaik Abdul Samad</text>
<text x="96" y="286" fill="#fff" fill-opacity=".78" font-family="'Inter','SF Pro Display','Segoe UI',Helvetica,Arial,sans-serif" font-size="24" font-weight="400" letter-spacing=".2">Developer building fast, elegant software.</text>
<text x="96" y="352" fill="${C.cyan}" font-family="'JetBrains Mono','SF Mono',Menlo,Consolas,monospace" font-size="16" letter-spacing="2.4">@SAMM24Z  //  CODE AT LIGHT SPEED</text>
</svg>
`;
}

/* ---------------- Avatar 500x500 ---------------- */
function avatar() {
  const cx = 250, cy = 250;
  let disk = "", front = "", back = "", plasma = "";
  const n = 34;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const rx = 84 + t * 108; // max 192 < 200 safe radius
    const ry = rx * 0.26;
    const col = pal[i % pal.length];
    const w = 0.6 + rnd() * 2.2 * (1 - t * 0.5);
    const o = f(0.35 + rnd() * 0.6) ;
    const a = `<ellipse cx="${cx}" cy="${cy}" rx="${f(rx)}" ry="${f(ry)}" stroke="${col}" stroke-width="${f(w)}" opacity="${o}"`;
    back += a + ` stroke-dasharray="${f(rx * 3 * (0.4 + rnd()))} ${f(rx * 1.2)}"/>`;
    front += a + ` clip-path="url(#lower)"/>`;
  }
  // lensed halo arcs wrapping over the top and under the bottom of the hole
  for (let i = 0; i < 14; i++) {
    const r = 70 + i * 3.4;
    const col = pal[i % pal.length];
    const w = f(0.7 + rnd() * 1.6);
    const o = f(0.45 + rnd() * 0.5);
    const sweep = 26 + rnd() * 10;
    const arc = (a0, a1) => {
      const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `<path d="M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)}" stroke="${col}" stroke-width="${w}" opacity="${o}"/>`;
    };
    plasma += arc(180 + sweep * 0.2 + 0, 360 - sweep * 0.2) + arc(0 + 0, 180);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500" role="img" aria-label="Gravitational lens black hole avatar">
<defs>
<radialGradient id="halo"><stop offset="0" stop-color="${C.void}" stop-opacity="0"/><stop offset=".33" stop-color="${C.magenta}" stop-opacity=".0"/><stop offset=".4" stop-color="${C.magenta}" stop-opacity=".4"/><stop offset=".6" stop-color="${C.violet}" stop-opacity=".22"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".35" stop-color="#fff"/><stop offset=".65" stop-color="${C.magenta}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
<clipPath id="safe"><circle cx="${cx}" cy="${cy}" r="200"/></clipPath>
<clipPath id="lower"><rect x="0" y="${cy}" width="500" height="250"/></clipPath>
<filter id="g1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="g2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>
<rect width="500" height="500" fill="${C.void}"/>
<g clip-path="url(#safe)">
<circle cx="${cx}" cy="${cy}" r="200" fill="url(#halo)"/>
<g fill="none" stroke-linecap="round">
<g transform="rotate(-16 ${cx} ${cy})">
<g filter="url(#g1)" opacity=".7">${back}</g>${back}
</g>
<g filter="url(#g1)" opacity=".8">${plasma}</g>${plasma}
</g>
<circle cx="${cx}" cy="${cy}" r="66" fill="${C.void}"/>
<g fill="none" stroke-linecap="round" transform="rotate(-16 ${cx} ${cy})">
<g filter="url(#g1)" opacity=".75">${front}</g>${front}
</g>
<circle cx="${cx}" cy="${cy}" r="68" fill="none" stroke="url(#ring)" stroke-width="7" filter="url(#g1)" opacity=".9"/>
<circle cx="${cx}" cy="${cy}" r="67" fill="none" stroke="url(#ring)" stroke-width="3.2" filter="url(#g2)"/>
<circle cx="${cx}" cy="${cy}" r="66.5" fill="none" stroke="#fff" stroke-width="1.2"/>
<circle cx="${cx}" cy="${cy}" r="64" fill="${C.void}"/>
</g>
</svg>
`;
}

writeFileSync("assets/banner.svg", banner());
writeFileSync("assets/avatar.svg", avatar());
console.log("done");
