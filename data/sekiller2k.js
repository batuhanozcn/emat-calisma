/* BÖLÜM 2 konu anlatımı şekilleri — Kartezyen, silindirik ve küresel koordinat sistemleri (ders id'sine bağlı: L2.1, L2.2, L2.3).
   Sade çizim: ince eksenler, açık renkli kılavuz çizgileri, uçlarında ok olan açı yayları, küçük başlıklı birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.figs = EMAT.figs || {};
(function () {
  const INK = "#1f2937", AXIS = "#475569", GUIDE = "#a3adbf", BLUE = "#3b5bdb", RED = "#d9480f", GREEN = "#2f9e44", ORG = "#e67700", ANG = "#111827";
  const rad = d => d * Math.PI / 180, f1 = v => v.toFixed(1);
  const svg = (w, h, body, cap) =>
    `<figure class="fig mfig"><svg viewBox="45 10 405 ${h + 10}" width="620" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="23">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  const line = (a, b, c = GUIDE, w = 1.2, dash = "") =>
    `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
  /* ok başı: küçük, dolu üçgen */
  const head = (a, b, c, s) => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const p = [b, [b[0] - s * Math.cos(t - 0.4), b[1] - s * Math.sin(t - 0.4)], [b[0] - s * Math.cos(t + 0.4), b[1] - s * Math.sin(t + 0.4)]];
    return `<polygon points="${p.map(q => q.map(f1).join(",")).join(" ")}" fill="${c}"/>`;
  };
  const arrow = (a, b, c = INK, w = 1.8, s = 9) => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return line(a, [b[0] - (s - 2) * Math.cos(t), b[1] - (s - 2) * Math.sin(t)], c, w) + head(a, b, c, s);
  };
  const dot = (p, c = INK, r = 3.6) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}"/>`;
  const T = (p, t, c = INK, o = {}) =>
    `<text x="${f1(p[0])}" y="${f1(p[1])}" fill="${c}" text-anchor="${o.a || "middle"}" ${o.i === false ? "" : 'font-style="italic"'} ${o.b ? 'font-weight="700"' : ""} ${o.s ? `font-size="${o.s}"` : ""} stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sub = (n, s) => `${n}<tspan font-size="16" dy="6" font-style="normal">${s}</tspan>`;

  /* eğik izdüşüm: x sol-aşağı, y sağ, z yukarı */
  const O = [165, 255], S = 56;
  const pr = (x, y, z) => [O[0] + S * (-0.5 * x + y), O[1] + S * (0.4 * x - z)];
  const addv = (p, v, k) => { const q = pr(v[0], v[1], v[2]); return [p[0] + k * (q[0] - O[0]) / S, p[1] + k * (q[1] - O[1]) / S]; };
  /* ekranda sabit uzunlukta (px) yön vektörü */
  const addn = (p, v, len) => { const q = pr(v[0], v[1], v[2]); const dx = q[0] - O[0], dy = q[1] - O[1], L = Math.hypot(dx, dy) || 1; return [p[0] + len * dx / L, p[1] + len * dy / L]; };
  /* ucunda ok olan açı yayı: noktalar dizisi */
  const arcArrow = pts => {
    const d = "M" + pts.map(p => p.map(f1).join(" ")).join(" L");
    const n = pts.length;
    return `<path d="${d}" fill="none" stroke="${ANG}" stroke-width="1.4"/>` + head(pts[n - 3], pts[n - 1], ANG, 8);
  };
  const dashed = (a, b) => line(a, b, GUIDE, 1.2, "5 4");

  const axes = (lx, ly, lz) =>
    arrow(O, pr(lx, 0, 0), AXIS, 1.7) + arrow(O, pr(0, ly, 0), AXIS, 1.7) + arrow(O, pr(0, 0, lz), AXIS, 1.7) +
    T([pr(lx, 0, 0)[0] - 10, pr(lx, 0, 0)[1] + 16], "x", INK) +
    T([pr(0, ly, 0)[0] + 12, pr(0, ly, 0)[1] + 6], "y", INK) +
    T([pr(0, 0, lz)[0] + 12, pr(0, 0, lz)[1] + 4], "z", INK) +
    T([O[0] - 12, O[1] + 18], "O", INK, { i: false });

  /* ---------- L2.1 Kartezyen ---------- */
  {
    const x = 2.4, y = 3, z = 2.3, P = pr(x, y, z), B = pr(x, y, 0);
    let s = axes(3.0, 4.4, 3.3);
    s += dashed(pr(x, 0, 0), B) + dashed(pr(0, y, 0), B) + dashed(B, P);
    s += dashed(pr(x, 0, 0), pr(x, 0, z)) + dashed(pr(x, 0, z), P) + dashed(pr(0, y, 0), pr(0, y, z)) + dashed(pr(0, y, z), P) + dashed(pr(0, 0, z), pr(x, 0, z));
    s += arrow(O, P, BLUE, 2.0, 10) + dot(P, BLUE) + T([P[0] + 8, P[1] - 10], "P(x, y, z)", BLUE, { a: "start" });
    s += T([pr(x, 0, 0)[0] - 12, pr(x, 0, 0)[1] + 14], "x", AXIS, { s: 19 }) + T([pr(0, y, 0)[0], pr(0, y, 0)[1] + 20], "y", AXIS, { s: 19 }) + T([pr(0, 0, z)[0] - 12, pr(0, 0, z)[1] + 5], "z", AXIS, { s: 19 });
    const ex = addv(O, [1, 0, 0], 62), ey = addv(O, [0, 1, 0], 46), ez = addv(O, [0, 0, 1], 46);
    s += arrow(O, ex, RED, 2.2) + arrow(O, ey, GREEN, 2.2) + arrow(O, ez, ORG, 2.2);
    s += T([ex[0] - 8, ex[1] + 18], sub("a", "x"), RED, { b: true }) + T([ey[0] + 2, ey[1] + 20], sub("a", "y"), GREEN, { b: true }) + T([ez[0] - 16, ez[1] + 4], sub("a", "z"), ORG, { b: true });
    EMAT.figs["L2.1"] = svg(440, 340, s, "Şekil — Kartezyen koordinatlar: P noktası x, y, z değerleriyle verilir; a<sub>x</sub>, a<sub>y</sub>, a<sub>z</sub> birbirine dik, sabit yönlü birim vektörlerdir.");
  }


  /* ---------- L2.2 Silindirik ---------- */
  {
    const phi = rad(65), rho = 3.0, z = 2.3, Bx = rho * Math.cos(phi), By = rho * Math.sin(phi);
    const B = pr(Bx, By, 0), P = pr(Bx, By, z);
    let s = axes(2.9, 4.6, 3.5);
    /* ρ yarıçaplı taban dairesi: çok ince kılavuz */
    const circ = []; for (let a = 0; a <= 360; a += 6) circ.push(pr(rho * Math.cos(rad(a)), rho * Math.sin(rad(a)), 0));
    s += `<polyline points="${circ.map(p => p.map(f1).join(",")).join(" ")}" fill="none" stroke="${GUIDE}" stroke-width="1" stroke-dasharray="3 4"/>`;
    s += line(O, B, BLUE, 2) + dashed(B, P) + dashed(O, P);
    /* ϕ yayı: x ekseninden OB'ye */
    const ar = []; for (let a = 0; a <= 65; a += 5) ar.push(pr(1.1 * Math.cos(rad(a)), 1.1 * Math.sin(rad(a)), 0));
    s += arcArrow(ar);
    { const b = rad(32), q = pr(1.75 * Math.cos(b), 1.75 * Math.sin(b), 0); s += T([q[0] - 6, q[1] + 18], "ϕ", INK, { s: 26 }); }
    s += T([(O[0] + B[0]) / 2 + 20, (O[1] + B[1]) / 2 + 10], "ρ", BLUE, { s: 26 });
    s += T([B[0] + 16, (B[1] + P[1]) / 2 + 6], "z", RED, { s: 26 });
    s += dot(P, INK) + T([P[0] - 12, P[1] - 14], "P(ρ, ϕ, z)", INK, { a: "end", s: 25 });
    const ar_ = addn(P, [Math.cos(phi), Math.sin(phi), 0], 62), af_ = addn(P, [-Math.sin(phi), Math.cos(phi), 0], 62), az_ = addn(P, [0, 0, 1], 62);
    s += arrow(P, ar_, BLUE, 2.2) + arrow(P, af_, GREEN, 2.2) + arrow(P, az_, ORG, 2.2);
    s += T([ar_[0] + 6, ar_[1] + 22], sub("a", "ρ"), BLUE, { b: true, s: 26 }) + T([af_[0] + 24, af_[1] - 2], sub("a", "ϕ"), GREEN, { b: true, s: 26 }) + T([az_[0] + 20, az_[1] + 4], sub("a", "z"), ORG, { b: true, s: 26 });
    EMAT.figs["L2.2"] = svg(440, 340, s, "Şekil — Silindirik koordinatlar: <span class=\"ph\">ρ</span> z-ekseninden uzaklık, <span class=\"ph\">ϕ</span> x-ekseninden ölçülen açı, z yükseklik. P'deki a<sub><span class=\"ph\">ρ</span></sub>, a<sub><span class=\"ph\">ϕ</span></sub>, a<sub>z</sub> yönleri noktadan noktaya değişir.");
  }

  /* ---------- L2.3 Küresel ---------- */
  {
    const th = rad(55), phi = rad(65), r = 3.6;
    const ux = Math.sin(th) * Math.cos(phi), uy = Math.sin(th) * Math.sin(phi), uz = Math.cos(th);
    const P = pr(r * ux, r * uy, r * uz), B = pr(r * ux, r * uy, 0);
    let s = axes(2.9, 4.6, 3.9);
    s += dashed(O, B) + dashed(B, P);
    s += arrow(O, P, BLUE, 2, 10);
    /* θ yayı: z ekseninden OP'ye; ϕ yayı: x ekseninden OB'ye */
    const at = []; for (let a = 0; a <= 55; a += 5) at.push(pr(1.5 * Math.sin(rad(a)) * Math.cos(phi), 1.5 * Math.sin(rad(a)) * Math.sin(phi), 1.5 * Math.cos(rad(a))));
    s += arcArrow(at);
    const ap = []; for (let a = 0; a <= 65; a += 5) ap.push(pr(1.1 * Math.cos(rad(a)), 1.1 * Math.sin(rad(a)), 0));
    s += arcArrow(ap);
    { const b = rad(27), q = pr(2.0 * Math.sin(b) * Math.cos(phi), 2.0 * Math.sin(b) * Math.sin(phi), 2.0 * Math.cos(b)); s += T([q[0] + 4, q[1] + 2], "θ", INK, { s: 26 }); }
    { const b = rad(32), q = pr(1.75 * Math.cos(b), 1.75 * Math.sin(b), 0); s += T([q[0] - 6, q[1] + 18], "ϕ", INK, { s: 26 }); }
    { const m = [(O[0] + P[0]) / 2, (O[1] + P[1]) / 2]; s += T([m[0] + 18, m[1] + 14], "r", BLUE, { s: 26 }); }
    s += dot(P, INK) + T([P[0] + 4, P[1] - 36], "P(r, θ, ϕ)", INK, { a: "end", s: 25 });
    const vr = [ux, uy, uz], vt = [Math.cos(th) * Math.cos(phi), Math.cos(th) * Math.sin(phi), -Math.sin(th)], vp = [-Math.sin(phi), Math.cos(phi), 0];
    const A1 = addn(P, vr, 62), A2 = addn(P, vt, 62), A3 = addn(P, vp, 62);
    s += arrow(P, A1, RED, 2.2) + arrow(P, A2, GREEN, 2.2) + arrow(P, A3, ORG, 2.2);
    s += T([A1[0] + 4, A1[1] - 10], sub("a", "r"), RED, { b: true, s: 26 }) + T([A2[0] + 22, A2[1] + 8], sub("a", "θ"), GREEN, { b: true, s: 26 }) + T([A3[0] + 26, A3[1] + 2], sub("a", "ϕ"), ORG, { b: true, s: 26 });
    EMAT.figs["L2.3"] = svg(440, 340, s, "Şekil — Küresel koordinatlar: r orijinden uzaklık, <span class=\"ph\">θ</span> z-ekseninden ölçülen açı, <span class=\"ph\">ϕ</span> x-ekseninden (xy düzleminde) ölçülen açı. P'deki a<sub>r</sub>, a<sub><span class=\"ph\">θ</span></sub>, a<sub><span class=\"ph\">ϕ</span></sub> birbirine diktir.");
  }
})();
