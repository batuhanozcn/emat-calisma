/* BÖLÜM 4 konu anlatımı şekilleri — ders id'sine bağlı (L4.1–L4.8). Sade, açık renkli çizim. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.figs = EMAT.figs || {};
(function () {
  const INK = "#1f2937", AXIS = "#475569", GUIDE = "#a3adbf", BLUE = "#3b5bdb", RED = "#d9480f", GREEN = "#2f9e44", ORG = "#e67700";
  const f1 = v => v.toFixed(1);
  const fig = (body, cap, h = 250) =>
    `<figure class="fig mfig"><svg viewBox="0 0 480 ${h}" width="560" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="20">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  const line = (a, b, c = GUIDE, w = 1.4, dash = "") =>
    `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
  const head = (a, b, c, s) => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const p = [b, [b[0] - s * Math.cos(t - 0.4), b[1] - s * Math.sin(t - 0.4)], [b[0] - s * Math.cos(t + 0.4), b[1] - s * Math.sin(t + 0.4)]];
    return `<polygon points="${p.map(q => q.map(f1).join(",")).join(" ")}" fill="${c}"/>`;
  };
  const arrow = (a, b, c = INK, w = 2, s = 10) => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return line(a, [b[0] - (s - 2) * Math.cos(t), b[1] - (s - 2) * Math.sin(t)], c, w) + head(a, b, c, s);
  };
  const T = (p, t, c = INK, o = {}) =>
    `<text x="${f1(p[0])}" y="${f1(p[1])}" fill="${c}" text-anchor="${o.a || "middle"}" ${o.i === false ? "" : 'font-style="italic"'} ${o.b ? 'font-weight="700"' : ""} ${o.s ? `font-size="${o.s}"` : ""} stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sub = (n, s) => `${n}<tspan font-size="14" dy="5" font-style="normal">${s}</tspan>`;
  const charge = (p, sign, c) => `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${c}" opacity=".18" stroke="${c}" stroke-width="2"/>` +
    `<text x="${p[0]}" y="${p[1] + 7}" fill="${c}" text-anchor="middle" font-size="24" font-weight="700" font-style="normal">${sign}</text>`;

  /* L4.1 · iki nokta yük, R vektörü ve kuvvetler */
  (() => {
    const A = [120, 120], B = [360, 120];
    const s = arrow([A[0] + 20, 85], [B[0] - 20, 85], GREEN, 1.8, 9)
      + T([240, 70], "R  (Q₁'den Q₂'ye)", GREEN, { i: false, s: 16 })
      + charge(A, "+", RED) + charge(B, "−", BLUE)
      + T([A[0], 165], sub("Q", "1") + " &gt; 0", RED) + T([B[0], 165], sub("Q", "2") + " &lt; 0", BLUE)
      + arrow([B[0] - 22, 138], [B[0] - 92, 138], ORG, 2.4, 11) + T([B[0] - 58, 162], sub("F", "12"), ORG, { b: true, i: false })
      + arrow([A[0] + 22, 138], [A[0] + 92, 138], ORG, 2.4, 11) + T([A[0] + 58, 162], sub("F", "21"), ORG, { b: true, i: false })
      + line([A[0] + 20, 200], [B[0] - 20, 200], GUIDE, 1.2, "5 4") + T([240, 224], "F ∝ Q₁Q₂ / R²  ·  zıt işaret → çekme", AXIS, { i: false, s: 16 });
    EMAT.figs["L4.1"] = fig(s, "Şekil — Coulomb yasası: R, kuvveti hesaplanan yüke doğru (kaynaktan alan noktasına) alınır. Zıt işaretli yükler birbirini çeker; F<sub>21</sub> = −F<sub>12</sub>.", 250);
  })();

  /* L4.2 · sonsuz hat yükü */
  (() => {
    const X = 150;
    let s = line([X, 14], [X, 218], BLUE, 5) + T([X - 14, 30], sub("ρ", "L"), BLUE, { a: "end", b: true });
    for (const y of [50, 100, 150, 200]) s += arrow([X + 8, y], [X + 62, y], ORG, 2, 9);
    const P = [380, 125];
    s += line([X, P[1]], [P[0] - 6, P[1]], GREEN, 1.6, "6 4") + T([265, P[1] - 10], "ρ (dik uzaklık)", GREEN, { i: false, s: 16 })
      + `<circle cx="${P[0]}" cy="${P[1]}" r="5" fill="${INK}"/>` + T([P[0] + 4, P[1] - 12], "P", INK)
      + arrow(P, [P[0] + 62, P[1]], RED, 2.6, 11) + T([P[0] + 38, P[1] + 22], sub("E", "") + " ∥ aρ", RED, { s: 16, i: false })
      + T([240, 244], "E = ρ_L / (2π ε₀ ρ) · a_ρ   (uzaklıkla 1/ρ azalır)", AXIS, { i: false, s: 15 });
    EMAT.figs["L4.2"] = fig(s, "Şekil — Sonsuz uzun hat yükünün alanı hattan dışarı doğrudur ve yalnızca hatta olan dik uzaklığa (ρ) bağlıdır; hat boyundaki koordinat hesaba girmez.", 255);
  })();

  /* F.levha · sonsuz levha */
  (() => {
    const Y = 125;
    let s = `<rect x="60" y="${Y - 6}" width="360" height="12" fill="${BLUE}" opacity=".35" stroke="${BLUE}" stroke-width="2"/>` + T([440, Y + 6], sub("ρ", "S"), BLUE, { a: "start", b: true });
    for (const x of [120, 210, 300, 390]) {
      s += arrow([x, Y - 12], [x, Y - 74], RED, 2.2, 10) + arrow([x, Y + 12], [x, Y + 74], RED, 2.2, 10);
    }
    s += T([60, Y - 56], "+aₙ", ORG, { a: "start", i: false, b: true, s: 18 }) + T([60, Y + 70], "−aₙ", ORG, { a: "start", i: false, b: true, s: 18 })
      + T([240, 24], "E = ρ_S / (2ε₀) · aₙ  (uzaklıktan bağımsız)", AXIS, { i: false, s: 15 })
      + T([240, 242], "aₙ: levhadan alan noktasına doğru dik birim vektör", AXIS, { i: false, s: 15 });
    EMAT.figs["F.levha"] = fig(s, "Şekil — Sonsuz levha: alan levhaya diktir ve iki yanda zıt yönlere bakar; büyüklüğü levhadan uzaklaşınca değişmez.", 255);
  })();

  /* L4.6 · Gauss yüzeyi */
  (() => {
    const C = [240, 125];
    let s = `<circle cx="${C[0]}" cy="${C[1]}" r="98" fill="none" stroke="${GUIDE}" stroke-width="2" stroke-dasharray="7 5"/>` + charge(C, "+", RED);
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, c = Math.cos(a), d = Math.sin(a);
      s += arrow([C[0] + 24 * c, C[1] + 24 * d], [C[0] + 126 * c, C[1] + 126 * d], ORG, 2, 9);
    }
    s += T([C[0] + 74, C[1] - 82], "Gauss yüzeyi", GREEN, { i: false, s: 15 })
      + T([C[0] - 150, 30], "∮ D·dS = Q", INK, { i: false, s: 17 }) + T([C[0] - 150, 52], "(içerideki yük)", AXIS, { i: false, s: 14 })
      + T([C[0], 247], "küresel simetri: D · 4πr² = Q_enc", AXIS, { i: false, s: 15 });
    EMAT.figs["L4.6"] = fig(s, "Şekil — Gauss yasası: kapalı yüzeyden çıkan toplam akı yalnızca yüzeyin içindeki yüke eşittir. Yüzey, alanın simetrisini taklit edecek şekilde seçilir (nokta/küre → küre).", 258);
  })();

  /* L4.8 · eşpotansiyel ve E */
  (() => {
    const C = [150, 125];
    let s = charge(C, "+", RED);
    [[50, "V₃"], [90, "V₂"], [135, "V₁"]].forEach(([r, n]) => {
      s += `<circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".7"/>`;
    });
    s += T([C[0] + 53, C[1] - 34], "V₃", BLUE, { a: "start", i: false, s: 15 }) + T([C[0] + 94, C[1] - 70], "V₂", BLUE, { a: "start", i: false, s: 15 }) + T([C[0] + 134, C[1] - 108], "V₁", BLUE, { a: "start", i: false, s: 15 });
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2, Math.PI / 4]) {
      const c = Math.cos(a), d = Math.sin(a);
      s += arrow([C[0] + 24 * c, C[1] + 24 * d], [C[0] + 124 * c, C[1] + 124 * d], ORG, 2, 9);
    }
    s += T([380, 70], "E = −∇V", INK, { i: false, b: true, s: 22 }) + T([380, 100], "E, eşpotansiyel", AXIS, { i: false, s: 15 }) + T([380, 120], "yüzeylere dik", AXIS, { i: false, s: 15 })
      + T([380, 160], "V₁ &lt; V₂ &lt; V₃", AXIS, { i: false, s: 15 }) + T([380, 180], "(alan V azalan yöne)", AXIS, { i: false, s: 14 });
    EMAT.figs["L4.8"] = fig(s, "Şekil — Eşpotansiyel yüzeyler (mavi, kesikli) ile elektrik alan çizgileri (turuncu): alan her yerde eşpotansiyel yüzeye diktir ve potansiyelin en hızlı azaldığı yöne bakar.", 255);
  })();

  /* L4.1 (2. şekil) · R = r − r' */
  (() => {
    const O = [70, 215], Q = [190, 150], P = [390, 70];
    let s = line([30, 215], [450, 215], AXIS, 1.2) + line([70, 240], [70, 20], AXIS, 1.2)
      + `<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="${INK}"/>` + T([O[0] - 12, O[1] + 20], "O", INK)
      + arrow(O, [Q[0] - 8, Q[1] + 5], BLUE, 2, 10) + T([112, 168], "r′", BLUE, { b: true })
      + arrow(O, [P[0] - 9, P[1] + 5], RED, 2, 10) + T([240, 156], "r", RED, { b: true })
      + arrow([Q[0] + 12, Q[1] - 4], [P[0] - 12, P[1] + 3], GREEN, 2.6, 12) + T([305, 94], "R = r − r′", GREEN, { i: false, b: true, s: 18 })
      + charge(Q, "+", RED).replace("r=\"17\"", "r=\"11\"") + T([Q[0] - 2, Q[1] - 20], "yük Q", RED, { i: false, s: 14 })
      + `<circle cx="${P[0]}" cy="${P[1]}" r="6" fill="${INK}"/>` + T([P[0] + 4, P[1] - 14], "P (alan noktası)", INK, { i: false, s: 15 })
      + T([240, 245], "R: yükten alan noktasına  (alan noktası − yük noktası)", AXIS, { i: false, s: 15 });
    EMAT.figs["L4.1"] += fig(s, "Şekil — R vektörü: orijinden yüke giden r′ ile orijinden alan noktasına giden r vektörünün farkıdır, R = r − r′ (yükten P'ye bakar).", 255);
  })();

  /* L4.4 · düzgün yüklü küre: E(r) */
  (() => {
    const a = 200, y0 = 205, H = 120;
    let s = arrow([50, y0], [455, y0], AXIS, 1.6, 9) + arrow([50, y0], [50, 30], AXIS, 1.6, 9)
      + T([460, y0 + 20], "r", INK) + T([40, 36], "E", INK, { a: "end" })
      + line([a, y0], [a, y0 - H - 14], GUIDE, 1.2, "5 4") + T([a, y0 + 22], "a", INK) + T([50 - 6, y0 + 20], "0", INK, { a: "end" });
    const pts = [[50, y0], [a, y0 - H]];
    s += line(pts[0], pts[1], BLUE, 3);
    let d = `M${a} ${y0 - H}`;
    for (let x = a; x <= 450; x += 6) { const rr = (x - 50) / (a - 50); d += ` L${x} ${(y0 - H / (rr * rr)).toFixed(1)}`; }
    s += `<path d="${d}" fill="none" stroke="${RED}" stroke-width="3"/>`
      + T([110, y0 - 78], "içeride: E ∝ r", BLUE, { i: false, s: 15 }) + T([330, y0 - 78], "dışarıda: E ∝ 1/r²", RED, { i: false, s: 15 })
      + T([a, y0 - H - 22], "r = a'da en büyük", AXIS, { i: false, s: 13 });
    EMAT.figs["F.kureE"] = fig(s, "Şekil — Düzgün yüklü kürenin alanı: merkezde sıfır, yarıçap boyunca doğrusal artar (içeride), yüzeyde en büyük olur, dışarıda nokta yük gibi 1/r² ile azalır.", 255);
  })();

  /* L4.5 · D akısı bir yüzeyden */
  (() => {
    const pts = "170,175 330,175 390,125 230,125";
    let s = `<polygon points="${pts}" fill="${BLUE}" opacity=".2" stroke="${BLUE}" stroke-width="2"/>`
      + T([140, 168], "yüzey S", BLUE, { i: false, s: 15 })
      + arrow([280, 150], [280, 60], GREEN, 2.4, 11) + T([300, 80], "n (dS yönü)", GREEN, { a: "start", i: false, s: 15 });
    for (const x of [200, 280, 360]) s += arrow([x - 50, 235], [x + 12, 150 + (x === 280 ? 0 : 0)], ORG, 2, 10);
    s += T([110, 232], "D", ORG, { b: true, a: "end" }) + T([240, 40], "Ψ = ∫ D · dS = D S cos θ  (D, n ile θ açısı yaparsa)", INK, { i: false, s: 16 })
      + T([400, 205], "D ∥ n: akı en büyük", AXIS, { i: false, s: 14 }) + T([400, 225], "D ⟂ n: akı sıfır", AXIS, { i: false, s: 14 });
    EMAT.figs["L4.5"] = fig(s, "Şekil — Elektrik akısı: yüzeyden geçen akı, D'nin yüzeye dik bileşeniyle yüzey alanının çarpımıdır; yüzeye teğet geçen D akı vermez.", 255);
  })();

  /* L4.7 · potansiyel farkı A → B */
  (() => {
    let s = "";
    [[110, "V₁"], [210, "V₂"], [310, "V₃"], [410, "V₄"]].forEach(([x, n], i) => {
      s += line([x, 35], [x, 215], BLUE, 1.8, "6 5") + T([x, 28], n, BLUE, { i: false, s: 15 });
    });
    for (const y of [70, 125, 180]) s += arrow([40, y], [450, y], ORG, 1.6, 9);
    s += `<circle cx="110" cy="125" r="6" fill="${INK}"/><circle cx="410" cy="125" r="6" fill="${INK}"/>`
      + T([110, 152], "A", INK) + T([410, 152], "B", INK)
      + arrow([116, 105], [404, 105], GREEN, 2.8, 12) + T([260, 98], "dl (yol)", GREEN, { i: false, s: 15 })
      + T([240, 238], "V₁ > V₂ > V₃ > V₄   ·   V_AB = V_B − V_A = −∫E·dl,  W = Q(V_B − V_A)", AXIS, { i: false, s: 14 })
      + T([245, 52], "E (potansiyelin azaldığı yöne)", ORG, { i: false, s: 14 });
    EMAT.figs["L4.7"] = fig(s, "Şekil — Alan yönünde ilerlerken potansiyel düşer. A'dan B'ye potansiyel farkı yoldan bağımsızdır; yol integraliyle (−∫E·dl) hesaplanır.", 255);
  })();
  /* ---- yeni şekiller: disk, halka, küre kesiti ---- */
  const ell = (c, rx, ry, st, extra = "") => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" ${st} ${extra}/>`;

  /* L4.3 · disk (eksen üstü) */
  (() => {
    const O = [190, 205], P = [190, 85], Rp = [262, 205];
    let s = ell(O, 140, 38, `fill="${BLUE}" fill-opacity=".14" stroke="${BLUE}" stroke-width="2"`)
      + ell(O, 72, 20, `fill="${ORG}" fill-opacity=".22" stroke="${ORG}" stroke-width="2"`)
      + line(O, P, GUIDE, 1.4, "5 4") + line(O, Rp, GREEN, 1.6, "6 4")
      + `<circle cx="${O[0]}" cy="${O[1]}" r="3.5" fill="${INK}"/><circle cx="${Rp[0]}" cy="${Rp[1]}" r="4" fill="${ORG}"/><circle cx="${P[0]}" cy="${P[1]}" r="5" fill="${INK}"/>`
      + arrow(Rp, [P[0] + 3, P[1] + 8], GREEN, 2.2, 11)
      + arrow(P, [P[0] - 38, P[1] - 60], RED, 2.4, 11) + arrow(P, [P[0], P[1] - 60], RED, 2.2, 10) + line([P[0] - 38, P[1] - 60], [P[0], P[1] - 60], GUIDE, 1.2, "3 3")
      + T([P[0] + 8, P[1] - 16], "P", INK, { a: "start" }) + T([O[0] - 8, 150], "h", INK, { a: "end", s: 19 })
      + T([226, 196], "ρ", GREEN, { s: 17 }) + T([246, 142], "R", GREEN, { b: true, i: false, s: 18 })
      + T([P[0] - 44, P[1] - 56], "dE", RED, { a: "end", i: false, b: true, s: 16 }) + T([P[0] + 6, P[1] - 64], sub("dE", "z"), RED, { a: "start", i: false, b: true, s: 16 })
      + T([330, 168], "halka elemanı", ORG, { i: false, s: 15 }) + T([330, 186], "dQ = ρ_S ρ dρ dφ", ORG, { i: false, s: 14 })
      + T([O[0] - 150, 228], "disk (yarıçap a)", BLUE, { a: "start", i: false, s: 15 })
      + T([400, 70], "Yatay bileşenler", AXIS, { i: false, s: 14 }) + T([400, 88], "götürülür, yalnız", AXIS, { i: false, s: 14 }) + T([400, 106], "dE_z kalır", AXIS, { i: false, s: 14 });
    EMAT.figs["L4.3"] = fig(s, "Şekil — Disk: halka elemanının (turuncu) yükü dQ = ρ_S ρ dρ dφ; R = √(ρ²+h²). Karşılıklı parçaların yatay bileşenleri götürülür, eksen üstünde yalnızca dE_z toplanır (payı cos α = h/R).", 255);
  })();

  /* F.halka · yük halkası */
  (() => {
    const O = [200, 215], P = [200, 100], A1 = [290, 215], A2 = [110, 215];
    let s = ell(O, 90, 26, `fill="none" stroke="${BLUE}" stroke-width="4"`)
      + line(O, P, GUIDE, 1.4, "5 4") + line(O, A1, GREEN, 1.4, "5 4")
      + arrow(A1, [P[0] + 6, P[1] + 7], GREEN, 1.8, 10) + arrow(A2, [P[0] - 6, P[1] + 7], GREEN, 1.8, 10)
      + `<circle cx="${O[0]}" cy="${O[1]}" r="3.5" fill="${INK}"/><circle cx="${P[0]}" cy="${P[1]}" r="5" fill="${INK}"/>`
      + `<circle cx="${A1[0]}" cy="${A1[1]}" r="5" fill="${ORG}"/><circle cx="${A2[0]}" cy="${A2[1]}" r="5" fill="${ORG}"/>`
      + arrow(P, [P[0] + 52, P[1] - 56], RED, 2, 10) + arrow(P, [P[0] - 52, P[1] - 56], RED, 2, 10)
      + arrow(P, [P[0], P[1] - 56], RED, 3, 12)
      + T([P[0] + 56, P[1] - 54], "dE₁", RED, { a: "start", i: false, s: 15 }) + T([P[0] - 56, P[1] - 54], "dE₂", RED, { a: "end", i: false, s: 15 })
      + T([P[0] + 8, P[1] - 62], "E", RED, { a: "start", b: true, i: false, s: 19 })
      + T([P[0] + 10, P[1] + 22], "P", INK, { a: "start" }) + T([O[0] - 8, 165], "h", INK, { a: "end", s: 19 }) + T([245, 234], "a", GREEN, { i: false, s: 17 })
      + T([262, 150], "R", GREEN, { b: true, i: false, s: 17 }) + T([A1[0] + 14, A1[1] + 28], "dQ = ρ_L a dφ", ORG, { i: false, s: 14 })
      + T([395, 90], "yatay bileşenler", AXIS, { i: false, s: 14 }) + T([395, 108], "götürülür ⇒", AXIS, { i: false, s: 14 }) + T([395, 126], "E yalnız eksende", AXIS, { i: false, s: 14 });
    EMAT.figs["F.halka"] = fig(s, "Şekil — Yük halkası: karşılıklı iki parçanın dE bileşenlerinden yatay olanlar zıt yönlü olduğundan götürülür; eksen üstünde yalnızca dikey bileşenler toplanır. R² = h² + a².", 255);
  })();

  /* L4.4 · düzgün yüklü küre kesiti ve Gauss yüzeyleri */
  (() => {
    const C = [138, 125];
    let s = `<circle cx="${C[0]}" cy="${C[1]}" r="82" fill="${BLUE}" fill-opacity=".16" stroke="${BLUE}" stroke-width="2.4"/>`
      + `<circle cx="${C[0]}" cy="${C[1]}" r="46" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="6 4"/>`
      + `<circle cx="${C[0]}" cy="${C[1]}" r="116" fill="none" stroke="${ORG}" stroke-width="2" stroke-dasharray="6 4"/>`
      + `<circle cx="${C[0]}" cy="${C[1]}" r="3.5" fill="${INK}"/>`
      + line(C, [C[0] + 82 * Math.cos(-0.5), C[1] + 82 * Math.sin(-0.5)], INK, 1.4) + T([C[0] + 52, C[1] - 38], "a", INK, { s: 17 })
      + line(C, [C[0] + 46 * Math.cos(0.9), C[1] + 46 * Math.sin(0.9)], GREEN, 1.4) + T([C[0] + 14, C[1] + 42], "r", GREEN, { s: 17 })
      + line(C, [C[0] - 116 * Math.cos(0.5), C[1] + 116 * Math.sin(0.5)], ORG, 1.4) + T([C[0] - 60, C[1] + 58], "r", ORG, { s: 17 })
      + T([C[0] - 4, C[1] - 12], "ρ_v", BLUE, { i: false, b: true, s: 16 });
    for (const a of [0.2, 1.4, 2.6, 3.9, 5.2]) s += arrow([C[0] + 122 * Math.cos(a), C[1] + 122 * Math.sin(a)], [C[0] + 142 * Math.cos(a), C[1] + 142 * Math.sin(a)], RED, 2, 8);
    s += T([292, 60], "r < a (yeşil yüzey)", GREEN, { a: "start", i: false, b: true, s: 15 }) + T([292, 82], "Q_enc = ρ_v · ⁴⁄₃πr³", GREEN, { a: "start", i: false, s: 14 })
      + T([292, 130], "r > a (turuncu yüzey)", ORG, { a: "start", i: false, b: true, s: 15 }) + T([292, 152], "Q_enc = Q = ρ_v · ⁴⁄₃πa³", ORG, { a: "start", i: false, s: 14 })
      + T([292, 200], "E radyal, her yüzeyde", AXIS, { a: "start", i: false, s: 14 }) + T([292, 218], "sabit büyüklükte", AXIS, { a: "start", i: false, s: 14 });
    EMAT.figs["L4.4"] = fig(s, "Şekil — Düzgün yüklü küre (mavi) ve alanı bulmak için seçilen küresel yüzeyler: içeride yüzey yalnızca yarıçapı r olan kısmı sarar (yeşil), dışarıda bütün yükü sarar (turuncu).", 255);
  })();
})();
