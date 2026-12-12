// Three-scale nomogram with scales on any curves, for Index Line.
//
// Each scale is a curve: s.pos(v) gives the point [x, y] (in drawing
// units) of the value v. Two scales carry rings, the inputs; the third is
// read where the line through the two rings crosses it. Three values
// satisfy the chart's relation when their three points lie on one line,
// which is all a nomogram is: a determinant
//   | x1(u) y1(u) 1 |
//   | x2(v) y2(v) 1 | = 0,
//   | x3(w) y3(w) 1 |
// with each row in one variable. Parallel straight rulers are the special
// case where every x is constant; here a scale whose x changes with its
// value is drawn as a curve, and its ticks stand square to it.
//
// cfg.inputs: [key, key]; cfg.output: key; cfg.scales[key] = {
//   pos, min, max, value, step, bigStep, label, fmt,
//   grads: [{ side: 1 | -1, ticks: [{ v, label?, cls? }], className }],
//   name: [lines], nameAt: [x, y], nameAnchor, unit, unitAt: [x, y],
//   ext: [lo, hi] (a dashed continuation of the curve past its range),
//   bands: [{ from, to, cls }] (strips beside the scale, on side bandSide) }
// A side of 1 puts the ticks to the left of the direction of increasing
// value, -1 to the right.

const NS = "http://www.w3.org/2000/svg";

function el(name, attrs, parent) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

// Unit normal to a scale at v, pointing to the left of increasing value.
function normal(s, v) {
  const h = (s.max - s.min) * 1e-4;
  const [x1, y1] = s.pos(v - h), [x2, y2] = s.pos(v + h);
  const dx = x2 - x1, dy = y2 - y1, n = Math.hypot(dx, dy) || 1;
  return [dy / n, -dx / n];
}

