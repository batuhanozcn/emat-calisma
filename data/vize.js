/* VİZE SORULARI — çıkmış sorular (2020-21 ve 2024-25 ara sınavları) + ★ vize tarzı benzer sorular.
   Konu başlıkları: A Vektör cebiri · B Koordinat sistemleri · C Gradyan/Diverjans/Rotasyonel · D Teoremler · E Elektrostatik */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.figs = EMAT.figs || {};
EMAT.exam = [];
EMAT.mayBook = { "S2": "Vize 2020-21 Test Soru 1", "RQ1.4": "Vize 2020-21 Test Soru 3 · Vize 2024-25 Test Soru 3", "PE1.5": "Vize 2020-21 Test Soru 2 · Vize 2024-25 Test Soru 2",
  /* Bölüm 2: vize tarzı benzer sorular */
  "RQ2.2": "Vize 2020-21 Test Soru 5", "P2.26": "Vize 2020-21 Test Soru 5", 
  "P2.10": "Vize 2020-21 Çözümlü Soru 1(a)", "P2.8": "Vize 2020-21 Çözümlü Soru 1(a)", "P2.13": "Vize 2020-21 Çözümlü Soru 1(a)", "Ex2.2": "Vize 2020-21 Çözümlü Soru 1(a)", "S2-5": "Vize 2020-21 Çözümlü Soru 1(a)", "S2-6": "Vize 2020-21 Çözümlü Soru 1(a)" };
EMAT.likeMap = { YA1:"Vize 2020-21 Test Soru 1", YA2:"Vize 2020-21 Test Soru 2 · Vize 2024-25 Test Soru 2", YA3:"Vize 2020-21 Test Soru 3 · Vize 2024-25 Test Soru 3",
  YB1:"Vize 2020-21 Test Soru 5", YB2:"Vize 2020-21 Test Soru 4", YB3:"Vize 2024-25 Test Soru 1", YB4:"Vize 2020-21 Çözümlü Soru 1(a)",
  YC1:"Vize 2024-25 Test Soru 5", YC2:"Vize 2020-21 Çözümlü Soru 1(b) · Vize 2024-25 Çözümlü Soru 1(a,b,c)", YC3:"Vize 2024-25 Çözümlü Soru 1(d)",
  YD1:"Vize 2024-25 Çözümlü Soru 2", YD2:"Vize 2020-21 Çözümlü Soru 2",
  YE1:"Vize 2024-25 Çözümlü Soru 3", YE2:"Vize 2020-21 Çözümlü Soru 3", YE3:"Vize 2020-21 Çözümlü Soru 4", YE4:"Vize 2020-21 Çözümlü Soru 5" };
EMAT.starBook = {
  "RQ1.3": "Vize 2024-25 · Test Soru 4",
  "RQ1.5": "Vize 2020-21 Test Soru 3 · Vize 2024-25 Test Soru 3",
  "RQ1.8": "Vize 2020-21 · Test Soru 1",
  "RQ1.9": "Vize 2020-21 Test Soru 2 · Vize 2024-25 Test Soru 2",
  "RQ2.3": "Vize 2020-21 · Test Soru 5",
  "PE2.2": "Vize 2020-21 · Çözümlü Soru 1(a)",
  /* Bölüm 3: kitapta aynen çıkanlar */
  "RQ3.2": "Vize 2024-25 · Test Soru 1",
  "PE3.6": "Vize 2020-21 Çözümlü Soru 1(b) · Vize 2024-25 Çözümlü Soru 1(a,b,c)",
  "PE3.7": "Vize 2024-25 · Çözümlü Soru 2",
  "PE3.2": "Vize 2020-21 · Çözümlü Soru 2", "PE3.9": "Vize 2020-21 · Çözümlü Soru 2",
  "P3.20": "Vize 2024-25 · Test Soru 5",
  /* Bölüm 4: kitapta aynen çıkanlar (sayılar aynı) */
  "PE4.7": "Vize 2020-21 · Çözümlü Soru 3",
  "PE4.9": "Vize 2020-21 · Çözümlü Soru 4",
  "PE4.11": "Vize 2020-21 · Çözümlü Soru 5",
};
EMAT.mayBook = Object.assign(EMAT.mayBook,{
  "RQ3.3": "Vize 2024-25 Test Soru 1",
  "Ex3.6": "Vize 2020-21 Çözümlü Soru 1(b) · Vize 2024-25 Çözümlü Soru 1(a,b,c)", "P3.27": "Vize 2020-21 Çözümlü Soru 1(b) · Vize 2024-25 Çözümlü Soru 1(a,b,c)", "P3.28": "Vize 2020-21 Çözümlü Soru 1(b) · Vize 2024-25 Çözümlü Soru 1(a,b,c)",
  "P3.22": "Vize 2024-25 Test Soru 5", "P3.25": "Vize 2024-25 Test Soru 5", "P3.23": "Vize 2024-25 Test Soru 5",
  "P3.65": "Vize 2024-25 Çözümlü Soru 1(d)", "P3.68": "Vize 2024-25 Çözümlü Soru 1(d)", "PE3.12": "Vize 2024-25 Çözümlü Soru 1(d)", "P3.41": "Vize 2024-25 Çözümlü Soru 1(d)",
  "Ex3.7": "Vize 2024-25 Çözümlü Soru 2", "P3.36": "Vize 2024-25 Çözümlü Soru 2", "P3.37": "Vize 2024-25 Çözümlü Soru 2", "P3.35": "Vize 2024-25 Çözümlü Soru 2", "P3.38": "Vize 2024-25 Çözümlü Soru 2",
  "P3.44": "Vize 2020-21 Çözümlü Soru 2", "P3.45": "Vize 2020-21 Çözümlü Soru 2", "P3.46": "Vize 2020-21 Çözümlü Soru 2"
});
/* Bölüm 4: vize tarzı benzer sorular */
(function(){
  const m=(txt,ids)=>ids.forEach(i=>EMAT.mayBook[i]=txt);
  m("Vize 2024-25 Çözümlü Soru 3", ["Ex4.6","Ex4.7","S4-17","S4-18","S4-2","S4-5","P4.2"]);
  m("Vize 2024-25 Çözümlü Soru 4", ["PE4.4","S4-7","Ex4.4","Ex4.5","PE4.5","P4.13","S4-6"]);
  m("Vize 2020-21 Çözümlü Soru 3", ["P4.15","P4.14","S4-1","P4.20"]);
  EMAT.mayBook["Ex4.7"]="Vize 2024-25 Çözümlü Soru 3 · Vize 2020-21 Çözümlü Soru 3";
  m("Vize 2020-21 Çözümlü Soru 4", ["Ex4.9","Ex4.8","P4.34","P4.44","P4.32"]);
  m("Vize 2020-21 Çözümlü Soru 5", ["Ex4.10","Ex4.11","PE4.10","P4.35","P4.38","P4.36"]);
})();

