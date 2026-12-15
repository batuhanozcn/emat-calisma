/* BÖLÜM 4 · ELEKTROSTATİK ALANLAR — kaynak: Sadiku, Elements of Electromagnetics, Bölüm 4 (+ hocanın slayt örnekleri s.124–188)
   Bu dosya: konu içi örnekler, Practice Exercise ve Review Questions. Problems ve slayt alıştırmaları → bolum4b.js
   Matematik KaTeX ile: $...$ satır içi. Makrolar: \v{A} kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.questions4 = [];
(function () {
const Q4 = (id, group, src, h, text, ans) => EMAT.questions4.push({ id, ch:4, group, src, h, text, ans });
const G_EX = "Konu içi örnekler (Kitap)", G_PE = "Practice Exercise (Kitap)", G_RQ = "Review Questions (Kitap)";

/* ---- Konu içi örnekler ---- */
Q4("Ex4.1", G_EX, "Kitap Örnek 4.1 · Slayt Örnek 4.1 (s.132)", 13, String.raw`$(3,2,-1)$ noktasında $1\ \text{mC}$ ve $(-1,-1,4)$ noktasında $-2\ \text{mC}$ noktasal yükler vardır. $(0,3,1)$ noktasındaki $10\ \text{nC}$ yüke etki eden kuvveti ve bu noktadaki $\v E$'yi bulun.`, String.raw`
Her yük için $\v r-\v r_k$ (yükten alan noktasına):<br>
$\v r-\v r_1=(-3,1,2),\ |.|=\sqrt{14}$ &nbsp; ; &nbsp; $\v r-\v r_2=(1,4,-3),\ |.|=\sqrt{26}$<br>
$\v F=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{Q_1(\v r-\v r_1)}{|\v r-\v r_1|^3}+\dfrac{Q_2(\v r-\v r_2)}{|\v r-\v r_2|^3}\right]=9\times10^{-2}\left[\dfrac{(-3,1,2)}{14\sqrt{14}}-2\,\dfrac{(1,4,-3)}{26\sqrt{26}}\right]$ &nbsp; ($9\times10^{9}\cdot10^{-8}\cdot10^{-3}=9\times10^{-2}$)<br>
$\v F=-6.512\,\ax-3.713\,\ay+7.509\,\az$ mN<br>
$\v E=\dfrac{\v F}{Q}=\dfrac{\v F}{10\ \text{nC}}=-651.2\,\ax-371.3\,\ay+750.9\,\az$ kV/m`);

Q4("Ex4.2", G_EX, "Kitap Örnek 4.2 (s.116)", 13, String.raw`Eşit kütleli $m$ ve eşit yüklü $Q$ iki nokta yük, ortak bir noktadan kütlesiz, $\ell$ uzunluğunda ipliklerle asılmıştır. Dengede her ipliğin düşeyle yaptığı açı $\alpha$ için $Q^2=16\pi\varepsilon_0\,mg\,\ell^2\sin^2\alpha\tan\alpha$ olduğunu gösterin. $\alpha$ çok küçükse $\alpha$'yı bulun.`, String.raw`
Her yüke: gerilme $T$, ağırlık $mg$ ve Coulomb kuvveti $F_e$ etkir. Denge: $T\sin\alpha=F_e,\ \ T\cos\alpha=mg$ ⇒ $\tan\alpha=\dfrac{F_e}{mg}$<br>
Yükler arası uzaklık $r=2\ell\sin\alpha$ ⇒ $F_e=\dfrac{Q^2}{4\pi\varepsilon_0(2\ell\sin\alpha)^2}$<br>
$\tan\alpha=\dfrac{Q^2}{16\pi\varepsilon_0\,mg\,\ell^2\sin^2\alpha}$ ⇒ <b>$Q^2=16\pi\varepsilon_0\,mg\,\ell^2\sin^2\alpha\tan\alpha$</b><br>
$\alpha$ küçükse $\sin\alpha\approx\tan\alpha\approx\alpha$: $Q^2=16\pi\varepsilon_0\,mg\,\ell^2\alpha^3$ ⇒ <b>$\alpha=\sqrt[3]{\dfrac{Q^2}{16\pi\varepsilon_0\,mg\,\ell^2}}$</b>`);

Q4("Ex4.3", G_EX, "Kitap Örnek 4.3 (s.117)", 13, String.raw`Elektrostatik ayırıcıda (Florida fosfat cevheri) kuvars ve fosfat parçacıkları düzgün bir elektrik alanla ayrılır. Başlangıç hızı ve yer değiştirmesi sıfır olmak üzere, $80$ cm düştükten sonra parçacıklar arasındaki yatay uzaklığı bulun. $E=500\ \text{kV/m}$, hem pozitif hem negatif parçacıklar için $|Q|/m=9\ \mu\text{C/kg}$, $g=9.8\ \text{m/s}^2$.`, String.raw`
Yatayda yalnız elektriksel kuvvet, düşeyde yalnız ağırlık vardır (parçacıklar arası Coulomb kuvveti ihmal):<br>
$\dfrac{d^2x}{dt^2}=\dfrac{Q}{m}E\ \Rightarrow\ x=\dfrac{Q}{2m}E\,t^2$ &nbsp;; &nbsp; $\dfrac{d^2y}{dt^2}=-g\ \Rightarrow\ y=-\dfrac12gt^2$<br>
$y=-0.8$ m: $t^2=\dfrac{2(0.8)}{9.8}=0.1633\ \text{s}^2$<br>
$x=\dfrac12(9\times10^{-6})(5\times10^{5})(0.1633)=0.3673$ m<br>
Zıt yüklü parçacıklar zıt yönlere gider: <b>ayrılma $=2x=73.47$ cm</b>`);

Q4("Ex4.4", G_EX, "Kitap Örnek 4.4 · Slayt Örnek 4.3 (s.142–144)", 14, String.raw`Yarıçapı $a$ olan, $xy$ düzleminde duran ve düzgün $\rho_L\ \text{C/m}$ yüklü halka verilmiştir. (a) $E(0,0,h)=\dfrac{\rho_L\,a\,h}{2\varepsilon_0\,[h^2+a^2]^{3/2}}\,\az$ olduğunu gösterin. (b) $E$'nin maksimum olduğu $h$ değerini bulun. (c) Halkadaki toplam yük $Q$ ise $a\to0$ iken $\v E$'yi bulun.`, String.raw`
(a) $d\v l=a\,d\phi$, $\v R=-a\,\mathbf{a}_\rho+h\,\az$, $|\v R|=(a^2+h^2)^{1/2}$<br>
$\v E=\dfrac{\rho_L}{4\pi\varepsilon_0}\displaystyle\int_0^{2\pi}\dfrac{(-a\,\mathbf{a}_\rho+h\,\az)\,a\,d\phi}{(a^2+h^2)^{3/2}}$<br>
Karşılıklı elemanların $\mathbf{a}_\rho$ bileşenleri birbirini götürür (simetri); yalnız $\az$ kalır:<br>
$\v E=\dfrac{\rho_L\,a\,h}{4\pi\varepsilon_0(h^2+a^2)^{3/2}}\,2\pi\,\az=\dfrac{\rho_L\,a\,h}{2\varepsilon_0\,(h^2+a^2)^{3/2}}\,\az$ ✓<br>
(b) $\dfrac{d|E|}{dh}=0$ ⇒ $(h^2+a^2)^{3/2}-3h^2(h^2+a^2)^{1/2}=0$ ⇒ $a^2-2h^2=0$ ⇒ <b>$h=\pm\dfrac{a}{\sqrt2}$</b><br>
(c) $\rho_L=\dfrac{Q}{2\pi a}$ ⇒ $\v E=\dfrac{Q\,h}{4\pi\varepsilon_0(h^2+a^2)^{3/2}}\az$. $a\to0$: <b>$\v E=\dfrac{Q}{4\pi\varepsilon_0h^2}\,\az$</b> (nokta yük alanı)`);

