// Hand-rolled SVG charts: donut, month bars, 3-month trend line.
import { money } from "./format.js";

function svgEl(html) { return `<svg viewBox="0 0 100 70" role="img">${html}</svg>`; }

/** Donut of category spend. slices: [{label, value, color}] */
export function donut(slices, total) {
  const cx = 35, cy = 35, r = 26, sw = 12;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const segs = slices.filter((s) => s.value > 0).map((s) => {
    const frac = s.value / Math.max(total, 1);
    const len = frac * c;
    const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${sw}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
    return seg;
  }).join("");
  return svgEl(
    segs +
    `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="7" font-weight="700" fill="#26302b">${money(total, { whole: true })}</text>` +
    `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="4" fill="#5c6a61">spent this month</text>`,
    100, 70
  );
}

/** Vertical bars, one per month. bars: [{label, value}] */
export function bars(barsIn) {
  const max = Math.max(...barsIn.map((b) => b.value), 1);
  const bw = 76 / barsIn.length;
  const cols = barsIn.map((b, i) => {
    const h = (b.value / max) * 48;
    const x = 12 + i * bw;
    return `<rect x="${x}" y="${58 - h}" width="${bw - 3}" height="${h}" rx="1.5" fill="#245c3d"/>` +
      `<text x="${x + (bw - 3) / 2}" y="64" text-anchor="middle" font-size="3.6" fill="#5c6a61">${b.label}</text>` +
      `<text x="${x + (bw - 3) / 2}" y="${54 - h}" text-anchor="middle" font-size="3.4" fill="#26302b">${money(b.value, { whole: true })}</text>`;
  }).join("");
  return svgEl(`<line x1="12" y1="58" x2="90" y2="58" stroke="#e5ddcc" stroke-width=".5"/>${cols}`, 100, 70);
}

/** Trend line over the last 3 months of a metric. points: [{label, value}] */
export function trend(points, { color = "#c96f2c" } = {}) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const step = 76 / Math.max(points.length - 1, 1);
  const xy = points.map((p, i) => [12 + i * step, 52 - (p.value / max) * 38]);
  const path = xy.map(([x, y], i) => (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
  const dots = xy.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${color}"/>`).join("");
  const labels = points.map((p, i) => `<text x="${xy[i][0].toFixed(1)}" y="64" text-anchor="middle" font-size="3.6" fill="#5c6a61">${p.label}</text>`).join("");
  return svgEl(
    `<line x1="12" y1="58" x2="90" y2="58" stroke="#e5ddcc" stroke-width=".5"/>` +
    `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.4"/>${dots}${labels}`, 100, 70
  );
}

export function legend(slices) {
  return '<div class="legend">' + slices.filter((s) => s.value > 0).map((s) =>
    `<span><span class="swatch" style="background:${s.color}"></span>${s.name} · ${money(s.value, { whole: true })}</span>`
  ).join("") + "</div>";
}