function pathOf(s, lo, hi, n = 160) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const [x, y] = s.pos(lo + ((hi - lo) * i) / n);
    d += `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
  }
  return d;
}

export function curved(svg, cfg, onChange) {
  const { width: W, height: H, scales } = cfg;
  const [kA, kB] = cfg.inputs;
  const kOut = cfg.output;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("nomo", "curved");

  const layer = el("g", { class: "scales" }, svg);
  const drawn = {};
  for (const [key, s] of Object.entries(scales)) {
    const g = el("g", { class: `scale${s.className ? " " + s.className : ""}` }, layer);
    drawn[key] = g;
    for (const b of s.bands || []) {
      const side = s.bandSide ?? -1;
      const [nx, ny] = normal(s, (b.from + b.to) / 2);
      const off = s.bandOffset ?? 4, wide = s.bandWidth ?? 8;
      const p1 = s.pos(b.from), p2 = s.pos(b.to);
      const pts = [
        [p1[0] + side * nx * off, p1[1] + side * ny * off],
        [p2[0] + side * nx * off, p2[1] + side * ny * off],
        [p2[0] + side * nx * (off + wide), p2[1] + side * ny * (off + wide)],
        [p1[0] + side * nx * (off + wide), p1[1] + side * ny * (off + wide)],
      ];
      el("polygon", { points: pts.map((p) => p.join(",")).join(" "), class: `band ${b.cls || ""}` }, g);
    }
    if (s.ext) el("path", { d: pathOf(s, s.ext[0], s.ext[1]), class: "axis ext" }, g);
    el("path", { d: pathOf(s, s.min, s.max), class: s.axisClass || "axis" }, g);
    for (const grad of s.grads || []) {
      const gg = el("g", { class: grad.className || "" }, g);
      for (const t of grad.ticks) {
        const [x, y] = s.pos(t.v);
        const [nx, ny] = normal(s, t.v);
        const side = grad.side ?? 1;
        const len = t.label === undefined ? (grad.minor ?? 6) : (grad.major ?? 12);
        el("line", { x1: x, y1: y, x2: x + side * nx * len, y2: y + side * ny * len, class: `tick ${t.label === undefined ? "minor" : "major"}` }, gg);
        if (t.label === undefined) continue;
        const lx = x + side * nx * (len + 5), ly = y + side * ny * (len + 5);
        const across = side * nx;
        const anchor = across > 0.35 ? "start" : across < -0.35 ? "end" : "middle";
        const dy = side * ny > 0.5 ? 12 : side * ny < -0.5 ? -2 : 4.5;
        const lab = el("text", { x: lx, y: ly + dy, class: `tick-label${t.cls ? " " + t.cls : ""}`, "text-anchor": anchor }, gg);
        lab.textContent = t.label;
      }
    }
    if (s.name) {
      const [nx, ny] = s.nameAt;
      const head = el("text", { x: nx, y: ny, class: "scale-name", "text-anchor": s.nameAnchor || "middle" }, g);
      s.name.forEach((text, i) => {
        const span = el("tspan", { x: nx, dy: i ? "1.15em" : `${-(s.name.length - 1) * 1.15}em` }, head);
        span.textContent = text;
      });
    }
    if (s.unit) {
      const unit = el("text", { x: s.unitAt[0], y: s.unitAt[1], class: "scale-unit", "text-anchor": s.nameAnchor || "middle" }, g);
      unit.textContent = s.unit;
    }
  }

  const line = el("line", { class: "index-line" }, svg);
  svg.insertBefore(line, layer);
  const cross = el("circle", { r: 5, class: "cross" }, svg);

  const state = { [kA]: scales[kA].value, [kB]: scales[kB].value };
  const clampTo = (s, v) => Math.min(s.max, Math.max(s.min, v));
  const snap = (s, v) => {
    if (s.stops) return s.stops.reduce((m, x) => (Math.abs(x - v) < Math.abs(m - v) ? x : m));
    const st = s.step || 1;
    return clampTo(s, +(Math.round(v / st) * st).toFixed(6));
  };

  function handle(key) {
    const s = scales[key];
    const g = el("g", {
      class: "handle", tabindex: "0", role: "slider",
      "aria-label": s.label, "aria-valuemin": s.min, "aria-valuemax": s.max,
    }, svg);
    // A wide invisible stroke along the scale takes the pointer.
    const hit = el("path", { d: pathOf(s, s.min, s.max), class: "hit-path" }, svg);
    svg.insertBefore(hit, line);
    const ring = el("circle", { r: 11, class: "handle-ring" }, g);
    const dot = el("circle", { r: 3.5, class: "handle-dot" }, g);
    const samples = [];
    for (let i = 0; i <= 600; i++) {
      const v = s.min + ((s.max - s.min) * i) / 600;
      samples.push([v, ...s.pos(v)]);
    }
    const nearest = (x, y) => {
      let best = samples[0], bd = Infinity;
      for (const p of samples) {
        const d = (p[1] - x) ** 2 + (p[2] - y) ** 2;
        if (d < bd) { bd = d; best = p; }
      }
      return snap(s, best[0]);
    };
    const toSvg = (evt) => {
      const pt = svg.createSVGPoint();
      pt.x = evt.clientX; pt.y = evt.clientY;
      return pt.matrixTransform(svg.getScreenCTM().inverse());
    };
    let dragging = false;
    const set = (v) => { state[key] = v; update(); };
    const start = (evt) => {
      dragging = true;
      g.focus({ preventScroll: true });
      evt.currentTarget.setPointerCapture(evt.pointerId);
      const p = toSvg(evt);
      set(nearest(p.x, p.y));
      evt.preventDefault();
    };
    const move = (evt) => { if (dragging) { const p = toSvg(evt); set(nearest(p.x, p.y)); } };
    const end = () => { dragging = false; };
    for (const target of [g, hit]) {
      target.addEventListener("pointerdown", start);
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerup", end);
      target.addEventListener("pointercancel", end);
    }
    // Arrow up moves the ring up the drawing, whichever way the scale runs.
    const upIsMore = s.pos(s.max)[1] < s.pos(s.min)[1];
    g.addEventListener("keydown", (evt) => {
      let v = state[key], dir = 0;
      if (evt.key === "ArrowUp" || evt.key === "ArrowRight") dir = upIsMore ? 1 : -1;
      else if (evt.key === "ArrowDown" || evt.key === "ArrowLeft") dir = upIsMore ? -1 : 1;
      else if (evt.key === "Home") v = s.min;
      else if (evt.key === "End") v = s.max;
      else return;
      if (dir && s.stops) {
        const i = s.stops.indexOf(v);
        v = s.stops[Math.max(0, Math.min(s.stops.length - 1, (i < 0 ? 0 : i) + dir * (evt.shiftKey ? 3 : 1)))];
      } else if (dir) v = snap(s, v + dir * (evt.shiftKey ? (s.bigStep ?? 10 * (s.step || 1)) : (s.step || 1)));
      set(clampTo(s, v));
      evt.preventDefault();
    });
    return (v) => {
      const [x, y] = s.pos(v);
      for (const c of [ring, dot]) { c.setAttribute("cx", x); c.setAttribute("cy", y); }
      g.setAttribute("aria-valuenow", v);
      g.setAttribute("aria-valuetext", s.fmt ? s.fmt(v) : String(v));
    };
  }

  const place = { [kA]: handle(kA), [kB]: handle(kB) };
  const out = scales[kOut];

  // Where the line through p and q crosses the output scale, by bisection
  // on the side of the line each end of the scale lies.
  function read(p, q) {
    const side = (v) => {
      const [x, y] = out.pos(v);
      return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
    };
    const lo0 = out.readMin ?? out.min, hi0 = out.readMax ?? out.max;
    let lo = lo0, hi = hi0;
    const sLo = side(lo), sHi = side(hi);
    if (sLo * sHi > 0) return Math.abs(sLo) < Math.abs(sHi) ? lo - 1e-9 : hi + 1e-9;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if ((side(mid) > 0) === (sLo > 0)) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function update() {
    const p = scales[kA].pos(state[kA]), q = scales[kB].pos(state[kB]);
    const w = read(p, q);
    const r = out.pos(Math.min(out.readMax ?? out.max, Math.max(out.readMin ?? out.min, w)));
    // The line runs from the far input ring past the output point.
    const pts = [p, q, r].sort((a, b) => a[0] - b[0]);
    const [x1, y1] = pts[0], [x2, y2] = pts[2];
    const ext = 16, len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    line.setAttribute("x1", x1 - ux * ext); line.setAttribute("y1", y1 - uy * ext);
    line.setAttribute("x2", x2 + ux * ext); line.setAttribute("y2", y2 + uy * ext);
    cross.setAttribute("cx", r[0]); cross.setAttribute("cy", r[1]);
    place[kA](state[kA]); place[kB](state[kB]);
    if (onChange) onChange({ ...state, [kOut]: w });
  }

  update();
  return { set(values) { Object.assign(state, values); update(); }, drawn, state };
}
