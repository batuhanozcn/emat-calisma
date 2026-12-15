/* BÖLÜM 2 · Ayrıntılı çözümler (bolum2.js'teki cevapların yerine geçer).
   Düzen: Formül → Noktayı çöz → Matrisi/formülü sayıyla doldur → Satır satır çarp → Sonuç → Kontrol.
   Dönüşüm satırları ("birim vektör nokta çarpımı") için Konu anlatımı > "Kısa yol" bölümüne bak. */
(function () {
const set = (id, ans) => { const q = EMAT.questions2.find(x => x.id === id); if (q) q.ans = ans; };

/* ---- sık kullanılan satırlar ---- */
const CYL = String.raw`<b>Kartezyen → silindirik:</b> $\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}=\begin{bmatrix}\cos\phi&\sin\phi&0\\-\sin\phi&\cos\phi&0\\0&0&1\end{bmatrix}\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}$<br>`;
const CYL2CAR = String.raw`<b>Silindirik → kartezyen:</b> $A_x=A_\rho\cos\phi-A_\phi\sin\phi,\quad A_y=A_\rho\sin\phi+A_\phi\cos\phi,\quad A_z=A_z$<br>`;
const SPH2CAR = String.raw`<b>Küresel → kartezyen:</b> $A_x=A_r\sin\theta\cos\phi+A_\theta\cos\theta\cos\phi-A_\phi\sin\phi$, &nbsp; $A_y=A_r\sin\theta\sin\phi+A_\theta\cos\theta\sin\phi+A_\phi\cos\phi$, &nbsp; $A_z=A_r\cos\theta-A_\theta\sin\theta$<br>`;
const TRICK = String.raw`$\ \ x=\rho\cos\phi,\ y=\rho\sin\phi,\ \rho=\sqrt{x^2+y^2},\ \cos\phi=\dfrac{x}{\rho},\ \sin\phi=\dfrac{y}{\rho}$`;

/* ================= KONU İÇİ ÖRNEKLER ================= */

set("Ex2.1", String.raw`
<b>Fikir:</b> noktayı çöz → $\cos\phi,\sin\phi,\sin\theta,\cos\theta$ sayılarını bul → matrisi sayıyla doldur → çarp.<hr>
<b>ADIM 1 · Noktayı çöz</b> $P(-2,6,3)$<br>
$\rho=\sqrt{x^2+y^2}=\sqrt{4+36}=6.325,\qquad r=\sqrt{x^2+y^2+z^2}=\sqrt{49}=7$<br>
$\cos\phi=\dfrac{x}{\rho}=\dfrac{-2}{6.325}=-0.3162,\qquad \sin\phi=\dfrac{y}{\rho}=\dfrac{6}{6.325}=0.9487\quad\Rightarrow\ \phi=108.43^\circ$ (2. bölge: $x<0,\ y>0$)<br>
$\sin\theta=\dfrac{\rho}{r}=\dfrac{6.325}{7}=0.9035,\qquad \cos\theta=\dfrac{z}{r}=\dfrac37=0.4286\quad\Rightarrow\ \theta=64.62^\circ$<br>
$P=P(6.32,\ 108.43^\circ,\ 3)=P(7,\ 64.62^\circ,\ 108.43^\circ)$<br>
<b>ADIM 2 · Kartezyen bileşenler:</b> $A_x=y=6,\quad A_y=x+z=-2+3=1,\quad A_z=0$<hr>
<b>ADIM 3 · SİLİNDİRİK</b> (matris, sayıyla):
$$\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}=\begin{bmatrix}\cos\phi&\sin\phi&0\\-\sin\phi&\cos\phi&0\\0&0&1\end{bmatrix}\begin{bmatrix}6\\1\\0\end{bmatrix}=\begin{bmatrix}-0.3162&0.9487&0\\-0.9487&-0.3162&0\\0&0&1\end{bmatrix}\begin{bmatrix}6\\1\\0\end{bmatrix}$$
$A_\rho=(-0.3162)(6)+(0.9487)(1)+0=-1.897+0.949=\mathbf{-0.949}$<br>
$A_\phi=(-0.9487)(6)+(-0.3162)(1)+0=-5.692-0.316=\mathbf{-6.008}$<br>
$A_z=0+0+(1)(0)=\mathbf{0}$<br>
$\Rightarrow\ \v A=-0.949\,\mathbf{a}_\rho-6.008\,\mathbf{a}_\phi$<hr>
<b>ADIM 4 · KÜRESEL</b> (matris, sayıyla):
$$\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}=\begin{bmatrix}\sin\theta\cos\phi&\sin\theta\sin\phi&\cos\theta\\\cos\theta\cos\phi&\cos\theta\sin\phi&-\sin\theta\\-\sin\phi&\cos\phi&0\end{bmatrix}\begin{bmatrix}6\\1\\0\end{bmatrix}=\begin{bmatrix}-0.2857&0.8571&0.4286\\-0.1355&0.4066&-0.9035\\-0.9487&-0.3162&0\end{bmatrix}\begin{bmatrix}6\\1\\0\end{bmatrix}$$
$A_r=(-0.2857)(6)+(0.8571)(1)+0=-1.714+0.857=\mathbf{-0.857}$<br>
$A_\theta=(-0.1355)(6)+(0.4066)(1)+0=-0.813+0.407=\mathbf{-0.407}$<br>
$A_\phi=(-0.9487)(6)+(-0.3162)(1)+0=\mathbf{-6.008}\quad$ ($A_\phi$ silindirikle aynıdır)<br>
$\Rightarrow\ \v A=-0.857\,\mathbf{a}_r-0.407\,\mathbf{a}_\theta-6.008\,\mathbf{a}_\phi$<hr>
<b>Kontrol:</b> $|\v A|=\sqrt{6^2+1^2}=6.083$ &nbsp;|&nbsp; $\sqrt{0.949^2+6.008^2}=6.083$ &nbsp;|&nbsp; $\sqrt{0.857^2+0.407^2+6.008^2}=6.083$ ✓`);

set("Ex2.3", String.raw`
<b>Not:</b> aynı noktadaki iki vektör <u>aynı tabanda</u> ise (burada $\mathbf{a}_\rho,\mathbf{a}_\phi,\az$) nokta ve çapraz çarpım bileşen bileşen yapılır.<hr>
<b>(a) $|\v E\times\v F|$</b><br>
$\v E=(-5,\ 10,\ 3),\qquad \v F=(1,\ 2,\ -6)$<br>
$\v E\times\v F=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\-5&10&3\\1&2&-6\end{vmatrix}$<br>
$\mathbf{a}_\rho:\ (10)(-6)-(3)(2)=-60-6=-66$<br>
$\mathbf{a}_\phi:\ (3)(1)-(-5)(-6)=3-30=-27$<br>
$\az:\ (-5)(2)-(10)(1)=-10-10=-20$<br>
$|\v E\times\v F|=\sqrt{66^2+27^2+20^2}=\sqrt{4356+729+400}=\sqrt{5485}=\mathbf{74.06}$<hr>
<b>(b) $P(5,\pi/2,3)$'te $\v E$'nin $x=2,\ z=3$ doğrusuna paralel bileşeni</b><br>
Önce doğrunun yönü: $x$ ve $z$ sabit, sadece $y$ değişiyor ⇒ doğru $\ay$ yönünde.<br>
$\phi=\pi/2$ ⇒ $\cos\phi=0,\ \sin\phi=1$ ⇒ $\ay=\sin\phi\,\mathbf{a}_\rho+\cos\phi\,\mathbf{a}_\phi=\mathbf{a}_\rho$<br>
$\v E\cdot\ay=\v E\cdot\mathbf{a}_\rho=E_\rho=-5$<br>
Vektör bileşen: $(\v E\cdot\ay)\,\ay=\mathbf{-5\,\ay}\ (=-5\,\mathbf{a}_\rho)$<hr>
<b>(c) $\v E$'nin $z=3$ yüzeyi ile açısı</b><br>
$z=3$ düzleminin normali $\az$. Önce $\v E$ ile normal arasındaki açı:<br>
$|\v E|=\sqrt{25+100+9}=\sqrt{134}=11.576,\qquad \v E\cdot\az=3$<br>
$\cos\alpha=\dfrac{\v E\cdot\az}{|\v E|}=\dfrac{3}{11.576}=0.2592\ \Rightarrow\ \alpha=74.98^\circ$<br>
Yüzeyle (düzlemle) açı normalden $90^\circ$ eksiktir: $\ 90^\circ-74.98^\circ=\mathbf{15.02^\circ}$`);

set("Ex2.4", String.raw`
<b>Nokta:</b> $P(r,\theta,\phi)=P(10,150^\circ,330^\circ)$ (zaten küresel, dönüşüme gerek yok).<hr>
<b>(a) $\v D$ değeri</b><br>
$\sin330^\circ=-0.5,\quad \cos330^\circ=0.8660,\quad \sin150^\circ=0.5$<br>
$D_r=r\sin\phi=10(-0.5)=-5$<br>
$D_\theta=-\dfrac1r\sin\theta\cos\phi=-\dfrac{1}{10}(0.5)(0.8660)=-0.0433$<br>
$D_\phi=r^2=100$<br>
$\Rightarrow\ \v D=-5\,\mathbf{a}_r-0.0433\,\mathbf{a}_\theta+100\,\mathbf{a}_\phi$<hr>
<b>(b) $r=10$ küresine teğet bileşen</b><br>
Yüzeyin normali $\mathbf{a}_r$. Her vektör = normal + teğet:<br>
$\v D_n=D_r\,\mathbf{a}_r=-5\,\mathbf{a}_r$<br>
$\v D_t=\v D-\v D_n=\mathbf{-0.0433\,\mathbf{a}_\theta+100\,\mathbf{a}_\phi}$<hr>
<b>(c) $\v D$'ye dik ve $\theta=150^\circ$ konisine teğet birim vektör</b><br>
Koninin normali $\mathbf{a}_\theta$. Konisine teğet olan vektör $\mathbf{a}_\theta$'ya diktir. Hem $\v D$'ye hem $\mathbf{a}_\theta$'ya dik olan ⇒ çapraz çarpım:<br>
$\v D\times\mathbf{a}_\theta=\begin{vmatrix}\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\-5&-0.0433&100\\0&1&0\end{vmatrix}$<br>
$\mathbf{a}_r:\ (-0.0433)(0)-(100)(1)=-100$<br>
$\mathbf{a}_\theta:\ (100)(0)-(-5)(0)=0$<br>
$\mathbf{a}_\phi:\ (-5)(1)-(-0.0433)(0)=-5$<br>
$|\cdot|=\sqrt{100^2+5^2}=100.125$<br>
$\mathbf{a}=\dfrac{-100\,\mathbf{a}_r-5\,\mathbf{a}_\phi}{100.125}=\mathbf{-0.9988\,\mathbf{a}_r-0.0499\,\mathbf{a}_\phi}$ &nbsp; (işaret ters de olur: $\pm$)`);

/* ================= PRACTICE EXERCISE ================= */

set("PE2.1", String.raw`
<b>Nokta formülleri:</b> $\rho=\sqrt{x^2+y^2},\ \ \phi=\tan^{-1}\dfrac yx\ (\text{çeyreğe bak}),\ \ r=\sqrt{x^2+y^2+z^2},\ \ \theta=\cos^{-1}\dfrac zr$<hr>
<b>(a) Noktalar</b><br>
<b>$P(1,3,5)$:</b> $\rho=\sqrt{1+9}=3.162,\ \phi=\tan^{-1}3=71.57^\circ$ (1. bölge), $\ r=\sqrt{35}=5.916,\ \theta=\cos^{-1}\dfrac{5}{5.916}=32.31^\circ$<br>
$\Rightarrow P(3.162,\,71.57^\circ,\,5)=P(5.916,\,32.31^\circ,\,71.57^\circ)$<br>
<b>$T(0,-4,3)$:</b> $\rho=4$; $x=0,\ y<0$ ⇒ $\phi=270^\circ$; $\ r=\sqrt{16+9}=5,\ \theta=\cos^{-1}\dfrac35=53.13^\circ$<br>
$\Rightarrow T(4,\,270^\circ,\,3)=T(5,\,53.13^\circ,\,270^\circ)$<br>
<b>$S(-3,-4,-10)$:</b> $\rho=5$; $x<0,\ y<0$ ⇒ 3. bölge ⇒ $\phi=180^\circ+\tan^{-1}\dfrac43=233.13^\circ$; $\ r=\sqrt{125}=11.18,\ \theta=\cos^{-1}\dfrac{-10}{11.18}=153.43^\circ$<br>
$\Rightarrow S(5,\,233.13^\circ,\,-10)=S(11.18,\,153.43^\circ,\,233.13^\circ)$<hr>
<b>(b) $\v Q$'yu dönüştür</b> &nbsp; $\v Q=\dfrac{\sqrt{x^2+y^2}}{\sqrt{x^2+y^2+z^2}}\,\ax-\dfrac{yz}{\sqrt{x^2+y^2+z^2}}\,\az$<br>
Önce $\v Q$'yu $\rho,\phi,z$ ve $r,\theta,\phi$ cinsinden yaz: $\sqrt{x^2+y^2}=\rho,\ y=\rho\sin\phi$<br>
$Q_x=\dfrac{\rho}{\sqrt{\rho^2+z^2}}=\sin\theta,\qquad Q_y=0,\qquad Q_z=-\dfrac{\rho z\sin\phi}{\sqrt{\rho^2+z^2}}=-r\sin\theta\cos\theta\sin\phi$<br>
<b>Silindirik</b> (kartezyen → silindirik satırları, $Q_y=0$):<br>
$Q_\rho=Q_x\cos\phi=\dfrac{\rho\cos\phi}{\sqrt{\rho^2+z^2}},\qquad Q_\phi=-Q_x\sin\phi=-\dfrac{\rho\sin\phi}{\sqrt{\rho^2+z^2}},\qquad Q_z=-\dfrac{\rho z\sin\phi}{\sqrt{\rho^2+z^2}}$<br>
$\v Q=\dfrac{\rho}{\sqrt{\rho^2+z^2}}\left(\cos\phi\,\mathbf{a}_\rho-\sin\phi\,\mathbf{a}_\phi-z\sin\phi\,\az\right)$<br>
<b>Küresel</b> (satırlar: $\mathbf{a}_r,\mathbf{a}_\theta,\mathbf{a}_\phi$ ile nokta çarpım):<br>
$Q_r=Q_x\sin\theta\cos\phi+Q_z\cos\theta=\sin\theta\,\bigl(\sin\theta\cos\phi-r\cos^2\theta\sin\phi\bigr)$<br>
$Q_\theta=Q_x\cos\theta\cos\phi-Q_z\sin\theta=\sin\theta\,\bigl(\cos\theta\cos\phi+r\sin\theta\cos\theta\sin\phi\bigr)$<br>
$Q_\phi=-Q_x\sin\phi=-\sin\theta\sin\phi$<hr>
<b>(c) $T(0,-4,3)$'te $\v Q$</b><br>
<b>Kartezyen:</b> $Q_x=\dfrac{\rho}{r}=\dfrac45=0.8,\quad Q_z=-\dfrac{yz}{r}=-\dfrac{(-4)(3)}{5}=2.4\ \Rightarrow\ \v Q=0.8\,\ax+2.4\,\az$<br>
<b>Silindirik</b> ($\phi=270^\circ$: $\cos\phi=0,\ \sin\phi=-1$): $Q_\rho=0.8(0)=0,\ \ Q_\phi=-0.8(-1)=0.8,\ \ Q_z=2.4$ ⇒ $\v Q=0.8\,\mathbf{a}_\phi+2.4\,\az$<br>
<b>Küresel</b> ($\sin\theta=0.8,\ \cos\theta=0.6$): $Q_r=0+2.4(0.6)=1.44,\ \ Q_\theta=0-2.4(0.8)=-1.92,\ \ Q_\phi=-0.8(-1)=0.8$<br>
$\v Q=1.44\,\mathbf{a}_r-1.92\,\mathbf{a}_\theta+0.8\,\mathbf{a}_\phi$<br>
<b>Kontrol:</b> üçünde de $|\v Q|=\sqrt{0.64+5.76}=\sqrt{6.4}=2.53$ ($\sqrt{1.44^2+1.92^2+0.8^2}=2.53$ ✓)`);

set("PE2.2", String.raw`
${SPH2CAR.replace(/Küresel → kartezyen/, "Küresel → kartezyen")}${CYL2CAR}
<b>Kısayollar:</b> $\rho\cos\phi=x,\ \rho\sin\phi=y,\ \cos\phi=\dfrac x\rho,\ \sin\phi=\dfrac y\rho$; küresel için $r\sin\theta=\rho,\ r\cos\theta=z,\ \sin\theta=\dfrac\rho r,\ \cos\theta=\dfrac zr$<hr>
<b>(a) $\v A=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho\cos\phi\,\mathbf{a}_\phi+\rho\cos\phi\sin\phi\,\az$</b> (silindirik → kartezyen)<br>
<b>1) Bileşenler:</b> $A_\rho=\rho z\sin\phi,\quad A_\phi=3\rho\cos\phi,\quad A_z=\rho\cos\phi\sin\phi$<br>
<b>2) Satırlar:</b><br>
$A_x=A_\rho\cos\phi-A_\phi\sin\phi=\rho z\sin\phi\cos\phi-3\rho\cos\phi\sin\phi=\rho\sin\phi\cos\phi\,(z-3)$<br>
$A_y=A_\rho\sin\phi+A_\phi\cos\phi=\rho z\sin^2\phi+3\rho\cos^2\phi$<br>
$A_z=\rho\sin\phi\cos\phi$<br>
<b>3) $x,y$'ye çevir:</b> $\rho\sin\phi\cos\phi=\dfrac{xy}{\rho},\ \ \rho\sin^2\phi=\dfrac{y^2}{\rho},\ \ \rho\cos^2\phi=\dfrac{x^2}{\rho}$<br>
$A_x=\dfrac{xy(z-3)}{\rho},\qquad A_y=\dfrac{zy^2+3x^2}{\rho},\qquad A_z=\dfrac{xy}{\rho}$<br>
$\Rightarrow\ \v A=\dfrac{1}{\sqrt{x^2+y^2}}\Bigl[xy(z-3)\,\ax+(zy^2+3x^2)\,\ay+xy\,\az\Bigr]$<hr>
<b>(b) $\v B=r^2\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\phi$</b> (küresel → kartezyen)<br>
<b>1) Bileşenler:</b> $B_r=r^2,\quad B_\theta=0,\quad B_\phi=\sin\theta$<br>
<b>2) Satırlar:</b><br>
$B_x=B_r\sin\theta\cos\phi-B_\phi\sin\phi=r^2\sin\theta\cos\phi-\sin\theta\sin\phi$<br>
$B_y=B_r\sin\theta\sin\phi+B_\phi\cos\phi=r^2\sin\theta\sin\phi+\sin\theta\cos\phi$<br>
$B_z=B_r\cos\theta=r^2\cos\theta$<br>
<b>3) $x,y,z$'ye çevir:</b> $r\sin\theta\cos\phi=x,\ r\sin\theta\sin\phi=y,\ r\cos\theta=z,\ \sin\theta\sin\phi=\dfrac{y}{r},\ \sin\theta\cos\phi=\dfrac xr$<br>
$B_x=r\,x-\dfrac yr,\qquad B_y=r\,y+\dfrac xr,\qquad B_z=r\,z\qquad (r=\sqrt{x^2+y^2+z^2})$<br>
$\Rightarrow\ \v B=\dfrac1r\Bigl[(xr^2-y)\,\ax+(yr^2+x)\,\ay+zr^2\,\az\Bigr]$`);

set("PE2.3", String.raw`
<b>ADIM 1 · Noktayı koy:</b> $(\rho,\phi,z)=(1,\ 60^\circ,\ 0)$ ⇒ $\cos\phi=0.5,\ \sin\phi=0.866$<br>
$H_\rho=\rho z\cos\phi=(1)(0)(0.5)=0$<br>
$H_\phi=e^{-2}\sin\dfrac{\phi}{2}=0.1353\cdot\sin30^\circ=0.1353\cdot0.5=0.06767$<br>
$H_z=\rho^2=1$<br>
$\Rightarrow\ \v H=0.06767\,\mathbf{a}_\phi+1\,\az$<hr>
<b>(a) $\v H\cdot\ax$</b> (nokta çarpım = bileşeni $\ax$ üzerine izdüşür)<br>
$\ax\cdot\mathbf{a}_\rho=\cos\phi,\ \ \ax\cdot\mathbf{a}_\phi=-\sin\phi,\ \ \ax\cdot\az=0$<br>
$\v H\cdot\ax=H_\rho\cos\phi-H_\phi\sin\phi=0-(0.06767)(0.866)=\mathbf{-0.0586}$<hr>
<b>(b) $\v H\times\mathbf{a}_\theta$</b><br>
Noktada $\rho=1,\ z=0$ ⇒ $\theta=90^\circ$ ($\cos\theta=0,\ \sin\theta=1$). $\mathbf{a}_\theta$'yı silindirik tabanda yaz: $\mathbf{a}_\theta=\cos\theta\,\mathbf{a}_\rho-\sin\theta\,\az=-\az$<br>
$\v H\times\mathbf{a}_\theta=(0.06767\,\mathbf{a}_\phi+\az)\times(-\az)=-0.06767\,(\mathbf{a}_\phi\times\az)-(\az\times\az)$<br>
$\mathbf{a}_\phi\times\az=\mathbf{a}_\rho,\quad \az\times\az=0\ \Rightarrow\ \v H\times\mathbf{a}_\theta=\mathbf{-0.06767\,\mathbf{a}_\rho}$<hr>
<b>(c) $\v H$'nin $\rho=1$ yüzeyine dik bileşeni</b><br>
Yüzeyin normali $\mathbf{a}_\rho$ ⇒ dik bileşen $H_\rho\,\mathbf{a}_\rho=0\cdot\mathbf{a}_\rho=\mathbf{0}$<hr>
<b>(d) $\v H$'nin $z=0$ düzlemine teğet skaler bileşeni</b><br>
Düzlemin normali $\az$; teğet bileşen $\mathbf{a}_\rho,\mathbf{a}_\phi$ yönündedir:<br>
$H_t=\sqrt{H_\rho^2+H_\phi^2}=\sqrt{0+0.06767^2}=\mathbf{0.06767}$`);

set("PE2.4", String.raw`
<b>Not:</b> $\v A$ ve $\v B$ aynı noktada ve aynı tabanda ($\mathbf{a}_r,\mathbf{a}_\theta,\mathbf{a}_\phi$) ⇒ bileşen bileşen işlem yapılır.<br>
$\v A=(3,\ 2,\ -6),\qquad \v B=(4,\ 0,\ 3)$<hr>
<b>(a) $\v A\cdot\v B$</b> $=A_rB_r+A_\theta B_\theta+A_\phi B_\phi=(3)(4)+(2)(0)+(-6)(3)=12+0-18=\mathbf{-6}$<hr>
<b>(b) $|\v A\times\v B|$</b><br>
$\v A\times\v B=\begin{vmatrix}\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\3&2&-6\\4&0&3\end{vmatrix}$<br>
$\mathbf{a}_r:\ (2)(3)-(-6)(0)=6$<br>
$\mathbf{a}_\theta:\ (-6)(4)-(3)(3)=-24-9=-33$<br>
$\mathbf{a}_\phi:\ (3)(0)-(2)(4)=-8$<br>
$|\v A\times\v B|=\sqrt{36+1089+64}=\sqrt{1189}=\mathbf{34.48}$<hr>
<b>(c) $\v A$'nın $\az$ boyunca vektör bileşeni, $(1,\pi/3,5\pi/4)$ noktasında</b><br>
$\az$'yı küresel tabanda yaz (satır): $\az=\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta$ ($\theta=60^\circ$: $\cos\theta=0.5,\ \sin\theta=0.866$)<br>
Skaler bileşen: $\v A\cdot\az=A_r\cos\theta-A_\theta\sin\theta=3(0.5)-2(0.866)=1.5-1.732=-0.232$<br>
Vektör bileşen: $(\v A\cdot\az)\,\az=-0.232\,(0.5\,\mathbf{a}_r-0.866\,\mathbf{a}_\theta)=\mathbf{-0.116\,\mathbf{a}_r+0.201\,\mathbf{a}_\theta}$`);

/* ================= SLAYT ALIŞTIRMALARI ================= */

set("S2-1", String.raw`
<b>Verilen (silindirik):</b> $A_\rho=\dfrac{k}{\rho^2},\quad A_\phi=0,\quad A_z=5\sin2\phi$<br>
<b>Satırlar:</b> $A_x=A_\rho\cos\phi-A_\phi\sin\phi,\quad A_y=A_\rho\sin\phi+A_\phi\cos\phi,\quad A_z=A_z$<hr>
<b>1) Sayıyı yerine koy:</b><br>
$A_x=\dfrac{k}{\rho^2}\cos\phi-0=\dfrac{k\cos\phi}{\rho^2}$<br>
$A_y=\dfrac{k}{\rho^2}\sin\phi+0=\dfrac{k\sin\phi}{\rho^2}$<br>
$A_z=5\sin2\phi=5\,(2\sin\phi\cos\phi)=10\sin\phi\cos\phi$<br>
<b>2) $x,y$'ye çevir:</b> $\ \rho=\sqrt{x^2+y^2},\ \ \cos\phi=\dfrac{x}{\rho},\ \ \sin\phi=\dfrac{y}{\rho}$<br>
$A_x=\dfrac{k}{\rho^2}\cdot\dfrac{x}{\rho}=\dfrac{kx}{\rho^3},\qquad A_y=\dfrac{ky}{\rho^3},\qquad A_z=10\cdot\dfrac{y}{\rho}\cdot\dfrac{x}{\rho}=\dfrac{10xy}{\rho^2}$<br>
$\Rightarrow\ \v A=\dfrac{kx}{(x^2+y^2)^{3/2}}\,\ax+\dfrac{ky}{(x^2+y^2)^{3/2}}\,\ay+\dfrac{10xy}{x^2+y^2}\,\az$`);

set("S2-4", String.raw`
<b>Kartezyen → silindirik satırlar:</b> $A_\rho=A_x\cos\phi+A_y\sin\phi,\quad A_\phi=-A_x\sin\phi+A_y\cos\phi,\quad A_z=A_z$<br>
<b>Kartezyen → küresel satırlar:</b> $A_r=A_x\sin\theta\cos\phi+A_y\sin\theta\sin\phi+A_z\cos\theta,\quad A_\theta=A_x\cos\theta\cos\phi+A_y\cos\theta\sin\phi-A_z\sin\theta,\quad A_\phi=-A_x\sin\phi+A_y\cos\phi$<br>
<b>Değişken değişimi:</b> silindirik $x=\rho\cos\phi,\ y=\rho\sin\phi$; küresel $x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$<hr>
<b>(a) $\v D=(x+z)\,\ay$</b> &nbsp; ($D_x=0,\ D_y=x+z,\ D_z=0$)<br>
<b>Silindirik:</b> $D_y=\rho\cos\phi+z$<br>
$D_\rho=D_y\sin\phi=(\rho\cos\phi+z)\sin\phi,\qquad D_\phi=D_y\cos\phi=(\rho\cos\phi+z)\cos\phi,\qquad D_z=0$<br>
$\v D=(\rho\cos\phi+z)\Bigl[\sin\phi\,\mathbf{a}_\rho+\cos\phi\,\mathbf{a}_\phi\Bigr]$<br>
<b>Küresel:</b> $D_y=r\sin\theta\cos\phi+r\cos\theta=r(\sin\theta\cos\phi+\cos\theta)$<br>
$D_r=D_y\sin\theta\sin\phi,\qquad D_\theta=D_y\cos\theta\sin\phi,\qquad D_\phi=D_y\cos\phi$<br>
$\v D=r(\sin\theta\cos\phi+\cos\theta)\Bigl[\sin\theta\sin\phi\,\mathbf{a}_r+\cos\theta\sin\phi\,\mathbf{a}_\theta+\cos\phi\,\mathbf{a}_\phi\Bigr]$<hr>
<b>(b) $\v E=(y^2-x^2)\,\ax+xyz\,\ay+(x^2-z^2)\,\az$</b><br>
<b>Silindirik:</b> $E_x=\rho^2\sin^2\phi-\rho^2\cos^2\phi=-\rho^2\cos2\phi,\quad E_y=\rho^2z\sin\phi\cos\phi,\quad E_z=\rho^2\cos^2\phi-z^2$<br>
$E_\rho=E_x\cos\phi+E_y\sin\phi=-\rho^2\cos2\phi\cos\phi+\rho^2z\cos\phi\sin^2\phi=\rho^2\cos\phi\,(z\sin^2\phi-\cos2\phi)$<br>
$E_\phi=-E_x\sin\phi+E_y\cos\phi=\rho^2\cos2\phi\sin\phi+\rho^2z\sin\phi\cos^2\phi=\rho^2\sin\phi\,(\cos2\phi+z\cos^2\phi)$<br>
$E_z=\rho^2\cos^2\phi-z^2$<br>
<b>Küresel:</b> önce kartezyen bileşenler<br>
$E_x=-r^2\sin^2\theta\cos2\phi,\qquad E_y=r^3\sin^2\theta\cos\theta\sin\phi\cos\phi,\qquad E_z=r^2(\sin^2\theta\cos^2\phi-\cos^2\theta)$<br>
sonra $E_r,E_\theta,E_\phi$ için yukarıdaki üç küresel satıra $E_x,E_y,E_z$ yazılır:<br>
$E_r=E_x\sin\theta\cos\phi+E_y\sin\theta\sin\phi+E_z\cos\theta$<br>
$E_\theta=E_x\cos\theta\cos\phi+E_y\cos\theta\sin\phi-E_z\sin\theta$<br>
$E_\phi=-E_x\sin\phi+E_y\cos\phi$`);

set("S2-5", String.raw`
<b>Plan:</b> (1) bileşenleri yaz → (2) dönüşüm satırına koy → (3) sadeleştir → (4) $x,y,z$ yaz.<hr>
<b>(a) Silindirik → kartezyen</b> &nbsp; $\v A=\rho(z^2+1)\,\mathbf{a}_\rho-\rho z\cos\phi\,\mathbf{a}_\phi$<br>
<b>Adım 1 · Bileşenler</b><br>
$A_\rho=\rho(z^2+1),\qquad A_\phi=-\rho z\cos\phi,\qquad A_z=0$<br>
<b>Adım 2 · Satırlara koy</b> ($A_x=A_\rho\cos\phi-A_\phi\sin\phi$, $\ A_y=A_\rho\sin\phi+A_\phi\cos\phi$)<br>
$A_x=\rho(z^2+1)\cos\phi-(-\rho z\cos\phi)\sin\phi=\rho(z^2+1)\cos\phi+\rho z\cos\phi\sin\phi$<br>
$A_y=\rho(z^2+1)\sin\phi+(-\rho z\cos\phi)\cos\phi=\rho(z^2+1)\sin\phi-\rho z\cos^2\phi$<br>
<b>Adım 3 · $x,y$ yaz</b> (kullanılan eşitlikler: $\rho\cos\phi=x,\ \ \rho\sin\phi=y,\ \ \sin\phi=\dfrac y\rho,\ \ \cos\phi=\dfrac x\rho$)<br>
$A_x$'in 1. terimi: $\ (z^2+1)\,\underbrace{\rho\cos\phi}_{x}=x(z^2+1)$<br>
$A_x$'in 2. terimi: $\ z\,\underbrace{\rho\cos\phi}_{x}\,\underbrace{\sin\phi}_{y/\rho}=\dfrac{xyz}{\rho}$<br>
$A_y$'nin 1. terimi: $\ (z^2+1)\,\underbrace{\rho\sin\phi}_{y}=y(z^2+1)$<br>
$A_y$'nin 2. terimi: $\ z\,\underbrace{\rho\cos\phi}_{x}\,\underbrace{\cos\phi}_{x/\rho}=\dfrac{x^2z}{\rho}$<br>
<b>Sonuç</b> ($\rho=\sqrt{x^2+y^2}$):<br>
$\v A=\left[x(z^2+1)+\dfrac{xyz}{\sqrt{x^2+y^2}}\right]\ax+\left[y(z^2+1)-\dfrac{x^2z}{\sqrt{x^2+y^2}}\right]\ay$<hr>
<b>(b) Küresel → kartezyen</b> &nbsp; $\v B=2r\sin\theta\cos\phi\,\mathbf{a}_r+r\cos\theta\cos\phi\,\mathbf{a}_\theta-r\sin\phi\,\mathbf{a}_\phi$<br>
<b>Adım 1 · Bileşenler</b><br>
$B_r=2r\sin\theta\cos\phi,\qquad B_\theta=r\cos\theta\cos\phi,\qquad B_\phi=-r\sin\phi$<br>
<b>Adım 2 · Satırlara koy</b><br>
$B_x=B_r\sin\theta\cos\phi+B_\theta\cos\theta\cos\phi-B_\phi\sin\phi$<br>
$\ \ \ =2r\sin^2\theta\cos^2\phi+r\cos^2\theta\cos^2\phi+r\sin^2\phi$<br>
$B_y=B_r\sin\theta\sin\phi+B_\theta\cos\theta\sin\phi+B_\phi\cos\phi$<br>
$\ \ \ =2r\sin^2\theta\sin\phi\cos\phi+r\cos^2\theta\sin\phi\cos\phi-r\sin\phi\cos\phi$<br>
$B_z=B_r\cos\theta-B_\theta\sin\theta$<br>
$\ \ \ =2r\sin\theta\cos\theta\cos\phi-r\sin\theta\cos\theta\cos\phi$<br>
<b>Adım 3 · Sadeleştir</b><br>
<u>$B_x$:</u> ilk iki terimde $r\cos^2\phi$ ortak:<br>
$B_x=r\cos^2\phi\,(2\sin^2\theta+\cos^2\theta)+r\sin^2\phi$<br>
$2\sin^2\theta+\cos^2\theta=\sin^2\theta+\underbrace{(\sin^2\theta+\cos^2\theta)}_{1}=1+\sin^2\theta$ olduğundan:<br>
$B_x=r\cos^2\phi\,(1+\sin^2\theta)+r\sin^2\phi=\underbrace{r\cos^2\phi+r\sin^2\phi}_{r}+r\sin^2\theta\cos^2\phi$<br>
$B_x=r+r\sin^2\theta\cos^2\phi$<br>
<u>$B_y$:</u> $r\sin\phi\cos\phi$ ortak:<br>
$B_y=r\sin\phi\cos\phi\,(2\sin^2\theta+\cos^2\theta-1)$<br>
$2\sin^2\theta+\cos^2\theta-1=\sin^2\theta+\underbrace{(\sin^2\theta+\cos^2\theta)}_{1}-1=\sin^2\theta$ olduğundan:<br>
$B_y=r\sin^2\theta\sin\phi\cos\phi$<br>
<u>$B_z$:</u> iki terim aynı, birini çıkarınca bir tane kalır:<br>
$B_z=r\sin\theta\cos\theta\cos\phi$<br>
<b>Adım 4 · $x,y,z$ yaz</b> (kullanılan eşitlikler: $r\sin\theta\cos\phi=x,\ \ r\sin\theta\sin\phi=y,\ \ r\cos\theta=z$)<br>
$B_x=r+r\sin^2\theta\cos^2\phi=r+\dfrac{(r\sin\theta\cos\phi)^2}{r}=r+\dfrac{x^2}{r}=\dfrac{r^2+x^2}{r}$<br>
$B_y=r\sin^2\theta\sin\phi\cos\phi=\dfrac{(r\sin\theta\cos\phi)(r\sin\theta\sin\phi)}{r}=\dfrac{xy}{r}$<br>
$B_z=r\sin\theta\cos\theta\cos\phi=\dfrac{(r\sin\theta\cos\phi)(r\cos\theta)}{r}=\dfrac{xz}{r}$<br>
<b>Sonuç</b> ($r=\sqrt{x^2+y^2+z^2}$):<br>
$\v B=\dfrac{r^2+x^2}{r}\,\ax+\dfrac{xy}{r}\,\ay+\dfrac{xz}{r}\,\az$`);

set("S2-6", String.raw`
${CYL2CAR}${SPH2CAR}<hr>
<b>(a) $\v C=z\sin\phi\,\mathbf{a}_\rho-\rho\cos\phi\,\mathbf{a}_\phi+2\rho z\,\az$</b> (silindirik → kartezyen)<br>
<b>1) Bileşenler:</b> $C_\rho=z\sin\phi,\quad C_\phi=-\rho\cos\phi,\quad C_z=2\rho z$<br>
<b>2) Satırlar:</b><br>
$C_x=C_\rho\cos\phi-C_\phi\sin\phi=z\sin\phi\cos\phi+\rho\cos\phi\sin\phi=(z+\rho)\sin\phi\cos\phi$<br>
$C_y=C_\rho\sin\phi+C_\phi\cos\phi=z\sin^2\phi-\rho\cos^2\phi$<br>
<b>3) $x,y$'ye çevir:</b> $\sin\phi\cos\phi=\dfrac{xy}{\rho^2},\ \ \sin^2\phi=\dfrac{y^2}{\rho^2},\ \ \cos^2\phi=\dfrac{x^2}{\rho^2}$<br>
$C_x=\dfrac{(z+\rho)\,xy}{x^2+y^2},\qquad C_y=\dfrac{zy^2}{x^2+y^2}-\dfrac{x^2}{\sqrt{x^2+y^2}},\qquad C_z=2z\sqrt{x^2+y^2}$<br>
<b>(b) $\v D=\dfrac{\sin\theta}{r^2}\,\mathbf{a}_r+\dfrac{\cos\theta}{r^2}\,\mathbf{a}_\theta$</b> (küresel → kartezyen)<br>
<b>1) Bileşenler:</b> $D_r=\dfrac{\sin\theta}{r^2},\quad D_\theta=\dfrac{\cos\theta}{r^2},\quad D_\phi=0$<br>
<b>2) Satırlar:</b><br>
$D_x=D_r\sin\theta\cos\phi+D_\theta\cos\theta\cos\phi=\dfrac{\cos\phi}{r^2}(\sin^2\theta+\cos^2\theta)=\dfrac{\cos\phi}{r^2}$<br>
$D_y=D_r\sin\theta\sin\phi+D_\theta\cos\theta\sin\phi=\dfrac{\sin\phi}{r^2}$<br>
$D_z=D_r\cos\theta-D_\theta\sin\theta=\dfrac{\sin\theta\cos\theta-\cos\theta\sin\theta}{r^2}=0$<br>
<b>3) $x,y$'ye çevir:</b> $\cos\phi=\dfrac{x}{\sqrt{x^2+y^2}},\ \ \sin\phi=\dfrac{y}{\sqrt{x^2+y^2}}$<br>
$\Rightarrow\ \v D=\dfrac{x\,\ax+y\,\ay}{\sqrt{x^2+y^2}\,(x^2+y^2+z^2)}\quad\bigl(=\dfrac{\mathbf{a}_\rho}{r^2}\bigr)$`);

/* ================= PROBLEMLER · NOKTA DÖNÜŞÜMLERİ ================= */

set("P2.1", String.raw`
<b>Formüller:</b> $\rho=\sqrt{x^2+y^2},\ \ \phi=\tan^{-1}\dfrac yx\ (\text{çeyreği kontrol et}),\ \ r=\sqrt{x^2+y^2+z^2},\ \ \theta=\cos^{-1}\dfrac zr$<hr>
<b>(a) $P(2,5,1)$</b><br>
$\rho=\sqrt{4+25}=5.385,\quad \phi=\tan^{-1}\dfrac52=68.20^\circ$ (1. bölge),<br>
$r=\sqrt{4+25+1}=5.477,\quad \theta=\cos^{-1}\dfrac{1}{5.477}=79.48^\circ$<br>
$\Rightarrow\ P(5.385,\ 68.20^\circ,\ 1)=P(5.477,\ 79.48^\circ,\ 68.20^\circ)$<br>
<b>(b) $Q(-3,4,0)$</b><br>
$\rho=\sqrt{9+16}=5,\quad \phi=180^\circ-\tan^{-1}\dfrac43=126.87^\circ$ ($x<0,\ y>0$: 2. bölge)<br>
$r=5,\quad \theta=\cos^{-1}\dfrac05=90^\circ$<br>
$\Rightarrow\ Q(5,\ 126.87^\circ,\ 0)=Q(5,\ 90^\circ,\ 126.87^\circ)$<br>
<b>(c) $R(6,2,-4)$</b><br>
$\rho=\sqrt{36+4}=6.325,\quad \phi=\tan^{-1}\dfrac26=18.43^\circ$ (1. bölge)<br>
$r=\sqrt{36+4+16}=7.483,\quad \theta=\cos^{-1}\dfrac{-4}{7.483}=122.31^\circ$ ($z<0$ ⇒ $\theta>90^\circ$)<br>
$\Rightarrow\ R(6.325,\ 18.43^\circ,\ -4)=R(7.483,\ 122.31^\circ,\ 18.43^\circ)$`);

set("P2.2", String.raw`
<b>Formüller:</b> silindirik → $x=\rho\cos\phi,\ y=\rho\sin\phi,\ z=z$ &nbsp;|&nbsp; küresel → $x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$<hr>
<b>(a) $P_1(2,30^\circ,5)$</b> (silindirik): $x=2\cos30^\circ=1.732,\ \ y=2\sin30^\circ=1,\ \ z=5\ \Rightarrow\ \mathbf{(1.732,\ 1,\ 5)}$<br>
<b>(b) $P_2(1,90^\circ,-3)$</b> (silindirik): $x=1\cos90^\circ=0,\ \ y=1\sin90^\circ=1,\ \ z=-3\ \Rightarrow\ \mathbf{(0,\ 1,\ -3)}$<br>
<b>(c) $P_3(10,\pi/4,\pi/3)$</b> (küresel): $\sin45^\circ=\cos45^\circ=0.7071,\ \cos60^\circ=0.5,\ \sin60^\circ=0.866$<br>
$x=10(0.7071)(0.5)=3.536,\quad y=10(0.7071)(0.866)=6.124,\quad z=10(0.7071)=7.071\ \Rightarrow\ \mathbf{(3.536,\ 6.124,\ 7.071)}$<br>
<b>(d) $P_4(4,30^\circ,60^\circ)$</b> (küresel): $\sin30^\circ=0.5,\ \cos30^\circ=0.866$<br>
$x=4(0.5)(0.5)=1,\quad y=4(0.5)(0.866)=1.732,\quad z=4(0.866)=3.464\ \Rightarrow\ \mathbf{(1,\ 1.732,\ 3.464)}$`);

set("P2.3", String.raw`
<b>Verilen:</b> $P(2,6,-4)$<hr>
<b>(a) Silindirik</b><br>
$\rho=\sqrt{x^2+y^2}=\sqrt{4+36}=6.325$<br>
$\phi=\tan^{-1}\dfrac yx=\tan^{-1}\dfrac62=71.57^\circ$ (1. bölge)<br>
$z=-4$<br>
$\Rightarrow\ P(6.325,\ 71.57^\circ,\ -4)$<br>
<b>(b) Küresel</b><br>
$r=\sqrt{4+36+16}=\sqrt{56}=7.483$<br>
$\theta=\cos^{-1}\dfrac zr=\cos^{-1}\dfrac{-4}{7.483}=122.31^\circ$<br>
$\phi=71.57^\circ$ (silindirikteki ile aynı)<br>
$\Rightarrow\ P(7.483,\ 122.31^\circ,\ 71.57^\circ)$`);

set("P2.4", String.raw`
<b>Verilen:</b> $Q(\rho,\phi,z)=(5,\ 120^\circ,\ 1)$<hr>
<b>Kartezyen</b> ($x=\rho\cos\phi,\ y=\rho\sin\phi$):<br>
$x=5\cos120^\circ=5(-0.5)=-2.5,\quad y=5\sin120^\circ=5(0.866)=4.330,\quad z=1$<br>
$\Rightarrow\ Q(-2.5,\ 4.330,\ 1)$<br>
<b>Küresel</b> ($r=\sqrt{\rho^2+z^2},\ \theta=\tan^{-1}\dfrac{\rho}{z}$, $\phi$ aynı):<br>
$r=\sqrt{25+1}=5.099,\quad \theta=\tan^{-1}\dfrac51=78.69^\circ,\quad \phi=120^\circ$<br>
$\Rightarrow\ Q(5.099,\ 78.69^\circ,\ 120^\circ)$`);

set("P2.5", String.raw`
<b>Verilen:</b> $T(r,\theta,\phi)=(10,\ 60^\circ,\ 30^\circ)$ &nbsp; ($\sin60^\circ=0.866,\ \cos60^\circ=0.5,\ \cos30^\circ=0.866,\ \sin30^\circ=0.5$)<hr>
<b>Kartezyen</b> ($x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$):<br>
$x=10(0.866)(0.866)=7.5,\quad y=10(0.866)(0.5)=4.330,\quad z=10(0.5)=5$<br>
$\Rightarrow\ T(7.5,\ 4.330,\ 5)$<br>
<b>Silindirik</b> ($\rho=r\sin\theta,\ z=r\cos\theta$, $\phi$ aynı):<br>
$\rho=10(0.866)=8.660,\quad \phi=30^\circ,\quad z=10(0.5)=5$<br>
$\Rightarrow\ T(8.660,\ 30^\circ,\ 5)$`);

set("P2.6", String.raw`
<b>(a) $V=xz-xy+yz$ → silindirik</b> ($x=\rho\cos\phi,\ y=\rho\sin\phi$):<br>
$V=(\rho\cos\phi)z-(\rho\cos\phi)(\rho\sin\phi)+(\rho\sin\phi)z$<br>
$V=\rho z\,(\cos\phi+\sin\phi)-\rho^2\sin\phi\cos\phi$<br>
$\Rightarrow\ \mathbf{V=\rho z(\cos\phi+\sin\phi)-\tfrac12\rho^2\sin2\phi}$<hr>
<b>(b) $U=x^2+2y^2+3z^2$ → küresel</b> ($x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$):<br>
$U=r^2\sin^2\theta\cos^2\phi+2r^2\sin^2\theta\sin^2\phi+3r^2\cos^2\theta$<br>
$U=r^2\left[\sin^2\theta\,(\cos^2\phi+2\sin^2\phi)+3\cos^2\theta\right]$ &nbsp; ($\cos^2\phi+2\sin^2\phi=1+\sin^2\phi$)<br>
$U=r^2\left[\sin^2\theta+\sin^2\theta\sin^2\phi+3\cos^2\theta\right]$ &nbsp; ($\sin^2\theta=1-\cos^2\theta$)<br>
$\Rightarrow\ \mathbf{U=r^2\left(1+2\cos^2\theta+\sin^2\theta\sin^2\phi\right)}$`);

/* ================= PROBLEMLER · VEKTÖR DÖNÜŞÜMLERİ ================= */

set("P2.7", String.raw`
<b>Hatırlatma:</b> $\mathbf{a}_\rho=\sin\theta\,\mathbf{a}_r+\cos\theta\,\mathbf{a}_\theta,\quad \az=\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta,\quad \rho=r\sin\theta,\quad x\ax+y\ay=\rho\,\mathbf{a}_\rho$<hr>
<b>(a) $\v F=\dfrac{x\,\ax+y\,\ay+4\,\az}{\sqrt{x^2+y^2+z^2}}$</b><br>
<b>Silindirik:</b> pay $=\rho\,\mathbf{a}_\rho+4\,\az$, payda $=\sqrt{\rho^2+z^2}$<br>
$\v F=\dfrac{\rho\,\mathbf{a}_\rho+4\,\az}{\sqrt{\rho^2+z^2}}$<br>
<b>Küresel:</b> payda $=r$ ve $\rho=r\sin\theta$ ⇒ $\v F=\sin\theta\,\mathbf{a}_\rho+\dfrac4r\,\az$. Birim vektörleri yerine koy:<br>
$F_r=\sin\theta\cdot\sin\theta+\dfrac4r\cos\theta=\sin^2\theta+\dfrac{4\cos\theta}{r}$<br>
$F_\theta=\sin\theta\cdot\cos\theta+\dfrac4r(-\sin\theta)=\sin\theta\cos\theta-\dfrac{4\sin\theta}{r}$<br>
$\v F=\left(\sin^2\theta+\dfrac{4\cos\theta}{r}\right)\mathbf{a}_r+\left(\sin\theta\cos\theta-\dfrac{4\sin\theta}{r}\right)\mathbf{a}_\theta$<hr>
<b>(b) $\v G=(x^2+y^2)\,\dfrac{x\,\ax+y\,\ay+z\,\az}{\sqrt{x^2+y^2+z^2}}$</b><br>
$\dfrac{x\ax+y\ay+z\az}{\sqrt{x^2+y^2+z^2}}=\dfrac{\v r}{r}=\mathbf{a}_r$ ve $x^2+y^2=\rho^2$ ⇒ $\v G=\rho^2\,\mathbf{a}_r$<br>
<b>Küresel:</b> $\rho=r\sin\theta$ ⇒ $\v G=r^2\sin^2\theta\ \mathbf{a}_r$<br>
<b>Silindirik:</b> $\mathbf{a}_r=\dfrac{\rho\,\mathbf{a}_\rho+z\,\az}{\sqrt{\rho^2+z^2}}$ ⇒ $\v G=\dfrac{\rho^2}{\sqrt{\rho^2+z^2}}\,(\rho\,\mathbf{a}_\rho+z\,\az)$`);

set("P2.8", String.raw`
<b>Adım 1 · Kartezyen bileşenleri $\rho,\phi$ ile yaz</b> ($\sqrt{x^2+y^2}=\rho,\ \dfrac{y}{\sqrt{x^2+y^2}}=\sin\phi$):<br>
$B_x=\rho,\qquad B_y=\sin\phi,\qquad B_z=z$<br>
<b>Adım 2 · Kartezyen → silindirik satırları:</b><br>
$B_\rho=B_x\cos\phi+B_y\sin\phi=\rho\cos\phi+\sin^2\phi$<br>
$B_\phi=-B_x\sin\phi+B_y\cos\phi=-\rho\sin\phi+\sin\phi\cos\phi$<br>
$B_z=z$<br>
$\Rightarrow\ \v B=(\rho\cos\phi+\sin^2\phi)\,\mathbf{a}_\rho+(\sin\phi\cos\phi-\rho\sin\phi)\,\mathbf{a}_\phi+z\,\az$`);

set("P2.9", String.raw`
<b>Verilen:</b> $\v A=2\,\mathbf{a}_\rho+3\,\mathbf{a}_\phi+4\,\az$, nokta $(2,\pi/2,-1)$<br>
<b>Nokta:</b> $\phi=90^\circ\ \Rightarrow\ \cos\phi=0,\ \sin\phi=1$<br>
<b>Matris (silindirik → kartezyen):</b>
$$\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}=\begin{bmatrix}\cos\phi&-\sin\phi&0\\\sin\phi&\cos\phi&0\\0&0&1\end{bmatrix}\begin{bmatrix}2\\3\\4\end{bmatrix}=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}\begin{bmatrix}2\\3\\4\end{bmatrix}$$
$A_x=(0)(2)+(-1)(3)+0=\mathbf{-3}$<br>
$A_y=(1)(2)+(0)(3)+0=\mathbf{2}$<br>
$A_z=0+0+(1)(4)=\mathbf{4}$<br>
$\Rightarrow\ \v A=-3\,\ax+2\,\ay+4\,\az$<br>
<b>Kontrol:</b> $\sqrt{2^2+3^2+4^2}=\sqrt{29}=\sqrt{9+4+16}$ ✓`);

set("P2.10", String.raw`
${CYL2CAR}${SPH2CAR}<hr>
<b>(a) $\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-2z\,\az$</b><br>
$A_x=A_\rho\cos\phi-A_\phi\sin\phi=\rho\sin\phi\cos\phi-\rho\cos\phi\sin\phi=0$<br>
$A_y=A_\rho\sin\phi+A_\phi\cos\phi=\rho\sin^2\phi+\rho\cos^2\phi=\rho$<br>
$A_z=-2z$<br>
$\Rightarrow\ \v A=\sqrt{x^2+y^2}\ \ay-2z\,\az$<hr>
<b>(b) $\v B=4r\cos\phi\,\mathbf{a}_r+r\,\mathbf{a}_\theta$</b> &nbsp; ($B_r=4r\cos\phi,\ B_\theta=r,\ B_\phi=0$)<br>
<b>Satırlar:</b><br>
$B_x=4r\cos\phi\,\sin\theta\cos\phi+r\cos\theta\cos\phi=r\cos\phi\,(4\sin\theta\cos\phi+\cos\theta)$<br>
$B_y=4r\cos\phi\,\sin\theta\sin\phi+r\cos\theta\sin\phi=r\sin\phi\,(4\sin\theta\cos\phi+\cos\theta)$<br>
$B_z=4r\cos\phi\cos\theta-r\sin\theta$<br>
<b>$x,y,z$'ye çevir:</b> $\ 4\sin\theta\cos\phi+\cos\theta=\dfrac{4x+z}{r}$ (çünkü $r\sin\theta\cos\phi=x,\ r\cos\theta=z$); $\ r\cos\phi\cdot\dfrac{1}{r}=\dfrac x\rho$<br>
$B_x=\dfrac{x(4x+z)}{\rho},\qquad B_y=\dfrac{y(4x+z)}{\rho},\qquad B_z=\dfrac{4xz-\rho^2}{\rho}$<br>
$\Rightarrow\ \v B=\dfrac{(4x+z)(x\,\ax+y\,\ay)+(4xz-x^2-y^2)\,\az}{\sqrt{x^2+y^2}}$`);

set("P2.12", String.raw`
<b>(a) $\v B=r\sin\theta\,\mathbf{a}_r-r^2\cos\phi\,\mathbf{a}_\phi$ , nokta $(2,\pi/2,3\pi/2)$</b><br>
$r=2,\ \theta=90^\circ,\ \phi=270^\circ$ ⇒ $\sin\theta=1,\ \cos\theta=0,\ \cos\phi=0,\ \sin\phi=-1$<br>
$B_r=r\sin\theta=2(1)=2,\qquad B_\theta=0,\qquad B_\phi=-r^2\cos\phi=-4(0)=0$<br>
$\v B=2\,\mathbf{a}_r$<br>
Kartezyende ($\mathbf{a}_r=\sin\theta\cos\phi\,\ax+\sin\theta\sin\phi\,\ay+\cos\theta\,\az=(0,\,-1,\,0)$): $\ \v B=\mathbf{-2\,\ay}$<hr>
<b>(b) Kartezyen genel biçim</b> ($B_r=r\sin\theta,\ B_\theta=0,\ B_\phi=-r^2\cos\phi$)<br>
$B_x=B_r\sin\theta\cos\phi-B_\phi\sin\phi=r\sin^2\theta\cos\phi+r^2\cos\phi\sin\phi$<br>
$B_y=B_r\sin\theta\sin\phi+B_\phi\cos\phi=r\sin^2\theta\sin\phi-r^2\cos^2\phi$<br>
$B_z=B_r\cos\theta=r\sin\theta\cos\theta$<br>
<b>$x,y,z$'ye çevir</b> ($\rho=\sqrt{x^2+y^2},\ r=\sqrt{x^2+y^2+z^2},\ \sin\theta=\rho/r,\ \cos\theta=z/r,\ \cos\phi=x/\rho,\ \sin\phi=y/\rho$):<br>
$B_x=\dfrac{\rho x}{r}+\dfrac{r^2xy}{\rho^2},\qquad B_y=\dfrac{\rho y}{r}-\dfrac{r^2x^2}{\rho^2},\qquad B_z=\dfrac{\rho z}{r}$`);

set("P2.19", String.raw`
<b>Not:</b> aynı noktada ve aynı tabanda ($\mathbf{a}_\rho,\mathbf{a}_\phi,\az$) ⇒ bileşen bileşen işlem.<br>
$\v A=(3,\ 2,\ 1),\qquad \v B=(5,\ 0,\ -8)$<hr>
<b>(a)</b> $\v A+\v B=(3+5,\ 2+0,\ 1-8)=\mathbf{8\,\mathbf{a}_\rho+2\,\mathbf{a}_\phi-7\,\az}$<br>
<b>(b)</b> $\v A\cdot\v B=(3)(5)+(2)(0)+(1)(-8)=15+0-8=\mathbf{7}$<br>
<b>(c)</b> $\v A\times\v B=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\3&2&1\\5&0&-8\end{vmatrix}$<br>
$\mathbf{a}_\rho:\ (2)(-8)-(1)(0)=-16$<br>
$\mathbf{a}_\phi:\ (1)(5)-(3)(-8)=5+24=29$<br>
$\az:\ (3)(0)-(2)(5)=-10$<br>
$\Rightarrow\ \v A\times\v B=-16\,\mathbf{a}_\rho+29\,\mathbf{a}_\phi-10\,\az$<br>
<b>(d)</b> $|\v A|=\sqrt{9+4+1}=\sqrt{14}=3.742,\quad |\v B|=\sqrt{25+64}=\sqrt{89}=9.434$<br>
$\cos\theta=\dfrac{\v A\cdot\v B}{|\v A||\v B|}=\dfrac{7}{35.30}=0.1983\ \Rightarrow\ \theta=\mathbf{78.57^\circ}$`);

set("P2.20", String.raw`
<b>ADIM 1 · Noktayı çöz</b> $Q(3,-4,6)$<br>
$\rho=\sqrt{9+16}=5,\quad \cos\phi=\dfrac x\rho=\dfrac35=0.6,\quad \sin\phi=\dfrac y\rho=\dfrac{-4}{5}=-0.8\quad(\phi=-53.13^\circ),\quad z=6$<br>
<b>ADIM 2 · $\v G$'nin bileşenleri</b> ($\v G=3\rho\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-z^2\,\az$):<br>
$G_\rho=3\rho=15,\qquad G_\phi=\rho\cos\phi=5(0.6)=3,\qquad G_z=-z^2=-36$<br>
<b>ADIM 3 · $\ax$ boyunca bileşen</b> ($\ax\cdot\mathbf{a}_\rho=\cos\phi,\ \ \ax\cdot\mathbf{a}_\phi=-\sin\phi$):<br>
$G_x=\v G\cdot\ax=G_\rho\cos\phi-G_\phi\sin\phi=(15)(0.6)-(3)(-0.8)=9+2.4=\mathbf{11.4}$<br>
Vektör bileşen: $\ \mathbf{11.4\,\ax}$`);

set("P2.21", String.raw`
<b>Adım 1 · Değişken değişimi</b> $x=\rho\cos\phi,\ y=\rho\sin\phi$ ($\v G=yz\,\ax+xz\,\ay+xy\,\az$):<br>
$G_x=yz=\rho z\sin\phi,\qquad G_y=xz=\rho z\cos\phi,\qquad G_z=xy=\rho^2\sin\phi\cos\phi$<br>
<b>Adım 2 · Kartezyen → silindirik satırları:</b><br>
$G_\rho=G_x\cos\phi+G_y\sin\phi=\rho z\sin\phi\cos\phi+\rho z\cos\phi\sin\phi=2\rho z\sin\phi\cos\phi=\rho z\sin2\phi$<br>
$G_\phi=-G_x\sin\phi+G_y\cos\phi=-\rho z\sin^2\phi+\rho z\cos^2\phi=\rho z\cos2\phi$<br>
$G_z=\rho^2\sin\phi\cos\phi=\tfrac12\rho^2\sin2\phi$<br>
$\Rightarrow\ \v G=\rho z\sin2\phi\,\mathbf{a}_\rho+\rho z\cos2\phi\,\mathbf{a}_\phi+\tfrac12\rho^2\sin2\phi\,\az$`);

set("P2.23", String.raw`
<b>$\v A=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho\cos\phi\,\mathbf{a}_\phi+\rho\cos\phi\sin\phi\,\az$ → küresel</b><br>
<b>1) Değişkenleri küresele çevir</b> ($\rho=r\sin\theta,\ z=r\cos\theta$):<br>
$A_\rho=r^2\sin\theta\cos\theta\sin\phi,\qquad A_\phi=3r\sin\theta\cos\phi,\qquad A_z=r\sin\theta\cos\phi\sin\phi$<br>
<b>2) Silindirik → küresel satırlar:</b> $A_r=A_\rho\sin\theta+A_z\cos\theta,\quad A_\theta=A_\rho\cos\theta-A_z\sin\theta,\quad A_\phi=A_\phi$<br>
$A_r=r\sin\theta\cos\theta\sin\phi\,(r\sin\theta+\cos\phi)$<br>
$A_\theta=r\sin\theta\sin\phi\,(r\cos^2\theta-\sin\theta\cos\phi)$<br>
$A_\phi=3r\sin\theta\cos\phi$<br>
<b>3) Noktada $(10,\pi/2,3\pi/4)$:</b> $\sin\theta=1,\ \cos\theta=0,\ \sin\phi=0.7071,\ \cos\phi=-0.7071$<br>
$A_r=10(1)(0)(\ldots)=0$<br>
$A_\theta=10(1)(0.7071)\bigl(0-(1)(-0.7071)\bigr)=10(0.7071)(0.7071)=5$<br>
$A_\phi=3(10)(1)(-0.7071)=-21.21$<br>
$\Rightarrow\ \v A=5\,\mathbf{a}_\theta-21.21\,\mathbf{a}_\phi$<hr>
<b>$\v B=r^2\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\phi$ → silindirik</b><br>
<b>1) Küresel → silindirik satırlar:</b> $B_\rho=B_r\sin\theta+B_\theta\cos\theta,\quad B_\phi=B_\phi,\quad B_z=B_r\cos\theta-B_\theta\sin\theta$<br>
<b>2) Bileşenler:</b> $B_r=r^2,\ B_\theta=0,\ B_\phi=\sin\theta$ ve $\sin\theta=\dfrac{\rho}{\sqrt{\rho^2+z^2}},\ \cos\theta=\dfrac{z}{\sqrt{\rho^2+z^2}},\ r=\sqrt{\rho^2+z^2}$<br>
$B_\rho=r^2\sin\theta=\rho\sqrt{\rho^2+z^2},\qquad B_\phi=\dfrac{\rho}{\sqrt{\rho^2+z^2}},\qquad B_z=r^2\cos\theta=z\sqrt{\rho^2+z^2}$<br>
<b>3) Noktada $(2,\pi/6,1)$:</b> $\sqrt{\rho^2+z^2}=\sqrt{4+1}=2.236$<br>
$B_\rho=2(2.236)=4.472,\qquad B_\phi=\dfrac{2}{2.236}=0.894,\qquad B_z=1(2.236)=2.236$<br>
$\Rightarrow\ \v B=4.472\,\mathbf{a}_\rho+0.894\,\mathbf{a}_\phi+2.236\,\az$`);

set("P2.24", String.raw`
<b>Uzaklık formülleri:</b><br>
Kartezyen: $d^2=(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2$<br>
Silindirik: $d^2=\rho_1^2+\rho_2^2-2\rho_1\rho_2\cos(\phi_2-\phi_1)+(z_2-z_1)^2$<br>
Küresel: $d^2=r_1^2+r_2^2-2r_1r_2\left[\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2\cos(\phi_2-\phi_1)\right]$<hr>
<b>(a) $(2,1,5)$ ve $(6,-1,2)$</b> (kartezyen)<br>
$d^2=(6-2)^2+(-1-1)^2+(2-5)^2=16+4+9=29\ \Rightarrow\ d=\mathbf{5.385}$<br>
<b>(b) $(3,\pi/2,-1)$ ve $(5,3\pi/2,5)$</b> (silindirik)<br>
$\rho_1=3,\ \rho_2=5,\ \Delta\phi=\dfrac{3\pi}{2}-\dfrac\pi2=\pi,\ \cos\pi=-1,\ \Delta z=5-(-1)=6$<br>
$d^2=9+25-2(3)(5)(-1)+36=34+30+36=100\ \Rightarrow\ d=\mathbf{10}$<br>
<b>(c) $(10,\pi/4,3\pi/4)$ ve $(5,\pi/6,7\pi/4)$</b> (küresel)<br>
$\Delta\phi=\dfrac{7\pi}{4}-\dfrac{3\pi}{4}=\pi,\ \cos\pi=-1$<br>
$\cos\theta_1\cos\theta_2=\cos45^\circ\cos30^\circ=0.7071(0.866)=0.6124$<br>
$\sin\theta_1\sin\theta_2\cos\Delta\phi=0.7071(0.5)(-1)=-0.3536$<br>
$d^2=100+25-2(10)(5)\,(0.6124-0.3536)=125-100(0.2588)=99.12\ \Rightarrow\ d=\mathbf{9.956}$`);

set("P2.27", String.raw`
<b>(a) $(1,60^\circ,-1)$ noktasında açı</b><br>
<b>1) $\v A$ ve $\v B$'yi sayı yap</b> ($\rho=1,\ \phi=60^\circ,\ z=-1;\ \cos\phi=0.5,\ \sin\phi=0.866$):<br>
$\v A=(2z-\sin\phi,\ 4\rho+2\cos\phi,\ -3\rho z)=(-2-0.866,\ 4+1,\ 3)=(-2.866,\ 5,\ 3)$<br>
$\v B=(\rho\cos\phi,\ \sin\phi,\ 1)=(0.5,\ 0.866,\ 1)$<br>
<b>2) Nokta çarpım ve boylar:</b><br>
$\v A\cdot\v B=(-2.866)(0.5)+(5)(0.866)+(3)(1)=-1.433+4.330+3=5.897$<br>
$|\v A|=\sqrt{8.214+25+9}=6.497,\qquad |\v B|=\sqrt{0.25+0.75+1}=1.414$<br>
<b>3) Açı:</b> $\cos\alpha=\dfrac{5.897}{(6.497)(1.414)}=0.6418\ \Rightarrow\ \alpha=\mathbf{50.07^\circ}$<hr>
<b>(b) $(1,90^\circ,0)$ noktasında her ikisine dik birim vektör</b><br>
$\v A=(2(0)-1,\ 4+0,\ 0)=(-1,\ 4,\ 0),\qquad \v B=(0,\ 1,\ 1)$ &nbsp; ($\cos90^\circ=0,\ \sin90^\circ=1$)<br>
Hem $\v A$ hem $\v B$'ye dik ⇒ çapraz çarpım:<br>
$\v A\times\v B=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\-1&4&0\\0&1&1\end{vmatrix}$<br>
$\mathbf{a}_\rho:\ (4)(1)-(0)(1)=4,\quad \mathbf{a}_\phi:\ (0)(0)-(-1)(1)=1,\quad \az:\ (-1)(1)-(4)(0)=-1$<br>
$|\v A\times\v B|=\sqrt{16+1+1}=\sqrt{18}=4.243$<br>
$\mathbf{a}_n=\pm\dfrac{4\,\mathbf{a}_\rho+\mathbf{a}_\phi-\az}{4.243}=\pm\bigl(0.943\,\mathbf{a}_\rho+0.236\,\mathbf{a}_\phi-0.236\,\az\bigr)$`);

set("P2.28", String.raw`
<b>ADIM 1 · Noktada $\v B$'yi kartezyene çevir</b> $P(0,2,-5)$: $\phi=90^\circ$ ⇒ $\mathbf{a}_\rho=\ay,\ \ \mathbf{a}_\phi=-\ax$<br>
$\v B=-5\,\mathbf{a}_\rho+\mathbf{a}_\phi-3\,\az=-5\,\ay-\ax-3\,\az=(-1,\ -5,\ -3)$<br>
$\v A=(2,\ 4,\ 10)$<hr>
<b>(a)</b> $\v A+\v B=(2-1,\ 4-5,\ 10-3)=\mathbf{(1,\ -1,\ 7)}=\ax-\ay+7\,\az$<br>
<b>(b)</b> $\v A\cdot\v B=(2)(-1)+(4)(-5)+(10)(-3)=-2-20-30=-52$<br>
$|\v A|=\sqrt{4+16+100}=10.954,\qquad |\v B|=\sqrt{1+25+9}=5.916$<br>
$\cos\alpha=\dfrac{-52}{(10.954)(5.916)}=-0.8024\ \Rightarrow\ \alpha=\mathbf{143.4^\circ}$<br>
<b>(c)</b> $\v A$'nın $\v B$ boyunca skaler bileşeni $=\dfrac{\v A\cdot\v B}{|\v B|}=\dfrac{-52}{5.916}=\mathbf{-8.79}$`);

set("P2.29", String.raw`
<b>ADIM 1 · Noktayı koy</b> $(\rho,\phi,z)=(4,\ 45^\circ,\ -1)$, $\cos45^\circ=\sin45^\circ=0.7071$<br>
$B_\rho=\rho^2\sin\phi=16(0.7071)=11.314$<br>
$B_\phi=(z-1)\cos\phi=(-2)(0.7071)=-1.414$<br>
$B_z=z^2=1$<br>
<b>ADIM 2 · $\ax$ üzerine izdüşür</b> ($\ax\cdot\mathbf{a}_\rho=\cos\phi,\ \ \ax\cdot\mathbf{a}_\phi=-\sin\phi,\ \ \ax\cdot\az=0$):<br>
$\v B\cdot\ax=B_\rho\cos\phi-B_\phi\sin\phi=(11.314)(0.7071)-(-1.414)(0.7071)=8+1=\mathbf{9}$`);

set("P2.33", String.raw`
<b>ADIM 1 · Noktayı koy</b> $(\rho,\phi,z)=(2,\ 60^\circ,\ -1)$, $\cos60^\circ=0.5,\ \sin60^\circ=0.866$<br>
$H_\rho=\rho^2\cos\phi=4(0.5)=2$<br>
$H_\phi=-\rho\sin\phi=-2(0.866)=-1.732$<br>
<b>ADIM 2 · $\ax$ üzerine izdüşür:</b><br>
$\v H\cdot\ax=H_\rho\cos\phi-H_\phi\sin\phi=(2)(0.5)-(-1.732)(0.866)=1+1.5=\mathbf{2.5}$`);
})();