Q4("Ex4.5", G_EX, "Kitap Örnek 4.5 · Slayt Örnek 4.4 (s.145–146)", 14, String.raw`$0\le x\le1,\ 0\le y\le1$ ve $z=0$ düzlemindeki sonlu levhanın yük yoğunluğu $\rho_S=xy\,(x^2+y^2+25)^{3/2}\ \text{nC/m}^2$'dir. Bulun: (a) levhadaki toplam yük, (b) $(0,0,5)$ noktasındaki $\v E$, (c) $(0,0,5)$ noktasındaki $-1\ \text{mC}$ yüke etkiyen kuvvet.`, String.raw`
(a) $Q=\displaystyle\int_0^1\!\!\int_0^1xy\,(x^2+y^2+25)^{3/2}dx\,dy$ nC. $x\,dx=\tfrac12d(x^2)$:<br>
$Q=\dfrac12\displaystyle\int_0^1y\left[\dfrac{2}{5}(x^2+y^2+25)^{5/2}\right]_0^1dy=\dfrac{1}{5}\displaystyle\int_0^1y\left[(y^2+26)^{5/2}-(y^2+25)^{5/2}\right]dy$<br>
$=\dfrac{1}{35}\left[(27)^{7/2}+(25)^{7/2}-2(26)^{7/2}\right]=\ $<b>33.15 nC</b><br>
(b) $\v R=(0,0,5)-(x,y,0)=(-x,-y,5)$; $|\v R|^3=(x^2+y^2+25)^{3/2}$ — $\rho_S$ ile sadeleşir:<br>
$\v E=\dfrac{10^{-9}}{4\pi\varepsilon_0}\displaystyle\iint xy\,(-x\,\ax-y\,\ay+5\,\az)\,dx\,dy=9\left[-\dfrac16\ax-\dfrac16\ay+\dfrac54\az\right]$<br>
<b>$\v E=(-1.5,\ -1.5,\ 11.25)$ V/m</b><br>
(c) $\v F=q\v E=(-1\ \text{mC})\,\v E=\ $<b>$(1.5,\ 1.5,\ -11.25)$ mN</b>`);

Q4("Ex4.6", G_EX, "Kitap Örnek 4.6 (s.129–130)", 14, String.raw`$x=2$ ve $y=-3$ düzlemleri sırasıyla $10\ \text{nC/m}^2$ ve $15\ \text{nC/m}^2$ yükler taşır. $x=0,\ z=2$ doğrusu $10\pi\ \text{nC/m}$ yük taşır. Bu üç dağılımın $(1,1,-1)$ noktasında oluşturduğu toplam $\v E$'yi bulun.`, String.raw`
<b>Levha 1</b> ($x=2$): nokta $x=1<2$ tarafında ⇒ $\mathbf{a}_n=-\ax$<br>
$\v E_1=\dfrac{\rho_{S1}}{2\varepsilon_0}(-\ax)=-10\cdot18\pi\,\ax=-180\pi\,\ax$<br>
<b>Levha 2</b> ($y=-3$): nokta $y=1>-3$ tarafında ⇒ $\mathbf{a}_n=+\ay$: $\v E_2=15\cdot18\pi\,\ay=270\pi\,\ay$<br>
<b>Hat</b> ($x=0,z=2$, $y$ eksenine paralel): hattan noktaya dik vektör $\v R_\perp=(1,1,-1)-(1,1,2)\to(1,\,-3)$ ($x$ ve $z$ bileşenleri):<br>
$\v R_\perp=\ax-3\az,\ \rho=\sqrt{10},\ \mathbf{a}_\rho=\dfrac{\ax-3\az}{\sqrt{10}}$<br>
$\v E_3=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho=\dfrac{10\pi\cdot18}{\sqrt{10}}\cdot\dfrac{\ax-3\az}{\sqrt{10}}=18\pi(\ax-3\az)$<br>
<b>Toplam:</b> $\v E=\v E_1+\v E_2+\v E_3=-162\pi\,\ax+270\pi\,\ay-54\pi\,\az$ V/m<br>
Not: $\mathbf{a}_n,\ \mathbf{a}_\rho,\ \mathbf{a}_R$ her zaman <i>yükten alan noktasına</i> doğrudur.`);

Q4("Ex4.7", G_EX, "Kitap Örnek 4.7 · Slayt Örnek 4.6 (s.131–132, 154)", 14, String.raw`$(4,0,0)$ noktasında $-5\pi\ \text{mC}$ noktasal yük, $y$ ekseni boyunca $3\pi\ \text{mC/m}$ hat yükü vardır. $(4,0,3)$ noktasında $\v D$'yi bulun.`, String.raw`
<b>Nokta yük:</b> $\v R=(4,0,3)-(4,0,0)=(0,0,3)$, $R=3$<br>
$\v D_Q=\dfrac{Q\,\v R}{4\pi R^3}=\dfrac{-5\pi\times10^{-3}\,(0,0,3)}{4\pi\cdot27}=-0.139\,\az$ mC/m²<br>
<b>Hat yükü</b> ($y$ ekseni): $\rho=\sqrt{4^2+3^2}=5$, $\mathbf{a}_\rho=\dfrac{4\ax+3\az}{5}$<br>
$\v D_L=\dfrac{\rho_L}{2\pi\rho}\mathbf{a}_\rho=\dfrac{3\pi}{2\pi(5)}\cdot\dfrac{4\ax+3\az}{5}=0.24\,\ax+0.18\,\az$ mC/m²<br>
<b>Toplam:</b> $\v D=\v D_Q+\v D_L=0.24\,\ax+0.041\,\az$ mC/m² $=240\,\ax+41.1\,\az$ μC/m²`);

