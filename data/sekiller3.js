/* BÖLÜM 3 soru şekilleri — diferansiyel hacim/yüzey cisimleri ve Stokes konturları.
   Küçük bir çizim motoru: 3B eğik izdüşüm (x sol-aşağı, y sağ, z yukarı) ya da üstten bakış (2B).
   Cisimler: kutu, silindirik dilim, küresel dilim. Görünmeyen kenarlar kesik çizgi. Soru id'sine bağlıdır: EMAT.figs["Ex3.1"] gibi. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.figs = EMAT.figs || {};
(function () {
  const INK = "#1f2937", AXIS = "#475569", GUIDE = "#9aa5b8", BLUE = "#3b5bdb", RED = "#d9480f", GREEN = "#2f9e44", ORG = "#e67700", FILL = "#3b5bdb";
  const rad = d => d * Math.PI / 180, f1 = v => v.toFixed(1);
  const cyl = (r, p, z) => [r * Math.cos(rad(p)), r * Math.sin(rad(p)), z];
  const sph = (r, t, p) => [r * Math.sin(rad(t)) * Math.cos(rad(p)), r * Math.sin(rad(t)) * Math.sin(rad(p)), r * Math.cos(rad(t))];

  /* ---------------- çizim motoru ---------------- */
  function make(top) {
    const cmds = [];
    const api = {
      poly: (pts, o = {}) => cmds.push(Object.assign({ t: "poly", pts }, o)),
      fill: (pts, c = FILL, op = 0.13) => cmds.push({ t: "fill", pts, c, op }),
      lab: (P, txt, o = {}) => cmds.push(Object.assign({ t: "lab", P, txt }, o)),
      arr: (P, Q, o = {}) => cmds.push(Object.assign({ t: "arr", pts: [P, Q] }, o)),
      parr: (pts, o = {}) => cmds.push(Object.assign({ t: "arr", pts }, o)),   // çok noktalı çizgi + uçta ok
    };
    const raw = P => top ? [P[0], -P[1]] : [-0.5 * P[0] + P[1], 0.4 * P[0] - P[2]];
    const render = (cap, size = 300) => {
      let xs = [], ys = [];
      cmds.forEach(c => { (c.pts || [c.P]).forEach(P => { const r = raw(P); xs.push(r[0]); ys.push(r[1]); }); });
      const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
      const S = size / Math.max(maxx - minx, maxy - miny, 1e-6), pad = 55;
      const W = (maxx - minx) * S + 2 * pad, H = (maxy - miny) * S + 2 * pad;
      const pj = P => { const r = raw(P); return [(r[0] - minx) * S + pad, (r[1] - miny) * S + pad]; };
      const pt = p => f1(p[0]) + "," + f1(p[1]);
      let out = "";
      const head = (a, b, c, s = 10) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
        return `<polygon points="${pt(b)} ${pt([b[0] - s * Math.cos(t - 0.4), b[1] - s * Math.sin(t - 0.4)])} ${pt([b[0] - s * Math.cos(t + 0.4), b[1] - s * Math.sin(t + 0.4)])}" fill="${c}"/>`; };
      cmds.filter(c => c.t === "fill").forEach(c => { out += `<polygon points="${c.pts.map(P => pt(pj(P))).join(" ")}" fill="${c.c}" fill-opacity="${c.op}" stroke="none"/>`; });
      cmds.filter(c => c.t === "poly").forEach(c => {
        out += `<polyline points="${c.pts.map(P => pt(pj(P))).join(" ")}" fill="none" stroke="${c.c || INK}" stroke-width="${c.w || 1.7}" stroke-linejoin="round" stroke-linecap="round" ${c.dash ? 'stroke-dasharray="6 5"' : ""}/>`; });
      cmds.filter(c => c.t === "arr").forEach(c => {
        const q = c.pts.map(pj), n = q.length, a = q[n - 2], b = q[n - 1], col = c.c || INK, s = c.s || 10;
        const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const e = q.slice(0, n - 1).concat([[b[0] - (s - 2) * Math.cos(t), b[1] - (s - 2) * Math.sin(t)]]);
        out += `<polyline points="${e.map(pt).join(" ")}" fill="none" stroke="${col}" stroke-width="${c.w || 1.9}" stroke-linejoin="round" stroke-linecap="round"/>` + head(a, b, col, s); });
      cmds.filter(c => c.t === "lab").forEach(c => {
        const p = pj(c.P), dx = c.dx == null ? 9 : c.dx, dy = c.dy == null ? -9 : c.dy;
        out += `<text x="${f1(p[0] + dx)}" y="${f1(p[1] + dy)}" fill="${c.c || INK}" text-anchor="${c.a || "start"}" ${c.i === false ? "" : 'font-style="italic"'} ${c.b ? 'font-weight="700"' : ""} font-size="${c.s || 23}" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${c.txt}</text>`; });
      return `<figure class="fig mfig"><svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${Math.min(560, Math.round(W * 1.15))}" style="max-width:100%;height:auto" font-family="Georgia,serif">${out}</svg><figcaption>${cap}</figcaption></figure>`;
    };
    return { api, render };
  }

  /* eksenler: orijinden, uçta ok ve ad */
  const axes = (a, L, o = {}) => {
    const [lx, ly, lz] = L;
    a.arr([0, 0, 0], [lx, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, 0, 0], [0, ly, 0], { c: AXIS, w: 1.6 });
    if (lz) a.arr([0, 0, 0], [0, 0, lz], { c: AXIS, w: 1.6 });
    a.lab([lx, 0, 0], "x", { c: AXIS, dx: -4, dy: 22, a: "middle" }); a.lab([0, ly, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    if (lz) a.lab([0, 0, lz], "z", { c: AXIS, dx: 12, dy: 4 });
  };

  /* kutu: x1..x2, y1..y2, z1..z2 ; gizli köşe (x1,y1,z1) çevresi kesik çizgi */
  const box = (a, x1, x2, y1, y2, z1, z2) => {
    const V = (i, j, k) => [i ? x2 : x1, j ? y2 : y1, k ? z2 : z1];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(d => {
        if ((d[0] && i) || (d[1] && j) || (d[2] && k)) return;      // her kenarı bir kez çiz (alt ucundan)
        const A = V(i, j, k), B = V(i + d[0], j + d[1], k + d[2]);
        const hidden = (i === 0 && j === 0 && k === 0) || (d[0] && j === 0 && k === 0) || (d[1] && i === 0 && k === 0) || (d[2] && i === 0 && j === 0);
        a.poly([A, B], { dash: hidden });
      });
    }
  };

  /* silindirik dilim: ρ r1..r2, φ p1..p2, z z1..z2 */
  const cylSec = (a, r1, r2, p1, p2, z1, z2) => {
    const full = p2 - p1 >= 360, N = Math.max(10, Math.round((p2 - p1) / 5));
    const arc = (r, z, from = p1, to = p2) => { const q = []; for (let i = 0; i <= N; i++) q.push(cyl(r, from + (to - from) * i / N, z)); return q; };
    [z1, z2].forEach(z => [r1, r2].forEach(r => {
      if (r <= 0) return;
      if (full && z === z1) {                                   // alt çember: arka yarı kesik
        const q = arc(r, z, 0, 360); let seg = [], hid = q[0][0] < 0;
        q.forEach(P => { const h = P[0] < -1e-9; if (h !== hid && seg.length) { seg.push(P); a.poly(seg, { dash: hid }); seg = [P]; hid = h; } else seg.push(P); });
        a.poly(seg, { dash: hid });
      } else a.poly(arc(r, z, p1, p2));
    }));
    if (!full) [p1, p2].forEach(p => [z1, z2].forEach(z => a.poly([cyl(r1, p, z), cyl(r2, p, z)])));
    const ps = full ? [116.57, -63.43] : [p1, p2];
    ps.forEach(p => [r1, r2].forEach((r, i) => { if (r <= 0 || (r1 <= 0 && i === 0)) return; a.poly([cyl(r, p, z1), cyl(r, p, z2)], { dash: false }); }));
    if (!full && r1 <= 0) a.poly([cyl(0, 0, z1), cyl(0, 0, z2)]);
  };

  /* küresel dilim: r r1..r2, θ t1..t2, φ p1..p2 */
  const sphSec = (a, r1, r2, t1, t2, p1, p2) => {
    const full = p2 - p1 >= 360, N = 14;
    const aT = (r, p) => { const q = []; for (let i = 0; i <= N; i++) q.push(sph(r, t1 + (t2 - t1) * i / N, p)); return q; };
    const aP = (r, t) => { const q = []; for (let i = 0; i <= 30; i++) q.push(sph(r, t, p1 + (p2 - p1) * i / 30)); return q; };
    [r1, r2].forEach(r => { if (r <= 0) return;
      [p1, p2].forEach((p, i) => { if (full && i) return; a.poly(aT(r, p)); });
      [t1, t2].forEach(t => { if (Math.abs(Math.sin(rad(t))) > 1e-6) a.poly(aP(r, t)); }); });
    [t1, t2].forEach(t => (full ? [p1] : [p1, p2]).forEach(p => a.poly([sph(r1, t, p), sph(r2, t, p)])));
  };

  /* ================= Ex 3.1 · çeyrek silindir ================= */
  {
    const { api: a, render } = make(false);
    axes(a, [7.2, 7.2, 12.5]);
    cylSec(a, 0, 5, 0, 90, 0, 10);
    const face = []; for (let p = 0; p <= 90; p += 5) face.push(cyl(5, p, 0)); for (let p = 90; p >= 0; p -= 5) face.push(cyl(5, p, 10));
    a.fill(face);
    a.lab([0, 0, 0], "O", { i: false, dx: -16, dy: 22 }); a.lab([5, 0, 0], "A", { dx: -8, dy: 26, a: "middle" }); a.lab([0, 5, 0], "B", { dx: 6, dy: 24 });
    a.lab([0, 5, 10], "C", { dx: 10, dy: -4 }); a.lab([5, 0, 10], "D", { dx: -22, dy: -2 }); a.lab([0, 0, 10], "F", { dx: -22, dy: -6 });
    a.lab(cyl(5, 45, 0), "5", { i: false, dx: 6, dy: 28, c: BLUE }); a.lab([0, 0, 5], "10", { i: false, dx: -30, dy: 6, c: BLUE });
    EMAT.figs["Ex3.1"] = render("Şekil 3.7 — çeyrek silindir: yarıçap 5, yükseklik 10. A(5,0,0), B(0,5,0), C(0,5,10), D(5,0,10), F(0,0,10). Gölgeli yüzey: ABCD.", 330);
  }

  /* ================= PE 3.1 · küresel kabuk parçası ================= */
  const sphLabels = (a, R1, R2, T1, T2, P1, P2, d) => {
    const A = sph(R1, T1, P1), B = sph(R2, T1, P1), C = sph(R2, T2, P1), D = sph(R1, T2, P1);
    const E = sph(R1, T1, P2), F = sph(R2, T1, P2), G = sph(R2, T2, P2), H = sph(R1, T2, P2);
    a.lab(A, "A", d.A || { dx: -22, dy: -4 }); a.lab(B, "B", d.B || { dx: 8, dy: -8 }); a.lab(C, "C", d.C || { dx: 8, dy: 8 }); a.lab(D, "D", d.D || { dx: -22, dy: 18 });
    a.lab(E, "E", d.E || { dx: -22, dy: -8 }); a.lab(F, "F", d.F || { dx: 8, dy: -10 }); a.lab(G, "G", d.G || { dx: 8, dy: 6 }); a.lab(H, "H", d.H || { dx: -22, dy: 18 });
    return { A, B, C, D, E, F, G, H };
  };
  {
    const { api: a, render } = make(false);
    axes(a, [2.6, 2.6, 2.6]);
    sphSec(a, 3, 5, 60, 90, 45, 60);
    sphLabels(a, 3, 5, 60, 90, 45, 60, {});
    const q = []; for (let t = 60; t <= 90; t += 3) q.push(sph(3, t, 45)); for (let t = 90; t >= 60; t -= 3) q.push(sph(3, t, 60)); // r=3 yüzeyi (AEHD): A→D→H→E
    const AEHD = []; for (let p = 45; p <= 60; p += 3) AEHD.push(sph(3, 60, p)); for (let t = 60; t <= 90; t += 3) AEHD.push(sph(3, t, 60)); for (let p = 60; p >= 45; p -= 3) AEHD.push(sph(3, 90, p)); for (let t = 90; t >= 60; t -= 3) AEHD.push(sph(3, t, 45));
    a.fill(AEHD, ORG, 0.18);
    EMAT.figs["PE3.1"] = render("Şekil 3.8 — küresel kabuk parçası: 3 ≤ r ≤ 5, 60° ≤ θ ≤ 90°, 45° ≤ ϕ ≤ 60°. r = 3 yüzeyi AEHD (gölgeli), θ = 60° yüzeyi AEFB, ϕ = 45° yüzeyi ABCD.", 300);
  }

  /* ================= RQ 3.3 · küresel diferansiyel hacim (şematik, büyütülmüş) ================= */
  {
    const { api: a, render } = make(false);
    axes(a, [3.8, 5.2, 4.4]);
    sphSec(a, 3, 4.2, 35, 80, 15, 75);
    sphLabels(a, 3, 4.2, 35, 80, 15, 75, {});
    const AEHD = []; for (let p = 15; p <= 75; p += 5) AEHD.push(sph(3, 35, p)); for (let t = 35; t <= 80; t += 5) AEHD.push(sph(3, t, 75)); for (let p = 75; p >= 15; p -= 5) AEHD.push(sph(3, 80, p)); for (let t = 80; t >= 35; t -= 5) AEHD.push(sph(3, t, 15));
    a.fill(AEHD, ORG, 0.18);
    EMAT.figs["RQ3.3"] = render("Şekil 3.8 (şematik, kenarlar büyütülmüş) — küresel diferansiyel hacim. A→B: r artar (dr), A→D: θ artar (dθ), A→E: ϕ artar (dϕ). AEHD yüzeyi r = sabit (gölgeli).", 300);
    EMAT.figs["PE3.1"] = EMAT.figs["PE3.1"]; // (değişmedi)
  }

  /* ================= RQ 3.1 · kartezyen diferansiyel hacim (küp) ================= */
  {
    const { api: a, render } = make(false);
    axes(a, [3.4, 3.8, 3.4]);
    box(a, 1, 2, 1, 2, 1, 2);
    const V = (i, j, k) => [i ? 2 : 1, j ? 2 : 1, k ? 2 : 1];
    // köşe adları: yüzeyler ABCD (x yüksek), AEHD (y düşük), DCGH (z düşük), ABFE (z yüksek)
    const A = V(1, 0, 1), B = V(1, 1, 1), C = V(1, 1, 0), D = V(1, 0, 0), E = V(0, 0, 1), F = V(0, 1, 1), G = V(0, 1, 0), H = V(0, 0, 0);
    a.fill([A, B, C, D], BLUE, 0.14);
    a.lab(A, "A", { dx: -24, dy: 4 }); a.lab(B, "B", { dx: 8, dy: 4 }); a.lab(C, "C", { dx: 8, dy: 12 }); a.lab(D, "D", { dx: -24, dy: 18 });
    a.lab(E, "E", { dx: -20, dy: -8 }); a.lab(F, "F", { dx: 6, dy: -10 }); a.lab(G, "G", { dx: 8, dy: -2 }); a.lab(H, "H", { dx: -22, dy: 6 });
    EMAT.figs["RQ3.1"] = render("Şekil 3.25 — kartezyen diferansiyel hacim (küp). Köşe adları, sorudaki yüzey adlarına uyacak şekilde çizilmiştir: ABCD (x yönünde en ileri yüzey, gölgeli), AEHD, DCGH, ABFE.", 290);
  }

  /* ================= PE 3.2, PE 3.9 · kama konturu ================= */
  {
    const { api: a, render } = make(true);
    a.arr([-0.25, 0, 0], [2.7, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, -0.25, 0], [0, 2.5, 0], { c: AXIS, w: 1.6 });
    a.lab([2.7, 0, 0], "x", { c: AXIS, dx: -4, dy: 24, a: "middle" }); a.lab([0, 2.5, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    const arc = []; for (let p = 0; p <= 60; p += 3) arc.push(cyl(2, p, 0));
    a.fill([[0, 0, 0], ...arc]);
    a.parr([[0, 0, 0], [1.9, 0, 0], [2, 0, 0]], { c: BLUE, s: 11 });
    a.parr(arc.slice(0, -1).concat([arc[arc.length - 1]]), { c: BLUE, s: 11 });
    a.parr([cyl(2, 60, 0), cyl(1, 60, 0), [0, 0, 0]], { c: BLUE, s: 11 });
    a.lab([0, 0, 0], "O", { i: false, dx: -22, dy: 24 }); a.lab([2, 0, 0], "A", { dx: 6, dy: 24 }); a.lab(cyl(2, 60, 0), "B", { dx: 8, dy: -8 });
    a.lab(cyl(2, 30, 0), "ρ = 2", { dx: 14, dy: -6, c: BLUE, i: false, s: 21 }); a.lab(cyl(0.7, 30, 0), "60°", { dx: 4, dy: 6, c: ANG(), i: false, s: 20 });
    EMAT.figs["PE3.2"] = render("Şekil 3.12 — kama: 0 ≤ ρ ≤ 2, 0 ≤ ϕ ≤ 60°, z = 0 (xy düzlemi). L yolu: O → A (ϕ = 0) → A'dan B'ye yay (ρ = 2) → B'den O'ya (ϕ = 60°), saatin tersi yönünde.", 270);
    EMAT.figs["PE3.9"] = EMAT.figs["PE3.2"];
    function ANG() { return "#111827"; }
  }

  /* ================= P 3.44 · üçgen kontur ================= */
  {
    const { api: a, render } = make(true);
    a.arr([-0.3, 0, 0], [2.6, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, -0.3, 0], [0, 1.5, 0], { c: AXIS, w: 1.6 });
    a.lab([2.6, 0, 0], "x", { c: AXIS, dx: -4, dy: 24, a: "middle" }); a.lab([0, 1.5, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    a.fill([[0, 0, 0], [1, 1, 0], [2, 0, 0]]);
    a.parr([[0, 0, 0], [0.9, 0.9, 0], [1, 1, 0]], { c: BLUE, s: 11 }); a.parr([[1, 1, 0], [1.9, 0.1, 0], [2, 0, 0]], { c: BLUE, s: 11 }); a.parr([[2, 0, 0], [0.1, 0, 0], [0, 0, 0]], { c: BLUE, s: 11 });
    a.lab([0, 0, 0], "(0, 0)", { i: false, dx: -64, dy: 24, s: 20 }); a.lab([1, 1, 0], "(1, 1)", { i: false, dx: 0, dy: -14, a: "middle", s: 20 }); a.lab([2, 0, 0], "(2, 0)", { i: false, dx: 0, dy: 26, a: "middle", s: 20 });
    a.lab([0.45, 0.62, 0], "y = x", { c: BLUE, i: false, dx: -64, dy: 0, s: 20 }); a.lab([1.55, 0.62, 0], "y = 2 − x", { c: BLUE, i: false, dx: 8, dy: 0, s: 20 });
    EMAT.figs["P3.44"] = render("Şekil 3.30 — L yolu: köşeleri (0,0), (1,1), (2,0) olan üçgen; oklar saat yönündedir (soruda belirtildiği gibi).", 300);
  }

  /* ================= P 3.45 · çeyrek halka kontur ================= */
  {
    const { api: a, render } = make(true);
    a.arr([-0.25, 0, 0], [2.6, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, -0.25, 0], [0, 2.6, 0], { c: AXIS, w: 1.6 });
    a.lab([2.6, 0, 0], "x", { c: AXIS, dx: -4, dy: 24, a: "middle" }); a.lab([0, 2.6, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    const o = [], i = []; for (let p = 0; p <= 90; p += 3) o.push(cyl(2, p, 0)); for (let p = 90; p >= 0; p -= 3) i.push(cyl(1, p, 0));
    a.fill([...o, ...i]);
    a.parr([cyl(1, 0, 0), cyl(2, 0, 0)], { c: BLUE, s: 11 });
    a.parr(o.slice(0, -1).concat([o[o.length - 1]]), { c: BLUE, s: 11 });
    a.parr([cyl(2, 90, 0), cyl(1, 90, 0)], { c: BLUE, s: 11 });
    a.parr(i.slice(0, -1).concat([i[i.length - 1]]), { c: BLUE, s: 11 });
    a.lab([1, 0, 0], "ρ = 1", { i: false, dx: -14, dy: 26, a: "middle", s: 20 }); a.lab([2, 0, 0], "ρ = 2", { i: false, dx: 4, dy: 26, a: "middle", s: 20 });
    a.lab(cyl(2, 45, 0), "ϕ: 0 → π/2", { i: false, dx: 12, dy: -6, c: BLUE, s: 20 });
    EMAT.figs["P3.45"] = render("Şekil 3.31 — L konturu: 1 ≤ ρ ≤ 2, 0 ≤ ϕ ≤ π/2, z = 0. Saatin tersi yönünde dolaşılır: (1,0) → (2,0) → dış yay → (0,2) → (0,1) → iç yay.", 290);
  }

  /* ================= P 3.46 · z = 1 düzleminde kama ================= */
  {
    const { api: a, render } = make(true);
    a.arr([-0.25, 0, 0], [2.7, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, -0.25, 0], [0, 2.0, 0], { c: AXIS, w: 1.6 });
    a.lab([2.7, 0, 0], "x", { c: AXIS, dx: -4, dy: 24, a: "middle" }); a.lab([0, 2.0, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    const arc = []; for (let p = 0; p <= 45; p += 3) arc.push(cyl(2, p, 0));
    a.fill([[0, 0, 0], ...arc]);
    a.parr([[0, 0, 0], [1.9, 0, 0], [2, 0, 0]], { c: BLUE, s: 11 }); a.parr(arc, { c: BLUE, s: 11 }); a.parr([cyl(2, 45, 0), cyl(1, 45, 0), [0, 0, 0]], { c: BLUE, s: 11 });
    a.lab([0, 0, 0], "O", { i: false, dx: -22, dy: 24 }); a.lab([2, 0, 0], "ρ = 2", { i: false, dx: 4, dy: 26, a: "middle", s: 20 }); a.lab(cyl(2, 45, 0), "ϕ = 45°", { i: false, dx: 8, dy: -8, s: 20 });
    EMAT.figs["P3.46"] = render("z = 1 düzleminde açık yüzey: 0 < ρ < 2, 0 < ϕ < 45°. Sınır eğrisi saatin tersi yönünde dolaşılır (dS = + a<sub>z</sub> dρ ρ dϕ).", 270);
  }

  /* ================= hacim/yüzey cisimleri (3B) ================= */
  const reg = (id, cap, size, build) => { const { api: a, render } = make(false); build(a); EMAT.figs[id] = render(cap, size); };

  reg("P3.6", "Hacim: 2 < ρ < 5, 0 < ϕ < 30°, 0 < z < 10 (silindirik dilim).", 300, a => {
    axes(a, [6.6, 4.6, 12]); cylSec(a, 2, 5, 0, 30, 0, 10);
    a.lab(cyl(2, 0, 0), "2", { i: false, dx: -6, dy: 26, c: BLUE }); a.lab(cyl(5, 0, 0), "5", { i: false, dx: -4, dy: 26, c: BLUE }); a.lab([0, 0, 10], "10", { i: false, dx: 12, dy: -6, c: BLUE });
    a.lab(cyl(5, 30, 10), "30°", { i: false, dx: 12, dy: -6, s: 20 });
  });

  reg("P3.14", "Hacim: x = ±1, y = 0, y = 4, z = 1, z = 3 düzlemleriyle sınırlı dikdörtgen prizma.", 310, a => {
    axes(a, [2.0, 5.0, 3.8]); box(a, -1, 1, 0, 4, 1, 3);
    a.lab([1, 4, 1], "(1, 4, 1)", { i: false, dx: 6, dy: 24, s: 18 }); a.lab([-1, 0, 3], "(−1, 0, 3)", { i: false, dx: -4, dy: -10, s: 18, a: "end" });
  });

  reg("P3.35", "Hacim: 0 < x < 1, 1 < y < 2, −1 < z < 3 (dikdörtgen bölge).", 300, a => {
    axes(a, [1.9, 3.0, 3.8]); box(a, 0, 1, 1, 2, -1, 3);
    a.lab([1, 2, -1], "(1, 2, −1)", { i: false, dx: 6, dy: 22, s: 18 }); a.lab([0, 1, 3], "(0, 1, 3)", { i: false, dx: -6, dy: -8, s: 18, a: "end" });
  });

  reg("P3.13", "Yüzey: y = 1 düzleminde 0 < x < 1, 0 < z < 2 dikdörtgeni (dS = dx dz a<sub>y</sub>).", 280, a => {
    axes(a, [1.6, 2.2, 2.8]); const q = [[0, 1, 0], [1, 1, 0], [1, 1, 2], [0, 1, 2], [0, 1, 0]]; a.fill(q); a.poly(q);
    a.lab([1, 1, 0], "(1, 1, 0)", { i: false, dx: 8, dy: 22, s: 18 }); a.lab([0, 1, 2], "(0, 1, 2)", { i: false, dx: 8, dy: -8, s: 18 });
  });

  reg("P3.32", "Yüzey: ρ = 2, 0 < ϕ < π/2, 0 < z < 1 (çeyrek silindirin yan yüzeyi, dS = ρ dϕ dz a<sub>ρ</sub>).", 280, a => {
    axes(a, [3.0, 3.0, 1.9]); cylSec(a, 0, 2, 0, 90, 0, 1);
    const f = []; for (let p = 0; p <= 90; p += 5) f.push(cyl(2, p, 0)); for (let p = 90; p >= 0; p -= 5) f.push(cyl(2, p, 1)); a.fill(f);
    a.lab(cyl(2, 45, 0), "ρ = 2", { i: false, dx: 4, dy: 28, c: BLUE, s: 20 });
  });

  reg("P3.33", "Bölge: 2 ≤ ρ ≤ 5, −1 ≤ z ≤ 1, 0 ≤ ϕ ≤ 2π (içi boş silindir halkası).", 320, a => {
    axes(a, [6.6, 6.6, 3.0]); cylSec(a, 2, 5, 0, 360, -1, 1);
    a.lab([0, 5, 1], "ρ = 5", { i: false, dx: 8, dy: -6, c: BLUE, s: 20 }); a.lab([0, 2, 1], "ρ = 2", { i: false, dx: -8, dy: -20, c: BLUE, s: 20, a: "end" });
  });

  reg("P3.36", "Bölge: ρ = 10, 0 < ϕ < 2π, 0 < z < 3 (kapalı silindir: yan yüzey + alt ve üst kapak).", 330, a => {
    axes(a, [11.5, 11.5, 5.2]); cylSec(a, 0, 10, 0, 360, 0, 3);
    a.lab([0, 10, 3], "ρ = 10", { i: false, dx: 8, dy: -6, c: BLUE, s: 20 }); a.lab([0, 0, 3], "z = 3", { i: false, dx: -10, dy: -14, c: BLUE, s: 20, a: "end" });
  });

  reg("P3.37", "Bölge: ρ = 1 silindiri, z = 2 ve z = 4 düzlemleri arasında kapalı cisim.", 300, a => {
    axes(a, [1.9, 1.9, 5.2]); cylSec(a, 0, 1, 0, 360, 2, 4);
    a.lab([0, 1, 4], "ρ = 1", { i: false, dx: 8, dy: -6, c: BLUE, s: 20 }); a.lab([0, 0, 4], "z = 4", { i: false, dx: -10, dy: -12, c: BLUE, s: 20, a: "end" }); a.lab([0, 0, 2], "z = 2", { i: false, dx: -10, dy: 8, c: BLUE, s: 20, a: "end" });
  });

  reg("P3.39", "Bölge: 2 ≤ ρ ≤ 3, 0 ≤ z ≤ 5 (içi boş silindir; iç, dış yan yüzey ve iki halka kapak).", 330, a => {
    axes(a, [4.0, 4.0, 6.2]); cylSec(a, 2, 3, 0, 360, 0, 5);
    a.lab([0, 3, 5], "ρ = 3", { i: false, dx: 8, dy: -6, c: BLUE, s: 20 }); a.lab([0, 2, 5], "ρ = 2", { i: false, dx: -8, dy: -22, c: BLUE, s: 20, a: "end" });
  });

  reg("P3.15", "Kapalı yüzey: 0 < r < 4, 0 < θ < π/2, 0 < ϕ < ϕ₁ (burada ϕ₁ = π/2 çizilmiştir: küre dilimi).", 300, a => {
    axes(a, [5.0, 5.0, 5.0]); sphSec(a, 0, 4, 0, 90, 0, 90); a.lab([0, 0, 4], "r = 4", { i: false, dx: 12, dy: -4, c: BLUE, s: 20 });
  });

  reg("P3.38", "Kapalı yüzey: 0 < r < 3, 0 < θ < π/2, 0 < ϕ < π/2 (yarım kürenin dörtte biri).", 300, a => {
    axes(a, [4.0, 4.0, 4.0]); sphSec(a, 0, 3, 0, 90, 0, 90); a.lab([0, 0, 3], "r = 3", { i: false, dx: 12, dy: -4, c: BLUE, s: 20 });
  });

  reg("P3.34", "Yüzey: r = 1, 0 < θ < π/2, 0 < ϕ < 2π (üst yarım küre kabuğu, dS = r² sinθ dθ dϕ a<sub>r</sub>).", 300, a => {
    axes(a, [1.7, 1.7, 1.6]); sphSec(a, 0, 1, 0, 90, 0, 360); a.lab([0, 0, 1], "r = 1", { i: false, dx: 12, dy: -4, c: BLUE, s: 20 });
  });

  reg("YS1", "Yüzey: ρ = 2, 0 ≤ ϕ ≤ π, 0 ≤ z ≤ 3 (yarım silindirin yan yüzeyi, gölgeli). dS = ρ dϕ dz a<sub>ρ</sub>, dışa doğru.", 320, a => {
    axes(a, [3.2, 3.2, 4.4]); cylSec(a, 0, 2, 0, 180, 0, 3);
    const face = []; for (let p = 0; p <= 180; p += 5) face.push(cyl(2, p, 0)); for (let p = 180; p >= 0; p -= 5) face.push(cyl(2, p, 3));
    a.fill(face, BLUE, 0.16);
    a.arr(cyl(2, 60, 1.5), cyl(2.9, 60, 1.5), { c: RED }); a.lab(cyl(2.9, 60, 1.5), "a<tspan font-size='16' dy='5'>ρ</tspan>", { c: RED, dx: 8, dy: 4 });
    a.lab([0, 0, 3], "3", { i: false, dx: -26, dy: 6, c: BLUE, s: 20 }); a.lab(cyl(2, 20, 0), "ρ = 2", { i: false, dx: 14, dy: 26, c: BLUE, s: 20 });
  });

  reg("YS2", "Yüzey: r = 2, 0 ≤ θ ≤ π/2, 0 ≤ ϕ ≤ 2π (üst yarım küre kabuğu). dS = r² sinθ dθ dϕ a<sub>r</sub>, dışa doğru.", 300, a => {
    axes(a, [3.0, 3.0, 3.0]); sphSec(a, 0, 2, 0, 90, 0, 360);
    a.arr(sph(2, 45, 50), sph(2.8, 45, 50), { c: RED }); a.lab(sph(2.8, 45, 50), "a<tspan font-size='16' dy='5'>r</tspan>", { c: RED, dx: 8, dy: 4 });
    a.lab([0, 0, 2], "r = 2", { i: false, dx: 12, dy: -4, c: BLUE, s: 20 });
  });

  reg("YV5", "Hacim: 1 ≤ ρ ≤ 3, 0 ≤ ϕ ≤ π/2, 0 ≤ z ≤ 4 (çeyrek silindirik boru). dv = ρ dρ dϕ dz.", 320, a => {
    axes(a, [4.2, 4.2, 6.0]); cylSec(a, 1, 3, 0, 90, 0, 4);
    a.lab(cyl(1, 0, 0), "1", { i: false, dx: -8, dy: 26, c: BLUE }); a.lab(cyl(3, 0, 0), "3", { i: false, dx: 2, dy: 26, c: BLUE });
    a.lab([0, 0, 4], "4", { i: false, dx: -26, dy: 6, c: BLUE }); a.lab(cyl(3, 45, 4), "ϕ: 0 → π/2", { i: false, dx: 14, dy: -8, c: BLUE, s: 19 });
  });

  reg("YV6", "Hacim: 0 ≤ r ≤ 3, 0 ≤ θ ≤ 60°, 0 ≤ ϕ ≤ 2π (koni biçimli küre dilimi, dondurma külahı). dv = r² sinθ dr dθ dϕ.", 300, a => {
    axes(a, [3.6, 3.6, 4.0]); sphSec(a, 0, 3, 0, 60, 0, 360);
    a.lab(sph(3, 60, 90), "θ = 60°", { i: false, dx: 12, dy: 6, c: BLUE, s: 19 }); a.lab([0, 0, 3], "r = 3", { i: false, dx: 12, dy: -4, c: BLUE, s: 20 });
  });

  /* Slayt Örnek 3.13 · halka dilimi konturu a→b→c→d→a */
  {
    const { api: a, render } = make(true);
    a.arr([-0.3, 0, 0], [5.8, 0, 0], { c: AXIS, w: 1.6 }); a.arr([0, -0.3, 0], [0, 5.6, 0], { c: AXIS, w: 1.6 });
    a.lab([5.8, 0, 0], "x", { c: AXIS, dx: -4, dy: 24, a: "middle" }); a.lab([0, 5.6, 0], "y", { c: AXIS, dx: 12, dy: 6 });
    const arc = (r, p1, p2) => { const q = [], n = 12; for (let i = 0; i <= n; i++) q.push(cyl(r, p1 + (p2 - p1) * i / n, 0)); return q; };
    a.fill([...arc(2, 30, 60), ...arc(5, 60, 30)]);
    a.poly([[0, 0, 0], cyl(5.4, 60, 0)], { c: GUIDE, dash: true, w: 1.2 }); a.poly([[0, 0, 0], cyl(5.4, 30, 0)], { c: GUIDE, dash: true, w: 1.2 });
    a.parr(arc(2, 60, 30), { c: BLUE, s: 11 });                       // a → b (iç yay)
    a.parr([cyl(2, 30, 0), cyl(5, 30, 0)], { c: BLUE, s: 11 });       // b → c
    a.parr(arc(5, 30, 60), { c: BLUE, s: 11 });                       // c → d (dış yay)
    a.parr([cyl(5, 60, 0), cyl(2, 60, 0)], { c: BLUE, s: 11 });       // d → a
    a.lab(cyl(2, 60, 0), "a", { dx: -22, dy: -4 }); a.lab(cyl(2, 30, 0), "b", { dx: 8, dy: 22 }); a.lab(cyl(5, 30, 0), "c", { dx: 8, dy: 8 }); a.lab(cyl(5, 60, 0), "d", { dx: -4, dy: -12 });
    a.lab([2, 0, 0], "2", { i: false, dx: 0, dy: 24, c: BLUE, s: 20, a: "middle" }); a.lab([5, 0, 0], "5", { i: false, dx: 0, dy: 24, c: BLUE, s: 20, a: "middle" });
    EMAT.figs["SL3.13"] = render("Şekil 3.21 — L yolu: a(ρ=2, ϕ=60°) → b(ρ=2, ϕ=30°) → c(ρ=5, ϕ=30°) → d(ρ=5, ϕ=60°) → a.", 300);
  }
})();
