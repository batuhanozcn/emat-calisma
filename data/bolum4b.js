/* BÖLÜM 4 · ELEKTROSTATİK ALANLAR — Sadiku Bölüm 4 sonu "Problems" (seçilmiş) + hocanın slayt alıştırmaları (s.149, 172, 179–184)
   Şekle bağlı olanlar (P4.8, P4.9 vb.) ve ispat/yorum soruları alınmadı. Kitapta μ ile m (mili) ayırt edilemeyen yük birimleri, anlamlı sonuç veren ön ekle yazıldı. */
(function () {
const Q4 = (id, group, src, h, text, ans) => EMAT.questions4.push({ id, ch:4, group, src, h, text, ans });
const G_P = "Problems (Kitap)", G_S = "Slayt alıştırmaları";

/* ---- Problems ---- */
Q4("P4.1", G_P, "Kitap Problem 4.1", 12, String.raw`$Q_1=5\ \mu\text{C}$ ve $Q_2=-4\ \mu\text{C}$ yükleri sırasıyla $(3,2,1)$ ve $(-4,0,6)$ noktalarındadır. $Q_1$'e etkiyen kuvveti bulun.`, String.raw`
$\v R=\v r_1-\v r_2=(7,2,-5)$, $R=\sqrt{78}=8.832$, $R^3=688.9$<br>
$\v F=\dfrac{Q_1Q_2\,\v R}{4\pi\varepsilon_0R^3}=\dfrac{9\times10^9(5\times10^{-6})(-4\times10^{-6})}{688.9}(7,2,-5)=-0.2613\times10^{-3}\,(7,2,-5)$<br>
<b>$\v F=-1.829\,\ax-0.523\,\ay+1.306\,\az$ mN</b> &nbsp; (çekme kuvveti, $|\v F|=2.31$ mN)`);

Q4("P4.2", G_P, "Kitap Problem 4.2", 13, String.raw`$Q_1$ ve $Q_2$ yükleri sırasıyla $(4,0,-3)$ ve $(2,0,1)$ noktalarındadır. $Q_2=4$ nC ise $Q_1$'i öyle bulun ki: (a) $(5,0,6)$'daki $\v E$'nin $z$ bileşeni olmasın, (b) $(5,0,6)$'daki deneme yüküne etkiyen kuvvetin $x$ bileşeni olmasın.`, String.raw`
$\v R_1=(5,0,6)-(4,0,-3)=(1,0,9),\ R_1^3=82^{3/2}=742.5$ &nbsp;;&nbsp; $\v R_2=(5,0,6)-(2,0,1)=(3,0,5),\ R_2^3=34^{3/2}=198.3$<br>
(a) $E_z\propto\dfrac{9\,Q_1}{742.5}+\dfrac{5\,Q_2}{198.3}=0$ ⇒ $Q_1=-4\cdot\dfrac{5}{198.3}\cdot\dfrac{742.5}{9}=\ $<b>$-8.32$ nC</b><br>
(b) $F_x\propto\dfrac{1\cdot Q_1}{742.5}+\dfrac{3\,Q_2}{198.3}=0$ ⇒ $Q_1=-4\cdot\dfrac{3}{198.3}\cdot742.5=\ $<b>$-44.9$ nC</b>`);

Q4("P4.3", G_P, "Kitap Problem 4.3", 14, String.raw`$Q$ yükü $(a,0,0)$, $-Q$ yükü $(-a,0,0)$ noktasındadır. $\v E$'yi (a) $(0,0,0)$, (b) $(0,a,0)$, (c) $(a,0,a)$ noktalarında bulun.`, String.raw`
Sabit $k=\dfrac{Q}{4\pi\varepsilon_0}$.<br>
(a) $Q$ orijini $-\ax$ yönüne iter; $-Q$ orijini $-\ax$ yönüne (kendine) çeker: <b>$\v E=-\dfrac{2k}{a^2}\ax=-\dfrac{Q}{2\pi\varepsilon_0a^2}\,\ax$</b><br>
(b) $\v R_1=(-a,a,0),\ \v R_2=(a,a,0)$, $R=\sqrt2a$: $\v E=\dfrac{k}{2\sqrt2a^3}\left[(-a,a,0)-(a,a,0)\right]=\ $<b>$-\dfrac{Q}{4\sqrt2\,\pi\varepsilon_0a^2}\,\ax$</b><br>
(c) $\v R_1=(0,0,a),\ R_1=a$; $\v R_2=(2a,0,a),\ R_2=\sqrt5a$:<br>
$\v E=\dfrac{k}{a^2}\left[\az-\dfrac{2\ax+\az}{5\sqrt5}\right]=\ $<b>$\dfrac{Q}{4\pi\varepsilon_0a^2}\,(-0.179\,\ax+0.911\,\az)$</b>`);

Q4("P4.5", G_P, "Kitap Problem 4.5", 14, String.raw`Toplam yükü bulun: (a) $0<x<5$ m doğrusunda $\rho_L=2x\ \text{mC/m}$, (b) $\rho=3,\ 0<z<4$ m silindirinde $\rho_S=\rho z^2\ \text{nC/m}^2$, (c) $r=4$ m küresi içinde $\rho_v=\dfrac{10}{r\sin\theta}\ \text{C/m}^3$.`, String.raw`
(a) $Q=\displaystyle\int_0^52x\,dx=\left[x^2\right]_0^5=\ $<b>25 mC</b><br>
(b) $dS=\rho\,d\phi\,dz$, $\rho=3$: $Q=\displaystyle\int_0^4\!\!\int_0^{2\pi}(3)z^2(3)\,d\phi\,dz=9\cdot2\pi\cdot\dfrac{64}{3}=384\pi=\ $<b>1206 nC</b><br>
(c) $dv=r^2\sin\theta\,dr\,d\theta\,d\phi$: $Q=\displaystyle\int\dfrac{10}{r\sin\theta}r^2\sin\theta\,dr\,d\theta\,d\phi=10\cdot2\pi\cdot\pi\cdot\dfrac{4^2}{2}=160\pi^2=\ $<b>1579 C</b>`);

Q4("P4.6", G_P, "Kitap Problem 4.6", 12, String.raw`$0\le x,y,z\le a$ küpünde $\rho_v=\dfrac{\rho_0x}{a}$ ise toplam yükü bulun ($\rho_0$ sabit).`, String.raw`
$Q=\displaystyle\int_0^a\!\!\int_0^a\!\!\int_0^a\dfrac{\rho_0x}{a}dx\,dy\,dz=\dfrac{\rho_0}{a}\cdot\dfrac{a^2}{2}\cdot a\cdot a=\ $<b>$\dfrac{\rho_0a^3}{2}$</b>`);

Q4("P4.10", G_P, "Kitap Problem 4.10", 13, String.raw`$\rho_v=4\rho^2z\cos\phi\ \text{nC/m}^3$ ise $0\le\rho\le2,\ 0\le\phi\le\pi/4,\ 0\le z\le1$ bölgesindeki toplam yükü bulun.`, String.raw`
$Q=\displaystyle\int_0^1\!\!\int_0^{\pi/4}\!\!\int_0^24\rho^2z\cos\phi\,\rho\,d\rho\,d\phi\,dz=4\cdot\dfrac{2^4}{4}\cdot\sin\dfrac\pi4\cdot\dfrac12=4\cdot4\cdot0.7071\cdot0.5=\ $<b>5.657 nC</b>`);

Q4("P4.13", G_P, "Kitap Problem 4.13", 14, String.raw`$xy$ düzleminde, orijin merkezli, iç yarıçapı $a$ ve dış yarıçapı $b$ olan halka (annular) disk $\rho_S$ düzgün yoğunluğu ile yüklüdür. $(0,0,h)$'da $\v E$'yi bulun.`, String.raw`
Yarıçapı $b$ olan disk alanından yarıçapı $a$ olan diskin alanı çıkarılır (PE4.4):<br>
$\v E=\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+b^2}}\right]\az-\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+a^2}}\right]\az$<br>
<b>$\v E=\dfrac{\rho_S\,h}{2\varepsilon_0}\left[\dfrac{1}{\sqrt{h^2+a^2}}-\dfrac{1}{\sqrt{h^2+b^2}}\right]\az$</b> ($h>0$)`);

Q4("P4.14", G_P, "Kitap Problem 4.14", 13, String.raw`(a) $z=0$ düzlemindeki sonsuz levhanın yük yoğunluğu $12\ \text{nC/m}^2$'dir. Levhanın iki yanında $\v E$'yi bulun. (b) $z=4$'teki ikinci levha $-12\ \text{nC/m}^2$ taşır. $\v E$'nin yalnızca levhalar arasında olduğunu gösterin ve değerini bulun.`, String.raw`
$\dfrac{\rho_S}{2\varepsilon_0}=12\cdot18\pi=216\pi$ V/m $=678.6$ V/m<br>
(a) <b>$\v E=216\pi\,\az$ ($z>0$), $\ -216\pi\,\az$ ($z<0$)</b><br>
(b) İkinci levha negatif: üstünde ve altında alan levhaya doğrudur.<br>
$0<z<4$: $216\pi\,\az+216\pi\,\az=\ $<b>$432\pi\,\az=1357\,\az$ V/m</b><br>
$z>4$: $216\pi\,\az-216\pi\,\az=0$ &nbsp;;&nbsp; $z<0$: $-216\pi\,\az+216\pi\,\az=0$ ✓ (alan yalnız levhalar arasında)`);

Q4("P4.15", G_P, "Kitap Problem 4.15", 13, String.raw`$x+2y=5$ düzlemi $\rho_S=6\ \text{nC/m}^2$ yük taşır. $(-1,0,1)$ noktasında $\v E$'yi bulun.`, String.raw`
Düzlemin normali $\v n=\dfrac{(1,2,0)}{\sqrt5}$. $(-1,0,1)$ için $x+2y=-1<5$: nokta düzlemin "küçük" tarafında ⇒ düzlemden noktaya yön $\mathbf{a}_n=-\dfrac{(1,2,0)}{\sqrt5}$<br>
$\v E=\dfrac{\rho_S}{2\varepsilon_0}\mathbf{a}_n=6\cdot18\pi\left(-\dfrac{\ax+2\ay}{\sqrt5}\right)=108\pi\,\dfrac{-\ax-2\ay}{2.236}$<br>
<b>$\v E=-151.7\,\ax-303.5\,\ay$ V/m</b>`);

Q4("P4.16", G_P, "Kitap Problem 4.16", 12, String.raw`$x=0$ düzlemi $\rho_S$, $x=a$ düzlemi $-\rho_S$ düzgün yük yoğunluğuna sahiptir. $\v E$'yi (a) $x<0$, (b) $0<x<a$, (c) $x>a$ bölgelerinde bulun.`, String.raw`
Her levha $\pm\dfrac{\rho_S}{2\varepsilon_0}$ üretir (pozitif levhadan uzağa, negatif levhaya doğru).<br>
(a) $x<0$: $-\dfrac{\rho_S}{2\varepsilon_0}\ax+\dfrac{\rho_S}{2\varepsilon_0}\ax=\ $<b>0</b><br>
(b) $0<x<a$: $\dfrac{\rho_S}{2\varepsilon_0}\ax+\dfrac{\rho_S}{2\varepsilon_0}\ax=\ $<b>$\dfrac{\rho_S}{\varepsilon_0}\,\ax$</b><br>
(c) $x>a$: <b>0</b>`);

Q4("P4.18", G_P, "Kitap Problem 4.18", 12, String.raw`İki cisim arasındaki kütle çekim kuvveti $F_g=\dfrac{Gm_1m_2}{r^2}$'dir ($G=6.67\times10^{-11}\ \text{N·m}^2/\text{kg}^2$). İki elektron arasındaki elektrostatik ve kütle çekim kuvvetlerinin oranını bulun ($e=1.602\times10^{-19}$ C, $m_e=9.109\times10^{-31}$ kg).`, String.raw`
$\dfrac{F_e}{F_g}=\dfrac{e^2/(4\pi\varepsilon_0r^2)}{Gm_e^2/r^2}=\dfrac{9\times10^9(1.602\times10^{-19})^2}{6.67\times10^{-11}(9.109\times10^{-31})^2}$<br>
$=\dfrac{2.31\times10^{-28}}{5.53\times10^{-71}}=\ $<b>$4.17\times10^{42}$</b> (uzaklıktan bağımsız)`);

Q4("P4.20", G_P, "Kitap Problem 4.20", 12, String.raw`$z=0$ düzleminde $(-1,0)$ noktasında $+Q$, $(1,0)$ noktasında $+Q$ ve $(0,1)$ noktasında $-Q$ yükleri vardır. Orijinde $\v D$'yi bulun.`, String.raw`
$(-1,0)$'daki $+Q$ orijini $+\ax$ yönüne, $(1,0)$'daki $+Q$ orijini $-\ax$ yönüne iter: eşit büyüklük ⇒ birbirini götürür.<br>
$(0,1)$'deki $-Q$ orijini kendine çeker ($+\ay$): $D=\dfrac{Q}{4\pi(1)^2}$<br>
<b>$\v D=\dfrac{Q}{4\pi}\,\ay$</b>`);

Q4("P4.21", G_P, "Kitap Problem 4.21", 14, String.raw`$y^2+z^2=4,\ x=0$ halkası $5\ \mu\text{C/m}$ düzgün yük taşır. (a) $P(3,0,0)$'da $\v D$'yi bulun. (b) Halkaya ek olarak $(0,-3,0)$ ve $(0,3,0)$ noktalarına iki özdeş $Q$ yükü konursa $P$'de $\v D=0$ olması için $Q$'yu bulun.`, String.raw`
(a) Halka: $a=2$, eksen $x$, $h=3$: $\v D=\dfrac{\rho_L\,a\,h}{2(h^2+a^2)^{3/2}}\ax=\dfrac{5\cdot2\cdot3}{2\cdot13^{3/2}}=\dfrac{30}{93.74}=\ $<b>$0.320\,\ax\ \mu\text{C/m}^2$</b><br>
(b) Her nokta yükün $P$'deki $x$ bileşeni: $R=\sqrt{9+9}=\sqrt{18}$, $\dfrac{Q}{4\pi R^2}\cdot\dfrac{3}{R}$; $y$ bileşenleri birbirini götürür.<br>
$D_x=2\cdot\dfrac{3\,Q}{4\pi\,18^{3/2}}=\dfrac{6Q}{4\pi(76.37)}=6.25\times10^{-3}\,Q$<br>
$0.320+6.25\times10^{-3}\,Q=0$ ⇒ <b>$Q=-51.2\ \mu\text{C}$</b>`);

Q4("P4.22", G_P, "Kitap Problem 4.22", 12, String.raw`Serbest uzayda $\v D=y^2\ax+2xy\,\ay-4z\,\az\ \text{nC/m}^2$'dir. (a) Hacimsel yük yoğunluğunu bulun. (b) $x=3,\ 0<y<6,\ 0<z<5$ yüzeyinden geçen akıyı bulun.`, String.raw`
(a) $\rho_v=\nabla\cdot\v D=\dfrac{\partial y^2}{\partial x}+\dfrac{\partial(2xy)}{\partial y}+\dfrac{\partial(-4z)}{\partial z}=\ $<b>$2x-4$ nC/m³</b><br>
(b) $d\v S=dy\,dz\,\ax$, $D_x=y^2$: $\Psi=\displaystyle\int_0^5\!\!\int_0^6y^2\,dy\,dz=\dfrac{216}{3}\cdot5=\ $<b>360 nC</b>`);

Q4("P4.25", G_P, "Kitap Problem 4.25", 13, String.raw`Yük yoğunluğunu bulun: (a) $\v D=8xy\,\ax+4x^2\ay$, (b) $\v D=4\rho\sin\phi\,\mathbf{a}_\rho+2\rho\cos\phi\,\mathbf{a}_\phi+2z^2\az$, (c) $\v D=\dfrac{2\cos\theta}{r^3}\mathbf{a}_r+\dfrac{\sin\theta}{r^3}\mathbf{a}_\theta$ (C/m²).`, String.raw`
(a) $\rho_v=\dfrac{\partial(8xy)}{\partial x}+\dfrac{\partial(4x^2)}{\partial y}=\ $<b>$8y$ C/m³</b><br>
(b) $\rho_v=\dfrac1\rho\dfrac{\partial(4\rho^2\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(2\rho\cos\phi)}{\partial\phi}+\dfrac{\partial(2z^2)}{\partial z}=8\sin\phi-2\sin\phi+4z=\ $<b>$6\sin\phi+4z$ C/m³</b><br>
(c) $\rho_v=\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(r^2\dfrac{2\cos\theta}{r^3}\right)+\dfrac{1}{r\sin\theta}\dfrac{\partial}{\partial\theta}\left(\sin\theta\dfrac{\sin\theta}{r^3}\right)=-\dfrac{2\cos\theta}{r^4}+\dfrac{2\cos\theta}{r^4}=\ $<b>0</b> (dipol alanı)`);

Q4("P4.29", G_P, "Kitap Problem 4.29", 13, String.raw`$\v D=2xy\,\ax+x^2\ay\ \text{C/m}^2$. Bulun: (a) $\rho_v$, (b) $y=1,\ 0<x<1,\ 0<z<1$ yüzeyinden geçen akı, (c) $0<x,y,z<1$ bölgesindeki toplam yük.`, String.raw`
(a) $\rho_v=\nabla\cdot\v D=2y$ C/m³<br>
(b) $d\v S=dx\,dz\,\ay$, $D_y=x^2$: $\Psi=\displaystyle\int_0^1\!\!\int_0^1x^2dx\,dz=\ $<b>1/3 C</b><br>
(c) $Q=\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^12y\,dx\,dy\,dz=\ $<b>1 C</b>`);

Q4("P4.30", G_P, "Kitap Problem 4.30", 14, String.raw`Bir bölgede $\v D=2\rho(z+1)\cos\phi\,\mathbf{a}_\rho-\rho(z+1)\sin\phi\,\mathbf{a}_\phi+\rho^2\cos\phi\,\az\ \ \mu\text{C/m}^2$'dir. (a) Yük yoğunluğunu bulun. (b) $0<\rho<2,\ 0<\phi<\pi/2,\ 0<z<4$ hacmindeki yükü bulun. (c) Aynı hacmin yüzeyinden geçen net akı ile Gauss yasasını doğrulayın.`, String.raw`
(a) $\rho_v=\dfrac1\rho\dfrac{\partial(2\rho^2(z+1)\cos\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(-\rho(z+1)\sin\phi)}{\partial\phi}+\dfrac{\partial(\rho^2\cos\phi)}{\partial z}=4(z+1)\cos\phi-(z+1)\cos\phi=\ $<b>$3(z+1)\cos\phi$ μC/m³</b><br>
(b) $Q=\displaystyle\int_0^2\!\!\int_0^{\pi/2}\!\!\int_0^43(z+1)\cos\phi\,\rho\,dz\,d\phi\,d\rho=3\cdot12\cdot1\cdot2=\ $<b>72 μC</b><br>
(c) Altı yüzey: &nbsp; $\rho=2$: $\displaystyle\int\!\!\int4(z+1)\cos\phi\cdot2\,d\phi\,dz=96$ &nbsp;;&nbsp; $\phi=0$: $D_\phi=0\to0$ &nbsp;;&nbsp; $\phi=\pi/2$ ($d\v S=d\rho\,dz\,\mathbf{a}_\phi$): $\displaystyle\int\!\!\int-\rho(z+1)\,d\rho\,dz=-24$ &nbsp;;&nbsp; $z=4$: $\displaystyle\int\!\!\int\rho^2\cos\phi\,\rho\,d\rho\,d\phi=4$ &nbsp;;&nbsp; $z=0$: $-4$<br>
$\Psi=96+0-24+4-4=72$ μC $=Q_{enc}$ ✓`);

Q4("P4.32", G_P, "Kitap Problem 4.32", 13, String.raw`Uzun bir koaksiyel kablonun iç iletkeninin yarıçapı $a$, dış iletkeninin yarıçapı $b$'dir. İç iletkenin yüzey yük yoğunluğu $\rho_S=\rho_0/\rho$ ($\rho_0$ sabit) ise her yerde $\v E$'yi bulun. (Dış iletkenin net yükü iç iletkeninkinin tam tersi alınır.)`, String.raw`
Silindirik Gauss yüzeyi, uzunluk $L$. İç iletken yüzeyindeki yük ($\rho=a$): $Q=\rho_S\cdot2\pi aL=\dfrac{\rho_0}{a}2\pi aL=2\pi\rho_0L$<br>
$\rho<a$: iletken içi ⇒ <b>$\v E=0$</b><br>
$a<\rho<b$: $D_\rho\,2\pi\rho L=2\pi\rho_0L$ ⇒ <b>$\v E=\dfrac{\rho_0}{\varepsilon_0\rho}\,\mathbf{a}_\rho$</b><br>
$\rho>b$: toplam yük sıfır ⇒ <b>$\v E=0$</b>`);

Q4("P4.34", G_P, "Kitap Problem 4.34", 12, String.raw`Yarıçapı $a$ olan küre bölgesinin toplam yükü $Q$ ve yük düzgün dağılmıştır. Gauss yasası ile $\v D$'yi küre içinde ve dışında bulun.`, String.raw`
$\rho_v=\dfrac{Q}{\frac43\pi a^3}$<br>
$r<a$: $Q_{enc}=\dfrac{Q\,r^3}{a^3}$ ⇒ $D\,4\pi r^2=\dfrac{Qr^3}{a^3}$ ⇒ <b>$\v D=\dfrac{Q\,r}{4\pi a^3}\,\mathbf{a}_r$</b><br>
$r>a$: $Q_{enc}=Q$ ⇒ <b>$\v D=\dfrac{Q}{4\pi r^2}\,\mathbf{a}_r$</b>`);

Q4("P4.35", G_P, "Kitap Problem 4.35", 12, String.raw`$Q_1=2$ nC ve $Q_2=-4$ nC yükleri sırasıyla $(1,0,3)$ ve $(-2,1,5)$ noktalarındadır. $P(1,-2,3)$ noktasındaki potansiyeli bulun.`, String.raw`
$r_1=|(0,-2,0)|=2$ &nbsp;;&nbsp; $r_2=|(3,-3,-2)|=\sqrt{22}=4.690$<br>
$V=9\left[\dfrac{2}{2}+\dfrac{-4}{4.690}\right]=9\,(1-0.853)=\ $<b>1.325 V</b>`);

Q4("P4.36", G_P, "Kitap Problem 4.36", 13, String.raw`Kenarı 4 cm olan karenin dört köşesinin her birine $8$ nC yük konmuştur. Karenin merkezinin 3 cm üstündeki noktada potansiyeli hesaplayın.`, String.raw`
Köşenin merkeze uzaklığı $=\dfrac{4\sqrt2}{2}=2.828$ cm; noktaya uzaklık $r=\sqrt{2.828^2+3^2}=\sqrt{17}=4.123$ cm<br>
$V=4\cdot\dfrac{9\times10^9\cdot8\times10^{-9}}{0.04123}=\dfrac{288}{0.04123}=\ $<b>6.99 kV</b>`);

Q4("P4.37", G_P, "Kitap Problem 4.37", 13, String.raw`$Q=60\ \mu\text{C}$ toplam yük, yarıçapı 4 m olan çember üzerine (a) $180^\circ$ aralıklı iki, (b) $120^\circ$ aralıklı üç eşit yüke bölünmüştür; (c) sınırda $\rho_L=\dfrac{Q}{8\pi}$ düzgün dağılmıştır. Çemberin merkezindeki potansiyeli bulun.`, String.raw`
Tüm yükler merkeze aynı uzaklıktadır ($R=4$ m) ve potansiyel skaler olarak toplanır: $V=\dfrac{Q}{4\pi\varepsilon_0R}$ — yükün nasıl bölündüğüne bağlı değildir.<br>
$V=\dfrac{9\times10^9\cdot60\times10^{-6}}{4}=\ $<b>135 kV</b> (a, b, c için aynı)<br>
(c) $\rho_L=\dfrac{Q}{2\pi R}=\dfrac{Q}{8\pi}$ ✓ ⇒ $V=\dfrac{\rho_L(2\pi R)}{4\pi\varepsilon_0R}$ aynı.`);

Q4("P4.38", G_P, "Kitap Problem 4.38", 14, String.raw`$Q_1=1\ \mu\text{C},\ Q_2=-2\ \mu\text{C},\ Q_3=3\ \mu\text{C}$ yükleri sırasıyla $(0,0,4),\ (-2,5,1),\ (3,-4,6)$ noktalarındadır. (a) $P(-1,1,2)$'deki potansiyeli bulun. (b) $Q(1,2,3)$ ise $V_{PQ}=V_P-V_Q$'yu hesaplayın.`, String.raw`
(a) $P$'ye uzaklıklar: $r_1=|(-1,1,-2)|=\sqrt6$, $r_2=|(1,-4,1)|=\sqrt{18}$, $r_3=|(-4,5,-4)|=\sqrt{57}$<br>
$V_P=9\times10^3\left[\dfrac{1}{\sqrt6}-\dfrac{2}{\sqrt{18}}+\dfrac{3}{\sqrt{57}}\right]=9\times10^3\,[0.4082-0.4714+0.3974]=\ $<b>3.008 kV</b><br>
(b) $Q$'ya uzaklıklar: $|(1,2,-1)|=\sqrt6$, $|(3,-3,2)|=\sqrt{22}$, $|(-2,6,-3)|=7$<br>
$V_Q=9\times10^3\left[\dfrac{1}{\sqrt6}-\dfrac{2}{\sqrt{22}}+\dfrac{3}{7}\right]=9\times10^3\,[0.4082-0.4264+0.4286]=3.694$ kV<br>
<b>$V_{PQ}=V_P-V_Q=-0.686$ kV</b>`);

Q4("P4.39", G_P, "Kitap Problem 4.39", 13, String.raw`Serbest uzayda $V=\rho^2e^{-z}\sin\phi$ V. $(4,\pi/4,-1)$ noktasında $\v E$'yi bulun.`, String.raw`
$\v E=-\nabla V=-2\rho e^{-z}\sin\phi\,\mathbf{a}_\rho-\rho e^{-z}\cos\phi\,\mathbf{a}_\phi+\rho^2e^{-z}\sin\phi\,\az$<br>
$e^{-z}=e=2.718$, $\sin\phi=\cos\phi=0.7071$, $\rho=4$:<br>
<b>$\v E=-15.38\,\mathbf{a}_\rho-7.69\,\mathbf{a}_\phi+30.75\,\az$ V/m</b>`);

Q4("P4.40", G_P, "Kitap Problem 4.40", 13, String.raw`$V=x^2y(z+3)$ V. (a) $(3,4,-6)$'da $\v E$'yi bulun. (b) $0<x,y,z<1$ küpü içindeki yükü bulun.`, String.raw`
$\v E=-\nabla V=-2xy(z+3)\,\ax-x^2(z+3)\,\ay-x^2y\,\az$<br>
(a) $(3,4,-6)$, $z+3=-3$: $E_x=-2(3)(4)(-3)=72$, $E_y=-9(-3)=27$, $E_z=-9\cdot4=-36$ ⇒ <b>$\v E=72\,\ax+27\,\ay-36\,\az$ V/m</b><br>
(b) $\rho_v=-\varepsilon_0\nabla^2V=-\varepsilon_0\cdot2y(z+3)$ ($\nabla^2V=2y(z+3)$)<br>
$Q=-2\varepsilon_0\displaystyle\int_0^1y\,dy\int_0^1(z+3)\,dz=-2\varepsilon_0\cdot\dfrac12\cdot3.5=-3.5\,\varepsilon_0=\ $<b>$-31.0$ pC</b>`);

Q4("P4.43", G_P, "Kitap Problem 4.43", 11, String.raw`$\v D=4x\,\ax-10y^2\ay+z^2\az\ \text{C/m}^2$ ise $P(1,2,3)$'te yük yoğunluğunu bulun.`, String.raw`
$\rho_v=\nabla\cdot\v D=4-20y+2z=4-40+6=\ $<b>$-30$ C/m³</b>`);

Q4("P4.44", G_P, "Kitap Problem 4.44", 13, String.raw`$r=3$ cm küresel kabuğa $10$ nC, $r=5$ cm kabuğa $-5$ nC yük düzgün dağılmıştır. $r<3$ cm, $3$ cm$<r<5$ cm ve $r>5$ cm bölgelerinde $\v D$'yi bulun.`, String.raw`
Küresel simetri ⇒ $D\,4\pi r^2=Q_{enc}$<br>
$r<3$ cm: $Q_{enc}=0$ ⇒ <b>$\v D=0$</b><br>
$3<r<5$ cm: $Q_{enc}=10$ nC ⇒ <b>$\v D=\dfrac{10\times10^{-9}}{4\pi r^2}\,\mathbf{a}_r=\dfrac{0.796\times10^{-9}}{r^2}\,\mathbf{a}_r$ C/m²</b><br>
$r>5$ cm: $Q_{enc}=10-5=5$ nC ⇒ <b>$\v D=\dfrac{5\times10^{-9}}{4\pi r^2}\,\mathbf{a}_r=\dfrac{0.398\times10^{-9}}{r^2}\,\mathbf{a}_r$ C/m²</b>`);

Q4("P4.46", G_P, "Kitap Problem 4.46", 13, String.raw`Serbest uzayda $\v E=2xyz\,\ax+x^2z\,\ay+x^2y\,\az$ V/m. $2\ \text{mC}$ yükü $(2,1,1)$'den $(5,1,2)$'ye taşımak için gereken işi bulun.`, String.raw`
$\v E=\nabla(x^2yz)$ ⇒ $V=-x^2yz$ (korunumlu)<br>
$V_A=-4\cdot1\cdot1=-4$, &nbsp; $V_B=-25\cdot1\cdot2=-50$<br>
$W=Q\,(V_B-V_A)=2\times10^{-3}\,(-50+4)=\ $<b>$-92$ mJ</b> &nbsp; (alan iş yapar; $W=Q\cdot(-46)$)`);

Q4("P4.50", G_P, "Kitap Problem 4.50", 13, String.raw`Serbest uzayda $\v E=20x\,\ax+40y\,\ay-10z\,\az$ V/m. $z=0$ düzleminde $\rho=2,\ 0\le\phi\le\pi/2$ yayı boyunca $2\ \text{mC}$ yükü taşımak için yapılan işi bulun.`, String.raw`
$V=-(10x^2+20y^2-5z^2)$. Yay: $A(2,0,0)\to B(0,2,0)$<br>
$V_A=-40$, &nbsp; $V_B=-80$<br>
$W=Q\,(V_B-V_A)=2\times10^{-3}(-80+40)=\ $<b>$-80$ mJ</b>`);

Q4("P4.51", G_P, "Kitap Problem 4.51", 13, String.raw`$x=0$ düzlemi $40\ \text{nC/m}^2$ yüzey yükü taşır. $10\ \text{mC}$ yükü $A(3,4,-1)$'den $B(1,2,6)$'ya götürmek için yapılan işi bulun.`, String.raw`
Her iki nokta $x>0$ tarafında: $\v E=\dfrac{\rho_S}{2\varepsilon_0}\ax=40\cdot18\pi\,\ax=2262\,\ax$ V/m (sabit)<br>
$V_B-V_A=-E\,(x_B-x_A)=-2262\,(1-3)=4524$ V<br>
$W=Q\,(V_B-V_A)=10\times10^{-3}\cdot4524=\ $<b>45.2 J</b> (dış kuvvet iş yapar)`);

Q4("P4.52", G_P, "Kitap Problem 4.52", 14, String.raw`Aşağıdaki potansiyeller için $\v E$'yi ve hacim yük dağılımını bulun: (a) $V=2x^2+4y^2$, (b) $V=10\rho^2\sin\phi+6\rho z$, (c) $V=5r^2\cos\theta\sin\phi$.`, String.raw`
$\rho_v=\nabla\cdot\v D=-\varepsilon_0\nabla^2V$<br>
(a) $\v E=-4x\,\ax-8y\,\ay$; $\nabla^2V=4+8=12$ ⇒ <b>$\rho_v=-12\varepsilon_0=-106$ pC/m³</b><br>
(b) $\v E=-(20\rho\sin\phi+6z)\,\mathbf{a}_\rho-10\rho\cos\phi\,\mathbf{a}_\phi-6\rho\,\az$<br>
$\nabla^2V=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(20\rho^2\sin\phi+6\rho z\right)-10\sin\phi=40\sin\phi+\dfrac{6z}{\rho}-10\sin\phi$ ⇒ <b>$\rho_v=-\varepsilon_0\left(30\sin\phi+\dfrac{6z}{\rho}\right)$</b><br>
(c) $\v E=-10r\cos\theta\sin\phi\,\mathbf{a}_r+5r\sin\theta\sin\phi\,\mathbf{a}_\theta-\dfrac{5r\cos\theta\cos\phi}{\sin\theta}\,\mathbf{a}_\phi$<br>
$\nabla^2V=30\cos\theta\sin\phi-10\cos\theta\sin\phi-\dfrac{5\cos\theta\sin\phi}{\sin^2\theta}$ ⇒ <b>$\rho_v=-\varepsilon_0\cos\theta\sin\phi\left(20-\dfrac{5}{\sin^2\theta}\right)$</b>`);

Q4("P4.53", G_P, "Kitap Problem 4.53", 13, String.raw`$V=\rho e^{-z}\sin\phi$ olsun. (a) $\v E$'yi bulun. (b) $\v E$'nin korunumlu olduğunu gösterin.`, String.raw`
(a) $\v E=-\nabla V=-e^{-z}\sin\phi\,\mathbf{a}_\rho-e^{-z}\cos\phi\,\mathbf{a}_\phi+\rho e^{-z}\sin\phi\,\az$<br>
(b) $\nabla\times\v E$:<br>
$\mathbf{a}_\rho$: $\dfrac1\rho\dfrac{\partial E_z}{\partial\phi}-\dfrac{\partial E_\phi}{\partial z}=e^{-z}\cos\phi-e^{-z}\cos\phi=0$<br>
$\mathbf{a}_\phi$: $\dfrac{\partial E_\rho}{\partial z}-\dfrac{\partial E_z}{\partial\rho}=e^{-z}\sin\phi-e^{-z}\sin\phi=0$<br>
$\az$: $\dfrac1\rho\left[\dfrac{\partial(\rho E_\phi)}{\partial\rho}-\dfrac{\partial E_\rho}{\partial\phi}\right]=\dfrac1\rho\left[-e^{-z}\cos\phi+e^{-z}\cos\phi\right]=0$ ✓<br>
$\nabla\times\v E=0$ ⇒ <b>korunumludur</b> (zaten $\v E=-\nabla V$, $\nabla\times\nabla V\equiv0$)`);

Q4("P4.60", G_P, "Kitap Problem 4.60", 12, String.raw`$\v p=p\,\az$ dipolü orijindedir. $(x,z)=(0,\ 1\ \text{nm})$ noktasında potansiyel 9 V ise $(1\ \text{nm},\ 1\ \text{nm})$ noktasındaki potansiyeli bulun.`, String.raw`
$V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$. $(0,1\ \text{nm})$: $\theta=0,\ r=1$ nm ⇒ $\dfrac{p}{4\pi\varepsilon_0}=9\times1\ \text{nm}^2$<br>
$(1,1)$ nm: $r^2=2\ \text{nm}^2$, $\cos\theta=\dfrac{1}{\sqrt2}$<br>
$V=\dfrac{9\cdot0.7071}{2}=\ $<b>3.18 V</b>`);

Q4("P4.61", G_P, "Kitap Problem 4.61", 14, String.raw`$Q$ ve $-Q$ yükleri sırasıyla $(0,d/2,0)$ ve $(0,-d/2,0)$ noktalarındadır. $r\gg d$ için $V=\dfrac{Qd\sin\theta\sin\phi}{4\pi\varepsilon_0r^2}$ olduğunu gösterin ve $\v E$'yi bulun.`, String.raw`
Dipol momenti $\v p=Qd\,\ay$; $\ay\cdot\mathbf{a}_r=\sin\theta\sin\phi$ ⇒ $V=\dfrac{\v p\cdot\mathbf{a}_r}{4\pi\varepsilon_0r^2}=\dfrac{Qd\sin\theta\sin\phi}{4\pi\varepsilon_0r^2}$ ✓<br>
$\v E=-\nabla V$:<br>
$E_r=\dfrac{2Qd\sin\theta\sin\phi}{4\pi\varepsilon_0r^3},\ \ E_\theta=-\dfrac{Qd\cos\theta\sin\phi}{4\pi\varepsilon_0r^3},\ \ E_\phi=-\dfrac{Qd\cos\phi}{4\pi\varepsilon_0r^3}$<br>
<b>$\v E=\dfrac{Qd}{4\pi\varepsilon_0r^3}\left[2\sin\theta\sin\phi\,\mathbf{a}_r-\cos\theta\sin\phi\,\mathbf{a}_\theta-\cos\phi\,\mathbf{a}_\phi\right]$</b>`);

Q4("P4.62", G_P, "Kitap Problem 4.62", 13, String.raw`$\v p=2\ax+6\ay-4\az\ \mu\text{C·m}$ dipolü $(2,3,-1)$ noktasındadır. $(4,0,1)$ noktasındaki potansiyeli bulun.`, String.raw`
$\v R=(4,0,1)-(2,3,-1)=(2,-3,2)$, $R=\sqrt{17}=4.123$, $R^3=70.09$<br>
$\v p\cdot\v R=4-18-8=-22$ μC·m<br>
$V=\dfrac{\v p\cdot\v R}{4\pi\varepsilon_0R^3}=\dfrac{9\times10^9(-22\times10^{-6})}{70.09}=\ $<b>$-2.825$ kV</b>`);

Q4("P4.63", G_P, "Kitap Problem 4.63", 12, String.raw`$z$ yönlü dipolün alanı $\v E=\dfrac{p}{4\pi\varepsilon_0r^3}(2\cos\theta\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\theta)$'dir. $\v E$'nin $z$ bileşeni sıfır olacak $\theta$ değerlerini bulun.`, String.raw`
$\mathbf{a}_r\cdot\az=\cos\theta$, $\mathbf{a}_\theta\cdot\az=-\sin\theta$<br>
$E_z\propto2\cos^2\theta-\sin^2\theta=0$ ⇒ $\tan^2\theta=2$<br>
<b>$\theta=54.74^\circ$ ve $\theta=125.26^\circ$</b>`);

Q4("P4.64", G_P, "Kitap Problem 4.64", 12, String.raw`$40$ nC ve $-50$ nC yüklerini sonsuzdan sırasıyla $(0,0,1)$ ve $(2,0,0)$ noktalarına getirmek için gereken işi bulun.`, String.raw`
İlk yükü getirmek bedavadır ($W_1=0$). İkincisi için ilk yükün potansiyeline karşı iş yapılır: $R=|(2,0,0)-(0,0,1)|=\sqrt5$<br>
$W=Q_2V_{21}=\dfrac{9\times10^9(40\times10^{-9})(-50\times10^{-9})}{\sqrt5}=\ $<b>$-8.05$ μJ</b>`);

Q4("P4.65", G_P, "Kitap Problem 4.65", 13, String.raw`Serbest uzayda $V=2x^2+6y^2$ V. $-1\le x,y,z\le1$ hacminde depolanan enerjiyi bulun.`, String.raw`
$\v E=-4x\,\ax-12y\,\ay$, $E^2=16x^2+144y^2$<br>
$\displaystyle\int E^2dv=16\cdot\dfrac23\cdot2\cdot2+144\cdot\dfrac23\cdot2\cdot2=42.67+384=426.67$<br>
$W=\dfrac{\varepsilon_0}{2}\cdot426.67=\ $<b>1.89 nJ</b>`);

Q4("P4.68", G_P, "Kitap Problem 4.68", 14, String.raw`Serbest uzayda $\v E=y^2\ax+2xy\,\ay-4z\,\az$ V/m. $0\le x\le2,\ -1\le y\le1,\ 0\le z\le4$ bölgesinde depolanan enerjiyi bulun.`, String.raw`
$E^2=y^4+4x^2y^2+16z^2$<br>
$\displaystyle\int y^4=\dfrac25\cdot2\cdot4=3.2$ &nbsp;;&nbsp; $\displaystyle\int4x^2y^2=4\cdot\dfrac83\cdot\dfrac23\cdot4=28.44$ &nbsp;;&nbsp; $\displaystyle\int16z^2=16\cdot\dfrac{64}{3}\cdot2\cdot2=1365.3$<br>
Toplam $=1397.0$ &nbsp; ⇒ $W=\dfrac{\varepsilon_0}{2}\,(1397.0)=\ $<b>6.18 nJ</b>`);

/* ---- Slayt alıştırmaları (hocanın slaytlarından) ---- */
Q4("S4-1", G_S, "Slayt s.179 · Çalışma Sorusu 1", 12, String.raw`$y=3$ m düzlemindeki sonsuz levhanın yük yoğunluğu $\rho_S=\dfrac{10^{-8}}{6\pi}\ \text{C/m}^2$'dir. $y<3$ ve $y>3$ için $\v E$'yi bulun.`, String.raw`
$E=\dfrac{\rho_S}{2\varepsilon_0}=\dfrac{10^{-8}}{6\pi}\cdot18\pi\times10^{9}=30$ V/m<br>
<b>$y>3$: $\v E=30\,\ay$ V/m &nbsp;;&nbsp; $y<3$: $\v E=-30\,\ay$ V/m</b>`);

Q4("S4-2", G_S, "Slayt s.179 · Çalışma Sorusu 2", 14, String.raw`$z=5$ m düzleminde $\rho_S=\dfrac{1}{3\pi}\ \text{nC/m}^2$ levha yükü, $z=-3,\ y=3$ doğrusunda ($x$ eksenine paralel) $\rho_L=-\dfrac{25}{9}\ \text{nC/m}$ hat yükü vardır. $(x,-1,0)$ noktasında $\v E$'yi bulun.`, String.raw`
<b>Levha:</b> nokta $z=0<5$ ⇒ $\mathbf{a}_n=-\az$: $\v E_S=\dfrac{1}{3\pi}\cdot18\pi\,(-\az)=-6\,\az$ V/m<br>
<b>Hat:</b> hattan noktaya dik vektör (y,z): $(-1-3,\ 0-(-3))=(-4,3)$, $\rho=5$, $\mathbf{a}_\rho=\dfrac{-4\ay+3\az}{5}$<br>
$\v E_L=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho=\dfrac{(-25/9)\cdot18}{5}\cdot\dfrac{-4\ay+3\az}{5}=-10\cdot\dfrac{-4\ay+3\az}{5}=8\,\ay-6\,\az$<br>
<b>$\v E=\v E_L+\v E_S=8\,\ay-12\,\az$ V/m</b>`);

Q4("S4-3", G_S, "Slayt s.180 · Çalışma Sorusu 3", 12, String.raw`$Q_1=250\ \mu\text{C}$ ve $Q_2=-300\ \mu\text{C}$ yükleri sırasıyla $(5,0,0)$ ve $(0,0,-5)$ m noktalarındadır. $Q_2$ üzerindeki $\v F$'yi bulun.`, String.raw`
$\v R=\v r_2-\v r_1=(-5,0,-5)$, $R=5\sqrt2=7.071$, $R^3=353.6$<br>
$\v F_2=\dfrac{Q_1Q_2\,\v R}{4\pi\varepsilon_0R^3}=\dfrac{9\times10^9(250\times10^{-6})(-300\times10^{-6})}{353.6}(-5,0,-5)=-1.909\,(-5,0,-5)$<br>
$\v F_2=9.545\,(\ax+\az)=\ $<b>$13.5\,\dfrac{\ax+\az}{\sqrt2}$ N</b> (çekim: $Q_2$, $Q_1$'e doğru)`);

Q4("S4-4", G_S, "Slayt s.180 · Çalışma Sorusu 4", 13, String.raw`$20\ \mu\text{C}$ değerinde dört yük $x$ ve $y$ eksenlerinde $\pm4$ m noktalarındadır: $(\pm4,0,0),\ (0,\pm4,0)$. $(0,0,3)$ noktasındaki $100\ \mu\text{C}$ yüke etkiyen kuvveti bulun.`, String.raw`
Her yüke uzaklık $R=\sqrt{16+9}=5$ m. Yatay bileşenler simetriyle sıfırlanır; yalnız $z$ bileşenleri toplanır:<br>
$F_z=4\cdot\dfrac{9\times10^9(20\times10^{-6})(100\times10^{-6})}{5^2}\cdot\dfrac{3}{5}=4\cdot0.72\cdot0.6=1.728$<br>
<b>$\v F=1.73\,\az$ N</b>`);

Q4("S4-5", G_S, "Slayt s.180 · Çalışma Sorusu 5", 12, String.raw`$x=3$ m, $y=4$ m'ye konmuş ($z$'ye paralel) $\rho_L=3.30\ \text{nC/m}$ düzgün hat yükünün orijinde oluşturduğu $\v E$'yi bulun.`, String.raw`
Hattan orijine dik vektör: $(0-3,\ 0-4)=(-3,-4)$, $\rho=5$, $\mathbf{a}_\rho=\dfrac{-3\ax-4\ay}{5}$<br>
$E=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}=\dfrac{3.30\times10^{-9}\cdot18\times10^9}{5}=11.88$ V/m<br>
<b>$\v E=-7.13\,\ax-9.50\,\ay$ V/m</b>`);

Q4("S4-6", G_S, "Slayt s.180 · Çalışma Sorusu 6", 14, String.raw`$z=0$ düzleminde $0\le x\le2,\ 0\le y\le2$ aralığındaki yük yoğunluğu $\rho_S=2x\,(x^2+y^2+4)^{3/2}\ \text{C/m}^2$'dir. $(0,0,2)$ noktasında $\v E$'yi bulun.`, String.raw`
$\v R=(0,0,2)-(x,y,0)=(-x,-y,2)$, $R^3=(x^2+y^2+4)^{3/2}$ — $\rho_S$ ile sadeleşir:<br>
$\v E=\dfrac{1}{4\pi\varepsilon_0}\displaystyle\int_0^2\!\!\int_0^22x\,(-x\,\ax-y\,\ay+2\,\az)\,dx\,dy$<br>
$\displaystyle\iint2x^2=\dfrac{32}{3}$ &nbsp;;&nbsp; $\displaystyle\iint2xy=8$ &nbsp;;&nbsp; $\displaystyle\iint4x=16$<br>
<b>$\v E=9\times10^9\left(-\dfrac{32}{3}\ax-8\ay+16\az\right)=18\left(-\dfrac{16}{3}\ax-4\ay+8\az\right)$ GV/m</b>`);

Q4("S4-7", G_S, "Slayt s.181 · Çalışma Sorusu 7", 14, String.raw`$z=0$ düzleminde $\rho\le2$ m dairesel diskin yük yoğunluğu $\rho_S=\dfrac{10^{-8}}{\rho}\ \text{C/m}^2$'dir. $(0,\phi,h)$ noktasında $\v E$'yi bulun.`, String.raw`
$dQ=\rho_S\,\rho\,d\rho\,d\phi=10^{-8}d\rho\,d\phi$, $R^2=\rho^2+h^2$; yalnız $E_z$ kalır:<br>
$E_z=\dfrac{h}{4\pi\varepsilon_0}\displaystyle\int_0^{2\pi}\!\!\int_0^2\dfrac{10^{-8}\,d\rho\,d\phi}{(\rho^2+h^2)^{3/2}}=\dfrac{10^{-8}h}{2\varepsilon_0}\left[\dfrac{\rho}{h^2\sqrt{\rho^2+h^2}}\right]_0^2=\dfrac{10^{-8}}{2\varepsilon_0h}\cdot\dfrac{2}{\sqrt{4+h^2}}$<br>
<b>$\v E=\dfrac{1.13\times10^{3}}{h\sqrt{4+h^2}}\,\az$ V/m</b> &nbsp; ($10^{-8}/\varepsilon_0=1129$)`);

Q4("S4-8", G_S, "Slayt s.181 · Çalışma Sorusu 8", 12, String.raw`$\rho_v=30x^2y\ \mu\text{C/m}^3$ verildiğine göre $0\le x\le1,\ 0\le y\le1,\ 0\le z\le1$ hacmindeki yükü bulun. Sınırlar $-1\le y\le0$ yapılırsa sonuç ne olur?`, String.raw`
$Q=\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^130x^2y\,dx\,dy\,dz=30\cdot\dfrac13\cdot\dfrac12=\ $<b>5 μC</b><br>
$-1\le y\le0$: $\displaystyle\int_{-1}^0y\,dy=-\dfrac12$ ⇒ <b>$Q=-5$ μC</b> (işaret $y$'nin işaretinden gelir)<br>
(Slayttaki ilk satırda işaret yazım hatasıyla $-5$ görünür; $0\le y\le1$ için doğrusu $+5$ μC.)`);

Q4("S4-9", G_S, "Slayt s.181 · Çalışma Sorusu 9", 11, String.raw`$Q_1=30$ nC, $Q_2=150$ nC ve $Q_3=-70$ nC noktasal yükleri $S$ yüzeyi tarafından çevrelenmektedir. $S$'yi kesen net akıyı bulun.`, String.raw`
Gauss yasası: $\Psi_{net}=Q_{enc}=30+150-70=\ $<b>110 nC</b>`);

Q4("S4-10", G_S, "Slayt s.182 · Çalışma Sorusu 10", 12, String.raw`Kapalı $S$ yüzeyi, yük yoğunluğu $\rho_S=\dfrac{\sin^2\phi}{2\rho}\ \text{C/m}^2$ olan, 4 m yarıçaplı düz disk biçimli bir dağılımı içerir. Yüzeyi kesen net akıyı bulun.`, String.raw`
$\Psi=Q=\displaystyle\int_0^{2\pi}\!\!\int_0^4\dfrac{\sin^2\phi}{2\rho}\,\rho\,d\rho\,d\phi=\dfrac12\cdot4\cdot\pi=\ $<b>2π C</b>`);

Q4("S4-11", G_S, "Slayt s.182 · Çalışma Sorusu 11", 12, String.raw`$Q=30$ nC noktasal yükü orijindedir. $(1,3,-4)$ m'deki elektrik akı yoğunluğunu bulun.`, String.raw`
$\v R=(1,3,-4)$, $R^2=26$<br>
$\v D=\dfrac{Q}{4\pi R^2}\mathbf{a}_R=\dfrac{30\times10^{-9}}{4\pi(26)}\cdot\dfrac{\ax+3\ay-4\az}{\sqrt{26}}$<br>
<b>$\v D=9.18\times10^{-11}\,\dfrac{\ax+3\ay-4\az}{\sqrt{26}}$ C/m²</b>`);

Q4("S4-12", G_S, "Slayt s.183 · Çalışma Sorusu 12", 11, String.raw`$\v A=5x^2\sin\left(\dfrac{\pi x}{2}\right)\ax$ olarak tanımlanmıştır. $x=1$ için $\nabla\cdot\v A$'yı bulun.`, String.raw`
$\nabla\cdot\v A=\dfrac{\partial A_x}{\partial x}=10x\sin\dfrac{\pi x}{2}+\dfrac{5\pi x^2}{2}\cos\dfrac{\pi x}{2}$<br>
$x=1$: $10\cdot1+\dfrac{5\pi}{2}\cdot0=\ $<b>10</b>`);

Q4("S4-13", G_S, "Slayt s.183 · Çalışma Sorusu 13", 13, String.raw`Silindirik koordinatlarda $\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho^2\cos\phi\,\mathbf{a}_\phi+2\rho e^{-5z}\az$ biçimindedir. $\left(\dfrac12,\dfrac\pi2,0\right)$ noktasında $\nabla\cdot\v A$'yı bulun.`, String.raw`
$\nabla\cdot\v A=\dfrac1\rho\dfrac{\partial(\rho\cdot\rho\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(\rho^2\cos\phi)}{\partial\phi}+\dfrac{\partial(2\rho e^{-5z})}{\partial z}$<br>
$=2\sin\phi-\rho\sin\phi-10\rho e^{-5z}$<br>
$\left(\tfrac12,\tfrac\pi2,0\right)$: $2-0.5-5=\ $<b>$-3.5$</b>`);

Q4("S4-14", G_S, "Slayt s.183–184 · Çalışma Sorusu 14", 14, String.raw`$\v D=\dfrac{10x^3}{3}\ax\ \ \text{C/m}^2$ olarak verildiğine göre, merkezi orijinde, kenarları eksenlere paralel olan 2 m kenarlı küpün hacmi için diverjans teoreminin iki yanını inceleyin.`, String.raw`
Küp: $-1\le x,y,z\le1$.<br>
<b>Yüzey integrali:</b> yalnız $x=\pm1$ yüzleri katkı verir ($D_y=D_z=0$).<br>
$x=1$: $D_x=\dfrac{10}{3}$, $d\v S=dy\,dz\,\ax$ ⇒ $\dfrac{10}{3}\cdot4=\dfrac{40}{3}$ &nbsp;;&nbsp; $x=-1$: $D_x=-\dfrac{10}{3}$, $d\v S=-dy\,dz\,\ax$ ⇒ $\dfrac{40}{3}$<br>
$\oint\v D\cdot d\v S=\dfrac{80}{3}$ C<br>
<b>Hacim integrali:</b> $\nabla\cdot\v D=10x^2$ ⇒ $\displaystyle\int10x^2dv=10\cdot\dfrac23\cdot2\cdot2=\dfrac{80}{3}$ C<br>
<b>İki taraf $=80/3$ C</b> ✓`);

Q4("S4-15", G_S, "Slayt s.184 · Çalışma Sorusu 15", 12, String.raw`Silindirik koordinatlarda $\v A=5\rho\sin\phi\,\az$ vektör alanı için $(2,\pi,0)$ noktasında $\nabla\times\v A$'yı bulun.`, String.raw`
$\nabla\times\v A=\left(\dfrac1\rho\dfrac{\partial A_z}{\partial\phi}-\dfrac{\partial A_\phi}{\partial z}\right)\mathbf{a}_\rho+\left(\dfrac{\partial A_\rho}{\partial z}-\dfrac{\partial A_z}{\partial\rho}\right)\mathbf{a}_\phi=5\cos\phi\,\mathbf{a}_\rho-5\sin\phi\,\mathbf{a}_\phi$<br>
$(2,\pi,0)$: <b>$\nabla\times\v A=-5\,\mathbf{a}_\rho$</b> &nbsp; (slaytta $\mathbf{a}_\rho$ bileşeni $\sin\phi$ yazılmış, sonuç $-5\,\mathbf{a}_\rho$ doğrudur)`);

Q4("S4-16", G_S, "Slayt s.172 · Çalışma Sorusu", 12, String.raw`$1$ C'luk bir nokta yük $P_1(-2,0,0)$ konumundan $P_2(5,-1,3)$ konumuna hareket ettirilirken $\v E=x\,\ax-2y\,\ay$ V/m alanı tarafından yapılan işi (ya da alana karşı yapılan işi) belirleyiniz.`, String.raw`
$W=-Q\displaystyle\int\v E\cdot d\v l=-Q\left[\int_{-2}^{5}x\,dx+\int_0^{-1}(-2y)\,dy\right]=-\left[\dfrac{25-4}{2}-1\right]=-(10.5-1)$<br>
<b>$W=-9.5$ J</b> (kitap/slayt cevabı)`);

Q4("S4-17", G_S, "Slayt s.149 · Örnek 4.6", 12, String.raw`$(2,-4,z)$ noktasından geçen, $z$ ekseni boyunca düzgün $\rho_L=20\ \text{nC/m}$ hat yükü vardır. $(-2,-1,4)$ noktasında $\v E$'yi bulun.`, String.raw`
Hattan noktaya dik vektör: $\v R=(-2-2,\ -1+4)=(-4,3)$, $\rho=5$, $\mathbf{a}_\rho=\dfrac{-4\ax+3\ay}{5}$<br>
$\v E=\dfrac{20\times10^{-9}\cdot18\times10^9}{5}\cdot\dfrac{-4\ax+3\ay}{5}=72\cdot\dfrac{-4\ax+3\ay}{5}$<br>
<b>$\v E=-57.6\,\ax+43.2\,\ay$ V/m</b>`);

Q4("S4-18", G_S, "Slayt s.149 · Örnek 4.7", 13, String.raw`$\rho_L=4\ \text{nC/m}$ değerinde iki uzun yük hattı $z$ ekseni boyunca, $(0,4,z)$ ve $(0,-4,z)$ noktalarından geçmektedir. $(4,0,10)$ noktasında $\v E$'yi bulun.`, String.raw`
Her hat için $\rho=\sqrt{4^2+4^2}=4\sqrt2=5.657$ ve $E=\dfrac{4\times10^{-9}\cdot18\times10^9}{5.657}=12.73$ V/m<br>
Hat 1: $\mathbf{a}_\rho=\dfrac{(4,-4)}{5.657}$; Hat 2: $\mathbf{a}_\rho=\dfrac{(4,4)}{5.657}$ — $y$ bileşenleri götürür, $x$ bileşenleri toplanır:<br>
$E_x=2\cdot12.73\cdot\dfrac{4}{5.657}=18$<br>
<b>$\v E=18\,\ax$ V/m</b>`);
})();