Q4("Ex4.8", G_EX, "Kitap Örnek 4.8 · Slayt Örnek 4.7 (s.163–164)", 13, String.raw`$\v D=z\rho\cos^2\phi\ \az\ \ \text{C/m}^2$ verilmiştir. $(1,\pi/4,3)$ noktasındaki yük yoğunluğunu ve $\rho=1$ m, $-2\le z\le2$ m silindirinin içindeki toplam yükü iki yolla bulun.`, String.raw`
$\rho_v=\nabla\cdot\v D=\dfrac{\partial D_z}{\partial z}=\rho\cos^2\phi$ ⇒ $(1,\pi/4,3)$'te: $\rho_v=1\cdot\cos^2(\pi/4)=\ $<b>0.5 C/m³</b><br>
<b>1. yol (hacim integrali):</b> $Q=\displaystyle\int\rho_v\,dv=\int_{-2}^{2}\!dz\int_0^{2\pi}\!\cos^2\phi\,d\phi\int_0^1\rho^2d\rho=4\cdot\pi\cdot\dfrac13=\dfrac{4\pi}{3}$ C<br>
<b>2. yol (Gauss):</b> $Q=\Psi_{yan}+\Psi_{üst}+\Psi_{alt}$. $D_\rho=0$ ⇒ $\Psi_{yan}=0$.<br>
Üst ($z=2$, $d\v S=\rho\,d\rho\,d\phi\,\az$): $\Psi_t=\displaystyle\int\!\!\int2\rho\cos^2\phi\,\rho\,d\rho\,d\phi=2\cdot\dfrac13\cdot\pi=\dfrac{2\pi}{3}$<br>
Alt ($z=-2$, $d\v S=-\rho\,d\rho\,d\phi\,\az$): $\Psi_b=\dfrac{2\pi}{3}$ (iki işaret birlikte pozitif çıkar)<br>
$Q=0+\dfrac{2\pi}{3}+\dfrac{2\pi}{3}=\dfrac{4\pi}{3}$ C ✓ (iki yol aynı)`);

Q4("Ex4.9", G_EX, "Kitap Örnek 4.9 · Slayt Örnek 4.8 (s.165–166)", 14, String.raw`Küresel simetrik bir yük dağılımının yoğunluğu $\rho_v=\rho_0\,r/R\ (0\le r\le R)$, $r>R$ için $0$'dır. $\v E$'yi her yerde bulun.`, String.raw`
Küresel simetri ⇒ küre yüzeyi ile Gauss: $\varepsilon_0E_r\,4\pi r^2=Q_{enc}$<br>
<b>$r<R$:</b> $Q_{enc}=\displaystyle\int_0^r\rho_0\dfrac{r}{R}\,4\pi r^2dr=\dfrac{\pi\rho_0r^4}{R}$ ⇒ <b>$\v E=\dfrac{\rho_0\,r^2}{4\varepsilon_0R}\,\mathbf{a}_r$</b><br>
<b>$r>R$:</b> $Q_{enc}=\dfrac{\pi\rho_0R^4}{R}=\pi\rho_0R^3$ ⇒ <b>$\v E=\dfrac{\rho_0R^3}{4\varepsilon_0r^2}\,\mathbf{a}_r$</b><br>
$r=R$'de iki ifade aynı değeri verir ($\rho_0R/4\varepsilon_0$): alan sürekli.`);

Q4("Ex4.10", G_EX, "Kitap Örnek 4.10 · Slayt Örnek 4.10 (s.171)", 13, String.raw`$(2,-1,3)$ ve $(0,4,-2)$ noktalarında sırasıyla $-4\ \mu\text{C}$ ve $5\ \mu\text{C}$ noktasal yükler vardır. Sonsuzda potansiyel sıfır olduğuna göre $(1,0,1)$ noktasındaki potansiyeli bulun.`, String.raw`
$|\v r-\v r_1|=|(-1,1,-2)|=\sqrt6$ &nbsp;;&nbsp; $|\v r-\v r_2|=|(1,-4,3)|=\sqrt{26}$<br>
$V=\dfrac{1}{4\pi\varepsilon_0}\left[\dfrac{Q_1}{\sqrt6}+\dfrac{Q_2}{\sqrt{26}}\right]=9\times10^{3}\left[\dfrac{-4}{\sqrt6}+\dfrac{5}{\sqrt{26}}\right]=9\times10^3\,[-1.633+0.9806]$<br>
<b>$V=-5.872$ kV</b>`);

Q4("Ex4.11", G_EX, "Kitap Örnek 4.11 · Slayt Örnek 4.11 (s.173–175)", 14, String.raw`$(-3,4,0)$ noktasında $5\ \text{nC}$ noktasal yük, $y=1,\ z=1$ doğrusunda $2\ \text{nC/m}$ düzgün hat yükü vardır. (a) $V=0$ orijinde ise $A(5,0,1)$ noktasında $V$. (b) $V=100$ V, $B(1,2,1)$'de ise $C(-2,5,3)$'te $V$. (c) $V=-5$ V orijinde ise $V_{BC}$.`, String.raw`
$V=-\dfrac{\rho_L}{2\pi\varepsilon_0}\ln\rho+\dfrac{Q}{4\pi\varepsilon_0r}+C$; &nbsp; $\rho$: noktadan hatta (hat $x$'e paralel) $\sqrt{(y-1)^2+(z-1)^2}$; $r$: yüke uzaklık. $\dfrac{\rho_L}{2\pi\varepsilon_0}=36$, $\dfrac{Q}{4\pi\varepsilon_0}=45$.<br>
<b>(a)</b> $O$: $\rho_O=\sqrt2,\ r_O=5$; $A$: $\rho_A=1,\ r_A=9$<br>
$V_O-V_A=-36\ln\dfrac{\sqrt2}{1}+45\left(\dfrac15-\dfrac19\right)$ ⇒ $0-V_A=-36\ln\sqrt2+4$ ⇒ <b>$V_A=36\ln\sqrt2-4=8.477$ V</b><br>
<b>(b)</b> $B$: $\rho_B=1,\ r_B=\sqrt{21}$; $C$: $\rho_C=\sqrt{20},\ r_C=\sqrt{11}$<br>
$V_C-V_B=-36\ln\dfrac{\sqrt{20}}{1}+45\left(\dfrac{1}{\sqrt{11}}-\dfrac{1}{\sqrt{21}}\right)=-50.175$ ⇒ <b>$V_C=49.825$ V</b><br>
<b>(c)</b> Ortak referans varsa fark için referans gerekmez: <b>$V_{BC}=V_C-V_B=-50.175$ V</b>`);

