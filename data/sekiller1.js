/* BÖLÜM 1 şekilleri — kitaptaki şekillerin sade SVG olarak yeniden çizimi (soru id'sine bağlı).
   Etiketler vektörlerden dik yönde uzaklaştırılır ve beyaz halo ile çizilir. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.figs = EMAT.figs || {};
(function () {
  const INK = "#14181f", BLUE = "#3b5bdb", RED = "#c92a2a", GRAY = "#8a94a6", GREEN = "#2b8a3e";
  const rad = d => d * Math.PI / 180;
  const f1 = v => v.toFixed(1);
  const svg = (w, h, body, cap) =>
    `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="16">${body}</svg><figcaption>${cap}</figcaption></figure>`;

  /* ---- temel çizim parçaları ---- */
  const head = (x1, y1, x2, y2, c, s = 11) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = [[x2, y2], [x2 - s * Math.cos(a - 0.38), y2 - s * Math.sin(a - 0.38)], [x2 - s * Math.cos(a + 0.38), y2 - s * Math.sin(a + 0.38)]];
    return `<polygon points="${p.map(q => q.map(f1).join(",")).join(" ")}" fill="${c}"/>`;
  };
  const line = (x1, y1, x2, y2, c = GRAY, w = 1.5, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
  const arrow = (x1, y1, x2, y2, c = INK, w = 2.2, dash = "") => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return line(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), c, w, dash) + head(x1, y1, x2, y2, c);
  };
  const dot = (x, y, c = INK, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  /* yazı: beyaz halo, anchor: start|middle|end */
  const T = (x, y, t, c = INK, o = {}) =>
    `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${o.a || "middle"}" ${o.i === false ? "" : 'font-style="italic"'} ${o.b ? 'font-weight="700"' : ""} ${o.s ? `font-size="${o.s}"` : ""} stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sub = (n, s) => `${n}<tspan font-size="11" dy="4" font-style="normal">${s}</tspan>`;
  /* doğru parçasının orta (veya t) noktasından dik yönde 'off' kadar uzağa etiket */
  const lab = (x1, y1, x2, y2, t, off, c = INK, tt = 0.5, o = {}) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const nx = -dy / L, ny = dx / L;
    const px = x1 + dx * tt + nx * off, py = y1 + dy * tt + ny * off;
    return T(px, py + 5, t, c, { b: true, ...o });
  };
  /* yay: (cx,cy) merkez, r yarıçap, a1→a2 derece (ekran koordinatı, y aşağı) */
  const arc = (cx, cy, r, a1, a2, c = INK, w = 1.6) => {
    const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
    const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2));
    const sweep = a2 > a1 ? 1 : 0, large = Math.abs(a2 - a1) > 180 ? 1 : 0;
    return `<path d="M${f1(x1)} ${f1(y1)} A${r} ${r} 0 ${large} ${sweep} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  };
  const polar = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
  const ang = (dx, dy) => Math.atan2(dy, dx) * 180 / Math.PI;

  /* ================= Şekil 1.13 (Review Question 1.3): altı eksen takımı ================= */
  const PW = 220, PH = 190;
  const panels = [
    ["(a)", { x: [66, 0], y: [0, -66], z: [-44, 44] }],
    ["(b)", { x: [0, -66], y: [66, 0], z: [-44, 44] }],
    ["(c)", { z: [0, -66], x: [46, -46], y: [-66, 0] }],
    ["(d)", { y: [66, 0], x: [0, 66], z: [-44, 44] }],
    ["(e)", { x: [0, -66], y: [46, -46], z: [66, 0] }],
    ["(f)", { y: [0, -66], z: [46, -46], x: [-66, 0] }],
  ];
  let b13 = "";
  panels.forEach(([lab13, d], i) => {
    const px = (i % 3) * PW, py = Math.floor(i / 3) * PH;
    const tips = Object.values(d);
    const mx = (Math.min(0, ...tips.map(p => p[0])) + Math.max(0, ...tips.map(p => p[0]))) / 2;
    const my = (Math.min(0, ...tips.map(p => p[1])) + Math.max(0, ...tips.map(p => p[1]))) / 2;
    const ox = px + PW / 2 - mx, oy = py + 80 - my;
    Object.entries(d).forEach(([n, [dx, dy]]) => {
      const L = Math.hypot(dx, dy);
      b13 += arrow(ox, oy, ox + dx, oy + dy, INK, 2.2);
      b13 += T(ox + dx + dx / L * 14, oy + dy + dy / L * 14 + 5, n, BLUE, { b: true });
    });
    b13 += dot(ox, oy, INK, 3) + T(px + PW / 2, py + 170, lab13, INK, { i: false });
  });
  EMAT.figs["RQ1.3"] = svg(PW * 3, PH * 2, b13, "Şekil 1.13 — Review Question 1.3: eksen takımları");

  /* ================= Şekil 1.14 (Problem 1.21): dönen cisim ================= */
  {
    const O = [200, 238], P = [330, 140], A0 = [200, 140]; // eksen üzerindeki iz düşüm
    const u = [410, 96];
    let s = "";
    s += `<ellipse cx="200" cy="140" rx="150" ry="40" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="6 4"/>`;
    s += line(200, 28, 200, O[1], BLUE, 3);
    s += `<path d="M177 46 A23 8 0 0 1 223 46" fill="none" stroke="${RED}" stroke-width="2.2"/>` + head(223, 36, 223, 47, RED, 10);
    s += T(246, 40, "ω", RED, { b: true, s: 19 });
    s += dot(...O) + T(O[0] - 14, O[1] + 16, "O", INK, { i: false });
    s += line(A0[0], A0[1], P[0], P[1], INK, 1.5, "5 4") + T(266, 160, "d", INK, { b: true });
    s += arrow(O[0], O[1], P[0] - 2, P[1] + 3, BLUE, 2.6);
    s += lab(O[0], O[1], P[0], P[1], "r", 18, BLUE, 0.55);
    const th = ang(P[0] - O[0], P[1] - O[1]); // r yönü (ekran açısı)
    s += arc(O[0], O[1], 42, -90, th, INK, 1.6);
    const tp = polar(O[0], O[1], 58, (th - 90) / 2);
    s += T(tp[0] + 2, tp[1] + 6, "θ", INK, { b: true });
    s += dot(...P) + T(P[0] + 14, P[1] + 22, "P", INK, { i: false });
    s += arrow(P[0] + 1, P[1] - 1, u[0], u[1], RED, 3);
    s += T(u[0] + 2, u[1] - 12, "u", RED, { b: true, s: 18 });
    EMAT.figs["P1.21"] = svg(440, 270, s, "Şekil 1.14 — Problem 1.21: ω eksenli dönme, r konum vektörü, u = ω × r");
  }

  /* ================= Şekil 1.15 (Problem 1.26): yön açıları ================= */
  {
    const O = [190, 210], Z = [190, 24], Y = [388, 210], X = [78, 290], A = [320, 62];
    let s = "";
    s += arrow(O[0], O[1], Z[0], Z[1], INK) + T(Z[0] + 14, Z[1] + 6, "z", INK, { b: true });
    s += arrow(O[0], O[1], Y[0], Y[1], INK) + T(Y[0] + 4, Y[1] + 24, "y", INK, { b: true });
    s += arrow(O[0], O[1], X[0], X[1], INK) + T(X[0] - 14, X[1] + 6, "x", INK, { b: true });
    s += arrow(O[0], O[1], A[0], A[1], BLUE, 3) + T(A[0] + 14, A[1] - 6, "A", BLUE, { b: true, s: 18 });
    const aZ = -90, aA = ang(A[0] - O[0], A[1] - O[1]), aY = 0, aX = ang(X[0] - O[0], X[1] - O[1]);
    s += arc(O[0], O[1], 78, aZ, aA, GREEN) ;
    s += arc(O[0], O[1], 56, aA, aY, RED);
    s += arc(O[0], O[1], 34, aX, aA, BLUE);
    const g = polar(O[0], O[1], 98, (aZ + aA) / 2), bt = polar(O[0], O[1], 74, (aA + aY) / 2), al = polar(O[0], O[1], 46, (aX + 360 + aA) / 2 + 10);
    s += T(g[0], g[1] + 6, "γ", GREEN, { b: true, s: 18 });
    s += T(bt[0] + 6, bt[1] + 6, "β", RED, { b: true, s: 18 });
    s += T(O[0] + 52, O[1] + 36, "α", BLUE, { b: true, s: 18 });
    s += dot(...O, INK, 3);
    EMAT.figs["P1.26"] = svg(430, 310, s, "Şekil 1.15 — Problem 1.26: A'nın x, y, z eksenleriyle yaptığı α, β, γ açıları");
  }

  /* ================= Şekil 1.6 (Örnek 1.3): nehir, tekne, adam ================= */
  {
    const S = [120, 60];
    const ub = [S[0] + 170, S[1] + 170];                 // tekne: 10 km/h güneydoğu
    const um = [ub[0] - 34, ub[1] + 34];                 // adam: 2 km/h güneybatı (ölçekli)
    let s = "";
    // pusula
    s += arrow(40, 130, 40, 56, GRAY, 1.8) + T(40, 46, "K", GRAY, { i: false, b: true });
    s += arrow(40, 130, 114, 130, GRAY, 1.8) + T(128, 135, "D", GRAY, { i: false, b: true });
    s += dot(...S);
    s += arrow(S[0], S[1], ub[0], ub[1], BLUE, 3);
    s += lab(S[0], S[1], ub[0], ub[1], sub("u", "b"), -20, BLUE, 0.5);
    s += arrow(ub[0], ub[1], um[0], um[1], RED, 3);
    s += lab(ub[0], ub[1], um[0], um[1], sub("u", "m"), -20, RED, 0.5);
    s += arrow(S[0], S[1], um[0], um[1], INK, 2.4, "7 5");
    s += lab(S[0], S[1], um[0], um[1], sub("u", "ab"), 22, INK, 0.5);
    EMAT.figs["Ex1.3"] = svg(440, 290, s, "Şekil 1.6 — Örnek 1.3: D doğu, K kuzey · u<sub>b</sub> tekne (10 km/h, güneydoğu), u<sub>m</sub> adamın tekneye göre hızı (2 km/h), u<sub>ab</sub> yere göre hız");
  }

  /* ================= Şekil 1.11 (Örnek 1.6): üçgen ================= */
  {
    const Bv = [50, 190], Cv = [340, 190], Av = [200, 34];
    let s = "";
    s += arrow(Bv[0], Bv[1], Cv[0], Cv[1], BLUE, 2.6) + lab(Bv[0], Bv[1], Cv[0], Cv[1], "a", 22, BLUE);
    s += arrow(Cv[0], Cv[1], Av[0], Av[1], BLUE, 2.6) + lab(Cv[0], Cv[1], Av[0], Av[1], "b", 22, BLUE);
    s += arrow(Av[0], Av[1], Bv[0], Bv[1], BLUE, 2.6) + lab(Av[0], Av[1], Bv[0], Bv[1], "c", 22, BLUE);
    // iç açılar
    const aA1 = ang(Bv[0] - Av[0], Bv[1] - Av[1]), aA2 = ang(Cv[0] - Av[0], Cv[1] - Av[1]);
    const aB1 = ang(Av[0] - Bv[0], Av[1] - Bv[1]), aB2 = 0;
    const aC1 = 180, aC2 = ang(Av[0] - Cv[0], Av[1] - Cv[1]) + 360; // 180° → 228°
    s += arc(Av[0], Av[1], 30, aA2, aA1, INK) + T(Av[0], Av[1] + 62, "A", INK, { b: true });
    s += arc(Bv[0], Bv[1], 34, aB1, aB2, INK) + T(Bv[0] + 62, Bv[1] - 16, "B", INK, { b: true });
    s += arc(Cv[0], Cv[1], 34, aC1, aC2, INK) + T(Cv[0] - 62, Cv[1] - 16, "C", INK, { b: true });
    EMAT.figs["Ex1.6"] = svg(390, 236, s, "Şekil 1.11 — Örnek 1.6: a + b + c = 0, iç açılar A, B, C");
  }

  /* ================= Şekil 1.12 (Örnek 1.7): doğru ve nokta ================= */
  {
    const P1 = [60, 170], P2 = [170, 115], P3 = [290, 55], P4 = [240, 215];
    const dx = P2[0] - P1[0], dy = P2[1] - P1[1];
    const t = ((P4[0] - P1[0]) * dx + (P4[1] - P1[1]) * dy) / (dx * dx + dy * dy);
    const F = [P1[0] + t * dx, P1[1] + t * dy];
    let s = "";
    s += line(20, 190, 330, 35, GRAY, 2.2);
    [["P₁", P1, -16, 20], ["P₂", P2, -14, -12], ["P₃", P3, -14, -12]].forEach(([n, p, ox, oy]) => { s += dot(...p) + T(p[0] + ox, p[1] + oy, n, INK, { i: false }); });
    s += dot(...P4, RED) + T(P4[0] + 18, P4[1] + 6, "P₄", RED, { i: false });
    s += arrow(P1[0], P1[1], P4[0] - 3, P4[1] - 2, BLUE, 2.4) + lab(P1[0], P1[1], P4[0], P4[1], "r<tspan font-size='11' dy='4' font-style='normal'>P₁P₄</tspan>", 20, BLUE, 0.45);
    s += line(P4[0], P4[1], F[0], F[1], RED, 2, "5 4") + T(F[0] + 14, (P4[1] + F[1]) / 2 + 6, "d", RED, { b: true });
    // dik açı işareti
    const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy), vx = (P4[0] - F[0]) / Math.hypot(P4[0] - F[0], P4[1] - F[1]), vy = (P4[1] - F[1]) / Math.hypot(P4[0] - F[0], P4[1] - F[1]);
    const k = 10;
    s += `<path d="M${f1(F[0] - ux * k)} ${f1(F[1] - uy * k)} l${f1(vx * k)} ${f1(vy * k)} l${f1(ux * k)} ${f1(uy * k)}" fill="none" stroke="${RED}" stroke-width="1.5"/>`;
    // θ yayı P1'de
    const aL = ang(dx, dy), aR = ang(P4[0] - P1[0], P4[1] - P1[1]);
    s += arc(P1[0], P1[1], 46, aL, aR, INK);
    const tp = polar(P1[0], P1[1], 64, (aL + aR) / 2);
    s += T(tp[0] + 4, tp[1] + 6, "θ", INK, { b: true });
    EMAT.figs["Ex1.7"] = svg(380, 250, s, "Şekil 1.12 — Örnek 1.7: P₁P₂P₃ doğrusu; P₄'ün doğruya uzaklığı d = |r(P₁P₄) × a(P₁P₂)| = r(P₁P₄) sin θ");
  }

  /* ================= Slayt Şekil 1.9 (Alıştırma 3): mesafe vektörü ================= */
  {
    const O = [70, 205], P = [310, 160], Q = [100, 42];
    let s = "";
    s += arrow(O[0], O[1], P[0] - 3, P[1], BLUE, 2.6) + lab(O[0], O[1], P[0], P[1], sub("r", "1"), 20, BLUE, 0.5);
    s += arrow(O[0], O[1], Q[0], Q[1] + 3, BLUE, 2.6) + lab(O[0], O[1], Q[0], Q[1], sub("r", "2"), -20, BLUE, 0.5);
    s += arrow(P[0], P[1], Q[0] + 3, Q[1] + 2, RED, 3) + lab(P[0], P[1], Q[0], Q[1], "R", 20, RED, 0.5, { s: 18 });
    s += dot(...O) + T(O[0] - 12, O[1] + 18, "O", INK, { i: false });
    s += dot(...P) + T(P[0] + 16, P[1] + 6, "P", INK, { i: false });
    s += dot(...Q) + T(Q[0] + 2, Q[1] - 12, "Q", INK, { i: false });
    EMAT.figs["S3"] = svg(380, 240, s, "Slayt Şekil 1.9 — P'den Q'ya mesafe vektörü R = r₂ − r₁");
  }
})();
