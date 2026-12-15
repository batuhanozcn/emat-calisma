/* Deneme 11–13'te (hat · yüzey · hacim) sorunun ALTINDA gösterilen özel formül kutusu
   ve o formülle adım adım yazılmış çözüm. Yalnızca deneme görünümünde kullanılır:
   EMAT.dnOzel[soruId] = { f: "formül kutusu (HTML)", s: "çözüm (HTML)" } */
window.EMAT = window.EMAT || {};
(function () {
  const raw = String.raw;
  const F_HAT = raw`<b>Sonsuz hat:</b> $\ \v E=\dfrac{\rho_L}{2\pi\varepsilon_0\,\rho}\,\mathbf{a}_\rho=\dfrac{18\times10^{9}\,\rho_L}{\rho}\,\mathbf{a}_\rho$<br>
<span class="dnz">$\rho$ = noktanın hatta <b>dik</b> uzaklığı (hat yönündeki koordinat atılır) &nbsp;·&nbsp; $\mathbf{a}_\rho$ = hattan noktaya dik birim vektör</span>`;
  const F_NOKTA = raw`<b>Nokta yük:</b> $\ \v E=\dfrac{Q}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R=\dfrac{9\times10^{9}\,Q\,\v R}{R^3}$<br>
<span class="dnz">$\v R$ = yükten noktaya vektör (nokta − yük konumu) &nbsp;·&nbsp; $R=|\v R|$</span>`;
  const F_LEVHA = raw`<b>Sonsuz levha:</b> $\ \v E=\dfrac{\rho_S}{2\varepsilon_0}\,\mathbf{a}_n=18\pi\times10^{9}\,\rho_S\,\mathbf{a}_n$ &nbsp;(veya $\ \v D=\dfrac{\rho_S}{2}\mathbf{a}_n$)<br>
<span class="dnz">$\mathbf{a}_n$ = levhadan noktaya doğru dik birim vektör &nbsp;·&nbsp; alan uzaklığa bağlı değil</span>`;
  const F_GAUSS = raw`<b>Gauss (küresel simetri):</b> $\ D\cdot4\pi r^2=Q_{enc}\ \Rightarrow\ D=\dfrac{Q_{enc}}{4\pi r^2},\quad E=\dfrac{D}{\varepsilon_0}$<br>
<span class="dnz">$Q_{enc}$ = yarıçapı $r$ olan küre yüzeyinin <b>içinde kalan</b> yük &nbsp;·&nbsp; $\rho_v$ değişiyorsa $Q_{enc}=\int_0^r\rho_v\,4\pi r'^2\,dr'$</span>`;
  const box = (...a) => a.join("<br>");

  EMAT.dnOzel = {
    "R24-C3": {
      f: box(F_HAT, F_NOKTA),
      s: raw`<b>1) Hat yükü</b> ($x$ ekseni, $\rho_L=2$ nC/m), $P=(1,1,1)$<br>
• $\rho$: $x$ bileşeni atılır, $\v R_\perp=(0,1,1)$ ⇒ $\rho=\sqrt2$, $\ \mathbf{a}_\rho=\dfrac{\ay+\az}{\sqrt2}$<br>
• büyüklük: $\dfrac{18\times10^9\cdot2\times10^{-9}}{\sqrt2}=\dfrac{36}{\sqrt2}=25.46$<br>
• $\v E_L=25.46\cdot\dfrac{\ay+\az}{\sqrt2}=18\,\ay+18\,\az$ V/m<br>
<b>2) Nokta yük</b> ($Q=100$ pC, $(4,1,-3)$)<br>
• $\v R=(1,1,1)-(4,1,-3)=(-3,0,4)$, $R=5$, $R^3=125$<br>
• $\v E_Q=\dfrac{9\times10^9\cdot100\times10^{-12}\,(-3,0,4)}{125}=0.0072\,(-3,0,4)=-0.0216\,\ax+0.0288\,\az$<br>
<b>3) Topla:</b> $\v E=\v E_L+\v E_Q=$ <b>$-0.0216\,\ax+18\,\ay+18.029\,\az$ V/m</b>`
    },
    "YE1": {
      f: box(F_HAT, F_NOKTA),
      s: raw`<b>1) Hat yükü</b> ($y$ ekseni, $\rho_L=2$ nC/m), $P=(3,1,4)$<br>
• $y$ bileşeni atılır: $\v R_\perp=(3,0,4)$ ⇒ $\rho=5$, $\ \mathbf{a}_\rho=\dfrac{3\ax+4\az}{5}$<br>
• büyüklük: $\dfrac{18\times10^9\cdot2\times10^{-9}}{5}=7.2$ ⇒ $\v E_L=7.2\,(0.6\ax+0.8\az)=4.32\,\ax+5.76\,\az$<br>
<b>2) Nokta yük</b> ($Q=50$ nC, $(3,1,0)$)<br>
• $\v R=(3,1,4)-(3,1,0)=(0,0,4)$, $R=4$, $R^3=64$<br>
• $\v E_Q=\dfrac{9\times10^9\cdot50\times10^{-9}\cdot(0,0,4)}{64}=\dfrac{450\cdot4}{64}\az=28.125\,\az$<br>
<b>3) Topla:</b> $\v E=$ <b>$4.32\,\ax+33.885\,\az$ V/m</b>`
    },
    "S4-5": {
      f: F_HAT,
      s: raw`Hat $z$'ye paralel, $(3,4)$'ten geçiyor, $\rho_L=3.30$ nC/m, $P=(0,0,0)$.<br>
• $z$ bileşeni (hat yönü) atılır. Hattan orijine dik vektör: $\v R_\perp=(0-3,\ 0-4)=(-3,-4)$<br>
• $\rho=|\v R_\perp|=\sqrt{9+16}=5$ m, $\ \mathbf{a}_\rho=\dfrac{-3\ax-4\ay}{5}$<br>
• büyüklük: $\dfrac{18\times10^9\cdot3.30\times10^{-9}}{5}=\dfrac{59.4}{5}=11.88$ V/m<br>
• $\v E=11.88\cdot(-0.6\ax-0.8\ay)=$ <b>$-7.13\,\ax-9.50\,\ay$ V/m</b>`
    },
    "S4-17": {
      f: F_HAT,
      s: raw`Hat $z$ eksenine paralel, $(2,-4)$'ten geçiyor, $\rho_L=20$ nC/m, $P=(-2,-1,4)$.<br>
• $z$ atılır. $\v R_\perp=(-2-2,\ -1-(-4))=(-4,\ 3)$<br>
• $\rho=\sqrt{16+9}=5$ m, $\ \mathbf{a}_\rho=\dfrac{-4\ax+3\ay}{5}$<br>
• büyüklük: $\dfrac{18\times10^9\cdot20\times10^{-9}}{5}=\dfrac{360}{5}=72$ V/m<br>
• $\v E=72\cdot(-0.8\ax+0.6\ay)=$ <b>$-57.6\,\ax+43.2\,\ay$ V/m</b>`
    },
    "S4-18": {
      f: F_HAT,
      s: raw`İki hat da $z$ eksenine paralel, $\rho_L=4$ nC/m, $P=(4,0,10)$ ($z=10$ atılır). Her hat için ayrı hesapla, sonra topla.<br>
<b>Hat 1: $(0,4)$</b> — $\v R_\perp=(4-0,\ 0-4)=(4,-4)$, $\rho=4\sqrt2=5.657$<br>
• büyüklük: $\dfrac{18\times10^9\cdot4\times10^{-9}}{5.657}=\dfrac{72}{5.657}=12.73$<br>
• $\v E_1=12.73\cdot\dfrac{(4,-4)}{5.657}=9\,\ax-9\,\ay$<br>
<b>Hat 2: $(0,-4)$</b> — $\v R_\perp=(4,4)$, $\rho=5.657$ ⇒ aynı büyüklük<br>
• $\v E_2=12.73\cdot\dfrac{(4,4)}{5.657}=9\,\ax+9\,\ay$<br>
<b>Topla:</b> $\ay$ bileşenleri götürülür ⇒ $\v E=$ <b>$18\,\ax$ V/m</b>`
    },
    "R20-C3": {
      f: box(F_NOKTA, F_LEVHA),
      s: raw`$\v D$ isteniyor ⇒ $\varepsilon_0$ yazmadan: nokta yük $\ \v D=\dfrac{Q\,\v R}{4\pi R^3}$, levha $\ \v D=\dfrac{\rho_S}{2}\mathbf{a}_n$.<br>
<b>1) Nokta yük</b> ($Q=30$ nC, orijin), $P=(0,4,3)$<br>
• $\v R=(0,4,3)$, $R=5$, $R^3=125$<br>
• $\v D_Q=\dfrac{30\times10^{-9}\,(0,4,3)}{4\pi\cdot125}=\dfrac{30\times10^{-9}}{1570.8}(0,4,3)=0.0764\,\ay+0.0573\,\az$ nC/m²<br>
<b>2) Levha</b> ($y=3$, $\rho_S=10$ nC/m²)<br>
• nokta $y=4>3$: levhanın üstünde ⇒ $\mathbf{a}_n=+\ay$<br>
• $\v D_S=\dfrac{10}{2}\ay=5\,\ay$ nC/m²<br>
<b>3) Topla:</b> $\v D=$ <b>$5.076\,\ay+0.0573\,\az$ nC/m²</b>`
    },
    "S4-1": {
      f: F_LEVHA,
      s: raw`$\rho_S=\dfrac{10^{-8}}{6\pi}$ C/m², levha $y=3$.<br>
• büyüklük: $E=18\pi\times10^9\cdot\dfrac{10^{-8}}{6\pi}=\dfrac{18}{6}\times10^{9}\times10^{-8}=30$ V/m (uzaklığa bağlı değil)<br>
• $y>3$: levhanın üstü ⇒ $\mathbf{a}_n=+\ay$ ⇒ <b>$\v E=30\,\ay$ V/m</b><br>
• $y<3$: levhanın altı ⇒ $\mathbf{a}_n=-\ay$ ⇒ <b>$\v E=-30\,\ay$ V/m</b>`
    },
    "P4.16": {
      f: F_LEVHA,
      s: raw`İki levha: $x=0$ ($+\rho_S$) ve $x=a$ ($-\rho_S$). Her levhayı ayrı hesapla: $E_0=\dfrac{\rho_S}{2\varepsilon_0}$ olsun, $\v E_i=(\pm E_0)\,\mathbf{a}_n$ ($\pm$: levhanın işareti).<br>
<table style="border-collapse:collapse;margin:6px 0;font-size:14.5px"><tr style="background:#f5f7fc"><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>Bölge</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>Levha 1 ($x=0$, $+\rho_S$)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>Levha 2 ($x=a$, $-\rho_S$)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>Toplam</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">(a) $x<0$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=-\ax$ ⇒ $-E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=-\ax$, işaret $-$ ⇒ $+E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>0</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">(b) $0<x<a$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=+\ax$ ⇒ $+E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=-\ax$, işaret $-$ ⇒ $+E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$2E_0\ax=\dfrac{\rho_S}{\varepsilon_0}\ax$</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">(c) $x>a$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=+\ax$ ⇒ $+E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\mathbf{a}_n=+\ax$, işaret $-$ ⇒ $-E_0\ax$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>0</b></td></tr></table>`
    },
    "R20-C4": {
      f: F_GAUSS,
      s: raw`$\rho_v=2r$ nC/m³ ($r\le10$), $\ \varepsilon_0=8.854\times10^{-12}$. Her nokta için $Q_{enc}$, $S=4\pi r^2$, $D$, $E$'yi ayrı bul.<br>
$Q_{enc}(r)=\displaystyle\int_0^r2r'\cdot4\pi r'^2\,dr'=8\pi\dfrac{r^4}{4}=2\pi r^4$ nC (yük $r\le10$'da biter ⇒ $r>10$ için $r=10$ yazılır).<br>
<table style="border-collapse:collapse;margin:6px 0;font-size:14.5px"><tr style="background:#f5f7fc"><td style="border:1px solid #d5dbe7;padding:5px 9px"></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$r=2$ m (içeride)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$r=12$ m (dışarıda)</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$Q_{enc}$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$2\pi\cdot2^4=32\pi=100.5$ nC</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$r=10$: $2\pi\cdot10^4=62832$ nC</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$S=4\pi r^2$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot4=50.27$ m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot144=1809.6$ m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$D=Q_{enc}/S$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$2.0$ nC/m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$34.72$ nC/m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$E=D/\varepsilon_0$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>225.9 V/m</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>3921.6 V/m</b></td></tr></table>
Her ikisi de $\mathbf{a}_r$ yönünde.`
    },
    "YE3": {
      f: F_GAUSS,
      s: raw`$\rho_v=4r^2$ nC/m³ ($r\le5$). Her nokta için $Q_{enc}$, $S$, $D$, $E$'yi ayrı bul.<br>
$Q_{enc}(r)=\displaystyle\int_0^r4r'^2\cdot4\pi r'^2\,dr'=\dfrac{16\pi}{5}r^5$ nC (yük $r\le5$'te biter ⇒ $r>5$ için $r=5$ yazılır).<br>
<table style="border-collapse:collapse;margin:6px 0;font-size:14.5px"><tr style="background:#f5f7fc"><td style="border:1px solid #d5dbe7;padding:5px 9px"></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$r=3$ m (içeride)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$r=8$ m (dışarıda)</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$Q_{enc}$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$\dfrac{16\pi}{5}\cdot3^5=2442.9$ nC</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$r=5$: $\dfrac{16\pi}{5}\cdot3125=10000\pi=31416$ nC</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$S=4\pi r^2$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot9=113.1$ m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$4\pi\cdot64=804.2$ m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$D=Q_{enc}/S$</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$21.6$ nC/m²</td><td style="border:1px solid #d5dbe7;padding:5px 9px">$39.06$ nC/m²</td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$E=D/\varepsilon_0$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>2439.6 V/m</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>4411.8 V/m</b></td></tr></table>
Her ikisi de $\mathbf{a}_r$ yönünde.`
    },
    "Ex4.9": {
      f: F_GAUSS,
      s: raw`$\rho_v=\rho_0\dfrac{r}{R}$ ($r\le R$), dışarıda 0.<br>
<b>1) $r<R$ (içeride)</b><br>
• $Q_{enc}=\displaystyle\int_0^r\rho_0\dfrac{r'}{R}\,4\pi r'^2\,dr'=\dfrac{4\pi\rho_0}{R}\cdot\dfrac{r^4}{4}=\dfrac{\pi\rho_0\,r^4}{R}$<br>
• $D=\dfrac{Q_{enc}}{4\pi r^2}=\dfrac{\rho_0\,r^2}{4R}$ ⇒ <b>$\v E=\dfrac{D}{\varepsilon_0}=\dfrac{\rho_0\,r^2}{4\varepsilon_0R}\,\mathbf{a}_r$</b><br>
<b>2) $r>R$ (dışarıda)</b><br>
• $Q_{enc}$ ($r=R$ yazılır) $=\dfrac{\pi\rho_0R^4}{R}=\pi\rho_0R^3$<br>
• $D=\dfrac{\pi\rho_0R^3}{4\pi r^2}=\dfrac{\rho_0R^3}{4r^2}$ ⇒ <b>$\v E=\dfrac{\rho_0R^3}{4\varepsilon_0\,r^2}\,\mathbf{a}_r$</b><br>
<b>Kontrol:</b> $r=R$'de ikisi de $\dfrac{\rho_0R}{4\varepsilon_0}$ ⇒ alan sürekli ✓`
    },
    "P4.34": {
      f: F_GAUSS,
      s: raw`Düzgün yüklü küre, toplam yük $Q$, yarıçap $a$ ⇒ $\rho_v=\dfrac{Q}{\frac43\pi a^3}$.<br>
<b>1) $r<a$ (içeride)</b><br>
• $Q_{enc}=\rho_v\cdot\dfrac43\pi r^3=Q\dfrac{r^3}{a^3}$<br>
• $D=\dfrac{Q_{enc}}{4\pi r^2}=\dfrac{Q\,r}{4\pi a^3}$ ⇒ <b>$\v D=\dfrac{Q\,r}{4\pi a^3}\,\mathbf{a}_r$</b><br>
<b>2) $r>a$ (dışarıda)</b><br>
• $Q_{enc}=Q$<br>
• $D=\dfrac{Q}{4\pi r^2}$ ⇒ <b>$\v D=\dfrac{Q}{4\pi r^2}\,\mathbf{a}_r$</b>`
    },
    "P4.44": {
      f: F_GAUSS,
      s: raw`İki ince küresel kabuk: $r=3$ cm'de $+10$ nC, $r=5$ cm'de $-5$ nC. Her bölgede $Q_{enc}$'yi ayrı say, $D=\dfrac{Q_{enc}}{4\pi r^2}$:<br>
<table style="border-collapse:collapse;margin:6px 0;font-size:14.5px"><tr style="background:#f5f7fc"><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>Bölge</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$Q_{enc}$ (içeride kalan)</b></td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$\v D$</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$r<3$ cm</td><td style="border:1px solid #d5dbe7;padding:5px 9px">hiçbir kabuk içeride değil: $0$</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$0$</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$3<r<5$ cm</td><td style="border:1px solid #d5dbe7;padding:5px 9px">yalnız 3 cm'lik kabuk: $10$ nC</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$\dfrac{10\times10^{-9}}{4\pi r^2}=\dfrac{0.796\times10^{-9}}{r^2}\,\mathbf{a}_r$ C/m²</b></td></tr>
<tr><td style="border:1px solid #d5dbe7;padding:5px 9px">$r>5$ cm</td><td style="border:1px solid #d5dbe7;padding:5px 9px">iki kabuk: $10-5=5$ nC</td><td style="border:1px solid #d5dbe7;padding:5px 9px"><b>$\dfrac{5\times10^{-9}}{4\pi r^2}=\dfrac{0.398\times10^{-9}}{r^2}\,\mathbf{a}_r$ C/m²</b></td></tr></table>
($r$ metre cinsinden yazılır.)`
    },
  };
})();