Q4("Ex4.12", G_EX, "Kitap Örnek 4.12 (s.148–150)", 14, String.raw`$V=\dfrac{10}{r^2}\sin\theta\cos\phi$ potansiyeli verilmiştir. (a) $(2,\pi/2,0)$ noktasında $\v D$'yi bulun. (b) $10\ \mu\text{C}$ yükü $A(1,30^\circ,120^\circ)$'den $B(4,90^\circ,60^\circ)$'e götürmek için yapılan işi hesaplayın.`, String.raw`
(a) $\v E=-\nabla V=\dfrac{20}{r^3}\sin\theta\cos\phi\,\mathbf{a}_r-\dfrac{10}{r^3}\cos\theta\cos\phi\,\mathbf{a}_\theta+\dfrac{10}{r^3}\sin\phi\,\mathbf{a}_\phi$<br>
$(2,\pi/2,0)$: $\v E=\dfrac{20}{8}\mathbf{a}_r=2.5\,\mathbf{a}_r$ ⇒ $\v D=\varepsilon_0\v E=2.5\varepsilon_0\,\mathbf{a}_r=\ $<b>$22.1\ \mathbf{a}_r$ pC/m²</b><br>
(b) Hızlı yol: $W=Q(V_B-V_A)$<br>
$V_B=\dfrac{10}{16}\sin90^\circ\cos60^\circ=0.3125$ V; &nbsp; $V_A=\dfrac{10}{1}\sin30^\circ\cos120^\circ=-2.5$ V<br>
$W=10\times10^{-6}\,(0.3125+2.5)=\ $<b>28.125 μJ</b> &nbsp; (yoldan bağımsız; $E$'yi $A\to A'\to B'\to B$ boyunca integralleyerek de aynı sonuç)`);

Q4("Ex4.13", G_EX, "Kitap Örnek 4.13 (s.153)", 12, String.raw`$-5\,\az\ \text{nC·m}$ ve $9\,\az\ \text{nC·m}$ dipol momentli iki dipol sırasıyla $(0,0,-2)$ ve $(0,0,3)$ noktalarındadır. Orijindeki potansiyeli bulun.`, String.raw`
$V=\dfrac{1}{4\pi\varepsilon_0}\left[\dfrac{\v p_1\cdot\v r_1}{r_1^3}+\dfrac{\v p_2\cdot\v r_2}{r_2^3}\right]$, &nbsp; $\v r_k=\v r-\v r_k'$<br>
$\v r_1=(0,0,0)-(0,0,-2)=2\az$, $r_1=2$: $\v p_1\cdot\v r_1=-10$ &nbsp;;&nbsp; $\v r_2=-3\az$, $r_2=3$: $\v p_2\cdot\v r_2=-27$<br>
$V=9\left[\dfrac{-10}{2^3}+\dfrac{-27}{3^3}\right]=9\,(-1.25-1)=\ $<b>$-20.25$ V</b>`);

Q4("Ex4.14", G_EX, "Kitap Örnek 4.14 (s.156)", 13, String.raw`$-1\ \text{nC},\ 4\ \text{nC},\ 3\ \text{nC}$ noktasal yükleri sırasıyla $(0,0,0),\ (0,0,1),\ (1,0,0)$ noktalarındadır. Sistemin enerjisini bulun.`, String.raw`
$W=\dfrac{1}{4\pi\varepsilon_0}\left[\dfrac{Q_1Q_2}{R_{12}}+\dfrac{Q_1Q_3}{R_{13}}+\dfrac{Q_2Q_3}{R_{23}}\right]$, &nbsp; $R_{12}=1,\ R_{13}=1,\ R_{23}=\sqrt2$<br>
$=9\left[-4-3+\dfrac{12}{\sqrt2}\right]\ \text{nJ}=9\,(-7+8.485)=\ $<b>13.37 nJ</b><br>
(Yöntem 2: $W=\tfrac12\sum Q_kV_k$ aynı sonucu verir.)`);

Q4("Ex4.15", G_EX, "Kitap Örnek 4.15 (s.157)", 14, String.raw`Yarıçapı $R$ olan küre içinde düzgün $\rho_v=\rho_0$, dışında $0$ olsun. $V$'yi her yerde ve $r<R$ bölgesinde depolanan enerjiyi bulun ($V(\infty)=0$).`, String.raw`
Gauss: $r\ge R$: $\v E=\dfrac{\rho_0R^3}{3\varepsilon_0r^2}\mathbf{a}_r$; &nbsp; $r\le R$: $\v E=\dfrac{\rho_0\,r}{3\varepsilon_0}\mathbf{a}_r$<br>
$r\ge R$: $V=-\displaystyle\int_\infty^r E\,dr=\dfrac{\rho_0R^3}{3\varepsilon_0r}$ (sonsuzda $V=0$ ⇒ $C=0$)<br>
$r\le R$: $V=-\dfrac{\rho_0r^2}{6\varepsilon_0}+C_2$; $r=R$'de süreklilik: $\dfrac{\rho_0R^2}{3\varepsilon_0}=-\dfrac{\rho_0R^2}{6\varepsilon_0}+C_2$ ⇒ $C_2=\dfrac{\rho_0R^2}{2\varepsilon_0}$<br>
$V=\dfrac{\rho_0}{6\varepsilon_0}(3R^2-r^2)$ &nbsp; ($r\le R$)<br>
Enerji: $W=\dfrac12\varepsilon_0\displaystyle\int E^2dv=\dfrac{\varepsilon_0}{2}\dfrac{\rho_0^2}{9\varepsilon_0^2}\,4\pi\int_0^Rr^4dr=\dfrac{2\pi\rho_0^2}{9\varepsilon_0}\cdot\dfrac{R^5}{5}=\ $<b>$\dfrac{2\pi\rho_0^2R^5}{45\,\varepsilon_0}$ J</b>`);

/* ---- Practice Exercise ---- */
Q4("PE4.1", G_PE, "Kitap Practice Exercise 4.1 · Slayt Örnek 4.2 (s.133)", 13, String.raw`$5\ \text{nC}$ ve $-2\ \text{nC}$ noktasal yükleri sırasıyla $(2,0,4)$ ve $(-3,0,5)$ noktalarındadır. (a) $(1,-3,7)$'deki $1\ \text{nC}$ yüke etkiyen kuvveti, (b) bu noktadaki $\v E$'yi bulun.`, String.raw`
$\v r-\v r_1=(-1,-3,3),\ |.|=\sqrt{19}$ &nbsp;;&nbsp; $\v r-\v r_2=(4,-3,2),\ |.|=\sqrt{29}$<br>
$\v E=9\left[\dfrac{5(-1,-3,3)}{19\sqrt{19}}-\dfrac{2(4,-3,2)}{29\sqrt{29}}\right]$ V/m &nbsp; ($9\times10^9\cdot10^{-9}=9$)<br>
(b) <b>$\v E=-1.004\,\ax-1.284\,\ay+1.4\,\az$ V/m</b><br>
(a) $\v F=Q\v E$, $Q=1$ nC: <b>$\v F=-1.004\,\ax-1.284\,\ay+1.4\,\az$ nN</b>`);