(function () {
  const T = {
    A: "Vektör cebiri",
    B: "Koordinat sistemleri ve diferansiyel elemanlar",
    C: "Gradyan, diverjans, rotasyonel",
    D: "Diverjans ve Stokes teoremleri",
    E: "Elektrostatik: Coulomb, Gauss, potansiyel",
  };
  EMAT.examTopics = Object.values(T);
  /* kind: "real" = sınavda çıkmış, "star" = vize tarzı benzer soru */
  const add = (id, label, topic, kind, src, text, ans) => EMAT.exam.push({ id, label, group: T[topic], kind, src, text, ans });

  /* =============================================================
     A · VEKTÖR CEBİRİ
     ============================================================= */
  add("R20-T1", "2020 · T1", "A", "real", "Vize 2020-21 · Test 1 (= Kitap RQ 1.8)",
    String.raw`$\v A=\ax+\alpha\,\ay+\az$ ve $\v F=\alpha\,\ax+\ay+\az$ vektörleri birbirine göre normal (dik) ise $\alpha$'yı bulun.<br>(a) −2 &nbsp; (b) −1/2 &nbsp; (c) 0 &nbsp; (d) 1 &nbsp; (e) 2`,
    String.raw`Dik vektörlerin nokta çarpımı sıfırdır: $\v A\cdot\v F=\alpha+\alpha+1=0$ ⇒ $2\alpha=-1$.<br><b>(b) $\alpha=-1/2$</b>`);

  add("R-T2", "2020 · 2024 · T2", "A", "real", "Vize 2020-21 ve 2024-25 · Test 2 (= Kitap RQ 1.9)",
    String.raw`$6\ax+2\ay-3\az$ vektörünün $3\ax-4\ay$ vektörü boyunca bileşeni nedir?<br>(a) $-12\ax-9\ay-3\az$ &nbsp; (b) $30\ax-40\ay$ &nbsp; (c) 10/7 &nbsp; (d) 2 &nbsp; (e) 10`,
    String.raw`$\v A=(6,2,-3)$, $\v B=(3,-4,0)$, $|\v B|=5$.<br>
$A_B=\v A\cdot\mathbf{a}_B=\dfrac{\v A\cdot\v B}{|\v B|}=\dfrac{18-8}{5}=2$ &nbsp; ⇒ <b>(d) 2</b><br>
(Vektör bileşen istenseydi: $2\,\mathbf{a}_B=1.2\ax-1.6\ay$.)`);

  add("R-T3", "2020 · 2024 · T3", "A", "real", "Vize 2020-21 ve 2024-25 · Test 3 (= Kitap RQ 1.5)",
    String.raw`Aşağıdakilerden hangisi geçersizdir?<br>(a) $a(\v b+\v c)=ab+bc$ &nbsp; (b) $\v a\times(\v b+\v c)=\v a\times\v b+\v a\times\v c$ &nbsp; (c) $\v a\cdot\v b=\v b\cdot\v a$ &nbsp; (d) $\v c\cdot(\v a\times\v b)=-\v b\cdot(\v a\times\v c)$ &nbsp; (e) $\mathbf{a}_A\cdot\mathbf{a}_B=\cos\theta_{AB}$`,
    String.raw`<b>(a) geçersiz.</b> İki vektörün yan yana yazılması ($\v{ab}$) tanımlı bir işlem değildir; nokta ya da çapraz çarpım yazılmalıdır.<br>
(b) dağılma (çapraz) ✓ &nbsp; (c) nokta çarpım değişmeli ✓ &nbsp; (d) $\v c\cdot(\v a\times\v b)=\v b\cdot(\v c\times\v a)=-\v b\cdot(\v a\times\v c)$ ✓ &nbsp; (e) birim vektörlerin nokta çarpımı açının kosinüsüdür ✓.`);

  add("R24-T4", "2024 · T4", "A", "real", "Vize 2024-25 · Test 4 (= Kitap RQ 1.3, Şekil 1.13)",
    String.raw`Aşağıdaki koordinat sistemlerinin gösterilişinden hangisi veya hangileri <b>sağ el</b> koordinat sistemine uymuyor?`,
    String.raw`<b>(b) ve (e).</b> Sağ el kuralı: dört parmak $x$'ten $y$'ye doğru kıvrılırken başparmak $z$ yönünü göstermelidir. (b) ve (e)'de başparmak $-z$ yönüne gider (sol el sistemi); (a), (c), (d), (f) sağ el sistemidir.`);

  add("YA1", "★ Vektör 1", "A", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=2\ax+\beta\,\ay-\az$ ve $\v B=\beta\,\ax+\ay+3\az$ vektörleri birbirine göre normal ise $\beta$'yı bulun.<br>(a) −1 &nbsp; (b) 0 &nbsp; (c) 1 &nbsp; (d) 2 &nbsp; (e) 3`,
    String.raw`$\v A\cdot\v B=2\beta+\beta-3=0$ ⇒ $3\beta=3$ ⇒ <b>(c) $\beta=1$</b>.`);

  add("YA2", "★ Vektör 2", "A", "star", "★ Vize tarzı · Test",
    String.raw`$6\ax+3\ay-2\az$ vektörünün $3\ax+4\ay$ vektörü boyunca (skaler) bileşeni nedir?<br>(a) $18\ax+24\ay$ &nbsp; (b) 6 &nbsp; (c) 30 &nbsp; (d) 6/5 &nbsp; (e) 3`,
    String.raw`$|\v B|=\sqrt{9+16}=5$, $\v A\cdot\v B=18+12=30$.<br>$A_B=\dfrac{30}{5}=6$ ⇒ <b>(b) 6</b>.<br>(Vektör bileşen: $6\cdot\dfrac{3\ax+4\ay}{5}=3.6\ax+4.8\ay$.)`);

  add("YA3", "★ Vektör 3", "A", "star", "★ Vize tarzı · Test",
    String.raw`Aşağıdakilerden hangisi geçersizdir?<br>(a) $\v A\times\v B=\v B\times\v A$ &nbsp; (b) $\v A\cdot(\v B\times\v C)=\v B\cdot(\v C\times\v A)$ &nbsp; (c) $\v A\times(\v B\times\v C)=\v B(\v A\cdot\v C)-\v C(\v A\cdot\v B)$ &nbsp; (d) $\v A\cdot\v B=\v B\cdot\v A$ &nbsp; (e) $(\v A\times\v B)\cdot\v A=0$`,
    String.raw`<b>(a) geçersiz.</b> Çapraz çarpım değişmeli değildir: $\v A\times\v B=-\,\v B\times\v A$.<br>
(b) döngüsel sıra ✓ &nbsp; (c) bac–cab ✓ &nbsp; (d) ✓ &nbsp; (e) $\v A\times\v B$, $\v A$'ya diktir ⇒ nokta çarpım 0 ✓.`);

  add("YA4", "★ Vektör 4", "A", "star", "★ Vize tarzı · Test",
    String.raw`$P(1,0,0)$, $Q(0,2,0)$, $R(0,0,3)$ noktalarının oluşturduğu üçgenin alanı kaç birim karedir?<br>(a) 3.5 &nbsp; (b) 7 &nbsp; (c) 6 &nbsp; (d) 3 &nbsp; (e) 14`,
    String.raw`$\v r_{PQ}=(-1,2,0)$, $\v r_{PR}=(-1,0,3)$.<br>
$\v r_{PQ}\times\v r_{PR}=\begin{vmatrix}\ax&\ay&\az\\-1&2&0\\-1&0&3\end{vmatrix}=6\ax+3\ay+2\az$, &nbsp; $|\cdot|=\sqrt{36+9+4}=7$.<br>
$S=\tfrac12\cdot7=3.5$ ⇒ <b>(a)</b>.`);

  /* =============================================================
     B · KOORDİNAT SİSTEMLERİ
     ============================================================= */
  add("R24-T1", "2024 · T1", "B", "real", "Vize 2024-25 · Test 1",
    String.raw`Şekle göre sol taraftakileri sağ taraftakilerle eşleştirin.<br>
<table class="mt"><tr><td>(a) $d\mathbf{l}$, E'den A'ya</td><td>(i) $-\rho\,d\phi\,dz\ \mathbf{a}_\rho$</td></tr>
<tr><td>(b) $d\mathbf{l}$, B'den A'ya</td><td>(ii) $-d\rho\,dz\ \mathbf{a}_\phi$</td></tr>
<tr><td>(c) $d\mathbf{l}$, D'den A'ya</td><td>(iii) $-\rho\,d\rho\,d\phi\ \mathbf{a}_z$</td></tr>
<tr><td>(d) $d\mathbf{S}$, ABCD yüzeyi için</td><td>(iv) $\rho\,d\rho\,d\phi\ \mathbf{a}_z$</td></tr>
<tr><td>(e) $d\mathbf{S}$, AEHD yüzeyi için</td><td>(v) $d\rho\ \mathbf{a}_\rho$</td></tr>
<tr><td>(f) $d\mathbf{S}$, ABFE yüzeyi için</td><td>(vi) $\rho\,d\phi\ \mathbf{a}_\phi$</td></tr>
<tr><td>(g) $d\mathbf{S}$, DCGH yüzeyi için</td><td>(vii) $dz\ \mathbf{a}_z$</td></tr></table>`,
    String.raw`Kural: $d\mathbf{l}=h_i\,du_i\,\mathbf{a}_i$ (silindirik: $h_\rho=1,\ h_\phi=\rho,\ h_z=1$); $d\mathbf{S}$ = yüzeyi oluşturan iki kenarın çarpımı × yüzeye dik birim vektör (dışa doğru).<br>
<b>(a)→(vi)</b> E–A kenarı $\phi$ doğrultusunda: $\rho\,d\phi\,\mathbf{a}_\phi$ &nbsp; <b>(b)→(v)</b> B–A kenarı $\rho$ doğrultusunda: $d\rho\,\mathbf{a}_\rho$ &nbsp; <b>(c)→(vii)</b> D–A kenarı $z$ doğrultusunda: $dz\,\mathbf{a}_z$<br>
<b>(d)→(ii)</b> ABCD: $\rho$ ve $z$ kenarları, yüzey $\phi=$ sabit: $-d\rho\,dz\,\mathbf{a}_\phi$ &nbsp; <b>(e)→(i)</b> AEHD: $\phi$ ve $z$ kenarları, iç yüzey: $-\rho\,d\phi\,dz\,\mathbf{a}_\rho$<br>
<b>(f)→(iv)</b> ABFE üst yüzey: $\rho\,d\rho\,d\phi\,\mathbf{a}_z$ &nbsp; <b>(g)→(iii)</b> DCGH alt yüzey: $-\rho\,d\rho\,d\phi\,\mathbf{a}_z$`);

  add("R20-T4", "2020 · T4", "B", "real", "Vize 2020-21 · Test 4",
    String.raw`Şekilde verilen değerlerle (yarıçap 3 m, yükseklik 8 m, $\pi/6\le\phi\le2\pi/3$) taralı yüzeyin alanını bulun.<br>(a) $5\pi$ &nbsp; (b) $7\pi$ &nbsp; (c) $8\pi$ &nbsp; (d) $11\pi$ &nbsp; (e) $12\pi$`,
    String.raw`Silindirik yüzey ($\rho=3$): $dS=\rho\,d\phi\,dz$. Açı aralığı $\Delta\phi=\dfrac{2\pi}{3}-\dfrac{\pi}{6}=\dfrac{\pi}{2}$.<br>
$S=\displaystyle\int_0^{8}\!\!\int_{\pi/6}^{2\pi/3}3\,d\phi\,dz=3\cdot\dfrac{\pi}{2}\cdot8=12\pi$ ⇒ <b>(e)</b>.`);

  add("R20-T5", "2020 · T5", "B", "real", "Vize 2020-21 · Test 5",
    String.raw`$(0,4,0)$ noktası için aşağıdakilerden hangisi geçerli <b>değildir</b>?<br>(a) $\mathbf{a}_\phi=-\ax$ &nbsp; (b) $\mathbf{a}_\theta=-\az$ &nbsp; (c) $\mathbf{a}_r=4\ay$ &nbsp; (d) $\mathbf{a}_\rho=\ay$ &nbsp; (e) hepsi`,
    String.raw`Nokta: $\rho=4,\ \phi=90^\circ$; küresel: $r=4,\ \theta=90^\circ,\ \phi=90^\circ$.<br>
$\mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay=-\ax$ ✓ &nbsp; $\mathbf{a}_\theta=\cos\theta\cos\phi\,\ax+\cos\theta\sin\phi\,\ay-\sin\theta\,\az=-\az$ ✓<br>
$\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay=\ay$ ✓ &nbsp; $\mathbf{a}_r=\sin\theta\cos\phi\,\ax+\sin\theta\sin\phi\,\ay+\cos\theta\,\az=\ay$ (birim vektör, büyüklüğü 1; $4\ay$ olamaz).<br>
<b>(c) geçerli değildir.</b>`);

  add("R20-C1a", "2020 · Ç1(a)", "B", "real", "Vize 2020-21 · Çözümlü 1(a) · 10 puan",
    String.raw`Kartezyen koordinatlarda yazın:<br>(a) $\v A=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho\cos\phi\,\mathbf{a}_\phi+\rho\cos\phi\sin\phi\,\az$<br>(b) $\v B=r^2\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\theta$`,
    String.raw`<b>(a)</b> $A_x=A_\rho\cos\phi-A_\phi\sin\phi,\ A_y=A_\rho\sin\phi+A_\phi\cos\phi,\ A_z$; &nbsp; $\rho\sin\phi=y,\ \rho\cos\phi=x,\ \cos\phi=x/\rho,\ \sin\phi=y/\rho$, $\rho=\sqrt{x^2+y^2}$.<br>
$A_\rho=yz,\ A_\phi=3x,\ A_z=xy/\rho$ ⇒<br>
$\v A=\dfrac{xy(z-3)\,\ax+(y^2z+3x^2)\,\ay+xy\,\az}{\sqrt{x^2+y^2}}$<br>
<b>(b)</b> $B_x=B_r\sin\theta\cos\phi+B_\theta\cos\theta\cos\phi$ vb.; &nbsp; $r\sin\theta\cos\phi=x,\ r\sin\theta\sin\phi=y,\ r\cos\theta=z$, $r=\sqrt{x^2+y^2+z^2}$.<br>
$\v B=\left(r\,x+\dfrac{xz}{r^2}\right)\ax+\left(r\,y+\dfrac{yz}{r^2}\right)\ay+\left(r\,z-\dfrac{x^2+y^2}{r^2}\right)\az$`);

  add("YB1", "★ Koordinat 1", "B", "star", "★ Vize tarzı · Test",
    String.raw`$(3,0,3)$ noktası için aşağıdakilerden hangisi geçerli <b>değildir</b>?<br>(a) $\mathbf{a}_\rho=\ax$ &nbsp; (b) $\mathbf{a}_\phi=\ay$ &nbsp; (c) $\mathbf{a}_r=(\ax+\az)/\sqrt2$ &nbsp; (d) $\mathbf{a}_\theta=(\ax+\az)/\sqrt2$ &nbsp; (e) hepsi geçerli`,
    String.raw`Nokta: $\rho=3,\ \phi=0$; $r=3\sqrt2,\ \theta=45^\circ,\ \phi=0$.<br>
$\mathbf{a}_\rho=\ax$ ✓ &nbsp; $\mathbf{a}_\phi=\ay$ ✓ &nbsp; $\mathbf{a}_r=\sin\theta\,\ax+\cos\theta\,\az=(\ax+\az)/\sqrt2$ ✓<br>
$\mathbf{a}_\theta=\cos\theta\,\ax-\sin\theta\,\az=(\ax-\az)/\sqrt2$ — işaret farklı ⇒ <b>(d) geçerli değildir</b>.`);

  add("YB2", "★ Koordinat 2", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\rho=5$ silindir yüzeyinin $\pi/6\le\phi\le\pi/2,\ 0\le z\le4$ bölümünün alanı nedir?<br>(a) $5\pi$ &nbsp; (b) $20\pi/3$ &nbsp; (c) $10\pi$ &nbsp; (d) $20\pi$ &nbsp; (e) $4\pi$`,
    String.raw`$S=\displaystyle\int_0^4\!\!\int_{\pi/6}^{\pi/2}\rho\,d\phi\,dz=5\cdot\left(\dfrac{\pi}{2}-\dfrac{\pi}{6}\right)\cdot4=5\cdot\dfrac{\pi}{3}\cdot4=\dfrac{20\pi}{3}$ ⇒ <b>(b)</b>.`);

  add("YB3", "★ Koordinat 3", "B", "star", "★ Vize tarzı · Eşleştirme",
    String.raw`Küresel koordinatlarda sol taraftakileri sağ taraftakilerle eşleştirin.<br>
<table class="mt"><tr><td>(a) $r$ yönünde $d\mathbf{l}$</td><td>(i) $r\sin\theta\,dr\,d\phi\ \mathbf{a}_\theta$</td></tr>
<tr><td>(b) $\theta$ yönünde $d\mathbf{l}$</td><td>(ii) $r^2\sin\theta\,d\theta\,d\phi\ \mathbf{a}_r$</td></tr>
<tr><td>(c) $\phi$ yönünde $d\mathbf{l}$</td><td>(iii) $r\,dr\,d\theta\ \mathbf{a}_\phi$</td></tr>
<tr><td>(d) $r=$ sabit yüzeyinde $d\mathbf{S}$</td><td>(iv) $dr\ \mathbf{a}_r$</td></tr>
<tr><td>(e) $\theta=$ sabit yüzeyinde $d\mathbf{S}$</td><td>(v) $r\,d\theta\ \mathbf{a}_\theta$</td></tr>
<tr><td>(f) $\phi=$ sabit yüzeyinde $d\mathbf{S}$</td><td>(vi) $r\sin\theta\,d\phi\ \mathbf{a}_\phi$</td></tr>
<tr><td>(g) hacim elemanı $dv$</td><td>(vii) $r^2\sin\theta\,dr\,d\theta\,d\phi$</td></tr></table>`,
    String.raw`Küresel ölçek çarpanları: $h_r=1,\ h_\theta=r,\ h_\phi=r\sin\theta$.<br>
<b>(a)→(iv)</b> &nbsp; <b>(b)→(v)</b> &nbsp; <b>(c)→(vi)</b><br>
<b>(d)→(ii)</b> ($h_\theta h_\phi\,d\theta\,d\phi$) &nbsp; <b>(e)→(i)</b> ($h_r h_\phi\,dr\,d\phi$) &nbsp; <b>(f)→(iii)</b> ($h_r h_\theta\,dr\,d\theta$) &nbsp; <b>(g)→(vii)</b> ($h_rh_\theta h_\phi$)`);

  add("YB4", "★ Koordinat 4", "B", "star", "★ Vize tarzı · Çözümlü",
    String.raw`Kartezyen koordinatlarda yazın:<br>(a) $\v C=\rho\cos\phi\,\mathbf{a}_\rho-\rho\sin\phi\,\mathbf{a}_\phi+z\,\az$<br>(b) $\v D=r\sin\theta\,\mathbf{a}_\theta$`,
    String.raw`<b>(a)</b> $C_x=C_\rho\cos\phi-C_\phi\sin\phi=\rho\cos^2\phi+\rho\sin^2\phi=\rho$; &nbsp; $C_y=C_\rho\sin\phi+C_\phi\cos\phi=\rho\cos\phi\sin\phi-\rho\sin\phi\cos\phi=0$; &nbsp; $C_z=z$.<br>
$\v C=\sqrt{x^2+y^2}\ \ax+z\,\az$<br>
<b>(b)</b> $\mathbf{a}_\theta=\cos\theta\cos\phi\,\ax+\cos\theta\sin\phi\,\ay-\sin\theta\,\az$ ⇒<br>
$D_x=r\sin\theta\cos\theta\cos\phi=\dfrac{xz}{r},\quad D_y=\dfrac{yz}{r},\quad D_z=-r\sin^2\theta=-\dfrac{x^2+y^2}{r}$, &nbsp; $r=\sqrt{x^2+y^2+z^2}$.`);

  /* =============================================================
     C · GRADYAN, DİVERJANS, ROTASYONEL
     ============================================================= */
  add("R24-T5", "2024 · T5", "C", "real", "Vize 2024-25 · Test 5",
    String.raw`Kapalı bir spor salonunda sıcaklık fonksiyonu $T=x^2+y^2-z$ verilmiştir. $(1,1,1)$ noktasında bulunan bir sivrisinek serinlemek için hangi yöne uçmalı?<br>(a) $\ax+\ay-\az$ &nbsp; (b) $3\ay-2\az$ &nbsp; (c) $\ax+2\ay-\az$ &nbsp; (d) $\ax-3\az$ &nbsp; (e) $2\ax+2\ay-\az$`,
    String.raw`Sıcaklığın en hızlı <b>arttığı</b> yön gradyandır: $\nabla T=2x\,\ax+2y\,\ay-\az$.<br>
$(1,1,1)$'de $\nabla T=2\ax+2\ay-\az$ ⇒ <b>(e)</b>.<br>
(Not: Soru "hangi yöne uçmalı" dese de kitabın/hocanın beklediği cevap gradyandır; gerçekte serinlemek için tersi yöne, $-\nabla T$, uçulur.)`);

  add("R-C1", "2020 · 2024 · Ç1", "C", "real", "Vize 2020-21 Ç1(b) ve 2024-25 Ç1(a,b,c) · 10 puan",
    String.raw`Aşağıdaki vektörlerin verilen noktalarda diverjansını bulun.<br>
(a) $\v A=yz\,\ax+4xy\,\ay+y\,\az$ &nbsp; $(1,-2,3)$ noktasında<br>
(b) $\v B=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho z^2\cos\phi\,\mathbf{a}_\phi$ &nbsp; $(5,\pi/2,1)$ noktasında<br>
(c) $\v C=2r\cos\theta\cos\phi\,\mathbf{a}_r+r^{1/2}\mathbf{a}_\phi$ &nbsp; $(1,\pi/6,\pi/3)$ noktasında`,
    String.raw`<b>(a)</b> $\nabla\!\cdot\!\v A=\dfrac{\partial(yz)}{\partial x}+\dfrac{\partial(4xy)}{\partial y}+\dfrac{\partial y}{\partial z}=0+4x+0=4x$ ⇒ $(1,-2,3)$'te <b>4</b>.<br>
<b>(b)</b> $\nabla\!\cdot\!\v B=\dfrac1\rho\dfrac{\partial(\rho B_\rho)}{\partial\rho}+\dfrac1\rho\dfrac{\partial B_\phi}{\partial\phi}+\dfrac{\partial B_z}{\partial z}=\dfrac1\rho\,(2\rho z\sin\phi)+\dfrac1\rho\,(-3\rho z^2\sin\phi)=2z\sin\phi-3z^2\sin\phi$<br>
$z=1,\ \phi=\pi/2$: $2-3=$ <b>−1</b>.<br>
<b>(c)</b> $\nabla\!\cdot\!\v C=\dfrac{1}{r^2}\dfrac{\partial(r^2C_r)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(C_\theta\sin\theta)}{\partial\theta}+\dfrac{1}{r\sin\theta}\dfrac{\partial C_\phi}{\partial\phi}=\dfrac{1}{r^2}\,6r^2\cos\theta\cos\phi+0+0=6\cos\theta\cos\phi$<br>
$\theta=\pi/6,\ \phi=\pi/3$: $6\cdot\dfrac{\sqrt3}{2}\cdot\dfrac12=\dfrac{3\sqrt3}{2}=$ <b>2.598</b>`);

  add("R24-C1d", "2024 · Ç1(d)", "C", "real", "Vize 2024-25 · Çözümlü 1(d) · 10 puan",
    String.raw`$\v T=(\alpha xy+\beta z^3)\,\ax+(3x^2-\gamma z)\,\ay+(3xz^2-y)\,\az$ irrotasyonel (rotasyonelsiz) ise $\alpha,\beta,\gamma$'yı hesaplayın. $\nabla\!\cdot\!\v T$'yi $(2,-1,0)$ noktasında bulun.`,
    String.raw`$\nabla\times\v T=\v 0$:<br>
$\ax:\ \dfrac{\partial T_z}{\partial y}-\dfrac{\partial T_y}{\partial z}=-1+\gamma=0$ ⇒ $\gamma=1$<br>
$\ay:\ \dfrac{\partial T_x}{\partial z}-\dfrac{\partial T_z}{\partial x}=3\beta z^2-3z^2=0$ ⇒ $\beta=1$<br>
$\az:\ \dfrac{\partial T_y}{\partial x}-\dfrac{\partial T_x}{\partial y}=6x-\alpha x=0$ ⇒ $\alpha=6$<br>
$\v T=(6xy+z^3)\ax+(3x^2-z)\ay+(3xz^2-y)\az$<br>
$\nabla\!\cdot\!\v T=6y+0+6xz$ ⇒ $(2,-1,0)$'da $=-6$ ⇒ <b>−6</b>`);

  add("YH1", "★ Hat 1", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=y\,\ax+x\,\ay$ alanının $y=x^2$ parabolü boyunca $O(0,0)$ noktasından $P(1,1)$ noktasına hat integrali $\int\v A\cdot d\mathbf{l}$ kaçtır?<br>(a) 1/3 &nbsp; (b) 1/2 &nbsp; (c) 2/3 &nbsp; (d) 1 &nbsp; (e) 3/2`,
    String.raw`$\v A\cdot d\mathbf{l}=y\,dx+x\,dy$. Yol $y=x^2$ ⇒ $dy=2x\,dx$.<br>
$\displaystyle\int_0^1\left(x^2+x\cdot2x\right)dx=\int_0^1 3x^2\,dx=1$ ⇒ <b>(d) 1</b>.<br>
Kontrol: $\v A=\nabla(xy)$ (korunumlu), sonuç $xy\big|_{(1,1)}-xy\big|_{(0,0)}=1$.`);

  add("YH2", "★ Hat 2", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=(x+y)\,\ax+(x-y)\,\ay$ alanının $y=2x$ doğrusu boyunca $O(0,0)$'dan $P(1,2)$'ye hat integrali kaçtır?<br>(a) −1/2 &nbsp; (b) 0 &nbsp; (c) 1/2 &nbsp; (d) 1 &nbsp; (e) 3/2`,
    String.raw`$\v A\cdot d\mathbf{l}=(x+y)\,dx+(x-y)\,dy$. Yol $y=2x$ ⇒ $dy=2\,dx$.<br>
$\displaystyle\int_0^1\left[3x+(x-2x)\cdot2\right]dx=\int_0^1(3x-2x)\,dx=\int_0^1x\,dx=\dfrac12$ ⇒ <b>(c) 1/2</b>.`);

  add("YH3", "★ Hat 3", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho^2\,\mathbf{a}_\phi$ alanının $\rho=2,\ z=0$ çemberinin $0\le\phi\le\pi/2$ yayı boyunca (artan $\phi$ yönünde) hat integrali kaçtır?<br>(a) $2\pi$ &nbsp; (b) $4\pi$ &nbsp; (c) $8\pi$ &nbsp; (d) 4 &nbsp; (e) 8`,
    String.raw`$d\mathbf{l}=d\rho\,\mathbf{a}_\rho+\rho\,d\phi\,\mathbf{a}_\phi+dz\,\az$; yolda $\rho=2$ sabit ⇒ $d\rho=0,\ dz=0$.<br>
$\v A\cdot d\mathbf{l}=A_\phi\,\rho\,d\phi=\rho^2\cdot\rho\,d\phi=8\,d\phi$ (ρ=2).<br>
$\displaystyle\int_0^{\pi/2}8\,d\phi=4\pi$ ⇒ <b>(b) $4\pi$</b>.<br>
($\mathbf{a}_\rho$ bileşeni $d\rho=0$ olduğu için hiç katkı vermez.)`);

  add("YH4", "★ Hat 4", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=y\,\ax$ alanının, köşeleri $(0,0),\ (1,0),\ (1,1),\ (0,1)$ olan birim karenin kenarı boyunca, saatin tersi yönünde dolaşımı $\oint\v A\cdot d\mathbf{l}$ kaçtır?<br>(a) −1 &nbsp; (b) −1/2 &nbsp; (c) 0 &nbsp; (d) 1/2 &nbsp; (e) 1`,
    String.raw`$\v A\cdot d\mathbf{l}=y\,dx$. Dört kenar:<br>
alt ($y=0$): 0 &nbsp; sağ ($x=1,\ dx=0$): 0 &nbsp; sol ($dx=0$): 0<br>
üst ($y=1$, $x:1\to0$): $\displaystyle\int_1^0 1\,dx=-1$<br>
Toplam <b>(a) −1</b>.<br>
Kontrol (Stokes): $\nabla\times\v A=-\az$, alan $=1$, $\az$ yönü saatin tersi ⇒ $-1$.`);

  add("YS1", "★ Yüzey 1", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=\rho z\,\mathbf{a}_\rho$ alanının $\rho=2,\ 0\le\phi\le\pi,\ 0\le z\le3$ silindir yüzeyinden dışarı doğru geçen akısı $\iint\v A\cdot d\mathbf{S}$ kaçtır?<br>(a) $9\pi$ &nbsp; (b) $12\pi$ &nbsp; (c) $18\pi$ &nbsp; (d) $36\pi$ &nbsp; (e) $6\pi$`,
    String.raw`Yüzey $\rho=2$ sabit ⇒ $d\mathbf{S}=\rho\,d\phi\,dz\,\mathbf{a}_\rho$ (dışa doğru).<br>
$\v A\cdot d\mathbf{S}=\rho z\cdot\rho\,d\phi\,dz=\rho^2 z\,d\phi\,dz=4z\,d\phi\,dz$ ($\mathbf{a}_\rho\cdot\mathbf{a}_\rho=1$).<br>
$\displaystyle\Psi=4\int_0^\pi d\phi\int_0^3 z\,dz=4\cdot\pi\cdot\dfrac92=18\pi$ ⇒ <b>(c) $18\pi$</b>.`);

  add("YS2", "★ Yüzey 2", "B", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=r\sin\theta\,\mathbf{a}_r$ alanının $r=2$ küresinin üst yarısından ($0\le\theta\le\pi/2,\ 0\le\phi\le2\pi$) dışarı doğru geçen akısı kaçtır?<br>(a) $2\pi^2$ &nbsp; (b) $4\pi^2$ &nbsp; (c) $8\pi^2$ &nbsp; (d) $8\pi$ &nbsp; (e) $16\pi$`,
    String.raw`Yüzey $r=2$ sabit ⇒ $d\mathbf{S}=r^2\sin\theta\,d\theta\,d\phi\,\mathbf{a}_r$.<br>
$\v A\cdot d\mathbf{S}=r\sin\theta\cdot r^2\sin\theta\,d\theta\,d\phi=r^3\sin^2\theta\,d\theta\,d\phi=8\sin^2\theta\,d\theta\,d\phi$.<br>
$\displaystyle\Psi=8\int_0^{2\pi}d\phi\int_0^{\pi/2}\sin^2\theta\,d\theta=8\cdot2\pi\cdot\dfrac\pi4=4\pi^2$ ⇒ <b>(b) $4\pi^2$</b>.`);

  add("YV1", "★ Hacim 1", "B", "star", "★ Vize tarzı · Test",
    String.raw`$0\le\rho\le2,\ 0\le\phi\le\pi,\ 0\le z\le3$ bölgesinin hacmi kaçtır?<br>(a) $3\pi$ &nbsp; (b) $6\pi$ &nbsp; (c) $12\pi$ &nbsp; (d) $4\pi$ &nbsp; (e) $2\pi$`,
    String.raw`Silindirik: $dv=\rho\,d\rho\,d\phi\,dz$ ($\rho$ çarpanını unutma).<br>
$\displaystyle V=\int_0^2\rho\,d\rho\int_0^\pi d\phi\int_0^3dz=2\cdot\pi\cdot3=6\pi$ ⇒ <b>(b) $6\pi$</b>.`);

  add("YV2", "★ Hacim 2", "B", "star", "★ Vize tarzı · Test",
    String.raw`$1\le r\le2,\ 0\le\theta\le\pi/2,\ 0\le\phi\le2\pi$ kabuğunun (yarım küre kabuğu) hacmi kaçtır?<br>(a) $7\pi/3$ &nbsp; (b) $14\pi/3$ &nbsp; (c) $28\pi/3$ &nbsp; (d) $7\pi$ &nbsp; (e) $14\pi$`,
    String.raw`Küresel: $dv=r^2\sin\theta\,dr\,d\theta\,d\phi$.<br>
$\displaystyle V=\int_1^2r^2dr\int_0^{\pi/2}\sin\theta\,d\theta\int_0^{2\pi}d\phi=\dfrac73\cdot1\cdot2\pi=\dfrac{14\pi}{3}$ ⇒ <b>(b)</b>.<br>
Kontrol: tam küre kabuğunun yarısı: $\frac12\cdot\frac43\pi(8-1)=\frac{14\pi}3$ ✓.`);

  add("YV3", "★ Hacim 3", "B", "star", "★ Vize tarzı · Hacim",
    String.raw`$\rho_v=2xz\ \text{nC/m}^3$ yük yoğunluğuna sahip $0\le x\le2,\ 0\le y\le1,\ 0\le z\le3$ kutusundaki toplam yükü bulun.`,
    String.raw`$Q=\displaystyle\int\rho_v\,dv$, Kartezyen: $dv=dx\,dy\,dz$.<br>
$\displaystyle Q=\int_0^2\!\!\int_0^1\!\!\int_0^32xz\,dz\,dy\,dx=2\cdot\underbrace{\int_0^2x\,dx}_{2}\cdot\underbrace{\int_0^1dy}_{1}\cdot\underbrace{\int_0^3z\,dz}_{9/2}=$ <b>18 nC</b>`);

  add("YV4", "★ Hacim 4", "B", "star", "★ Vize tarzı · Hacim",
    String.raw`$\rho_v=\dfrac{10}{r}\ \mu\text{C/m}^3$ yoğunluğuna sahip $0\le r\le3\ \text{m},\ 0\le\theta\le\pi/2,\ 0\le\phi\le2\pi$ yarım küresindeki toplam yükü bulun.`,
    String.raw`Küresel: $dv=r^2\sin\theta\,dr\,d\theta\,d\phi$; $\rho_v\,dv=10\,r\sin\theta\,dr\,d\theta\,d\phi$.<br>
$\displaystyle Q=10\int_0^3r\,dr\int_0^{\pi/2}\sin\theta\,d\theta\int_0^{2\pi}d\phi=10\cdot\dfrac92\cdot1\cdot2\pi=$ <b>$90\pi\ \mu$C $\approx 282.7\ \mu$C</b>`);

  add("YV5", "★ Hacim 5", "B", "star", "★ Vize tarzı · Hacim",
    String.raw`Şekildeki cisim, çeyrek silindirik bir borudur: $1\le\rho\le3,\ 0\le\phi\le\pi/2,\ 0\le z\le4$. Cismin hacmini diferansiyel hacim yardımıyla bulun.`,
    String.raw`Silindirik: $dv=\rho\,d\rho\,d\phi\,dz$.<br>
$\displaystyle V=\int_1^3\rho\,d\rho\int_0^{\pi/2}d\phi\int_0^4dz=\dfrac{9-1}{2}\cdot\dfrac\pi2\cdot4=$ <b>$8\pi\approx25.13$</b><br>
Kontrol: (dış çeyrek silindir) $\frac14\pi\cdot9\cdot4=9\pi$ eksi (iç) $\frac14\pi\cdot1\cdot4=\pi$ ⇒ $8\pi$ ✓.`);

  add("YV6", "★ Hacim 6", "B", "star", "★ Vize tarzı · Test",
    String.raw`$0\le r\le3,\ 0\le\theta\le60^\circ,\ 0\le\phi\le2\pi$ ile tanımlı (dondurma külahı biçimli) cismin hacmi kaçtır?<br>(a) $3\pi$ &nbsp; (b) $9\pi/2$ &nbsp; (c) $9\pi$ &nbsp; (d) $18\pi$ &nbsp; (e) $27\pi/2$`,
    String.raw`Küresel: $dv=r^2\sin\theta\,dr\,d\theta\,d\phi$.<br>
$\displaystyle V=\int_0^3r^2dr\int_0^{60^\circ}\sin\theta\,d\theta\int_0^{2\pi}d\phi=9\cdot(1-\cos60^\circ)\cdot2\pi=9\cdot\dfrac12\cdot2\pi=9\pi$ ⇒ <b>(c)</b>.`);

  add("YC1", "★ Gradyan 1", "C", "star", "★ Vize tarzı · Test",
    String.raw`$T=x^2y+yz-z^2$ fonksiyonunun $(1,2,1)$ noktasında en hızlı arttığı yönü gösteren vektör hangisidir?<br>(a) $2\ax+4\ay$ &nbsp; (b) $4\ax+2\ay$ &nbsp; (c) $4\ax+3\ay$ &nbsp; (d) $4\ax+2\ay-\az$ &nbsp; (e) $2\ax+2\ay$`,
    String.raw`$\nabla T=2xy\,\ax+(x^2+z)\,\ay+(y-2z)\,\az$.<br>
$(1,2,1)$'de: $4\ax+2\ay+0\,\az$ ⇒ <b>(b)</b>.`);

  add("YC2", "★ Diverjans 1", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`Diverjansı verilen noktalarda bulun.<br>
(a) $\v A=\rho^2\sin\phi\,\mathbf{a}_\rho+\rho z\cos\phi\,\mathbf{a}_\phi+z^2\,\az$ &nbsp; $(2,\pi/6,1)$ noktasında<br>
(b) $\v B=r^2\cos\theta\,\mathbf{a}_r+\sin\theta\cos\phi\,\mathbf{a}_\theta+\sin\phi\,\mathbf{a}_\phi$ &nbsp; $(2,\pi/3,\pi/3)$ noktasında`,
    String.raw`<b>(a)</b> $\nabla\!\cdot\!\v A=\dfrac1\rho\dfrac{\partial(\rho^3\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(\rho z\cos\phi)}{\partial\phi}+\dfrac{\partial z^2}{\partial z}=3\rho\sin\phi-z\sin\phi+2z$<br>
$\rho=2,\ \phi=\pi/6,\ z=1$: $3+(-0.5)+2=$ <b>4.5</b><br>
<b>(b)</b> $\nabla\!\cdot\!\v B=\dfrac{1}{r^2}\dfrac{\partial(r^4\cos\theta)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(\sin^2\theta\cos\phi)}{\partial\theta}+\dfrac{1}{r\sin\theta}\dfrac{\partial(\sin\phi)}{\partial\phi}$<br>
$=4r\cos\theta+\dfrac{2\cos\theta\cos\phi}{r}+\dfrac{\cos\phi}{r\sin\theta}$<br>
$r=2,\ \theta=\phi=\pi/3$: $4+\dfrac14+\dfrac{\sqrt3}{6}=$ <b>4.539</b>`);

  add("YC3", "★ Rotasyonel 1", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v F=(\gamma xy+\alpha z^3)\,\ax+(x^2+\beta z)\,\ay+(3xz^2+y)\,\az$ irrotasyonel ise $\alpha,\beta,\gamma$'yı bulun. Sonra $\nabla\!\cdot\!\v F$'yi $(1,2,-1)$ noktasında hesaplayın.`,
    String.raw`$\nabla\times\v F=\v0$:<br>
$\ax:\ 1-\beta=0$ ⇒ $\beta=1$ &nbsp; $\ay:\ 3\alpha z^2-3z^2=0$ ⇒ $\alpha=1$ &nbsp; $\az:\ 2x-\gamma x=0$ ⇒ $\gamma=2$<br>
$\v F=(2xy+z^3)\ax+(x^2+z)\ay+(3xz^2+y)\az$<br>
$\nabla\!\cdot\!\v F=2y+0+6xz$ ⇒ $(1,2,-1)$'de $4-6=$ <b>−2</b>`);

  add("YC4", "★ Gradyan 4", "C", "star", "★ Vize tarzı · Test",
    String.raw`$T=x^2y+yz^2$ sıcaklık dağılımı veriliyor. $P(1,1,1)$ noktasında, $\v a=\dfrac{2\ax-\ay+2\az}{3}$ yönündeki yönlü türev $\dfrac{dT}{dl}$ kaçtır?<br>(a) 0 &nbsp; (b) 1 &nbsp; (c) 2 &nbsp; (d) 3 &nbsp; (e) 6`,
    String.raw`$\nabla T=2xy\,\ax+(x^2+z^2)\,\ay+2yz\,\az$ ⇒ $P(1,1,1)$'de $\nabla T=2\ax+2\ay+2\az$.<br>
Yönlü türev = gradyanın yöndeki bileşeni: $\dfrac{dT}{dl}=\nabla T\cdot\v a=\dfrac{2\cdot2+2\cdot(-1)+2\cdot2}{3}=\dfrac63=2$ ⇒ <b>(c) 2</b>.<br>
($\v a$ zaten birim vektör: $\sqrt{4+1+4}/3=1$.)`);

  add("YC5", "★ Gradyan 5", "C", "star", "★ Vize tarzı · Test",
    String.raw`$z=x^2+y^2$ paraboloit yüzeyine $P(1,1,2)$ noktasında, $f=x^2+y^2-z$ fonksiyonunun gradyanı yönünde olan dik birim vektör hangisidir?<br>(a) $\dfrac{2\ax+2\ay-\az}{3}$ &nbsp; (b) $\dfrac{\ax+\ay+\az}{\sqrt3}$ &nbsp; (c) $\dfrac{2\ax+2\ay+\az}{3}$ &nbsp; (d) $\dfrac{\ax+\ay-\az}{\sqrt3}$ &nbsp; (e) $\az$`,
    String.raw`Yüzeyi $f=x^2+y^2-z=0$ yazarız; gradyan yüzeye diktir: $\nabla f=2x\,\ax+2y\,\ay-\az$.<br>
$P(1,1,2)$'de $\nabla f=2\ax+2\ay-\az$, $|\nabla f|=\sqrt{4+4+1}=3$.<br>
Birim normal: $\v a_n=\dfrac{2\ax+2\ay-\az}{3}$ ⇒ <b>(a)</b>.<br>
Yüzeye dik doğrultu daima gradyan doğrultusudur; ters yön de dik olurdu, işaret soruda verilir.`);

  add("YJ1", "★ Diverjans 2", "C", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=\rho^2\,\mathbf{a}_\rho+\rho z\,\mathbf{a}_\phi+z^2\,\az$ alanının $(2,\pi/3,1)$ noktasındaki diverjansı kaçtır?<br>(a) 4 &nbsp; (b) 6 &nbsp; (c) 8 &nbsp; (d) 10 &nbsp; (e) 12`,
    String.raw`Silindirik: $\nabla\!\cdot\!\v A=\dfrac1\rho\dfrac{\partial(\rho A_\rho)}{\partial\rho}+\dfrac1\rho\dfrac{\partial A_\phi}{\partial\phi}+\dfrac{\partial A_z}{\partial z}$.<br>
$=\dfrac1\rho\dfrac{\partial(\rho^3)}{\partial\rho}+0+2z=3\rho+2z$ ($\rho$ çarpanını unutma!).<br>
$(2,\pi/3,1)$'de $6+2=8$ ⇒ <b>(c) 8</b>.`);

  add("YJ2", "★ Diverjans 3", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v A=(\alpha x+2y)\,\ax+(\beta y-z^2)\,\ay+3z\,\az$ alanı solenoidal (diverjanssız) ve $\alpha=2\beta$ ise $\alpha$ ve $\beta$ kaçtır?`,
    String.raw`Solenoidal ⇒ $\nabla\!\cdot\!\v A=0$.<br>
$\nabla\!\cdot\!\v A=\dfrac{\partial}{\partial x}(\alpha x+2y)+\dfrac{\partial}{\partial y}(\beta y-z^2)+\dfrac{\partial}{\partial z}(3z)=\alpha+\beta+3=0$.<br>
$\alpha=2\beta$ ⇒ $3\beta+3=0$ ⇒ <b>$\beta=-1,\ \alpha=-2$</b>.`);

  add("YJ3", "★ Diverjans 4", "C", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=r\sin\theta\,\mathbf{a}_r+\cos\theta\,\mathbf{a}_\theta+r\,\mathbf{a}_\phi$ alanının $r=2,\ \theta=\pi/2$ noktasındaki diverjansı kaçtır?<br>(a) 1 &nbsp; (b) 2 &nbsp; (c) 2,5 &nbsp; (d) 3 &nbsp; (e) 4`,
    String.raw`Küresel diverjans: $\nabla\!\cdot\!\v A=\dfrac1{r^2}\dfrac{\partial}{\partial r}(r^2A_r)+\dfrac1{r\sin\theta}\dfrac{\partial}{\partial\theta}(\sin\theta\,A_\theta)+\dfrac1{r\sin\theta}\dfrac{\partial A_\phi}{\partial\phi}$.<br>
1) $\dfrac1{r^2}\dfrac{\partial}{\partial r}(r^3\sin\theta)=3\sin\theta$.<br>
2) $\dfrac1{r\sin\theta}\dfrac{\partial}{\partial\theta}(\sin\theta\cos\theta)=\dfrac{\cos2\theta}{r\sin\theta}$.<br>
3) $A_\phi=r$ ve $\phi$'ye bağlı değil ⇒ $0$.<br>
$r=2,\ \theta=\pi/2$: $3(1)+\dfrac{\cos\pi}{2(1)}+0=3-\dfrac12=$ <b>2,5 (c)</b>.`);

  add("YJ4", "★ Diverjans 5", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`(a) $\v P=x^2y\,\ax+y^2z\,\ay+z^2x\,\az$ alanının $(1,-1,2)$ noktasındaki diverjansını bulun.<br>(b) $\v Q=r^2\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta$ alanının $r=2,\ \theta=\pi/3$ noktasındaki diverjansını bulun.`,
    String.raw`(a) $\nabla\!\cdot\!\v P=2xy+2yz+2zx$. $(1,-1,2)$: $2(1)(-1)+2(-1)(2)+2(2)(1)=-2-4+4=$ <b>$-2$</b>.<br>
(b) $\dfrac1{r^2}\dfrac{\partial}{\partial r}(r^2\cdot r^2\cos\theta)=\dfrac{4r^3\cos\theta}{r^2}=4r\cos\theta$.<br>
$\dfrac1{r\sin\theta}\dfrac{\partial}{\partial\theta}(\sin\theta\cdot(-\sin\theta))=\dfrac{-2\sin\theta\cos\theta}{r\sin\theta}=-\dfrac{2\cos\theta}{r}$.<br>
$r=2,\ \theta=\pi/3$: $4(2)(0{,}5)-\dfrac{2(0{,}5)}{2}=4-0{,}5=$ <b>3,5</b>.`);

  add("YJ5", "★ Diverjans 6", "C", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=x^2\,\ax+y^2\,\ay+z^2\,\az$ alanının diverjansı aşağıdaki noktalardan hangisinde sıfırdır?<br>(a) $(1,1,1)$ &nbsp; (b) $(1,-1,1)$ &nbsp; (c) $(2,1,-3)$ &nbsp; (d) $(1,2,3)$ &nbsp; (e) $(0,1,1)$`,
    String.raw`$\nabla\!\cdot\!\v A=2x+2y+2z=2(x+y+z)$. Sıfır olması için $x+y+z=0$ gerekir.<br>
(a) 3 &nbsp; (b) 1 &nbsp; (c) $2+1-3=0$ ✓ &nbsp; (d) 6 &nbsp; (e) 2 ⇒ <b>(c)</b>.`);

  add("YR1", "★ Rotasyonel 2", "C", "star", "★ Vize tarzı · Test",
    String.raw`Aşağıdaki alanlardan hangisi irrotasyoneldir (rotasyonelsizdir)?<br>(a) $y\,\ax+x^2\,\ay$ &nbsp; (b) $-y\,\ax+x\,\ay$ &nbsp; (c) $yz\,\ax+xz\,\ay+xy\,\az$ &nbsp; (d) $x\,\ay$ &nbsp; (e) $z\,\ax+y\,\ay$`,
    String.raw`$\nabla\times\v A=\v0$ olmalı. Her birinde sıfır olmayan bir bileşen aranır:<br>
(a) $\az$: $\partial_xA_y-\partial_yA_x=2x-1\neq0$ &nbsp; (b) $\az$: $1-(-1)=2$ &nbsp; (d) $\az$: $1$ &nbsp; (e) $\ay$: $\partial_zA_x-\partial_xA_z=1$.<br>
(c) $\ax$: $x-x=0$, $\ay$: $y-y=0$, $\az$: $z-z=0$ ⇒ <b>(c)</b> irrotasyoneldir.`);

  add("YR3", "★ Rotasyonel 4", "C", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=yz\,\ax+x^2z\,\ay+xy^2\,\az$ alanının $(1,2,3)$ noktasındaki rotasyoneli aşağıdakilerden hangisidir?<br>(a) $3\ax-2\ay+3\az$ &nbsp; (b) $-3\ax+2\ay-3\az$ &nbsp; (c) $3\ax+2\ay+3\az$ &nbsp; (d) $5\ax+9\az$ &nbsp; (e) $\v 0$`,
    String.raw`$\nabla\times\v A=\left(\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}\right)\ax+\left(\dfrac{\partial A_x}{\partial z}-\dfrac{\partial A_z}{\partial x}\right)\ay+\left(\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}\right)\az$<br>
$\ax$: $2xy-x^2$ &nbsp; $\ay$: $y-y^2$ &nbsp; $\az$: $2xz-z$.<br>
$(1,2,3)$: $\ax$: $4-1=3$; $\ay$: $2-4=-2$; $\az$: $6-3=3$ ⇒ <b>(a)</b> $3\ax-2\ay+3\az$.`);

  add("YR4", "★ Rotasyonel 5", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v A=(2y+3z)\,\ax+(\alpha x+z)\,\ay+(\beta x+y)\,\az$ alanı irrotasyonel (rotasyonelsiz) ise $\alpha$ ve $\beta$ kaçtır?`,
    String.raw`İrrotasyonel ⇒ $\nabla\times\v A=\v 0$.<br>
$\ax$: $\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}=1-1=0$ ✓ (parametre içermez).<br>
$\ay$: $\dfrac{\partial A_x}{\partial z}-\dfrac{\partial A_z}{\partial x}=3-\beta=0$ ⇒ <b>$\beta=3$</b>.<br>
$\az$: $\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}=\alpha-2=0$ ⇒ <b>$\alpha=2$</b>.`);

  add("YR5", "★ Rotasyonel 6", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`(a) $\v P=x^2y\,\ax+y^2z\,\ay+z^2x\,\az$ alanının $(1,-1,2)$ noktasındaki rotasyonelini bulun.<br>(b) $\v Q=r\sin\theta\,\mathbf{a}_\phi$ alanının rotasyonelini bulun ve $\theta=\pi/3$ noktasında hesaplayın.`,
    String.raw`(a) $\nabla\times\v P=(0-y^2)\ax+(0-z^2)\ay+(0-x^2)\az=-y^2\ax-z^2\ay-x^2\az$.<br>
$(1,-1,2)$: <b>$-\ax-4\ay-\az$</b>.<br>
(b) Yalnız $Q_\phi=r\sin\theta$ var:<br>
$(\nabla\times\v Q)_r=\dfrac1{r\sin\theta}\dfrac{\partial}{\partial\theta}(\sin\theta\cdot r\sin\theta)=\dfrac{2\sin\theta\cos\theta}{\sin\theta}=2\cos\theta$.<br>
$(\nabla\times\v Q)_\theta=-\dfrac1r\dfrac{\partial}{\partial r}(r\cdot r\sin\theta)=-2\sin\theta$. &nbsp; $(\nabla\times\v Q)_\phi=0$.<br>
$\nabla\times\v Q=2\cos\theta\,\mathbf{a}_r-2\sin\theta\,\mathbf{a}_\theta$ ($=2\az$). $\theta=\pi/3$: <b>$\mathbf{a}_r-\sqrt3\,\mathbf{a}_\theta$</b>.`);

  add("YR6", "★ Rotasyonel 7", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v F=(2xy+z)\,\ax+x^2\,\ay+x\,\az$ alanı için: (a) $\v F$ korunumlu (irrotasyonel) mudur? (b) $(0,0,0)$ noktasından $(1,2,3)$ noktasına $\int\v F\cdot d\mathbf{l}$ kaçtır?`,
    String.raw`(a) $\nabla\times\v F=(0-0)\ax+(1-1)\ay+(2x-2x)\az=\v0$ ⇒ <b>korunumludur</b>.<br>
(b) Korunumlu olduğu için integral yola bağlı değildir; $\v F=\nabla V$ olacak $V$ bulunur:<br>
$\dfrac{\partial V}{\partial x}=2xy+z\Rightarrow V=x^2y+xz+g(y,z)$; $\ \dfrac{\partial V}{\partial y}=x^2$ ✓ ($g=$ sabit); $\ \dfrac{\partial V}{\partial z}=x$ ✓.<br>
$\int\v F\cdot d\mathbf{l}=V(1,2,3)-V(0,0,0)=(2+3)-0=$ <b>5</b>.`);

  add("YR2", "★ Rotasyonel 3", "C", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v B=z\cos\phi\,\mathbf{a}_\rho+\rho^2\,\mathbf{a}_\phi+\rho z\,\az$ alanının rotasyonelini bulun ve $(2,\pi/2,1)$ noktasında hesaplayın.`,
    String.raw`Silindirik rotasyonel:<br>
$\mathbf{a}_\rho:\ \dfrac1\rho\dfrac{\partial B_z}{\partial\phi}-\dfrac{\partial B_\phi}{\partial z}=0-0=0$<br>
$\mathbf{a}_\phi:\ \dfrac{\partial B_\rho}{\partial z}-\dfrac{\partial B_z}{\partial\rho}=\cos\phi-z$<br>
$\az:\ \dfrac1\rho\left[\dfrac{\partial(\rho B_\phi)}{\partial\rho}-\dfrac{\partial B_\rho}{\partial\phi}\right]=\dfrac1\rho\,(3\rho^2+z\sin\phi)=3\rho+\dfrac{z\sin\phi}{\rho}$<br>
$(2,\pi/2,1)$'de: $\nabla\times\v B=(0-1)\mathbf{a}_\phi+\left(6+\dfrac12\right)\az=$ <b>$-\mathbf{a}_\phi+6.5\,\az$</b>`);

  /* =============================================================
     D · DİVERJANS VE STOKES TEOREMLERİ
     ============================================================= */
  add("R24-C2", "2024 · Ç2", "D", "real", "Vize 2024-25 · Çözümlü 2",
    String.raw`$\v D=\rho^2\cos^2\phi\,\mathbf{a}_\rho+z\sin\phi\,\mathbf{a}_\phi$ alanının akısını, $0\le z\le1,\ \rho=4$ ile sınırlı kapalı silindir için Diverjans (Gauss–Ostrogradsky) teoremini doğrulayarak bulun.`,
    String.raw`<b>Hacim tarafı:</b> $\nabla\!\cdot\!\v D=\dfrac1\rho\dfrac{\partial(\rho^3\cos^2\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(z\sin\phi)}{\partial\phi}=3\rho\cos^2\phi+\dfrac{z\cos\phi}{\rho}$<br>
$\displaystyle\int\!\nabla\!\cdot\!\v D\,dv=\int_0^1\!\!\int_0^{2\pi}\!\!\int_0^4\left(3\rho\cos^2\phi+\dfrac{z\cos\phi}{\rho}\right)\rho\,d\rho\,d\phi\,dz=\underbrace{\int_0^43\rho^2d\rho}_{64}\cdot\underbrace{\int_0^{2\pi}\cos^2\phi\,d\phi}_{\pi}\cdot1+0=64\pi$<br>
<b>Yüzey tarafı:</b> $\v D$'nin $\mathbf{a}_\phi$ bileşeni ve $z$ bileşeni yoktur ⇒ yalnız yan yüzey ($\rho=4$) katkı verir (alt/üst yüzeyde $\mathbf{D}\cdot\az=0$).<br>
$\displaystyle\oint\v D\cdot d\v S=\int_0^1\!\!\int_0^{2\pi}\rho^2\cos^2\phi\ \rho\,d\phi\,dz\Big|_{\rho=4}=64\cdot\pi\cdot1=64\pi$ ✓<br>
<b>Akı $=64\pi\approx201.06$</b>`);

  add("R20-C2", "2020 · Ç2", "D", "real", "Vize 2020-21 · Çözümlü 2 · 15 puan",
    String.raw`$\v A=\rho\cos\phi\,\mathbf{a}_\rho+z\sin\phi\,\az$ için, şekildeki $L$ yolu ($0\le\rho\le2,\ 0\le\phi\le60^\circ,\ z=0$) üzerinde Stokes teoremini gerçekleyin.`,
    String.raw`<b>Çizgi integrali</b> ($L$: $x$ ekseni → yay → $60^\circ$ doğrusu geri):<br>
$L_1$ ($\phi=0$, $\rho:0\to2$): $\int\rho\cos0\,d\rho=2$<br>
$L_2$ ($\rho=2$, $\phi:0\to60^\circ$): $d\mathbf{l}=\rho\,d\phi\,\mathbf{a}_\phi$, $A_\phi=0$ ⇒ $0$<br>
$L_3$ ($\phi=60^\circ$, $\rho:2\to0$): $\int_2^0\rho\cos60^\circ\,d\rho=-1$<br>
$\oint\v A\cdot d\mathbf{l}=2+0-1=1$<br>
<b>Yüzey integrali:</b> $\nabla\times\v A=\dfrac{z\cos\phi}{\rho}\mathbf{a}_\rho+\sin\phi\,\az$ (diğer terimler 0); $z=0$'da $d\v S=\rho\,d\rho\,d\phi\,\az$ ⇒<br>
$\displaystyle\int(\nabla\times\v A)\cdot d\v S=\int_0^2\rho\,d\rho\int_0^{\pi/3}\sin\phi\,d\phi=2\cdot\left(1-\cos60^\circ\right)=2\cdot0.5=1$ ✓<br>
İki taraf eşit: <b>1</b>`);

  add("YD1", "★ Teorem 1", "D", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v A=\rho^2\sin^2\phi\,\mathbf{a}_\rho+z\cos\phi\,\az$ alanının akısını, $\rho=2,\ 0\le z\le3$ ile sınırlı kapalı silindir için Diverjans teoremini doğrulayarak bulun.`,
    String.raw`<b>Hacim:</b> $\nabla\!\cdot\!\v A=\dfrac1\rho\dfrac{\partial(\rho^3\sin^2\phi)}{\partial\rho}+\dfrac{\partial(z\cos\phi)}{\partial z}=3\rho\sin^2\phi+\cos\phi$<br>
$\displaystyle\int_0^3\!\!\int_0^{2\pi}\!\!\int_0^2(3\rho\sin^2\phi+\cos\phi)\rho\,d\rho\,d\phi\,dz=3\cdot\dfrac{8}{3}\cdot\pi\cdot3+0=24\pi$<br>
<b>Yüzey:</b> yan ($\rho=2$): $\int_0^3\!\int_0^{2\pi}4\sin^2\phi\cdot2\,d\phi\,dz=8\cdot\pi\cdot3=24\pi$<br>
üst ($z=3$): $\int3\cos\phi\ \rho\,d\rho\,d\phi=0$; alt ($z=0$): $A_z=0$ ⇒ 0.<br>
Toplam $=24\pi$ ✓ ⇒ <b>akı $=24\pi\approx75.4$</b>`);

  add("YD2", "★ Teorem 2", "D", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$\v A=\rho^2\cos\phi\,\mathbf{a}_\rho+\rho\sin\phi\,\mathbf{a}_\phi$ için; $0\le\rho\le2,\ 0\le\phi\le90^\circ,\ z=0$ çeyrek daire bölgesinin sınırı $L$ üzerinde Stokes teoremini gerçekleyin ($L$: $x$ ekseni boyunca $0\to2$, $\rho=2$ yayı boyunca saat yönünün tersine, $y$ ekseni boyunca $2\to0$).`,
    String.raw`<b>Çizgi integrali:</b><br>
$L_1$ ($\phi=0$): $\int_0^2\rho^2d\rho=\dfrac83$ &nbsp; $L_2$ ($\rho=2$): $\int_0^{\pi/2}2\sin\phi\cdot2\,d\phi=4$ &nbsp; $L_3$ ($\phi=\pi/2$): $A_\rho=\rho^2\cos\frac\pi2=0$ ⇒ $0$<br>
$\oint\v A\cdot d\mathbf{l}=\dfrac83+4=\dfrac{20}{3}$<br>
<b>Yüzey:</b> $(\nabla\times\v A)_z=\dfrac1\rho\left[\dfrac{\partial(\rho A_\phi)}{\partial\rho}-\dfrac{\partial A_\rho}{\partial\phi}\right]=\dfrac1\rho\left[2\rho\sin\phi+\rho^2\sin\phi\right]=(2+\rho)\sin\phi$<br>
$\displaystyle\int_0^{\pi/2}\!\!\int_0^2(2+\rho)\sin\phi\ \rho\,d\rho\,d\phi=\underbrace{\int_0^{\pi/2}\sin\phi\,d\phi}_{1}\cdot\left[\rho^2+\dfrac{\rho^3}{3}\right]_0^2=4+\dfrac83=\dfrac{20}{3}$ ✓<br>
<b>İki taraf $=20/3$</b>`);

  add("YG1", "★ Gauss 3", "D", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=r^2\,\mathbf{a}_r$ alanının $r=2$ küresinden dışarı net akısı $\oint\v A\cdot d\mathbf{S}$ kaçtır? (Diverjans teoremini kullanın.)<br>(a) $16\pi$ &nbsp; (b) $32\pi$ &nbsp; (c) $64\pi$ &nbsp; (d) $128\pi$ &nbsp; (e) $8\pi$`,
    String.raw`$\nabla\!\cdot\!\v A=\dfrac1{r^2}\dfrac{\partial(r^2\cdot r^2)}{\partial r}=4r$.<br>
$\displaystyle\Psi=\int_v4r\,dv=\int_0^2 4r\cdot r^2dr\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\phi=16\cdot2\cdot2\pi=64\pi$ ⇒ <b>(c)</b>.<br>
Kontrol (doğrudan): $r=2$'de $A_r=4$, yüzey $4\pi r^2=16\pi$ ⇒ $4\cdot16\pi=64\pi$ ✓.`);

  add("YK1", "★ Stokes 3", "D", "star", "★ Vize tarzı · Test",
    String.raw`$\v A=-y\,\ax+x\,\ay$ alanının $\rho=2,\ z=0$ çemberi boyunca, saatin tersi yönünde dolaşımı $\oint\v A\cdot d\mathbf{l}$ kaçtır? (Stokes teoremini kullanın.)<br>(a) $2\pi$ &nbsp; (b) $4\pi$ &nbsp; (c) $8\pi$ &nbsp; (d) $16\pi$ &nbsp; (e) 0`,
    String.raw`$\nabla\times\v A=\left(\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}\right)\az=(1+1)\az=2\,\az$ (sabit).<br>
Saatin tersi ⇒ $d\mathbf{S}=dS\,\az$: $\displaystyle\oint\v A\cdot d\mathbf{l}=\int2\,dS=2\cdot\pi\cdot2^2=8\pi$ ⇒ <b>(c)</b>.`);

  /* =============================================================
     E · ELEKTROSTATİK (Coulomb · Gauss · Potansiyel)
     ============================================================= */
  add("R24-C3", "2024 · Ç3", "E", "real", "Vize 2024-25 · Çözümlü 3",
    String.raw`$x$ ekseni boyunca sonsuz uzun hat yükü $2\ \text{nC/m}$ ve $(4,1,-3)$ noktasında noktasal bir yük $100\ \text{pC}$ vardır. Bu iki yük için toplam $\v E$'yi $(1,1,1)$ noktasında bulun.`,
    String.raw`<b>Hat yükü</b> ($x$ ekseni, $\rho=\sqrt{y^2+z^2}=\sqrt2$, yön $\mathbf{a}_\rho=(\ay+\az)/\sqrt2$):<br>
$\v E_L=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho=\dfrac{36}{\sqrt2}\cdot\dfrac{\ay+\az}{\sqrt2}=18\ay+18\az$ V/m &nbsp; ($\tfrac{1}{2\pi\varepsilon_0}=18\times10^9$)<br>
<b>Noktasal yük:</b> $\v R=(1,1,1)-(4,1,-3)=(-3,0,4)$, $|\v R|=5$<br>
$\v E_Q=\dfrac{Q}{4\pi\varepsilon_0R^2}\dfrac{\v R}{R}=\dfrac{9\times10^9\cdot100\times10^{-12}}{25}\cdot\dfrac{-3\ax+4\az}{5}=-0.0216\ax+0.0288\az$ V/m<br>
<b>Toplam:</b> $\v E=-0.0216\,\ax+18\,\ay+18.029\,\az$ V/m`);

  const SYM = (rows, warn) => `<div style="margin:8px 0 12px;font:15px/1.6 'Segoe UI',sans-serif"><div style="font-weight:700;color:#1b2a52;margin-bottom:4px">Bu sorudaki harfler ne demek?</div>`
    + `<table style="border-collapse:collapse;width:100%;font-size:14.5px">` + rows.map(r => `<tr><td style="border:1px solid #d5dbe7;padding:5px 9px;white-space:nowrap;background:#f5f7fc">${r[0]}</td><td style="border:1px solid #d5dbe7;padding:5px 9px">${r[1]}</td><td style="border:1px solid #d5dbe7;padding:5px 9px;white-space:nowrap;color:#2f6b2f;font-weight:600">${r[2]}</td></tr>`).join("") + `</table>`
    + (warn ? `<div style="margin-top:6px;padding:6px 10px;background:#fff4e5;border-left:4px solid #e67700;border-radius:4px;color:#7a4300">⚠ ${warn}</div>` : "") + `</div>`;

  add("R24-C4", "2024 · Ç4", "E", "real", "Vize 2024-25 · Çözümlü 4",
    String.raw`$\rho=4$ m, $z=0$ dairesel disk üzerinde $\rho_s=10^{-4}/\rho\ \text{C/m}^2$ yük bulunmaktadır. Bu yükün $(0,0,3)$ noktasında oluşturduğu elektriksel alanı bulun.`,
    `<figure class="fig mfig"><svg viewBox="0 0 440 235" width="480" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="15"><ellipse cx="190" cy="190" rx="150" ry="34" fill="#3b5bdb" fill-opacity=".14" stroke="#3b5bdb" stroke-width="2"/><ellipse cx="190" cy="190" rx="70" ry="16" fill="#e67700" fill-opacity=".22" stroke="#e67700" stroke-width="2"/><line x1="190" y1="190" x2="190" y2="62" stroke="#8a94a6" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="190" y1="190" x2="260" y2="190" stroke="#2f9e44" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="260" y1="190" x2="198" y2="76" stroke="#2f9e44" stroke-width="2.2"/><polygon points="194,66 202.2,72.9 195.2,76.7" fill="#2f9e44"/><circle cx="190" cy="190" r="3.5" fill="#1f2937"/><circle cx="260" cy="190" r="4.5" fill="#e67700"/><circle cx="190" cy="62" r="5" fill="#1f2937"/><text x="202" y="56" fill="#1f2937" font-size="14">P(0, 0, 3)</text><text x="178" y="130" fill="#1f2937" text-anchor="end" font-size="15">3 m</text><text x="228" y="184" fill="#2f9e44" text-anchor="middle" font-style="italic" font-size="16">ρ</text><text x="240" y="130" fill="#2f9e44" font-weight="700" font-size="17">R</text><text x="300" y="150" fill="#e67700" font-size="13">halka elemanı</text><text x="300" y="168" fill="#e67700" font-size="13">dQ = 10⁻⁴ dρ dφ</text><text x="300" y="112" fill="#3b5bdb" font-size="13">disk: 0 ≤ ρ ≤ 4 m</text><line x1="190" y1="190" x2="340" y2="190" stroke="#3b5bdb" stroke-width="0"/></svg><figcaption>Şekil — Diskin üzerindeki her küçük parça (halka elemanı) P'ye bir R vektörüyle bakar. Karşılıklı parçaların yatay bileşenleri götürülür; yalnızca z bileşeni toplanır.</figcaption></figure>`
    + SYM([["$\\rho_s$", "Disk üzerindeki <b>yüzey yük yoğunluğu</b> (soruda verilmiş, $\\rho$'ya bağlı)", "$10^{-4}/\\rho$ C/m²"], ["$\\rho$", "Disk üzerinde gezen noktanın <b>merkezden uzaklığı</b> (integral değişkeni)", "0 → 4 m"], ["$\\phi$", "Merkez etrafındaki <b>açı</b> (integral değişkeni)", "0 → $2\\pi$"], ["$dQ$", "Diskin küçük bir parçasının <b>yükü</b>", "$10^{-4}\\,d\\rho\\,d\\phi$"], ["$\\v R$", "Parçadan $P$'ye giden <b>vektör</b>", "yalnız $z$ bileşeni işe yarar: $3$"], ["$R$", "$\\v R$'nin <b>uzunluğu</b>", "$\\sqrt{\\rho^2+9}$"]], "$\\rho_s$ (yük yoğunluğu, küçük s) ile $\\rho$ (uzaklık, integral değişkeni) aynı harf gibi görünür ama farklı şeylerdir. $3$ sayısı $P$'nin diskten yüksekliğidir ($z=3$).")
    + String.raw`<b>1) Ana formül:</b> $\ \v E=\dfrac{1}{4\pi\varepsilon_0}\displaystyle\iint\dfrac{dQ\ \v R}{R^3}$, $\ \dfrac{1}{4\pi\varepsilon_0}=9\times10^9$.<br>
<b>2) $dQ$'yu yaz:</b> yük yoğunluğu × küçük alan. Silindirik koordinatta küçük alan $dS=\rho\,d\rho\,d\phi$:
$$dQ=\rho_s\,dS=\dfrac{10^{-4}}{\rho}\cdot\rho\,d\rho\,d\phi=10^{-4}\,d\rho\,d\phi$$
($\rho$'lar birbirini <b>götürdü</b>; integral kolaylaştı.)<br>
<b>3) Simetri — yatay bileşenler birbirini götürür:</b> diskin bir parçasını al, tam karşısındaki (merkezin öbür tarafındaki) parçayı da al. İkisi de $P$'ye aynı büyüklükte alan yapar, ama <b>yatay</b> bileşenleri zıt yönlüdür ⇒ toplamları 0. Disk bu çiftlerle dolu olduğundan yatayda hiçbir şey kalmaz, <b>yalnız $\az$ kalır</b>. Yani her parçanın $\v R$ vektöründen sadece $z$ bileşeni işe yarar:
$$R_z=3\ \ (\text{P diskten 3 m yukarıda})$$
<b>4) $R$ ve $R^3$:</b> parçanın merkezden uzaklığı $\rho$, yükseklik 3 ⇒ $R=\sqrt{\rho^2+3^2}=\sqrt{\rho^2+9}$ ⇒ $R^3=(\rho^2+9)^{3/2}$.<br>
<b>5) Hepsini ana formüle koy</b> (yalnız $z$ bileşeni):
$$E_z=9\times10^9\int_0^{2\pi}\!\!\int_0^{4}\dfrac{dQ\cdot R_z}{R^3}=9\times10^9\int_0^{2\pi}\!\!\int_0^{4}\dfrac{10^{-4}\cdot3}{(\rho^2+9)^{3/2}}\,d\rho\,d\phi$$
<b>6) Sabitleri dışarı al:</b> integrand $\phi$'ye bağlı değil ⇒ $\phi$ integrali sadece $2\pi$ verir:
$$E_z=9\times10^9\cdot10^{-4}\cdot3\cdot\underbrace{\int_0^{2\pi}d\phi}_{2\pi}\cdot\underbrace{\int_0^{4}\dfrac{d\rho}{(\rho^2+9)^{3/2}}}_{I}$$
<b>7) $I$'yı hesapla:</b> tablo: $\ \displaystyle\int\dfrac{d\rho}{(\rho^2+a^2)^{3/2}}=\dfrac{\rho}{a^2\sqrt{\rho^2+a^2}}$, burada $a^2=9$:
$$I=\left[\dfrac{\rho}{9\sqrt{\rho^2+9}}\right]_0^4=\dfrac{4}{9\cdot5}-0=\dfrac{4}{45}=0.0889$$
<b>8) Sayıları çarp:</b> $\ E_z=9\times10^9\cdot10^{-4}\cdot3\cdot2\pi\cdot0.0889=(2.7\times10^{6})\cdot(2\pi)\cdot(0.0889)\approx1.51\times10^{6}$.<br>
<b>Sonuç:</b> $\v E\approx$ <b>$1.51\times10^{6}\,\az$ V/m</b> (yük pozitif ⇒ alan diskten $+z$ yönünde uzaklaşır).`);

  add("YDK1", "★ Yüzey · Disk 1", "E", "star", "★ Yüzey yükü · Disk",
    String.raw`$z=0$ düzleminde $\rho\le3$ m dairesel disk üzerinde $\rho_s=5\times10^{-5}/\rho\ \text{C/m}^2$ yük vardır. $(0,0,4)$ noktasındaki $\v E$'yi bulun.`,
    `<figure class="fig mfig"><svg viewBox="0 0 440 235" width="480" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="15"><ellipse cx="190" cy="190" rx="150" ry="34" fill="#3b5bdb" fill-opacity=".14" stroke="#3b5bdb" stroke-width="2"/><ellipse cx="190" cy="190" rx="70" ry="16" fill="#e67700" fill-opacity=".22" stroke="#e67700" stroke-width="2"/><line x1="190" y1="190" x2="190" y2="62" stroke="#8a94a6" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="190" y1="190" x2="260" y2="190" stroke="#2f9e44" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="260" y1="190" x2="198" y2="76" stroke="#2f9e44" stroke-width="2.2"/><polygon points="194,66 202.2,72.9 195.2,76.7" fill="#2f9e44"/><circle cx="190" cy="190" r="3.5" fill="#1f2937"/><circle cx="260" cy="190" r="4.5" fill="#e67700"/><circle cx="190" cy="62" r="5" fill="#1f2937"/><text x="202" y="56" fill="#1f2937" font-size="14">P(0, 0, 4)</text><text x="178" y="130" fill="#1f2937" text-anchor="end" font-size="15">4 m</text><text x="228" y="184" fill="#2f9e44" text-anchor="middle" font-style="italic" font-size="16">ρ</text><text x="240" y="130" fill="#2f9e44" font-weight="700" font-size="17">R</text><text x="300" y="150" fill="#e67700" font-size="13">halka elemanı</text><text x="300" y="168" fill="#e67700" font-size="13">dQ = 5×10⁻5 dρ dφ</text><text x="300" y="112" fill="#3b5bdb" font-size="13">disk: 0 ≤ ρ ≤ 3 m</text><line x1="190" y1="190" x2="340" y2="190" stroke="#3b5bdb" stroke-width="0"/></svg><figcaption>Şekil — Diskin üzerindeki her küçük parça (halka elemanı) P'ye bir R vektörüyle bakar. Karşılıklı parçaların yatay bileşenleri götürülür; yalnızca z bileşeni toplanır.</figcaption></figure>`
    + SYM([["$\\rho_s$", "Yüzey yük yoğunluğu (soruda verilmiş, $\\rho$'ya bağlı)", "$5\\times10^{-5}/\\rho$ C/m²"], ["$\\rho$", "Parçanın merkezden uzaklığı (integral değişkeni)", "0 → 3 m"], ["$dQ$", "Diskin küçük bir parçasının yükü", "$5\\times10^{-5}\\,d\\rho\\,d\\phi$"], ["$R_z$", "Parçadan $P$'ye giden vektörün <b>yükseklik</b> bileşeni", "4"], ["$R$", "Parçadan $P$'ye uzaklık", "$\\sqrt{\\rho^2+16}$"]], "$\\rho_s$ (yük yoğunluğu) ile $\\rho$ (uzaklık) farklıdır. 4 sayısı $P$'nin diskten yüksekliğidir.")
    + String.raw`<b>1) Ana formül:</b> $\ \v E=9\times10^9\displaystyle\iint\dfrac{dQ\ \v R}{R^3}$.<br>
<b>2) $dQ$:</b> $dQ=\rho_s\,\rho\,d\rho\,d\phi=\dfrac{5\times10^{-5}}{\rho}\rho\,d\rho\,d\phi=5\times10^{-5}\,d\rho\,d\phi$ ($\rho$'lar gitti).<br>
<b>3) Simetri:</b> karşılıklı iki parçanın yatay bileşenleri birbirini götürür ⇒ yalnız $\az$ kalır, $R_z=4$.<br>
<b>4) $R^3$:</b> $R=\sqrt{\rho^2+16}$ ⇒ $R^3=(\rho^2+16)^{3/2}$.<br>
<b>5) Ana formüle koy:</b>
$$E_z=9\times10^9\int_0^{2\pi}\!\!\int_{0}^{3}\dfrac{5\times10^{-5}\cdot4}{(\rho^2+16)^{3/2}}\,d\rho\,d\phi=\underbrace{9\times10^9\cdot5\times10^{-5}\cdot4\cdot2\pi}_{1.131\times10^{7}}\cdot I$$
<b>6) $I$:</b> $\ \displaystyle\int\dfrac{d\rho}{(\rho^2+a^2)^{3/2}}=\dfrac{\rho}{a^2\sqrt{\rho^2+a^2}}$, $a^2=16$:
$$I=\left[\dfrac{\rho}{16\sqrt{\rho^2+16}}\right]_0^3=\dfrac{3}{16\cdot5}-0=\dfrac{3}{80}=0.0375$$
<b>7) Sonuç:</b> $E_z=1.131\times10^{7}\cdot0.0375\approx4.24\times10^{5}$ ⇒ <b>$\v E\approx4.24\times10^{5}\,\az$ V/m</b> (alan diskten $+z$ yönünde).`);

  add("YDK2", "★ Yüzey · Disk 2 (halka)", "E", "star", "★ Yüzey yükü · Disk",
    String.raw`$z=0$ düzleminde $1\le\rho\le3$ m halka biçimli disk üzerinde $\rho_s=10^{-5}/\rho\ \text{C/m}^2$ yük vardır. $(0,0,4)$ noktasındaki $\v E$'yi bulun.`,
    `<figure class="fig mfig"><svg viewBox="0 0 440 235" width="480" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="15"><ellipse cx="190" cy="190" rx="150" ry="34" fill="#3b5bdb" fill-opacity=".14" stroke="#3b5bdb" stroke-width="2"/><ellipse cx="190" cy="190" rx="45" ry="10" fill="#fff" stroke="#3b5bdb" stroke-width="2"/><ellipse cx="190" cy="190" rx="70" ry="16" fill="#e67700" fill-opacity=".22" stroke="#e67700" stroke-width="2"/><line x1="190" y1="190" x2="190" y2="62" stroke="#8a94a6" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="190" y1="190" x2="260" y2="190" stroke="#2f9e44" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="260" y1="190" x2="198" y2="76" stroke="#2f9e44" stroke-width="2.2"/><polygon points="194,66 202.2,72.9 195.2,76.7" fill="#2f9e44"/><circle cx="190" cy="190" r="3.5" fill="#1f2937"/><circle cx="260" cy="190" r="4.5" fill="#e67700"/><circle cx="190" cy="62" r="5" fill="#1f2937"/><text x="202" y="56" fill="#1f2937" font-size="14">P(0, 0, 4)</text><text x="178" y="130" fill="#1f2937" text-anchor="end" font-size="15">4 m</text><text x="228" y="184" fill="#2f9e44" text-anchor="middle" font-style="italic" font-size="16">ρ</text><text x="240" y="130" fill="#2f9e44" font-weight="700" font-size="17">R</text><text x="300" y="150" fill="#e67700" font-size="13">halka elemanı</text><text x="300" y="168" fill="#e67700" font-size="13">dQ = 10⁻5 dρ dφ</text><text x="300" y="112" fill="#3b5bdb" font-size="13">disk: 1 ≤ ρ ≤ 3 m</text><line x1="190" y1="190" x2="340" y2="190" stroke="#3b5bdb" stroke-width="0"/></svg><figcaption>Şekil — Diskin üzerindeki her küçük parça (halka elemanı) P'ye bir R vektörüyle bakar. Karşılıklı parçaların yatay bileşenleri götürülür; yalnızca z bileşeni toplanır.</figcaption></figure>`
    + SYM([["$\\rho_s$", "Yüzey yük yoğunluğu (soruda verilmiş, $\\rho$'ya bağlı)", "$10^{-5}/\\rho$ C/m²"], ["$\\rho$", "Parçanın merkezden uzaklığı (integral değişkeni)", "1 → 3 m"], ["$dQ$", "Diskin küçük bir parçasının yükü", "$10^{-5}\\,d\\rho\\,d\\phi$"], ["$R_z$", "Parçadan $P$'ye giden vektörün <b>yükseklik</b> bileşeni", "4"], ["$R$", "Parçadan $P$'ye uzaklık", "$\\sqrt{\\rho^2+16}$"]], "$\\rho_s$ (yük yoğunluğu) ile $\\rho$ (uzaklık) farklıdır. 4 sayısı $P$'nin diskten yüksekliğidir.")
    + String.raw`<b>1) Ana formül:</b> $\ \v E=9\times10^9\displaystyle\iint\dfrac{dQ\ \v R}{R^3}$.<br>
<b>2) $dQ$:</b> $dQ=\rho_s\,\rho\,d\rho\,d\phi=\dfrac{10^{-5}}{\rho}\rho\,d\rho\,d\phi=10^{-5}\,d\rho\,d\phi$ ($\rho$'lar gitti).<br>
<b>3) Simetri:</b> karşılıklı iki parçanın yatay bileşenleri birbirini götürür ⇒ yalnız $\az$ kalır, $R_z=4$.<br>
<b>4) $R^3$:</b> $R=\sqrt{\rho^2+16}$ ⇒ $R^3=(\rho^2+16)^{3/2}$.<br>
<b>5) Ana formüle koy:</b>
$$E_z=9\times10^9\int_0^{2\pi}\!\!\int_{1}^{3}\dfrac{10^{-5}\cdot4}{(\rho^2+16)^{3/2}}\,d\rho\,d\phi=\underbrace{9\times10^9\cdot10^{-5}\cdot4\cdot2\pi}_{2.262\times10^{6}}\cdot I$$
<b>6) $I$:</b> $\ \displaystyle\int\dfrac{d\rho}{(\rho^2+a^2)^{3/2}}=\dfrac{\rho}{a^2\sqrt{\rho^2+a^2}}$, $a^2=16$:
$$I=\left[\dfrac{\rho}{16\sqrt{\rho^2+16}}\right]_1^3=\dfrac{3}{16\cdot5}-\dfrac{1}{16\sqrt{17}}=0.0375-0.01516=0.02234$$
<b>7) Sonuç:</b> $E_z=2.262\times10^{6}\cdot0.022342\approx5.05\times10^{4}$ ⇒ <b>$\v E\approx5.05\times10^{4}\,\az$ V/m</b> (alan diskten $+z$ yönünde).`);

  add("R20-C3", "2020 · Ç3", "E", "real", "Vize 2020-21 · Çözümlü 3 · 10 puan",
    String.raw`Orijinde $30\ \text{nC}$ noktasal yük, $y=3$ düzleminde (sonsuz) $10\ \text{nC/m}^2$ yüzey yükü vardır. $\v D$'yi $(0,4,3)$ noktasında bulun.`,
    String.raw`<b>Nokta yük:</b> $\v R=(0,4,3)$, $R=5$: $\v D_Q=\dfrac{Q}{4\pi R^2}\dfrac{\v R}{R}=\dfrac{30\times10^{-9}}{100\pi}\,(0.8\ay+0.6\az)=0.0764\ay+0.0573\az$ nC/m²<br>
<b>Düzlem:</b> nokta $y=4>3$ tarafında ⇒ $\mathbf{a}_n=\ay$: $\v D_s=\dfrac{\rho_s}{2}\ay=5\ay$ nC/m²<br>
<b>Toplam:</b> $\v D=5.076\,\ay+0.0573\,\az$ nC/m²`);

  add("R20-C4", "2020 · Ç4", "E", "real", "Vize 2020-21 · Çözümlü 4 · 15 puan",
    String.raw`$0\le r\le10$ m bölgesinde yük yoğunluğu $\rho_v=2r\ \text{nC/m}^3$, diğer yerlerde 0'dır. Gauss teoremini kullanarak $\v E$'yi $r=2$ m ve $r=12$ m için bulun.`,
    String.raw`Küresel simetri: $\oint\v E\cdot d\v S=E_r\,4\pi r^2=Q_{enc}/\varepsilon_0$.<br>
<b>$r=2$ m</b> (içeride): $Q_{enc}=\displaystyle\int_0^r2r\cdot4\pi r^2dr=2\pi r^4$ nC $=32\pi$ nC<br>
$E_r=\dfrac{32\pi\times10^{-9}}{4\pi\varepsilon_0\cdot4}=\dfrac{2\times10^{-9}}{\varepsilon_0}=$ <b>225.9 V/m</b><br>
<b>$r=12$ m</b> (dışarıda): $Q_{enc}=2\pi\cdot10^4$ nC $=20000\pi$ nC<br>
$E_r=\dfrac{20000\pi\times10^{-9}}{4\pi\varepsilon_0\cdot144}=\dfrac{34.72\times10^{-9}}{\varepsilon_0}=$ <b>3921.6 V/m</b> &nbsp; ($\varepsilon_0=8.854\times10^{-12}$)`);

  add("R20-C5", "2020 · Ç5", "E", "real", "Vize 2020-21 · Çözümlü 5 · 15 puan",
    String.raw`Orijinde $5\ \text{nC}$ yük vardır ve $(0,6,-8)$ noktasında $V=2$ V'tur. (a) $A(-3,2,6)$ ve (b) $B(1,5,7)$ noktalarındaki potansiyeli, (c) $V_{AB}$ potansiyel farkını bulun.`,
    String.raw`Referans sonsuzda değil: $V=\dfrac{Q}{4\pi\varepsilon_0r}+C$, &nbsp; $\dfrac{Q}{4\pi\varepsilon_0}=9\times10^9\cdot5\times10^{-9}=45$ V·m.<br>
$(0,6,-8)$: $r=10$ ⇒ $2=4.5+C$ ⇒ $C=-2.5$ V<br>
(a) $r_A=\sqrt{9+4+36}=7$: $V_A=\dfrac{45}{7}-2.5=$ <b>3.93 V</b><br>
(b) $r_B=\sqrt{1+25+49}=\sqrt{75}=8.66$: $V_B=\dfrac{45}{8.66}-2.5=$ <b>2.70 V</b><br>
(c) $V_{AB}=V_A-V_B=$ <b>1.23 V</b> &nbsp; ($C$ sadeleşir)`);

  add("YE1", "★ Elektrostatik 1", "E", "star", "★ Vize tarzı · Çözümlü",
    String.raw`$y$ ekseni boyunca sonsuz uzun $\rho_L=2\ \text{nC/m}$ hat yükü ve $(3,1,0)$ noktasında $50\ \text{nC}$ noktasal yük vardır. Toplam $\v E$'yi $(3,1,4)$ noktasında bulun.`,
    String.raw`<b>Hat yükü</b> ($y$ ekseni): $\rho=\sqrt{x^2+z^2}=5$, $\mathbf{a}_\rho=(3\ax+4\az)/5$<br>
$\v E_L=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho=\dfrac{36}{5}\cdot\dfrac{3\ax+4\az}{5}=4.32\ax+5.76\az$ V/m<br>
<b>Nokta yük:</b> $\v R=(3,1,4)-(3,1,0)=(0,0,4)$ ⇒ $\v E_Q=\dfrac{9\times10^9\cdot50\times10^{-9}}{16}\az=28.125\,\az$ V/m<br>
<b>Toplam:</b> $\v E=4.32\,\ax+33.885\,\az$ V/m`);

  add("YE2", "★ Elektrostatik 2", "E", "star", "★ Vize tarzı · Çözümlü",
    String.raw`Orijinde $40\ \text{nC}$ noktasal yük, $x=2$ düzleminde $6\ \text{nC/m}^2$ yüzey yükü vardır. $\v D$'yi $(0,3,4)$ noktasında bulun.`,
    String.raw`<b>Nokta yük:</b> $\v R=(0,3,4)$, $R=5$: $\v D_Q=\dfrac{40\times10^{-9}}{4\pi\cdot25}\,(0.6\ay+0.8\az)=0.0764\ay+0.1019\az$ nC/m²<br>
<b>Düzlem:</b> nokta $x=0<2$ tarafında ⇒ $\mathbf{a}_n=-\ax$: $\v D_s=\dfrac{\rho_s}{2}(-\ax)=-3\ax$ nC/m²<br>
<b>Toplam:</b> $\v D=-3\,\ax+0.0764\,\ay+0.1019\,\az$ nC/m²`);

  add("YE3", "★ Elektrostatik 3", "E", "star", "★ Vize tarzı · Gauss",
    String.raw`$0\le r\le5$ m bölgesinde $\rho_v=4r^2\ \text{nC/m}^3$, diğer yerlerde 0'dır. Gauss teoremiyle $\v E$'yi $r=3$ m ve $r=8$ m için bulun.`,
    String.raw`<b>$r=3$ m:</b> $Q_{enc}=\displaystyle\int_0^r4r^2\cdot4\pi r^2dr=\dfrac{16\pi}{5}r^5$ nC<br>
$E_r=\dfrac{Q_{enc}}{4\pi\varepsilon_0r^2}=\dfrac{4r^3}{5\varepsilon_0}\times10^{-9}=\dfrac{21.6\times10^{-9}}{\varepsilon_0}=$ <b>2439.6 V/m</b><br>
<b>$r=8$ m:</b> $Q_{enc}=\dfrac{16\pi}{5}5^5=10000\pi$ nC<br>
$E_r=\dfrac{10000\pi\times10^{-9}}{4\pi\varepsilon_0\cdot64}=\dfrac{39.06\times10^{-9}}{\varepsilon_0}=$ <b>4411.8 V/m</b>`);

  add("YE4", "★ Elektrostatik 4", "E", "star", "★ Vize tarzı · Potansiyel",
    String.raw`Orijinde $8\ \text{nC}$ yük vardır ve $(0,3,4)$ noktasında $V=10$ V'tur. (a) $A(2,3,6)$, (b) $B(1,2,2)$ noktalarındaki potansiyeli ve (c) $V_{AB}$'yi bulun.`,
    String.raw`$V=\dfrac{72}{r}+C$ ($9\times10^9\cdot8\times10^{-9}=72$). &nbsp; $(0,3,4)$: $r=5$ ⇒ $10=14.4+C$ ⇒ $C=-4.4$ V<br>
(a) $r_A=\sqrt{4+9+36}=7$: $V_A=\dfrac{72}{7}-4.4=$ <b>5.89 V</b><br>
(b) $r_B=\sqrt{1+4+4}=3$: $V_B=24-4.4=$ <b>19.6 V</b><br>
(c) $V_{AB}=V_A-V_B=\dfrac{72}{7}-24=$ <b>−13.71 V</b>`);

  /* ---- Isınma soruları (her elektrostatik denemesinin başına): tek formül, şekilli ve adım adım çözüm ---- */
  const wf = (() => {
    const K = "#1f2937", B = "#3b5bdb", R = "#d9480f", G = "#2f9e44", O = "#e67700", Gd = "#8a94a6";
    const ln = (x1, y1, x2, y2, c = Gd, w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d ? `stroke-dasharray="${d}"` : ""}/>`;
    const ar = (x1, y1, x2, y2, c = K, w = 2.4) => {
      const t = Math.atan2(y2 - y1, x2 - x1), s = 10;
      const p = [[x2, y2], [x2 - s * Math.cos(t - .4), y2 - s * Math.sin(t - .4)], [x2 - s * Math.cos(t + .4), y2 - s * Math.sin(t + .4)]];
      return ln(x1, y1, x2 - 8 * Math.cos(t), y2 - 8 * Math.sin(t), c, w) + `<polygon points="${p.map(q => q.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="${c}"/>`;
    };
    const tx = (x, y, t, c = K, a = "middle", s = 15) => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${s}" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
    const dot = (x, y, c = K, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const fg = (b, c) => (c = c.replace(/<tspan[^>]*>([^<]+)<\/tspan><tspan[^>]*>​<\/tspan>/g, '<sub>$1</sub>')) && `<figure class="fig mfig"><svg viewBox="0 0 440 230" width="480" style="max-width:100%;height:auto" font-family="Georgia,serif">${b}</svg><figcaption>${c}</figcaption></figure>`;
    return { K, B, R, G, O, Gd, ln, ar, tx, dot, fg };
  })();
  const WF = (() => {
    const { K, B, R, G, O, Gd, ln, ar, tx, dot, fg } = wf;
    return {
      /* YE5: hat z ekseni, P(2,0,5) — xz düzlemi */
      hat1: fg(ln(110, 14, 110, 216, B, 6) + tx(110, 12, "z", K, "middle", 15) + tx(86, 40, "ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> = 3 nC/m", B, "end", 14)
        + ln(110, 100, 236, 100, G, 1.8, "6 4") + tx(173, 90, "ρ = 2 m", G, "middle", 16) + dot(236, 100) + tx(246, 92, "P(2, 0, 5)", K, "start", 14)
        + ar(236, 100, 340, 100, R) + tx(340, 126, "E = 27 a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan>  V/m", R, "middle", 15)
        + dot(110, 100, G, 3) + tx(120, 130, "z = 5: hesaba girmez", Gd, "start", 13)
        + tx(330, 200, "(xz düzleminden görünüş)", Gd, "middle", 12),
        "Şekil — Hat z ekseni olduğundan P'nin z = 5 değeri sonucu etkilemez; yalnızca hatta dik uzaklık ρ = 2 m önemlidir. Alan hattan dışarı (a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan>) doğrudur."),
      /* YE6: hat x ekseni (sayfaya dik), P(0,3,4) — yz kesiti */
      hat2: fg(ln(40, 190, 200, 190, Gd, 1.2) + ln(110, 214, 110, 14, Gd, 1.2) + tx(205, 186, "y", K, "start", 15) + tx(118, 20, "z", K, "start", 15)
        + `<circle cx="110" cy="190" r="8" fill="none" stroke="${B}" stroke-width="3"/>` + dot(110, 190, B, 3) + tx(96, 212, "hat (x ekseni, sayfaya dik)", B, "start", 13)
        + dot(200, 70) + tx(210, 64, "P(0, 3, 4)", K, "start", 14)
        + ln(110, 190, 200, 70, G, 1.8, "6 4") + tx(135, 118, "ρ = 5", G, "middle", 16)
        + ar(200, 70, 164, 118, R) + tx(300, 110, "ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> < 0 ⇒ E hatta doğru", R, "middle", 14) + tx(300, 130, "E = −14.4 a<tspan font-size='11' dy='4'>ρ</tspan><tspan dy='-4'>​</tspan>", R, "middle", 15)
        + tx(300, 164, "a<tspan font-size='11' dy='4'>ρ</tspan><tspan dy='-4'>​</tspan> = (3a<tspan font-size='11' dy='4'>y</tspan><tspan dy='-4'>​</tspan> + 4a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>) / 5", G, "middle", 14),
        "Şekil — Hat x ekseni olduğundan x bileşeni atılır; kesitte hat bir noktadır. P hatta dik uzaklık ρ = √(3²+4²) = 5 m. Yük negatif olduğu için alan hatta doğrudur."),
      /* YE7: levha z=0, P1 z=3, P2 z=-3 */
      lev1: fg(`<rect x="40" y="109" width="360" height="12" fill="${B}" fill-opacity=".3" stroke="${B}" stroke-width="2"/>` + tx(406, 120, "z = 0", B, "start", 13) + tx(70, 104, "ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> = 2 nC/m²", B, "start", 14)
        + dot(220, 40) + tx(232, 36, "(1, 2, 3)", K, "start", 14) + ar(220, 40, 220, 8, R) + tx(300, 40, "E = +113.1 a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", R, "start", 15)
        + dot(220, 190) + tx(232, 196, "(1, 2, −3)", K, "start", 14) + ar(220, 190, 220, 222, R) + tx(300, 196, "E = −113.1 a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", R, "start", 15)
        + ln(220, 46, 220, 106, G, 1.4, "5 4") + ln(220, 124, 220, 184, G, 1.4, "5 4") + tx(180, 80, "a<tspan font-size='11' dy='4'>n</tspan><tspan dy='-4'>​</tspan> = +a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", G, "end", 13) + tx(180, 160, "a<tspan font-size='11' dy='4'>n</tspan><tspan dy='-4'>​</tspan> = −a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", G, "end", 13),
        "Şekil — Sonsuz levhanın alanı levhaya diktir ve iki yanda zıt yöne bakar. Büyüklük her iki noktada da aynıdır (uzaklıktan bağımsız)."),
      /* YE8: x=4 düzlemi negatif yük, P x=1 */
      lev2: fg(`<rect x="300" y="14" width="12" height="202" fill="${R}" fill-opacity=".25" stroke="${R}" stroke-width="2"/>` + tx(306, 10, "x = 4", R, "middle", 13)
        + [40, 80, 120, 160, 200].map(y => tx(332, y + 5, "−", R, "start", 18)).join("") + tx(366, 120, "ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> = −6", R, "start", 13) + tx(366, 138, "nC/m²", R, "start", 13)
        + ln(40, 190, 280, 190, Gd, 1.2) + tx(285, 196, "x", K, "start", 15)
        + dot(90, 100) + tx(90, 128, "P(1, 0, 0)", K, "middle", 14)
        + ar(300, 70, 100, 70, G, 1.8) + tx(200, 62, "a<tspan font-size='11' dy='4'>n</tspan><tspan dy='-4'>​</tspan> = −a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan>  (levhadan P'ye)", G, "middle", 13)
        + ar(90, 100, 200, 100, O, 2.8) + tx(150, 92, "D = +3 a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> nC/m²", O, "middle", 15)
        + tx(170, 160, "negatif yük ⇒ alan levhaya doğru", Gd, "middle", 13),
        "Şekil — a<tspan font-size='11' dy='4'>n</tspan><tspan dy='-4'>​</tspan> levhadan alan noktasına doğru alınır (−a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan>). ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> negatif olduğu için D = (ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan>/2) a<tspan font-size='11' dy='4'>n</tspan><tspan dy='-4'>​</tspan> = +3 a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan>: alan levhaya doğru, yani +x yönünde."),
      /* YE9: küre r=2, P1 r=1 (içeride), P2 r=4 (dışarıda) */
      kure: fg(`<circle cx="110" cy="115" r="70" fill="${B}" fill-opacity=".15" stroke="${B}" stroke-width="2.4"/>` + dot(110, 115, K, 3)
        + tx(110, 100, "ρ<tspan font-size='11' dy='4'>v</tspan><tspan dy='-4'>​</tspan> = 3 nC/m³", B, "middle", 13) + ln(110, 115, 180, 115, K, 1.2) + tx(148, 130, "a = 2 m", K, "middle", 12)
        + dot(145, 115, G) + tx(145, 150, "r = 1 (içeride)", G, "middle", 13)
        + dot(250, 115, O) + tx(250, 150, "r = 4 (dışarıda)", O, "middle", 13)
        + ar(250, 115, 320, 115, R) + tx(330, 100, "E = 56.5 V/m", R, "middle", 14)
        + ar(145, 95, 188, 95, R, 2) + tx(168, 82, "112.9", R, "middle", 12)
        + tx(330, 175, "içeride: E = ρ<tspan font-size='11' dy='4'>v</tspan><tspan dy='-4'>​</tspan> r /(3ε₀)", G, "middle", 13) + tx(330, 195, "dışarıda: E = Q /(4πε₀r²)", O, "middle", 13),
        "Şekil — Küre içinde yalnızca yarıçapı r olan kısmın yükü etki eder; dışarıda bütün Q merkezdeymiş gibi nokta yük alanı oluşur."),
      /* YE10: nokta yük ve Gauss küresi */
      gauss: fg(`<circle cx="150" cy="115" r="80" fill="none" stroke="${G}" stroke-width="2.4" stroke-dasharray="7 5"/>` + `<circle cx="150" cy="115" r="12" fill="${R}" fill-opacity=".25" stroke="${R}" stroke-width="2"/>` + tx(150, 121, "+", R, "middle", 20)
        + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return ar(150 + 20 * c, 115 + 20 * s, 150 + 112 * c, 115 + 112 * s, O, 2); }).join("")
        + tx(150, 224, "Gauss yüzeyi: r = 2 m", G, "middle", 13)
        + tx(330, 80, "Q = 20 nC (içeride)", R, "middle", 14) + tx(330, 108, "Ψ = Q<tspan font-size='11' dy='4'>enc</tspan><tspan dy='-4'>​</tspan> = 20 nC", K, "middle", 15)
        + tx(330, 140, "D · 4πr² = Q", K, "middle", 15) + tx(330, 168, "D = 0.398 nC/m²", O, "middle", 15),
        "Şekil — Gauss yüzeyinden çıkan toplam akı yalnızca içerideki yüke eşittir; küresel simetride D her yerde yüzeye dik ve sabit büyüklüktedir.")
    };
  })();


  const WN = (() => {
    const { K, B, R, G, O, Gd, ln, ar, tx, dot, fg } = wf;
    const sq = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${O}" stroke="${O}"/>`;
    return {
      /* YE5: hat z ekseni, eleman z' ve R vektörü */
      hat1: fg(ln(110, 14, 110, 216, B, 6) + tx(110, 12, "z", K, "middle", 15) + tx(96, 40, "ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> = 3 nC/m", B, "end", 14)
        + sq(104, 168, 12, 16) + tx(96, 180, "dQ = ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> dz′", O, "end", 14) + tx(124, 210, "(z′ konumundaki küçük parça)", Gd, "start", 12)
        + dot(236, 100) + tx(246, 92, "P(2, 0, 5)", K, "start", 14)
        + ar(116, 176, 230, 104, G, 2.2) + tx(190, 150, "R", G, "middle", 18)
        + ar(236, 100, 340, 100, R) + tx(340, 126, "E → +a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> yönünde", R, "middle", 14)
        + ln(110, 100, 236, 100, Gd, 1.2, "5 4") + tx(173, 92, "2 m", Gd, "middle", 13),
        "Şekil — Hattın z′ noktasındaki küçük parçası dQ = ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> dz′ nokta yük gibi davranır; ondan P'ye giden vektör R = 2a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> + (5 − z′)a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>. Üst ve alt parçaların a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan> bileşenleri götürülür, a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> bileşenleri toplanır."),
      /* YE6: hat x ekseni, eleman x' ve R */
      hat2: fg(ln(30, 190, 400, 190, B, 6) + tx(34, 176, "hat (x ekseni), ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> = −4 nC/m", B, "start", 13) + tx(404, 194, "x", K, "start", 15)
        + sq(194, 184, 18, 12) + tx(203, 218, "dQ = ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> dx′", O, "middle", 13)
        + dot(300, 80) + tx(310, 74, "P(0, 3, 4)", K, "start", 14)
        + ar(203, 186, 294, 84, G, 2.2) + tx(238, 120, "R = −x′a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> + 3a<tspan font-size='11' dy='4'>y</tspan><tspan dy='-4'>​</tspan> + 4a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", G, "end", 13)
        + tx(330, 150, "x′ dışında", Gd, "start", 12) + tx(330, 166, "kalan: (3, 4)", Gd, "start", 12),
        "Şekil — Hattın x′ noktasındaki küçük parçası dQ = ρ<tspan font-size='11' dy='4'>L</tspan><tspan dy='-4'>​</tspan> dx′ ve ondan P'ye R = (−x′, 3, 4). Eşit uzaklıktaki sağ ve sol parçaların a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> bileşenleri götürülür; yalnızca a<tspan font-size='11' dy='4'>y</tspan><tspan dy='-4'>​</tspan> ve a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan> toplanır."),
      /* YE7: levha z=0, eleman ve R */
      lev1: fg(`<rect x="40" y="109" width="360" height="12" fill="${B}" fill-opacity=".3" stroke="${B}" stroke-width="2"/>` + tx(406, 120, "z = 0", B, "start", 13) + tx(52, 104, "ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> = 2 nC/m²", B, "start", 14)
        + sq(112, 106, 16, 18) + tx(120, 142, "dQ = ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> dx′dy′", O, "middle", 13)
        + dot(260, 40) + tx(272, 36, "P(1, 2, 3)", K, "start", 14) + ar(128, 108, 254, 44, G, 2.2) + tx(176, 66, "R", G, "middle", 18)
        + ar(260, 40, 260, 8, R) + tx(330, 22, "E → +a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan>", R, "start", 14)
        + tx(300, 190, "yatay bileşenler götürülür", Gd, "middle", 13) + tx(300, 208, "yalnız a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan> kalır (z = 3 sabit)", Gd, "middle", 13),
        "Şekil — Levhanın küçük bir parçası dQ = ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> dx′dy′ ve ondan P'ye R = (1−x′, 2−y′, 3). Levhanın her yanından gelen parçaların yatay bileşenleri götürülür, yalnızca a<tspan font-size='11' dy='4'>z</tspan><tspan dy='-4'>​</tspan> bileşenleri toplanır."),
      /* YE8: x=4 düzlemi, eleman ve R */
      lev2: fg(`<rect x="300" y="14" width="12" height="202" fill="${R}" fill-opacity=".25" stroke="${R}" stroke-width="2"/>` + tx(306, 10, "x = 4", R, "middle", 13)
        + [40, 80, 160, 200].map(y => tx(332, y + 5, "−", R, "start", 18)).join("") + tx(366, 120, "ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> = −6", R, "start", 13) + tx(366, 138, "nC/m²", R, "start", 13)
        + sq(298, 142, 16, 18) + tx(290, 178, "dQ = ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> dy′dz′", O, "end", 13)
        + ln(40, 200, 280, 200, Gd, 1.2) + tx(285, 205, "x", K, "start", 15)
        + dot(90, 100) + tx(90, 126, "P(1, 0, 0)", K, "middle", 14)
        + ar(298, 148, 98, 104, G, 2.2) + tx(200, 112, "R", G, "middle", 18)
        + ar(90, 84, 190, 84, O, 2.8) + tx(140, 74, "D → +x yönünde", O, "middle", 14),
        "Şekil — Levhanın küçük parçası dQ = ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> dy′dz′ ve ondan P'ye R = (−3, −y′, −z′). y ve z bileşenleri götürülür, yalnızca x bileşeni kalır; ρ<tspan font-size='11' dy='4'>S</tspan><tspan dy='-4'>​</tspan> negatif olduğu için D, levhaya doğru (+x) yönündedir."),
    };
  })();

  add("YE5", "★ Isınma · Hat 1", "E", "star", "★ Isınma · Hat yükü",
    String.raw`$z$ ekseni boyunca sonsuz uzun $\rho_L=3\ \text{nC/m}$ hat yükü vardır. $(2,0,5)$ noktasındaki $\v E$'yi bulun.`,
    WF.hat1 + String.raw`<div style="margin:8px 0;padding:10px 14px;background:#eef6ee;border-left:4px solid #2f9e44;border-radius:4px"><b>Önce kontrol:</b> hat <b>sonsuz uzun</b> ✓, <b>düz</b> ($z$ ekseni) ✓, yük <b>düzgün</b> ($\rho_L$ sabit) ✓ ⇒ sonsuz hat formülü kullanılabilir.<br>
<b>Formül:</b> $\ \v E=\dfrac{\rho_L}{2\pi\varepsilon_0\,\rho}\,\mathbf{a}_\rho=\dfrac{18\times10^9\,\rho_L}{\rho}\,\mathbf{a}_\rho$</div>`
    + SYM([["$\\rho_L$", "Hattın <b>yük yoğunluğu</b> (tel üzerinde metre başına yük)", "3 nC/m (soruda verilmiş)"], ["$\\rho$", "Noktanın hatta <b>dik uzaklığı</b> (bir <b>mesafe</b>, yük değil)", "2 m (sen bulursun)"], ["$\\mathbf{a}_\\rho$", "Hattan noktaya doğru dik <b>yön</b> (birim vektör)", "$\\ax$"], ["$\\dfrac{1}{2\\pi\\varepsilon_0}$", "Sabit sayı", "$18\\times10^9$"]], "$\\rho_L$ ile $\\rho$ farklı şeylerdir: alt indisli $\\rho_L$ yük yoğunluğu (sorudan alırsın), indissiz $\\rho$ uzaklık (sen hesaplarsın).")
    + String.raw`<b>Adım 1 — $\rho$'yu bul:</b> hat $z$ ekseni olduğu için noktanın $z=5$ değeri <b>kullanılmaz</b>; yalnızca $x$ ve $y$ bakılır: $\ \rho=\sqrt{2^2+0^2}=2$ m.<br>
<b>Adım 2 — $\mathbf{a}_\rho$'yu bul:</b> hattan noktaya dik yön, $(x,y)=(2,0)$ doğrultusu ⇒ $\ \mathbf{a}_\rho=\ax$.<br>
<b>Adım 3 — Büyüklüğü hesapla:</b> $\ E=\dfrac{18\times10^9\cdot3\times10^{-9}}{2}=\dfrac{54}{2}=27$ V/m.<br>
<b>Adım 4 — Yönle birleştir:</b> yük pozitif ⇒ alan hattan <b>dışarı</b> ⇒ $\ \v E=27\cdot\ax=$ <b>$27\,\ax$ V/m</b>.<br>
<b>Neden $z=5$ gerekmedi?</b> Hat sonsuz uzun olduğu için, hangi yükseklikten bakarsan bak hattın görünüşü aynıdır; alan yalnızca hatta olan dik uzaklığa bağlıdır.`);

  add("YE6", "★ Isınma · Hat 2", "E", "star", "★ Isınma · Hat yükü",
    String.raw`$x$ ekseni boyunca sonsuz uzun $\rho_L=-4\ \text{nC/m}$ hat yükü vardır. $(0,3,4)$ noktasındaki $\v E$'yi bulun.`,
    WN.hat2 + SYM([["$dQ$", "Hattın küçük parçasının <b>yükü</b>", "$\\rho_L\\,dx'$"], ["$\\v R$", "Parçadan $P$'ye giden <b>vektör</b>", "$-x'\\ax+3\\ay+4\\az$"], ["$R$", "$\\v R$'nin <b>uzunluğu</b>", "$\\sqrt{x'^2+25}$"], ["$\\rho_L$", "Hattın <b>yük yoğunluğu</b>", "−4 nC/m (negatif)"]], "$\\rho_L$ negatif: alan hatta doğru olacak, işareti en sonda katsayıya girer.")
    + String.raw`<b>1) Ana formül:</b> $\v E=\dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\dfrac{dQ\ \v R}{R^3}$.<br>
<b>2) $dQ$:</b> parça $x'$ noktasında: $dQ=\rho_L\,dx'=-4\times10^{-9}\,dx'$.<br>
<b>3) $\v R$:</b> kaynak $(x',0,0)$, $P=(0,3,4)$ ⇒ $\v R=(0-x')\ax+(3-0)\ay+(4-0)\az=-x'\ax+3\ay+4\az$.<br>
<b>4) $R$ ve $R^3$:</b> $R=\sqrt{x'^2+3^2+4^2}=\sqrt{x'^2+25}$ ⇒ $R^3=(x'^2+25)^{3/2}$.<br>
<b>5) Ana formüle koy</b> (hat sonsuz: $x':-\infty\to+\infty$):
$$\v E=\dfrac{-4\times10^{-9}}{4\pi\varepsilon_0}\int_{-\infty}^{\infty}\dfrac{-x'\,\ax+3\,\ay+4\,\az}{(x'^2+25)^{3/2}}\,dx'$$
<b>6) $\ax$ bileşeni:</b> $\dfrac{-x'}{(x'^2+25)^{3/2}}$ <b>tek fonksiyon</b> ⇒ integrali <b>0</b>.<br>
<b>7) $\ay$ ve $\az$ bileşenleri:</b> $\displaystyle\int_{-\infty}^{\infty}\dfrac{dx'}{(x'^2+25)^{3/2}}=\dfrac{2}{25}=0.08$ ($a=5$) ⇒ $\ay$: $3\cdot0.08=0.24$; $\az$: $4\cdot0.08=0.32$.<br>
<b>8) Sayıları çarp:</b> $9\times10^9\cdot(-4\times10^{-9})=-36$ ⇒ $E_y=-36\cdot0.24=-8.64$, $\ E_z=-36\cdot0.32=-11.52$.<br>
<b>Sonuç:</b> $\v E=$ <b>$-8.64\,\ay-11.52\,\az$ V/m</b> (negatif yük ⇒ alan hatta doğru).<br><div style="margin-top:12px;padding:10px 14px;background:#eef6ee;border-left:4px solid #2f9e44;border-radius:4px"><b>⚡ Özel formül (hızlı yol, sınavda bunu yazarsın)</b><br>$\v E=\dfrac{\rho_L}{2\pi\varepsilon_0\,\rho}\,\mathbf{a}_\rho=\dfrac{18\times10^9\,\rho_L}{\rho}\,\mathbf{a}_\rho$.<br>
• Hat $x$ ekseni ⇒ $x$ bileşeni atılır, $\v R_\perp=(0,3,4)$ ⇒ $\rho=5$, $\ \mathbf{a}_\rho=\dfrac{3\ay+4\az}{5}$.<br>
$E=\dfrac{18\times10^9\cdot(-4\times10^{-9})}{5}=-14.4$ ⇒ $\v E=-14.4\,(0.6\ay+0.8\az)=-8.64\,\ay-11.52\,\az$ V/m. <b>Aynı sonuç ✓</b></div>`);

  add("YE7", "★ Isınma · Yüzey 1", "E", "star", "★ Isınma · Yüzey yükü",
    String.raw`$z=0$ düzleminde $\rho_S=2\ \text{nC/m}^2$ düzgün yüzey yükü vardır. $\v E$'yi $(1,2,3)$ ve $(1,2,-3)$ noktalarında bulun.`,
    WF.lev1 + String.raw`<div style="margin:8px 0;padding:10px 14px;background:#eef6ee;border-left:4px solid #2f9e44;border-radius:4px"><b>Önce kontrol:</b> levha <b>sonsuz</b> ✓, <b>düzlem</b> ($z=0$) ✓, yük <b>düzgün</b> ($\rho_S$ sabit) ✓ ⇒ sonsuz levha formülü kullanılabilir.<br>
<b>Formül:</b> $\ \v E=\dfrac{\rho_S}{2\varepsilon_0}\,\mathbf{a}_n=18\pi\times10^9\,\rho_S\,\mathbf{a}_n$</div>`
    + SYM([["$\\rho_S$", "Levhanın <b>yüzey yük yoğunluğu</b> (m² başına yük)", "2 nC/m² (soruda verilmiş)"], ["$\\mathbf{a}_n$", "Levhadan noktaya doğru <b>dik yön</b> (birim vektör)", "$z=3$: $+\\az$; $z=-3$: $-\\az$"], ["$\\dfrac{1}{2\\varepsilon_0}$", "Sabit sayı", "$18\\pi\\times10^9$"]], "Formülde uzaklık yok: levhadan ne kadar uzaksan uzak, alanın büyüklüğü aynıdır.")
    + String.raw`<b>Adım 1 — Büyüklüğü hesapla:</b> $\ E=18\pi\times10^9\cdot2\times10^{-9}=36\pi\approx113.1$ V/m (iki nokta için de aynı).<br>
<b>Adım 2 — $\mathbf{a}_n$'yi bul:</b> levha $z=0$ olduğundan dik yön $\az$ doğrultusu; noktanın levhanın hangi tarafında olduğuna bak:<br>
• $(1,2,3)$: $z=3>0$ (üst taraf) ⇒ $\mathbf{a}_n=+\az$<br>
• $(1,2,-3)$: $z=-3<0$ (alt taraf) ⇒ $\mathbf{a}_n=-\az$<br>
<b>Adım 3 — Birleştir:</b> yük pozitif ⇒ alan levhadan uzağa.<br>
• $(1,2,3)$: <b>$\v E=113.1\,\az$ V/m</b> &nbsp;&nbsp; • $(1,2,-3)$: <b>$\v E=-113.1\,\az$ V/m</b><br>
<b>$x=1$ ve $y=2$ neden kullanılmadı?</b> Levha sonsuz olduğundan noktanın levha üzerindeki konumu önemsizdir; yalnızca hangi tarafta olduğu (z'nin işareti) gerekir.`);

  add("YE8", "★ Isınma · Yüzey 2", "E", "star", "★ Isınma · Yüzey yükü",
    String.raw`$x=4$ düzleminde $\rho_S=-6\ \text{nC/m}^2$ düzgün yüzey yükü vardır. $\v D$'yi $(1,0,0)$ noktasında bulun.`,
    WN.lev2 + SYM([["$dQ$", "Levhanın küçük parçasının <b>yükü</b>", "$\\rho_S\\,dy'\\,dz'$"], ["$\\v R$", "Parçadan $P$'ye giden <b>vektör</b>", "$-3\\ax-y'\\ay-z'\\az$"], ["$R$", "$\\v R$'nin <b>uzunluğu</b>", "$\\sqrt{9+y'^2+z'^2}$"], ["$\\v D$", "Akı yoğunluğu: $\\v D=\\varepsilon_0\\v E$ ($\\varepsilon_0$ yok)", "bulunacak"]], "$\\v D$ istendiği için $\\varepsilon_0$ hiç yazılmaz: $\\v D=\\dfrac{1}{4\\pi}\\iint\\dfrac{dQ\\,\\v R}{R^3}$.")
    + String.raw`<b>1) Ana formül ($\v D$ için):</b> $\v D=\varepsilon_0\v E=\dfrac{1}{4\pi}\displaystyle\iint\dfrac{dQ\ \v R}{R^3}$.<br>
<b>2) $dQ$:</b> levha $x=4$, parça $(4,y',z')$: $dQ=\rho_S\,dy'\,dz'=-6\times10^{-9}\,dy'dz'$.<br>
<b>3) $\v R$ ($P=(1,0,0)$):</b> $\v R=(1-4)\ax+(0-y')\ay+(0-z')\az=-3\ax-y'\ay-z'\az$.<br>
<b>4) $R$ ve $R^3$:</b> $R=\sqrt{9+y'^2+z'^2}$ ⇒ $R^3=(9+y'^2+z'^2)^{3/2}$.<br>
<b>5) Ana formüle koy:</b>
$$\v D=\dfrac{-6\ \text{nC/m}^2}{4\pi}\iint\dfrac{-3\,\ax-y'\,\ay-z'\,\az}{(9+y'^2+z'^2)^{3/2}}\,dy'\,dz'$$
<b>6) $\ay$ ve $\az$ bileşenleri:</b> $y'$ ve $z'$ tek fonksiyon ⇒ <b>0</b>.<br>
<b>7) $\ax$ bileşeni:</b> $-3\displaystyle\iint\dfrac{dy'\,dz'}{(9+y'^2+z'^2)^{3/2}}$; kutupsal koordinat: $2\pi\cdot\dfrac{1}{\sqrt9}=\dfrac{2\pi}{3}$ ⇒ $-3\cdot\dfrac{2\pi}{3}=-2\pi$.<br>
<b>8) Sayıları çarp:</b> $D_x=\dfrac{-6}{4\pi}\cdot(-2\pi)=\dfrac{12\pi}{4\pi}=3$ nC/m².<br>
<b>Sonuç:</b> $\v D=$ <b>$+3\,\ax$ nC/m²</b> (levha negatif ⇒ $\v D$ levhaya doğru, levha sağda ⇒ $+x$).<br><div style="margin-top:12px;padding:10px 14px;background:#eef6ee;border-left:4px solid #2f9e44;border-radius:4px"><b>⚡ Özel formül (hızlı yol, sınavda bunu yazarsın)</b><br>Sonsuz levha, $\v D$ için: $\v D=\dfrac{\rho_S}{2}\,\mathbf{a}_n$.<br>
• $\mathbf{a}_n$: levhadan noktaya ($x=4\to x=1$) ⇒ $-\ax$.<br>
$\v D=\dfrac{-6}{2}\,(-\ax)=+3\,\ax$ nC/m². <b>Aynı sonuç ✓</b></div>`);

  add("YE9", "★ Isınma · Hacim 1", "E", "star", "★ Isınma · Hacim yükü",
    String.raw`Yarıçapı $2$ m olan küre içinde düzgün $\rho_v=3\ \text{nC/m}^3$ yük vardır. $\v E$'yi (a) $r=1$ m, (b) $r=4$ m noktalarında bulun.`,
    WF.kure + SYM([["$Q_{enc}$", "Seçtiğin kapalı yüzeyin <b>içinde kalan</b> yük", "her nokta için ayrı"], ["$S$", "Seçtiğin yüzeyin <b>alanı</b> (yarıçapı $r$ olan küre)", "$4\\pi r^2$"], ["$D$", "Yüzeydeki <b>akı yoğunluğu</b> (C/m²)", "$Q_{enc}/S$"], ["$\\rho_v,\\ a$", "Yük yoğunluğu ve kürenin yarıçapı", "3 nC/m³, 2 m"]], "$\\rho_v$ (yoğunluk), $a$ (kürenin yarıçapı) ve $r$ (alan noktasının uzaklığı) üç ayrı şeydir.")
    + String.raw`<b>1) Ana denklem (Gauss):</b> $\displaystyle\oint\v D\cdot d\v S=Q_{enc}$; küresel simetride $D\cdot S=Q_{enc}$ ve $\v E=\v D/\varepsilon_0$.<br>
<b>2) Her nokta için tek tek hesapla:</b>
<table style="border-collapse:collapse;margin:6px 0;font-size:14.5px"><tr style="background:#f5f7fc"><td style="border:1px solid #d5dbe7;padding:5px 9px"></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>(a) $r=1$ (içeride, $r<a$)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>(b) $r=4$ (dışarıda, $r>a$)</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$Q_{enc}$</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px">yüzey yalnız yarıçapı 1 olan küreyi sarar: $\rho_v\cdot\dfrac43\pi\cdot1^3=3\times10^{-9}\cdot4.189=12.57$ nC</td><td style="border:1px solid #d5dbe7;padding:5px 9px">yüzey bütün küreyi sarar: $\rho_v\cdot\dfrac43\pi\cdot2^3=3\times10^{-9}\cdot33.51=100.5$ nC</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$S$</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot1^2=12.57$ m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot4^2=201.06$ m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$D=Q_{enc}/S$</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\dfrac{12.57}{12.57}=1.0$ nC/m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\dfrac{100.5}{201.06}=0.5$ nC/m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$E=D/\varepsilon_0$</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\dfrac{1.0\times10^{-9}}{8.854\times10^{-12}}=\mathbf{112.9}$ V/m</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\dfrac{0.5\times10^{-9}}{8.854\times10^{-12}}=\mathbf{56.5}$ V/m</td></tr></table>
<b>Sonuç:</b> (a) $\v E=112.9\,\mathbf{a}_r$ V/m, (b) $\v E=56.5\,\mathbf{a}_r$ V/m. (İçeride yüzeyin içindeki yük az olduğu için alan farklı çıkar: asıl fark $Q_{enc}$ adımında.)<br><div style="margin-top:12px;padding:10px 14px;background:#eef6ee;border-left:4px solid #2f9e44;border-radius:4px"><b>⚡ Özel formül (hızlı yol, sınavda bunu yazarsın)</b><br>Düzgün yüklü küre (yarıçap $a$): <b>içeride</b> $E=\dfrac{\rho_v\,r}{3\varepsilon_0}$; <b>dışarıda</b> $E=\dfrac{\rho_v\,a^3}{3\varepsilon_0\,r^2}$ $\left(=\dfrac{Q}{4\pi\varepsilon_0r^2}\right)$.<br>
(a) $r=1$: $E=\dfrac{3\times10^{-9}\cdot1}{3\cdot8.854\times10^{-12}}=112.9$ V/m. &nbsp; (b) $r=4$: $E=\dfrac{3\times10^{-9}\cdot2^3}{3\cdot8.854\times10^{-12}\cdot4^2}=56.5$ V/m. <b>Aynı sonuç ✓</b></div>`);

  add("YE10", "★ Isınma · Hacim 2", "E", "star", "★ Isınma · Hacim yükü ve Gauss",
    String.raw`Orijinde $20\ \text{nC}$ noktasal yük vardır. Merkezi orijinde, yarıçapı $2$ m olan küreden geçen toplam akıyı ve bu yüzeydeki $\v D$'yi bulun.`,
    WF.gauss + SYM([["$Q$","Orijindeki <b>noktasal yük</b>","20 nC"],["$r$","Gauss küresinin <b>yarıçapı</b>","2 m"],["$\\Psi$","Yüzeyden çıkan toplam <b>akı</b> (birim: C)","bulunacak"],["$\\v D$","Yüzeydeki <b>akı yoğunluğu</b> (birim: C/m²)","bulunacak"]],"Akı ($\\Psi$, coulomb) ile akı yoğunluğu ($D$, C/m²) farklıdır: $\\Psi = D\\cdot$ alan.") + String.raw`<b>1) Akı:</b> Gauss yasası: kapalı yüzeyden çıkan akı = yüzeyin <b>içindeki</b> yük. Küre orijindeki yükü içine alıyor ⇒ $\Psi=Q_{enc}=$ <b>20 nC</b> (yarıçap bu sonucu değiştirmez).<br>
<b>2) $\v D$:</b> küresel simetri ⇒ $\v D$ yüzeye dik ve her yerde aynı büyüklükte ⇒ $\oint\v D\cdot d\v S=D\cdot(\text{küre alanı})=D\cdot4\pi r^2$.<br>
<b>3) Eşitle:</b> $D\cdot4\pi r^2=Q$ ⇒ $D=\dfrac{20\times10^{-9}}{4\pi\cdot2^2}=\dfrac{20\times10^{-9}}{50.27}=$ <b>0.398 nC/m²</b> ($\mathbf{a}_r$ yönünde).`);
  const WP = (() => {
    const { K, B, R, G, O, Gd, ln, ar, tx, dot, fg } = wf;
    const sb = (b, s) => `${b}<tspan font-size='11' dy='4'>${s}</tspan><tspan dy='-4'>\u200b</tspan>`;
    return {
      nokta: fg(`<circle cx="130" cy="115" r="60" fill="none" stroke="${B}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".6"/>`
        + `<circle cx="130" cy="115" r="12" fill="${R}" fill-opacity=".25" stroke="${R}" stroke-width="2"/>` + tx(130, 121, "+", R, "middle", 20)
        + ln(130, 115, 250, 55, G, 1.8, "6 4") + dot(250, 55) + tx(262, 50, "P(3, 4, 0)", K, "start", 14) + tx(176, 70, "r = 5 m", G, "middle", 16)
        + tx(130, 150, "Q = 5 nC", R, "middle", 14)
        + tx(330, 120, "V(∞) = 0", K, "middle", 14) + tx(330, 146, "V = Q / (4πε₀ r)", K, "middle", 15) + tx(330, 172, "V = 9 V", O, "middle", 17)
        + tx(130, 205, "r = P'ye olan uzaklık", Gd, "middle", 13),
        "Şekil — Nokta yükün potansiyeli yalnızca uzaklığa (r) bağlıdır, yöne bağlı değildir. r = √(3²+4²+0²) = 5 m."),
      grad: fg(ln(40, 200, 300, 200, Gd, 1.2) + ln(70, 214, 70, 14, Gd, 1.2) + tx(304, 204, "x", K, "start", 15) + tx(78, 20, "y", K, "start", 15)
        + dot(150, 120) + tx(150, 100, "P(1, 2, 0)", K, "middle", 14)
        + ar(150, 120, 80, 132, R, 3) + tx(120, 156, "E = −8 a<tspan font-size='11' dy='4'>x</tspan><tspan dy='-4'>​</tspan> − 2 a<tspan font-size='11' dy='4'>y</tspan><tspan dy='-4'>​</tspan>", R, "middle", 14)
        + ar(150, 120, 190, 112, G, 1.8) + tx(196, 142, "∇V yönü (V artar)", G, "start", 13)
        + tx(340, 60, "E = −∇V", K, "middle", 17) + tx(340, 84, "alan V'nin azaldığı yöne", Gd, "middle", 12),
        "Şekil — Gradyan potansiyelin arttığı yönü gösterir, E ise tam tersine, potansiyelin azaldığı yöne bakar (E = −∇V)."),
    };
  })();

  add("YE11", "★ Isınma · Potansiyel 1", "E", "star", "★ Isınma · Potansiyel",
    String.raw`Orijinde $5\ \text{nC}$ noktasal yük vardır ve $V(\infty)=0$'dır. $(3,4,0)$ noktasındaki potansiyeli bulun.`,
    WP.nokta + SYM([["$Q$", "Noktasal <b>yük</b>", "5 nC (soruda verilmiş)"], ["$r$", "Yükten noktaya <b>uzaklık</b> (mesafe)", "5 m (sen bulursun)"], ["$V$", "<b>Potansiyel</b> (skaler, birimi volt)", "bulunacak"], ["$\\dfrac{1}{4\\pi\\varepsilon_0}$", "Sabit sayı", "$9\\times10^9$"]], "Potansiyel skalerdir: yön yoktur. Alan ($\\v E$) vektördür ve $1/r^2$ ile gider; potansiyel $1/r$ ile gider.")
    + String.raw`<b>1) Hangi formül?</b> Referans sonsuzda ($V(\infty)=0$) olduğundan $V=\dfrac{Q}{4\pi\varepsilon_0\,r}$.<br>
<b>2) $r$ nasıl bulunur?</b> Yük orijinde, nokta $(3,4,0)$: $r=\sqrt{3^2+4^2+0^2}=5$ m.<br>
<b>3) Yerine koy:</b> $V=\dfrac{9\times10^9\cdot5\times10^{-9}}{5}=\dfrac{45}{5}=$ <b>9 V</b>.<br>
<b>4) Kontrol:</b> yük pozitif ⇒ potansiyel pozitif; uzaklaştıkça küçülür. ✓`);

  add("YE12", "★ Isınma · Potansiyel 2", "E", "star", "★ Isınma · Potansiyel",
    String.raw`Serbest uzayda $V=4x^2+2y$ V'dir. $(1,2,0)$ noktasında $\v E$'yi bulun.`,
    WP.grad + SYM([["$V$", "<b>Potansiyel</b> fonksiyonu", "$4x^2+2y$ (soruda verilmiş)"], ["$\\dfrac{\\partial V}{\\partial x}$", "$V$'nin $x$'e göre türevi ($y$ sabit sayılır)", "$8x$"], ["$\\dfrac{\\partial V}{\\partial y}$", "$V$'nin $y$'ye göre türevi ($x$ sabit sayılır)", "$2$"], ["$\\v E$", "<b>Elektrik alan</b> (vektör, V/m)", "bulunacak"]], "$\\v E=-\\nabla V$: önce türevleri al, sonra <b>eksi</b> koy. Eksiyi unutma.")
    + String.raw`<b>1) Hangi formül?</b> $\v E=-\nabla V=-\left(\dfrac{\partial V}{\partial x}\ax+\dfrac{\partial V}{\partial y}\ay+\dfrac{\partial V}{\partial z}\az\right)$.<br>
<b>2) Türevler:</b> $\dfrac{\partial V}{\partial x}=8x,\quad\dfrac{\partial V}{\partial y}=2,\quad\dfrac{\partial V}{\partial z}=0$ ($V$'de $z$ yok).<br>
<b>3) Eksi koy:</b> $\v E=-(8x\,\ax+2\,\ay)$.<br>
<b>4) Noktayı yerine yaz</b> $(x=1)$: $\v E=$ <b>$-8\,\ax-2\,\ay$ V/m</b>.<br>
<b>5) Kontrol:</b> $V$ artan yön $+\ax$ ve $+\ay$ ⇒ alan tersine bakar ($-\ax,-\ay$). ✓`);

  /* =============================================================
     ŞEKİLLER
     ============================================================= */
  const INK = "#14181f", BLUE = "#3b5bdb", GRAY = "#8a94a6";
  const halo = 'stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"';
  const fig = (w, h, body, cap) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" font-family="Georgia,serif" font-size="22">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  const ln = (x1, y1, x2, y2, dash = "", c = INK, w = 2.4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const pt = (x, y, t) => `<text x="${x}" y="${y}" ${halo} fill="${INK}" font-style="italic">${t}</text>`;
  const path = (d, dash = "") => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tip = (x1, y1, x2, y2, c = INK, s = 13) => { const a = Math.atan2(y2 - y1, x2 - x1); const p = [[x2, y2], [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]]; return `<polygon points="${p.map(q => q.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="${c}"/>`; };
  const sub = (b, s) => `${b}<tspan font-size="15" dy="6">${s}</tspan>`;

  /* 2024 Test 1: silindirik diferansiyel hacim */
  const b24 = [
    /* üst yüz E-F, A-B ; yaylar */
    ln(370, 130, 680, 130), ln(272, 225, 525, 282),
    path("M370,130 Q350,205 272,225"), path("M680,130 Q668,262 525,282"),
    /* düşey kenarlar */
    ln(272, 225, 262, 435), ln(680, 130, 690, 380), ln(370, 130, 362, 382, "7 6"), ln(525, 282, 525, 485, "7 6"),
    /* alt yüz */
    ln(262, 435, 525, 485), path("M262,435 Q335,430 362,382"), ln(362, 382, 690, 380, "7 6"), path("M525,485 Q675,490 690,380"),
    pt(240, 222, "A"), pt(352, 120, "E"), pt(690, 120, "F"), pt(538, 308, "B"),
    pt(232, 458, "D"), pt(334, 372, "H"), pt(704, 396, "G"), pt(530, 516, "C"),
    pt(708, 262, "dz"), pt(372, 500, "dρ"), pt(612, 520, "ρ dϕ"),
    /* eksenler */
    ln(95, 480, 95, 384, "", BLUE, 2.6), tip(95, 480, 95, 380, BLUE), `<text x="70" y="374" fill="${BLUE}" font-style="italic">${sub("a", "z")}</text>`,
    ln(95, 480, 205, 500, "", BLUE, 2.6), tip(95, 480, 210, 501, BLUE), `<text x="196" y="526" fill="${BLUE}" font-style="italic">${sub("a", "ρ")}</text>`,
    path("M150,490 Q178,470 172,438").replace(INK, BLUE), tip(176, 452, 172, 436, BLUE), `<text x="180" y="436" fill="${BLUE}" font-style="italic">${sub("a", "ϕ")}</text>`,
  ].join("");
  EMAT.figs["R24-T1"] = fig(760, 545, b24, "Vize 2024-25 · Test 1: silindirik koordinatlarda diferansiyel hacim elemanı (A…H köşeleri)");

  /* 2020 Test 4 ve Çözümlü 2: sınav kâğıdından kesilen şekiller */
  EMAT.figs["R20-T4"] = `<figure class="fig"><img src="img/vize20_t4.png" alt="Vize 2020 Test 4 şekli" style="max-width:420px;width:100%;height:auto"><figcaption>Vize 2020-21 · Test 4 şekli</figcaption></figure>`;
  EMAT.figs["R20-C2"] = `<figure class="fig"><img src="img/vize20_c2.png" alt="Vize 2020 Çözümlü 2 şekli" style="max-width:420px;width:100%;height:auto"><figcaption>Vize 2020-21 · Çözümlü 2: $L$ yolu</figcaption></figure>`;
  /* RQ 1.3 şekli (sekiller1.js) 2024 Test 4 ile aynı */
  if (EMAT.figs["RQ1.3"]) EMAT.figs["R24-T4"] = EMAT.figs["RQ1.3"];
})();
/* Bölüm 3 · RQ3.2, 2024 Test 1 ile aynı silindirik şekil */
EMAT.figs["RQ3.2"]=EMAT.figs["R24-T1"];