Q4("PE4.2", G_PE, "Kitap Practice Exercise 4.2", 14, String.raw`Kütleleri $m$ olan üç özdeş küçük küre, $\ell$ uzunluğunda iplikle ortak bir noktadan asılmıştır. $Q$ yükü üçüne eşit bölünür ve küreler kenarı $d$ olan yatay bir eşkenar üçgenin köşelerinde dengelenir. $Q^2=12\pi\varepsilon_0\,mg\,d^3\left[\ell^2-\dfrac{d^2}{3}\right]^{-1/2}$ olduğunu gösterin.`, String.raw`
Her küredeki yük $q=Q/3$. Çevrel çember yarıçapı $r_c=d/\sqrt3$, ipliğin düşey yüksekliği $h=\sqrt{\ell^2-d^2/3}$.<br>
Bir küreye diğer ikisinden gelen itme kuvvetleri üçgenin merkezinden dışarı doğrudur; bileşkesi:<br>
$F=2\cdot\dfrac{q^2}{4\pi\varepsilon_0d^2}\cos30^\circ=\dfrac{\sqrt3\,q^2}{4\pi\varepsilon_0d^2}$<br>
Denge: $\dfrac{F}{mg}=\tan\alpha=\dfrac{r_c}{h}$ ⇒ $\dfrac{\sqrt3\,Q^2}{36\pi\varepsilon_0d^2}=mg\,\dfrac{d}{\sqrt3\,\sqrt{\ell^2-d^2/3}}$<br>
$Q^2=\dfrac{36\pi\varepsilon_0\,mg\,d^3}{3\sqrt{\ell^2-d^2/3}}=\ $<b>$12\pi\varepsilon_0\,mg\,d^3\left[\ell^2-\dfrac{d^2}{3}\right]^{-1/2}$</b> ✓`);

Q4("PE4.4", G_PE, "Kitap Practice Exercise 4.4", 14, String.raw`Yarıçapı $a$ olan bir disk $z=0$ düzleminde, ekseni $z$ ekseni olmak üzere düzgün $\rho_S\ \text{C/m}^2$ ile yüklüdür. (a) $(0,0,h)$ noktasında $\v E=\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+a^2}}\right]\az$ olduğunu gösterin. (b) Buradan sonsuz levhanın alanını türetin. (c) $a\ll h$ için alanın nokta yüke benzediğini gösterin.`, String.raw`
(a) Halka elemanı: $dQ=\rho_S\,\rho\,d\rho\,d\phi$, $\v R=-\rho\,\mathbf{a}_\rho+h\,\az$. $\mathbf{a}_\rho$ bileşenleri $\phi$ üzerinden sıfırlanır:<br>
$E_z=\dfrac{\rho_Sh}{4\pi\varepsilon_0}\displaystyle\int_0^{2\pi}\!\!d\phi\int_0^a\dfrac{\rho\,d\rho}{(\rho^2+h^2)^{3/2}}=\dfrac{\rho_Sh}{2\varepsilon_0}\left[-\dfrac{1}{\sqrt{\rho^2+h^2}}\right]_0^a=\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+a^2}}\right]$ ✓<br>
(b) $a\to\infty$: $\dfrac{h}{\sqrt{h^2+a^2}}\to0$ ⇒ <b>$\v E=\dfrac{\rho_S}{2\varepsilon_0}\,\az$</b><br>
(c) $a\ll h$: $\dfrac{h}{\sqrt{h^2+a^2}}\approx1-\dfrac{a^2}{2h^2}$ ⇒ $E\approx\dfrac{\rho_S}{2\varepsilon_0}\dfrac{a^2}{2h^2}=\dfrac{\rho_S\pi a^2}{4\pi\varepsilon_0h^2}=\dfrac{Q}{4\pi\varepsilon_0h^2}$ ✓`);

Q4("PE4.5", G_PE, "Kitap Practice Exercise 4.5", 14, String.raw`$-2\le x\le2,\ -2\le y\le2,\ z=0$ karesel levha $12|y|\ \text{mC/m}^2$ yük taşır. Levhadaki toplam yükü ve $(0,0,10)$ noktasındaki $\v E$'yi bulun.`, String.raw`
$Q=\displaystyle\int_{-2}^{2}\!\!\int_{-2}^{2}12|y|\,dx\,dy=12\cdot4\cdot2\int_0^2y\,dy=12\cdot4\cdot4=\ $<b>192 mC</b><br>
$\v R=(-x,-y,10)$; $x$ ve $y$ bileşenleri simetriden sıfırlanır:<br>
$E_z=\dfrac{10\cdot12\times10^{-3}}{4\pi\varepsilon_0}\displaystyle\iint\dfrac{|y|\,dx\,dy}{(x^2+y^2+100)^{3/2}}=9\times10^9\cdot0.12\times\iint\dfrac{|y|}{(x^2+y^2+100)^{3/2}}dx\,dy$<br>
Sayısal integral ($\approx0.0152$): <b>$\v E\approx16.5\ \az$ MV/m</b> (kitap cevabı: $16.6\,\az$ MV/m)`);

Q4("PE4.6", G_PE, "Kitap Practice Exercise 4.6", 14, String.raw`Örnek 4.6'da $x=0,\ z=2$ doğrusu $(0,2,-2)$ noktası etrafında $90^\circ$ döndürülerek $x=0,\ y=2$ doğrusu olursa $(1,1,-1)$ noktasındaki $\v E$'yi bulun. (Levhalar ve yük değerleri Örnek 4.6'daki gibi.)`, String.raw`
Yeni hat $z$ eksenine paraleldir ($x=0,\ y=2$). Noktadan hatta dik vektör ($x$ ve $y$ bileşenleri): $(1,1)-(0,2)=(1,-1)$, $\rho=\sqrt2$, $\mathbf{a}_\rho=\dfrac{\ax-\ay}{\sqrt2}$<br>
$\v E_3=\dfrac{10\pi\cdot18}{\sqrt2}\cdot\dfrac{\ax-\ay}{\sqrt2}=90\pi(\ax-\ay)=282.7\,\ax-282.7\,\ay$<br>
Levhalar değişmez: $\v E_1+\v E_2=-180\pi\,\ax+270\pi\,\ay=-565.5\,\ax+848.2\,\ay$<br>
<b>$\v E=-282.8\,\ax+565.5\,\ay$ V/m</b>`);

Q4("PE4.7", G_PE, "Kitap Practice Exercise 4.7 (≡ Vize 2020-21 Çözümlü Soru 3)", 13, String.raw`Orijinde $30\ \text{nC}$ noktasal yük vardır; $y=3$ düzlemi $10\ \text{nC/m}^2$ yük taşır. $(0,4,3)$ noktasında $\v D$'yi bulun.`, String.raw`
<b>Nokta yük:</b> $\v R=(0,4,3)$, $R=5$: $\v D_Q=\dfrac{Q}{4\pi R^2}\dfrac{\v R}{R}=\dfrac{30\times10^{-9}}{100\pi}(0.8\,\ay+0.6\,\az)=0.0764\,\ay+0.0573\,\az$ nC/m²<br>
<b>Düzlem:</b> nokta $y=4>3$ tarafında ⇒ $\mathbf{a}_n=\ay$: $\v D_S=\dfrac{\rho_S}{2}\ay=5\,\ay$ nC/m²<br>
<b>$\v D=5.076\,\ay+0.0573\,\az$ nC/m²</b>`);

Q4("PE4.8", G_PE, "Kitap Practice Exercise 4.8", 13, String.raw`$\v D=(2y^2+z)\ax+4xy\,\ay+x\,\az\ \ \text{C/m}^2$ ise bulun: (a) $(-1,0,3)$'te hacimsel yük yoğunluğu, (b) $0\le x,y,z\le1$ küpünden geçen akı, (c) küpün içindeki toplam yük.`, String.raw`
(a) $\rho_v=\nabla\cdot\v D=\dfrac{\partial(2y^2+z)}{\partial x}+\dfrac{\partial(4xy)}{\partial y}+\dfrac{\partial x}{\partial z}=4x$ ⇒ $(-1,0,3)$'te <b>$\rho_v=-4$ C/m³</b><br>
(c) $Q=\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^14x\,dx\,dy\,dz=\ $<b>2 C</b><br>
(b) Gauss: $\Psi=Q_{enc}=\ $<b>2 C</b>`);

Q4("PE4.9", G_PE, "Kitap Practice Exercise 4.9 (≡ Vize 2020-21 Çözümlü Soru 4)", 14, String.raw`Serbest uzayda $\rho_v=2r\ \text{nC/m}^3\ (0\le r\le10\ \text{m})$, başka yerde sıfırdır. $r=2$ m ve $r=12$ m için $\v E$'yi bulun.`, String.raw`
$Q_{enc}(r)=\displaystyle\int_0^r2r\cdot4\pi r^2dr=2\pi r^4$ nC (Gauss, $r\le10$)<br>
<b>$r=2$:</b> $Q_{enc}=32\pi$ nC ⇒ $E_r=\dfrac{9\times10^9\cdot32\pi\times10^{-9}}{4}=\ $<b>226.2 V/m</b><br>
<b>$r=12$:</b> $Q_{enc}=2\pi\cdot10^4$ nC ⇒ $E_r=\dfrac{9\times10^9\cdot2\pi\times10^{-5}}{144}=\ $<b>3.927 kV/m</b>`);

Q4("PE4.10", G_PE, "Kitap Practice Exercise 4.10 · Slayt Çalışma Sorusu (s.172)", 13, String.raw`Örnek 4.10'daki yüklere ek olarak orijinde $3\ \mu\text{C}$ nokta yük varsa $(-1,5,2)$ noktasındaki potansiyeli bulun ($V(\infty)=0$).`, String.raw`
Üç yük: $-4\ \mu$C $(2,-1,3)$, $5\ \mu$C $(0,4,-2)$, $3\ \mu$C $(0,0,0)$; nokta $(-1,5,2)$:<br>
$|\v r-\v r_1|=|(-3,6,-1)|=\sqrt{46}$, &nbsp; $|\v r-\v r_2|=|(-1,1,4)|=\sqrt{18}$, &nbsp; $|\v r-\v r_3|=\sqrt{30}$<br>
$V=9\times10^{3}\left[\dfrac{-4}{\sqrt{46}}+\dfrac{5}{\sqrt{18}}+\dfrac{3}{\sqrt{30}}\right]=9\times10^3\,[-0.590+1.1785+0.5477]=\ $<b>10.23 kV</b>`);

Q4("PE4.11", G_PE, "Kitap Practice Exercise 4.11 (≡ Vize 2020-21 Çözümlü Soru 5) · Slayt Ödev (s.175)", 14, String.raw`Orijinde $5\ \text{nC}$ yük vardır ve $(0,6,-8)$ noktasında $V=2$ V'tur. (a) $A(-3,2,6)$ ve (b) $B(1,5,7)$ noktalarındaki potansiyeli, (c) $V_{AB}$'yi bulun.`, String.raw`
Referans sonsuzda değil: $V=\dfrac{Q}{4\pi\varepsilon_0r}+C=\dfrac{45}{r}+C$ &nbsp; ($9\times10^9\cdot5\times10^{-9}=45$ V·m)<br>
$(0,6,-8)$: $r=10$ ⇒ $2=4.5+C$ ⇒ $C=-2.5$ V<br>
(a) $r_A=\sqrt{9+4+36}=7$: $V_A=\dfrac{45}{7}-2.5=\ $<b>3.929 V</b><br>
(b) $r_B=\sqrt{1+25+49}=\sqrt{75}=8.660$: $V_B=\dfrac{45}{8.660}-2.5=\ $<b>2.696 V</b><br>
(c) $V_{AB}=V_A-V_B=\ $<b>1.233 V</b> &nbsp; (kitap ve slayt cevabı; $V_{AB}$'yi $V_B-V_A$ diye tanımlarsanız işaret ters çıkar). $C$ iki potansiyelin farkında sadeleşir.`);

Q4("PE4.12", G_PE, "Kitap Practice Exercise 4.12", 13, String.raw`$\v E=(3x^2+y)\ax+x\,\ay\ \text{kV/m}$ olsun. $-2\ \mu\text{C}$ yükü $(0,5,0)$'dan $(2,-1,0)$'a götürmek için yapılan işi (a) $(0,5,0)\to(2,5,0)\to(2,-1,0)$, (b) $y=5-3x$ doğrusu boyunca bulun.`, String.raw`
$W=-Q\displaystyle\int\v E\cdot d\v l$; korunumlu alan ⇒ yoldan bağımsız.<br>
(a) $y=5$ boyunca ($dl=dx$): $\displaystyle\int_0^2(3x^2+5)\,dx=8+10=18$ &nbsp;;&nbsp; $x=2$ boyunca ($dl=dy$): $\displaystyle\int_5^{-1}x\,dy=2\cdot(-6)=-12$<br>
$\displaystyle\int\v E\cdot d\v l=18-12=6$ kV ⇒ $W=-(-2\times10^{-6})(6\times10^3)=\ $<b>12 mJ</b><br>
(b) $y=5-3x$: $dy=-3dx$: $\displaystyle\int_0^2[(3x^2+5-3x)+x(-3)]dx=\int_0^2(3x^2-6x+5)\,dx=8-12+10=6$ ⇒ aynı sonuç ✓<br>
İki yolda da $W=12$ mJ: iş yoldan bağımsızdır.`);

Q4("PE4.13", G_PE, "Kitap Practice Exercise 4.13", 13, String.raw`$100\,\az\ \text{pC·m}$ dipol momentli bir dipol orijindedir. (a) $(0,0,10)$ ve (b) $(1,\pi/3,\pi/2)$ noktalarında $V$ ve $\v E$'yi bulun (küresel).`, String.raw`
$V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$, &nbsp; $\v E=\dfrac{p}{4\pi\varepsilon_0r^3}(2\cos\theta\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\theta)$, &nbsp; $\dfrac{p}{4\pi\varepsilon_0}=9\times10^9\cdot10^{-10}=0.9$<br>
(a) $r=10,\ \theta=0$: $V=\dfrac{0.9}{100}=\ $<b>9 mV</b>, &nbsp; $\v E=\dfrac{0.9\cdot2}{1000}\mathbf{a}_r=\ $<b>1.8 $\mathbf{a}_r$ mV/m</b><br>
(b) $r=1,\ \theta=60^\circ$: $V=0.9\cos60^\circ=\ $<b>0.45 V</b>, &nbsp; $\v E=0.9(2\cdot0.5\,\mathbf{a}_r+0.866\,\mathbf{a}_\theta)=\ $<b>$0.9\,\mathbf{a}_r+0.7794\,\mathbf{a}_\theta$ V/m</b>`);

Q4("PE4.14", G_PE, "Kitap Practice Exercise 4.14", 13, String.raw`$Q_1=1\ \text{nC},\ Q_2=-2\ \text{nC},\ Q_3=3\ \text{nC},\ Q_4=-4\ \text{nC}$ yükleri sırasıyla $(0,0,0),\ (1,0,0),\ (0,0,-1),\ (0,0,1)$ noktalarına teker teker ve bu sırayla yerleştiriliyor. Her yük yerleştirildikten sonra sistemin enerjisini bulun.`, String.raw`
$W_1=0$<br>
$W_2=Q_2V_{21}=9\cdot(1)(-2)/1=-18$ nJ ⇒ toplam <b>$-18$ nJ</b><br>
$W_3=Q_3\,(V_{31}+V_{32})=3\cdot9\left[\dfrac{1}{1}+\dfrac{-2}{\sqrt2}\right]=-11.18$ nJ ⇒ toplam <b>$-29.18$ nJ</b><br>
$W_4=Q_4\,(V_{41}+V_{42}+V_{43})=-4\cdot9\left[\dfrac11+\dfrac{-2}{\sqrt2}+\dfrac{3}{2}\right]=-39.09$ nJ ⇒ toplam <b>$-68.27$ nJ</b><br>
Cevap: $0,\ -18,\ -29.18,\ -68.27$ nJ`);

Q4("PE4.15", G_PE, "Kitap Practice Exercise 4.15", 13, String.raw`$V=x-y+xy+2z\ \text{V}$ ise $(1,2,3)$ noktasında $\v E$'yi ve merkezi orijinde, kenarı 2 m olan küpte depolanan elektrostatik enerjiyi bulun.`, String.raw`
$\v E=-\nabla V=-(1+y)\,\ax-(x-1)\,\ay-2\,\az$ ⇒ $(1,2,3)$'te: <b>$\v E=-3\,\ax-2\,\az$ V/m</b><br>
$|\v E|^2=(1+y)^2+(x-1)^2+4$; küp $-1\le x,y,z\le1$:<br>
$\displaystyle\int|\v E|^2dv=4\cdot\dfrac83+4\cdot\dfrac83+4\cdot8=\dfrac{64}{3}+32=53.33$ (V/m)²·m³<br>
$W=\dfrac{\varepsilon_0}{2}\cdot53.33=\ $<b>0.2358 nJ</b> ($\varepsilon_0=10^{-9}/36\pi$ ile)`);

/* ---- Review Questions ---- */
Q4("RQ4.1", G_RQ, "Kitap Review Question 4.1", 11, String.raw`$Q_1=1\ \text{nC}$ ve $Q_2=2\ \text{nC}$ noktasal yükleri belirli bir uzaklıktadır. Aşağıdakilerden hangileri <b>yanlıştır</b>?<br>(a) $Q_1$'e etkiyen kuvvet itmedir. (b) $Q_2$'ye etkiyen kuvvet büyüklükçe $Q_1$'dekiyle aynıdır. (c) Aralarındaki uzaklık azaldıkça $Q_1$'deki kuvvet doğrusal artar. (d) $Q_2$'ye etkiyen kuvvet iki yükü birleştiren doğru boyuncadır. (e) Orta noktaya konan $Q_3=-3$ nC yük net kuvvet görmez.`, String.raw`
(a) ✓ doğru (aynı işaret, itme) &nbsp; (b) ✓ doğru (3. Newton) &nbsp; (d) ✓ doğru<br>
(c) ✗ Kuvvet $1/R^2$ ile artar, doğrusal değil.<br>
(e) ✗ Orta noktada $Q_1$ ve $Q_2$ ikisi de $Q_3$'ü kendine çeker (zıt yönlere), ama büyüklükleri farklıdır ($Q_2=2Q_1$), bu yüzden birbirini götürmez; net kuvvet $Q_2$ tarafınadır.<br>
<b>Cevap: (c) ve (e)</b>`);

Q4("RQ4.2", G_RQ, "Kitap Review Question 4.2", 11, String.raw`$z=10$ m düzlemi $20\ \text{nC/m}^2$ yük taşır. Orijindeki elektrik alan şiddeti nedir?<br>(a) $-10\,\az$ V/m &nbsp; (b) $-18\pi\,\az$ V/m &nbsp; (c) $-72\pi\,\az$ V/m &nbsp; (d) $-360\pi\,\az$ V/m`, String.raw`
$E=\dfrac{\rho_S}{2\varepsilon_0}=20\times10^{-9}\cdot18\pi\times10^{9}=360\pi$ V/m. Orijin levhanın altında ($z=0<10$) ⇒ $\mathbf{a}_n=-\az$.<br>
<b>Cevap: (d) $-360\pi\,\az$ V/m</b>`);

Q4("RQ4.3", G_RQ, "Kitap Review Question 4.3", 11, String.raw`$30\ \text{nC},\ -20\ \text{nC},\ 10\ \text{nC}$ yükleri sırasıyla $(-1,0,2),\ (0,0,0),\ (1,5,-1)$ noktalarındadır. Orijinde merkezli, kenarı 6 m olan küpten çıkan toplam akı nedir?<br>(a) $-20$ nC (b) $10$ nC (c) $20$ nC (d) $30$ nC (e) $60$ nC`, String.raw`
Küp $-3\le x,y,z\le3$. İçeridekiler: $(-1,0,2)$ ✓, $(0,0,0)$ ✓; $(1,5,-1)$: $y=5>3$ ⇒ dışarıda.<br>
$\Psi=Q_{enc}=30-20=10$ nC &nbsp; ⇒ <b>(b) 10 nC</b>`);

Q4("RQ4.4", G_RQ, "Kitap Review Question 4.4", 11, String.raw`$r=b$ küresel yüzeyindeki elektrik akı yoğunluğu, orijindeki $Q$ nokta yükü için ile $r=a\ (a<b)$ yüzeyine düzgün dağılmış $Q$ yükü için aynıdır.<br>(a) Evet &nbsp; (b) Hayır &nbsp; (c) Zorunlu değil`, String.raw`
İki durumda da küresel simetri vardır ve $r=b$ yüzeyinin içindeki toplam yük $Q$'dur. Gauss: $D_r\,4\pi b^2=Q$ ⇒ $D=\dfrac{Q}{4\pi b^2}$ iki durumda da aynı.<br>
<b>Cevap: (a) Evet</b>`);

Q4("RQ4.5", G_RQ, "Kitap Review Question 4.5", 11, String.raw`$\v F=4\ax-3\ay+2\az$ N kuvvetinin, $1\ \text{nC}$ yüke $10\ax+2\ay-7\az$ m yer değiştirme yaptırmasıyla yapılan iş (kitaptaki işlem): (a) 103 nJ (b) 60 nJ (c) 64 nJ (d) 20 nJ`, String.raw`
$W=\v F\cdot\Delta\v l=4(10)+(-3)(2)+2(-7)=40-6-14=20$ ⇒ <b>(d) 20 nJ</b> (kitaptaki cevap anahtarı).`);

Q4("RQ4.6", G_RQ, "Kitap Review Question 4.6", 11, String.raw`Elektrostatik alanın korunumlu olduğunu söylerken şunu <b>kastetmeyiz</b>:<br>(a) Bir skaler potansiyelin gradyanıdır. (b) Dolaşımı sıfırdır. (c) Rotasyoneli sıfırdır. (d) Kapalı yolda yapılan iş sıfırdır. (e) Herhangi iki nokta arasındaki potansiyel farkı sıfırdır.`, String.raw`
(a)–(d) korunumlu alanın özellikleridir ($\v E=-\nabla V,\ \oint\v E\cdot d\v l=0,\ \nabla\times\v E=0$).<br>
(e) yanlış: iki nokta arasında potansiyel farkı genel olarak sıfır değildir; yalnızca yoldan bağımsızdır.<br>
<b>Cevap: (e)</b>`);

Q4("RQ4.7", G_RQ, "Kitap Review Question 4.7", 11, String.raw`Odanızda alan çizgileri yatay ve bir duvara dik olacak şekilde düzgün bir elektrik alan olsun. Alan çizgilerinin odaya çıktığı duvara doğru yürürken hangi noktalara doğru gidersiniz?<br>(a) daha yüksek potansiyelli noktalara (b) daha düşük potansiyelli noktalara (c) aynı potansiyelli noktalara`, String.raw`
Alan çizgileri o duvardan çıkıp odaya girer, yani $\v E$ duvardan uzağa doğrudur. Duvara doğru yürümek $\v E$'ye <i>zıt</i> yönde gitmektir. $V$ alan yönünde azalır, alana zıt yönde artar.<br>
<b>Cevap: (a) daha yüksek potansiyel</b>`);

Q4("RQ4.8", G_RQ, "Kitap Review Question 4.8", 11, String.raw`Yarıçapı $a$ olan kürede $Q$ yükü düzgün dağılmıştır. Sonsuzda potansiyel sıfır alınırsa $r=b<a$ noktasındaki potansiyel nedir?<br>(a) $-\displaystyle\int_\infty^b\dfrac{Qr}{4\pi\varepsilon_0a^3}dr$ &nbsp; (b) $-\displaystyle\int_\infty^b\dfrac{Q}{4\pi\varepsilon_0r^2}dr$ &nbsp; (c) $-\displaystyle\int_\infty^a\dfrac{Q}{4\pi\varepsilon_0r^2}dr-\int_a^b\dfrac{Qr}{4\pi\varepsilon_0a^3}dr$ &nbsp; (d) $-\displaystyle\int_\infty^a\dfrac{Q}{4\pi\varepsilon_0r^3}dr$`, String.raw`
Yol $\infty\to a$ (küre dışı, $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$) ve $a\to b$ (küre içi, $E=\dfrac{Qr}{4\pi\varepsilon_0a^3}$) olarak iki parçadır. İki parça toplanır.<br>
<b>Cevap: (c)</b>`);

Q4("RQ4.9", G_RQ, "Kitap Review Question 4.9", 12, String.raw`$V=3x^2y-yz$ potansiyel alanı için hangisi <b>doğru değildir</b>?<br>(a) $(1,0,-1)$'de $V$ ve $\v E$ sıfırdır. (b) $x^2y=1$, $xy$ düzleminde bir eşpotansiyel çizgisidir. (c) $V=-8$ eşpotansiyel yüzeyi $P(2,-1,4)$'ten geçer. (d) $P$'de $\v E=12\ax-8\ay-\az$ V/m. (e) $V=-8$ yüzeyine $P$'de birim normal $-0.83\ax+0.55\ay+0.07\az$.`, String.raw`
$\v E=-\nabla V=-6xy\,\ax-(3x^2-z)\,\ay+y\,\az$<br>
(a) $(1,0,-1)$: $V=0-0=0$ ✓ ama $\v E=(0,-(3+1),0)=(0,-4,0)\ne0$ ⇒ <b>yanlış</b><br>
(b) $z=0$: $V=3x^2y=3$ ⇒ $x^2y=1$ ✓ doğru<br>
(c) $P(2,-1,4)$: $V=3\cdot4\cdot(-1)-(-1)(4)=-12+4=-8$ ✓<br>
(d) $P$'de $\v E=(12,\,-(12-4),\,-1)=12\ax-8\ay-\az$ ✓<br>
(e) $\v E/|\v E|=(12,-8,-1)/14.46=(0.83,-0.55,-0.07)$; zıt işaretlisi de birim normaldir ✓<br>
<b>Cevap: (a)</b>`);

Q4("RQ4.10", G_RQ, "Kitap Review Question 4.10", 11, String.raw`$(-2,1,5)$ ve $(1,3,-1)$ noktalarındaki $1\ \mu\text{C}$ ve $4\ \mu\text{C}$ nokta yükler bir potansiyel alanı üretir. Depolanan enerji nedir?<br>(a) 2.57 mJ (b) 5.14 mJ (c) 10.28 mJ (d) Hiçbiri`, String.raw`
$R=|(3,2,-6)|=\sqrt{9+4+36}=7$ m<br>
$W=\dfrac{Q_1Q_2}{4\pi\varepsilon_0R}=\dfrac{9\times10^9\cdot(10^{-6})(4\times10^{-6})}{7}=5.14\times10^{-3}$ J ⇒ <b>(b) 5.14 mJ</b>`);
})();
