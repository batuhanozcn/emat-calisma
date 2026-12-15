/* BÖLÜM 2 · KOORDİNAT SİSTEMLERİ — kaynak: Sadiku, Elements of Electromagnetics, Bölüm 2 (+ hocanın slayt örnek/alıştırmaları s.54–63)
   Matematik KaTeX ile: $...$ satır içi, $$...$$ ortalı. Makrolar: \v{A} kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.questions2 = [];
(function () {
const Q2 = (id, group, src, h, text, ans) => EMAT.questions2.push({ id, ch:2, group, src, h, text, ans });
const G_EX = "Konu içi örnekler (Kitap)", G_PE = "Practice Exercise (Kitap)", G_SL = "Slayt alıştırmaları", G_RQ = "Review Questions (Kitap)", G_PR = "Problems (Kitap)";
const ar="\\mathbf{a}_r", at="\\mathbf{a}_\\theta", ap="\\mathbf{a}_\\phi", ar0="\\mathbf{a}_\\rho";

/* ---- Konu içi örnekler ---- */
Q2("Ex2.1", G_EX, "Kitap Örnek 2.1 · Slayt Örnek 2.1 (s.54–56)", 12, String.raw`$P(-2,6,3)$ noktasında $\v A=y\,\ax+(x+z)\,\ay$ vektörünün silindirik ve küresel koordinatlardaki değerini yazın.`, String.raw`
<b>Nokta:</b> $\rho=\sqrt{4+36}=6.32$, $\phi=\tan^{-1}\dfrac{6}{-2}=108.43^\circ$ (2. bölge), $z=3$; $r=\sqrt{4+36+9}=7$, $\theta=\tan^{-1}\dfrac{\sqrt{40}}{3}=64.62^\circ$.<br>
$P(-2,6,3)=P(6.32,108.43^\circ,3)=P(7,64.62^\circ,108.43^\circ)$. &nbsp; $\cos\phi=-0.3162,\ \sin\phi=0.9487$, $\sin\theta=0.9035,\ \cos\theta=0.4286$.<br>
<b>Kartezyen:</b> $A_x=y=6,\ A_y=x+z=1,\ A_z=0$.<br>
<b>Silindirik:</b> $A_\rho=A_x\cos\phi+A_y\sin\phi=6(-0.3162)+0.9487=-0.949$, &nbsp; $A_\phi=-A_x\sin\phi+A_y\cos\phi=-5.692-0.316=-6.008$, $A_z=0$.<br>
$\v A=-0.949\,\mathbf{a}_\rho-6.008\,\mathbf{a}_\phi$.<br>
<b>Küresel:</b> $A_r=A_x\sin\theta\cos\phi+A_y\sin\theta\sin\phi=-1.714+0.857=-0.857$, &nbsp; $A_\theta=A_x\cos\theta\cos\phi+A_y\cos\theta\sin\phi=-0.813+0.407=-0.407$, &nbsp; $A_\phi=-6.008$.<br>
$\v A=-0.857\,\mathbf{a}_r-0.407\,\mathbf{a}_\theta-6.008\,\mathbf{a}_\phi$.<br>
<b>Kontrol:</b> $|\v A|=\sqrt{36+1}=6.083$ her üç sistemde aynıdır.`);

Q2("Ex2.2", G_EX, "Kitap Örnek 2.2 · Slayt Örnek 2.3 (s.58)", 14, String.raw`$\v B=\dfrac{10}{r}\,\mathbf{a}_r+r\cos\theta\,\mathbf{a}_\theta+\mathbf{a}_\phi$ vektörünü kartezyen ve silindirik koordinatlarda yazın. $B$'yi $(-3,4,0)$ ve $(5,\pi/2,-2)$ noktalarında hesaplayın.`, String.raw`
<b>Fikir:</b> $\v B$ küresel verilmiş ($B_r,B_\theta,B_\phi$). İstenen sistemin <b>her birim vektörünü</b>, küresel birim vektörlere izdüşür:
$B_{\text{istenen}}=(\mathbf{a}_{\text{istenen}}\cdot\mathbf{a}_r)\,B_r+(\mathbf{a}_{\text{istenen}}\cdot\mathbf{a}_\theta)\,B_\theta+(\mathbf{a}_{\text{istenen}}\cdot\mathbf{a}_\phi)\,B_\phi$<br>
Parantez içindeki üç sayı matrisin o satırıdır.<hr>
<b>ADIM 1 · Verilen $\v B$'nin küresel bileşenleri</b><br>
$B_r=\dfrac{10}{r}\qquad B_\theta=r\cos\theta=z\qquad B_\phi=1$<hr>
<b>ADIM 2 · Dönüşüm matrisleri (satır = istenen birim vektör, sütun = $\mathbf{a}_r,\mathbf{a}_\theta,\mathbf{a}_\phi$)</b>
$$\underbrace{\begin{bmatrix}B_x\\B_y\\B_z\end{bmatrix}}_{\text{kartezyen}}=\underbrace{\begin{bmatrix}\sin\theta\cos\phi&\cos\theta\cos\phi&-\sin\phi\\\sin\theta\sin\phi&\cos\theta\sin\phi&\cos\phi\\\cos\theta&-\sin\theta&0\end{bmatrix}}_{\begin{smallmatrix}\text{1. satır: }\ax\ \text{'in bileşenleri}\\\text{2. satır: }\ay\ \text{'nin bileşenleri}\\\text{3. satır: }\az\ \text{'nin bileşenleri}\end{smallmatrix}}\underbrace{\begin{bmatrix}B_r\\B_\theta\\B_\phi\end{bmatrix}}_{\text{küresel}}$$
$$\underbrace{\begin{bmatrix}B_\rho\\B_\phi\\B_z\end{bmatrix}}_{\text{silindirik}}=\underbrace{\begin{bmatrix}\sin\theta&\cos\theta&0\\0&0&1\\\cos\theta&-\sin\theta&0\end{bmatrix}}_{\begin{smallmatrix}\text{1. satır: }\mathbf{a}_\rho\ \text{'nun bileşenleri}\\\text{2. satır: }\mathbf{a}_\phi\ \text{'nin bileşenleri}\\\text{3. satır: }\az\ \text{'nin bileşenleri}\end{smallmatrix}}\underbrace{\begin{bmatrix}B_r\\B_\theta\\B_\phi\end{bmatrix}}_{\text{küresel}}$$
<b>Neden bu sayılar?</b> $\mathbf{a}_\phi$ (silindirikte de küreselde de) aynı yöndür ve $\mathbf{a}_r,\mathbf{a}_\theta$'ya diktir: bu yüzden 2. satır $(0,0,1)$. $\mathbf{a}_\rho$ yataydır: $\mathbf{a}_r$ ile $\sin\theta$, $\mathbf{a}_\theta$ ile $\cos\theta$ yapar. $\az$ düşeydir: $\mathbf{a}_r$ ile $\cos\theta$, $\mathbf{a}_\theta$ ile $-\sin\theta$ yapar.<hr>
<b>① $P_1(-3,4,0)$ · KARTEZYEN</b><br>
<b>a) Noktayı çöz:</b> $\rho=\sqrt{9+16}=5,\quad r=\sqrt{\rho^2+z^2}=5,\quad z=0$<br>
$\sin\theta=\dfrac{\rho}{r}=\dfrac55=1,\qquad \cos\theta=\dfrac{z}{r}=0\qquad(\theta=90^\circ)$<br>
$\cos\phi=\dfrac{x}{\rho}=\dfrac{-3}{5}=-0.6,\qquad \sin\phi=\dfrac{y}{\rho}=\dfrac45=0.8$<br>
<b>b) Küresel bileşenler:</b> $B_r=\dfrac{10}{5}=2,\quad B_\theta=z=0,\quad B_\phi=1$<br>
<b>c) Matrisi sayıyla doldur:</b>
$$\begin{bmatrix}B_x\\B_y\\B_z\end{bmatrix}=\begin{bmatrix}(1)(-0.6)&(0)(-0.6)&-(0.8)\\(1)(0.8)&(0)(0.8)&(-0.6)\\0&-1&0\end{bmatrix}\begin{bmatrix}2\\0\\1\end{bmatrix}=\begin{bmatrix}-0.6&0&-0.8\\0.8&0&-0.6\\0&-1&0\end{bmatrix}\begin{bmatrix}2\\0\\1\end{bmatrix}$$
<b>d) Satır satır çarp:</b><br>
$B_x=(-0.6)(\underbrace{2}_{B_r})+(0)(\underbrace{0}_{B_\theta})+(-0.8)(\underbrace{1}_{B_\phi})=-1.2+0-0.8=\mathbf{-2}$<br>
$B_y=(0.8)(2)+(0)(0)+(-0.6)(1)=1.6+0-0.6=\mathbf{1}$<br>
$B_z=(0)(2)+(-1)(0)+(0)(1)=\mathbf{0}$<br>
$\Rightarrow\ \v B(-3,4,0)=-2\,\ax+1\,\ay+0\,\az$<hr>
<b>② $P_2(5,\pi/2,-2)$ · SİLİNDİRİK</b><br>
<b>a) Noktayı çöz:</b> $\rho=5,\ \phi=90^\circ,\ z=-2,\quad r=\sqrt{\rho^2+z^2}=\sqrt{25+4}=5.385$<br>
$\sin\theta=\dfrac{\rho}{r}=\dfrac{5}{5.385}=0.9285,\qquad \cos\theta=\dfrac{z}{r}=\dfrac{-2}{5.385}=-0.3714$<br>
<b>b) Küresel bileşenler:</b> $B_r=\dfrac{10}{5.385}=1.857,\quad B_\theta=z=-2,\quad B_\phi=1$<br>
<b>c) Matrisi sayıyla doldur:</b>
$$\begin{bmatrix}B_\rho\\B_\phi\\B_z\end{bmatrix}=\begin{bmatrix}\sin\theta&\cos\theta&0\\0&0&1\\\cos\theta&-\sin\theta&0\end{bmatrix}\begin{bmatrix}B_r\\B_\theta\\B_\phi\end{bmatrix}=\begin{bmatrix}0.9285&-0.3714&0\\0&0&1\\-0.3714&-0.9285&0\end{bmatrix}\begin{bmatrix}1.857\\-2\\1\end{bmatrix}$$
<b>d) Satır satır çarp:</b><br>
$B_\rho=(0.9285)(\underbrace{1.857}_{B_r})+(-0.3714)(\underbrace{-2}_{B_\theta})+(0)(\underbrace{1}_{B_\phi})=1.724+0.743+0=\mathbf{2.467}$<br>
$B_\phi=(0)(1.857)+(0)(-2)+(1)(1)=0+0+1=\mathbf{1}\quad$ ($B_\phi$ dönüşümde <u>aynen kalır</u>)<br>
$B_z=(-0.3714)(1.857)+(-0.9285)(-2)+(0)(1)=-0.690+1.857+0=\mathbf{1.167}$<br>
$\Rightarrow\ \v B(5,\pi/2,-2)=2.467\,\mathbf{a}_\rho+1\,\mathbf{a}_\phi+1.167\,\az$<br>
<b>İstersen kartezyen:</b> $\phi=90^\circ$ ($\cos\phi=0,\ \sin\phi=1$) ise $\mathbf{a}_\rho=\ay,\ \mathbf{a}_\phi=-\ax$ olur: $B_x=-B_\phi=-1,\ B_y=B_\rho=2.467,\ B_z=1.167$.<hr>
<b>"Yazın" kısmı (genel ifade):</b> $\sin\theta=\rho/r,\ \cos\theta=z/r$ ve $r^2=\rho^2+z^2$ koy:<br>
$B_\rho=\dfrac{10}{r}\cdot\dfrac{\rho}{r}+z\cdot\dfrac{z}{r}=\dfrac{10\rho}{\rho^2+z^2}+\dfrac{z^2}{\sqrt{\rho^2+z^2}}$<br>
$B_\phi=1$<br>
$B_z=\dfrac{10}{r}\cdot\dfrac{z}{r}-z\cdot\dfrac{\rho}{r}=\dfrac{10z}{\rho^2+z^2}-\dfrac{z\rho}{\sqrt{\rho^2+z^2}}$<br>
Kartezyen: $B_x=B_\rho\cos\phi-B_\phi\sin\phi,\quad B_y=B_\rho\sin\phi+B_\phi\cos\phi,\quad B_z=B_z\ $ ve $\ \cos\phi=\dfrac{x}{\sqrt{x^2+y^2}},\ \sin\phi=\dfrac{y}{\sqrt{x^2+y^2}}$.<hr>
<b>Kontrol:</b> boy dönüşümde değişmez.<br>
① $\sqrt{B_r^2+B_\theta^2+B_\phi^2}=\sqrt{4+0+1}=2.236\ $ ve $\ \sqrt{(-2)^2+1^2+0^2}=2.236$ ✓<br>
② $\sqrt{1.857^2+(-2)^2+1^2}=\sqrt{8.449}=2.907\ $ ve $\ \sqrt{2.467^2+1^2+1.167^2}=\sqrt{8.449}=2.907$ ✓`);

Q2("Ex2.3", G_EX, "Kitap Örnek 2.3", 11, String.raw`İki düzgün vektör alanı $\v E=-5\,\mathbf{a}_\rho+10\,\mathbf{a}_\phi+3\,\az$ ve $\v F=\mathbf{a}_\rho+2\,\mathbf{a}_\phi-6\,\az$ verilmiştir. Hesaplayın: (a) $|\v E\times\v F|$, (b) $P(5,\pi/2,3)$ noktasında $\v E$'nin $x=2,\ z=3$ doğrusuna paralel vektör bileşeni, (c) $\v E$'nin $P$'de $z=3$ yüzeyi ile yaptığı açı.`, String.raw`
(a) $\v E\times\v F=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\-5&10&3\\1&2&-6\end{vmatrix}=(-60-6,\ 3-30,\ -10-10)=(-66,-27,-20)$ ⇒ $|\v E\times\v F|=\sqrt{66^2+27^2+20^2}=74.06$.<br>
(b) $x=2,\ z=3$ doğrusu $y$-eksenine paraleldir ⇒ bileşen $(\v E\cdot\ay)\ay$. $P$'de $\phi=\pi/2$: $\ay=\sin\phi\,\mathbf{a}_\rho+\cos\phi\,\mathbf{a}_\phi=\mathbf{a}_\rho$.<br>
$(\v E\cdot\ay)\ay=(\v E\cdot\mathbf{a}_\rho)\mathbf{a}_\rho=-5\,\mathbf{a}_\rho$ &nbsp; (veya $-5\ay$).<br>
(c) $z=3$ yüzeyinin normali $\az$'dir: $\v E\cdot\az=|\v E|\cos\theta_{Ez}$ ⇒ $3=\sqrt{134}\cos\theta_{Ez}$ ⇒ $\cos\theta_{Ez}=0.2592$, $\theta_{Ez}=74.98^\circ$.<br>
Yüzeyle yaptığı açı: $90^\circ-74.98^\circ=15.02^\circ$.`);

Q2("Ex2.4", G_EX, "Kitap Örnek 2.4", 12, String.raw`$\v D=r\sin\phi\,\mathbf{a}_r-\dfrac{1}{r}\sin\theta\cos\phi\,\mathbf{a}_\theta+r^2\,\mathbf{a}_\phi$ alanı için bulun: (a) $P(10,150^\circ,330^\circ)$ noktasında $\v D$, (b) $\v D$'nin $r=10$ küresel yüzeyine teğet bileşeni, (c) $P$'de $\v D$'ye dik ve $\theta=150^\circ$ konisine teğet birim vektör.`, String.raw`
(a) $r=10,\ \theta=150^\circ,\ \phi=330^\circ$: $D_r=10\sin330^\circ=-5$, $D_\theta=-\dfrac{1}{10}\sin150^\circ\cos330^\circ=-0.0433$, $D_\phi=100$ ⇒ $\v D=(-5,\,-0.043,\,100)$.<br>
(b) Her vektör $\v D=\v D_t+\v D_n$ diktir. $r=10$ yüzeyinin normali $\mathbf{a}_r$ ⇒ $\v D_n=-5\,\mathbf{a}_r$, &nbsp; $\v D_t=\v D-\v D_n=-0.043\,\mathbf{a}_\theta+100\,\mathbf{a}_\phi$.<br>
(c) $\theta=150^\circ$ konisinin normali $\mathbf{a}_\theta$. $\v D$'ye ve $\mathbf{a}_\theta$'ya dik vektör: $\v D\times\mathbf{a}_\theta=\begin{vmatrix}\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\-5&-0.043&100\\0&1&0\end{vmatrix}=-100\,\mathbf{a}_r-5\,\mathbf{a}_\phi$.<br>
Birim vektör: $\mathbf{a}=\dfrac{-100\,\mathbf{a}_r-5\,\mathbf{a}_\phi}{\sqrt{100^2+5^2}}=-0.9988\,\mathbf{a}_r-0.0499\,\mathbf{a}_\phi$.`);

/* ---- Practice Exercise ---- */
Q2("PE2.1", G_PE, "Kitap Practice Exercise 2.1 · Slayt Örnek 2.2 (s.57)", 14, String.raw`(a) $P(1,3,5)$, $T(0,-4,3)$ ve $S(-3,-4,-10)$ noktalarını kartezyenden silindirik ve küresel koordinatlara çevirin.<br>(b) $\v Q=\dfrac{\sqrt{x^2+y^2}}{\sqrt{x^2+y^2+z^2}}\,\ax-\dfrac{yz}{\sqrt{x^2+y^2+z^2}}\,\az$ vektörünü silindirik ve küresel koordinatlara dönüştürün.<br>(c) $\v Q$'yu $T$ noktasında üç koordinat sisteminde hesaplayın.`, String.raw`
(a) <b>$P(1,3,5)$:</b> $\rho=\sqrt{10}=3.162,\ \phi=\tan^{-1}3=71.56^\circ$; $r=\sqrt{35}=5.916,\ \theta=\tan^{-1}\dfrac{\sqrt{10}}{5}=32.31^\circ$ ⇒ $P(3.162,71.56^\circ,5)=P(5.916,32.31^\circ,71.56^\circ)$.<br>
<b>$T(0,-4,3)$:</b> $\rho=4,\ \phi=270^\circ$ ($x=0,\,y<0$); $r=5,\ \theta=\tan^{-1}\dfrac43=53.13^\circ$ ⇒ $T(4,270^\circ,3)=T(5,53.13^\circ,270^\circ)$.<br>
<b>$S(-3,-4,-10)$:</b> $\rho=5,\ \phi=233.1^\circ$ (3. bölge); $r=\sqrt{125}=11.18,\ \theta=\tan^{-1}\dfrac{5}{-10}=153.43^\circ$ ⇒ $S(5,233.1^\circ,-10)=S(11.18,153.43^\circ,233.1^\circ)$.<br>
(b) <b>Silindirik:</b> $\sqrt{x^2+y^2}=\rho$, $\sqrt{x^2+y^2+z^2}=\sqrt{\rho^2+z^2}$, $y=\rho\sin\phi$: $Q_x=\dfrac{\rho}{\sqrt{\rho^2+z^2}},\ Q_y=0,\ Q_z=-\dfrac{\rho z\sin\phi}{\sqrt{\rho^2+z^2}}$.<br>
$Q_\rho=Q_x\cos\phi,\ Q_\phi=-Q_x\sin\phi$ ⇒ $\v Q=\dfrac{\rho}{\sqrt{\rho^2+z^2}}\left(\cos\phi\,\mathbf{a}_\rho-\sin\phi\,\mathbf{a}_\phi-z\sin\phi\,\az\right)$.<br>
<b>Küresel:</b> $Q_x=\sin\theta,\ Q_z=-r\sin\theta\cdot\sin\phi\cos\theta$ ile $Q_r=Q_x\sin\theta\cos\phi+Q_z\cos\theta=\sin\theta\,(\sin\theta\cos\phi-r\cos^2\theta\sin\phi)$,<br>
$Q_\theta=Q_x\cos\theta\cos\phi-Q_z\sin\theta=\sin\theta\,(\cos\theta\cos\phi+r\sin\theta\cos\theta\sin\phi)$, &nbsp; $Q_\phi=-Q_x\sin\phi=-\sin\theta\sin\phi$.<br>
(c) $T(0,-4,3)$: $Q_x=\dfrac45=0.8,\ Q_z=-\dfrac{(-4)(3)}{5}=2.4$ ⇒ $\v Q=0.8\ax+2.4\az$.<br>
Silindirik ($\phi=270^\circ$): $\v Q=0.8\,\mathbf{a}_\phi+2.4\,\az$. &nbsp; Küresel: $\v Q=1.44\,\mathbf{a}_r-1.92\,\mathbf{a}_\theta+0.8\,\mathbf{a}_\phi$. &nbsp; (Her üçünde $|\v Q|=2.53$.)`);

Q2("PE2.2", G_PE, "Kitap Practice Exercise 2.2 · Slayt Alıştırma 2 (s.62)", 12, String.raw`Aşağıdaki vektörleri kartezyen koordinatlarda yazın:<br>(a) $\v A=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho\cos\phi\,\mathbf{a}_\phi+\rho\cos\phi\sin\phi\,\az$<br>(b) $\v B=r^2\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\phi$`, String.raw`
<b>(a)</b> $A_\rho=\rho z\sin\phi=yz,\ A_\phi=3\rho\cos\phi=3x,\ A_z=\rho\cos\phi\sin\phi=\dfrac{xy}{\sqrt{x^2+y^2}}$.<br>
$A_x=A_\rho\cos\phi-A_\phi\sin\phi=yz\dfrac{x}{\rho}-3x\dfrac{y}{\rho}=\dfrac{xy(z-3)}{\rho}$, &nbsp; $A_y=A_\rho\sin\phi+A_\phi\cos\phi=\dfrac{y^2z+3x^2}{\rho}$.<br>
$\v A=\dfrac{1}{\sqrt{x^2+y^2}}\left[xy(z-3)\,\ax+(zy^2+3x^2)\,\ay+xy\,\az\right]$<br>
<b>(b)</b> $B_r=r^2,\ B_\theta=0,\ B_\phi=\sin\theta$: $B_x=B_r\sin\theta\cos\phi-B_\phi\sin\phi$, &nbsp; $B_y=B_r\sin\theta\sin\phi+B_\phi\cos\phi$, &nbsp; $B_z=B_r\cos\theta$.<br>
$r\sin\theta=\rho,\ \cos\phi=x/\rho,\ \sin\phi=y/\rho,\ \sin\theta=\rho/r,\ \cos\theta=z/r$ ile:<br>
$B_x=r\,x-\dfrac{y}{r}$, &nbsp; $B_y=r\,y+\dfrac{x}{r}$, &nbsp; $B_z=r\,z$ &nbsp; ($r=\sqrt{x^2+y^2+z^2}$).<br>
Aynı sonuç kitapta $\dfrac{1}{r}\left[x\,r^2-y\right]$ biçiminde de yazılır: $\v B=\dfrac{1}{r}\left[(x r^2-y)\ax+(y r^2+x)\ay+z r^2\,\az\right]$.`);

Q2("PE2.3", G_PE, "Kitap Practice Exercise 2.3", 12, String.raw`$\v H=\rho z\cos\phi\,\mathbf{a}_\rho+e^{-2}\sin\dfrac{\phi}{2}\,\mathbf{a}_\phi+\rho^2\,\az$ alanı için $(1,\pi/3,0)$ noktasında bulun: (a) $\v H\cdot\ax$, (b) $\v H\times\mathbf{a}_\theta$, (c) $\v H$'nin $\rho=1$ yüzeyine dik vektör bileşeni, (d) $\v H$'nin $z=0$ düzlemine teğet skaler bileşeni.`, String.raw`
Noktada $z=0$: $H_\rho=0$, &nbsp; $H_\phi=e^{-2}\sin\dfrac{\pi}{6}=0.1353\cdot0.5=0.06767$, &nbsp; $H_z=\rho^2=1$. Yani $\v H=0.06767\,\mathbf{a}_\phi+\az$.<br>
(a) $\v H\cdot\ax=H_\rho\cos\phi-H_\phi\sin\phi=-0.06767\cdot0.866=-0.0586$.<br>
(b) $z=0$ ve $\rho=1$ ⇒ $\theta=90^\circ$: $\mathbf{a}_\theta=\cos\theta\,\mathbf{a}_\rho-\sin\theta\,\az=-\az$.<br>
$\v H\times\mathbf{a}_\theta=-(0.06767\,\mathbf{a}_\phi+\az)\times\az=-0.06767\,(\mathbf{a}_\phi\times\az)=-0.06767\,\mathbf{a}_\rho$.<br>
(c) $\rho=1$ yüzeyinin normali $\mathbf{a}_\rho$; $H_\rho=0$ ⇒ normal bileşen $=0\,\mathbf{a}_\rho$.<br>
(d) $z=0$ düzlemine teğet bileşen $\mathbf{a}_\rho,\mathbf{a}_\phi$ yönündedir: $\sqrt{H_\rho^2+H_\phi^2}=0.06767$.`);

Q2("PE2.4", G_PE, "Kitap Practice Exercise 2.4 · Slayt Alıştırma 3 (s.62)", 10, String.raw`$\v A=3\,\mathbf{a}_r+2\,\mathbf{a}_\theta-6\,\mathbf{a}_\phi$ ve $\v B=4\,\mathbf{a}_r+3\,\mathbf{a}_\phi$ ise bulun: (a) $\v A\cdot\v B$, (b) $|\v A\times\v B|$, (c) $\v A$'nın $(1,\pi/3,5\pi/4)$ noktasında $\az$ boyunca vektör bileşeni.`, String.raw`
(a) Aynı noktadaki vektörlerde taban aynıdır ⇒ bileşen bileşen çarpılır: $\v A\cdot\v B=12+0-18=-6$.<br>
(b) $\v A\times\v B=\begin{vmatrix}\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\3&2&-6\\4&0&3\end{vmatrix}=(6,\,-33,\,-8)$ ⇒ $|\v A\times\v B|=\sqrt{36+1089+64}=34.48$.<br>
(c) $\az=\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta$. $\theta=\pi/3$: $\v A\cdot\az=3\cos60^\circ-2\sin60^\circ=1.5-1.732=-0.232$.<br>
Vektör bileşen: $(\v A\cdot\az)\az=-0.232\,(0.5\,\mathbf{a}_r-0.866\,\mathbf{a}_\theta)=-0.116\,\mathbf{a}_r+0.201\,\mathbf{a}_\theta$.`);

/* ---- Slayt alıştırmaları ---- */
Q2("S2-1", G_SL, "Slayt Alıştırma 1 (s.61)", 8, String.raw`$\v A=\dfrac{k}{\rho^2}\,\mathbf{a}_\rho+5\sin2\phi\,\az$ vektörünü dikdörtgen (kartezyen) koordinat sisteminde ifade edin ($k$ skaler bir sayı).`, String.raw`
$A_\rho=\dfrac{k}{\rho^2},\ A_\phi=0,\ A_z=5\sin2\phi$. Silindirik → kartezyen matrisi:<br>
$A_x=A_\rho\cos\phi=\dfrac{k\cos\phi}{\rho^2},\quad A_y=A_\rho\sin\phi=\dfrac{k\sin\phi}{\rho^2},\quad A_z=5\sin2\phi=10\sin\phi\cos\phi$.<br>
$\rho=\sqrt{x^2+y^2},\ \cos\phi=\dfrac{x}{\rho},\ \sin\phi=\dfrac{y}{\rho}$ yazılınca:<br>
$\v A=\dfrac{kx}{(x^2+y^2)^{3/2}}\,\ax+\dfrac{ky}{(x^2+y^2)^{3/2}}\,\ay+\dfrac{10xy}{x^2+y^2}\,\az$.`);

Q2("S2-4", G_SL, "Slayt Alıştırma 4 (s.63)", 14, String.raw`Aşağıdaki vektörleri silindirik ve küresel koordinatlara dönüştürün:<br>(a) $\v D=(x+z)\,\ay$<br>(b) $\v E=(y^2-x^2)\,\ax+xyz\,\ay+(x^2-z^2)\,\az$`, String.raw`
<b>(a) Silindirik:</b> $D_\rho=D_y\sin\phi,\ D_\phi=D_y\cos\phi,\ D_z=0$ ve $x=\rho\cos\phi$:<br>
$\v D=(\rho\cos\phi+z)\sin\phi\ \mathbf{a}_\rho+(\rho\cos\phi+z)\cos\phi\ \mathbf{a}_\phi$.<br>
<b>Küresel:</b> $D_y=x+z=r(\sin\theta\cos\phi+\cos\theta)$; $D_r=D_y\sin\theta\sin\phi$, $D_\theta=D_y\cos\theta\sin\phi$, $D_\phi=D_y\cos\phi$:<br>
$\v D=r(\sin\theta\cos\phi+\cos\theta)\left[\sin\theta\sin\phi\ \mathbf{a}_r+\cos\theta\sin\phi\ \mathbf{a}_\theta+\cos\phi\ \mathbf{a}_\phi\right]$.<br>
<b>(b) Silindirik:</b> $E_x=\rho^2(\sin^2\phi-\cos^2\phi)=-\rho^2\cos2\phi,\ E_y=\rho^2z\sin\phi\cos\phi,\ E_z=\rho^2\cos^2\phi-z^2$.<br>
$E_\rho=E_x\cos\phi+E_y\sin\phi=\rho^2\cos\phi\,(z\sin^2\phi-\cos2\phi)$<br>
$E_\phi=-E_x\sin\phi+E_y\cos\phi=\rho^2\sin\phi\,(\cos2\phi+z\cos^2\phi)$, &nbsp; $E_z=\rho^2\cos^2\phi-z^2$.<br>
<b>Küresel:</b> $x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$ ile $E_x=-r^2\sin^2\theta\cos2\phi,\ E_y=r^3\sin^2\theta\cos\theta\sin\phi\cos\phi,\ E_z=r^2(\sin^2\theta\cos^2\phi-\cos^2\theta)$ bulunur; sonra<br>
$E_r=E_x\sin\theta\cos\phi+E_y\sin\theta\sin\phi+E_z\cos\theta$, &nbsp; $E_\theta=E_x\cos\theta\cos\phi+E_y\cos\theta\sin\phi-E_z\sin\theta$, &nbsp; $E_\phi=-E_x\sin\phi+E_y\cos\phi$ ile bileşenler yazılır.`);

Q2("S2-5", G_SL, "Slayt Alıştırma 5 (s.63)", 12, String.raw`Aşağıdaki vektörleri kartezyen koordinatlara dönüştürün:<br>(a) $\v A=\rho(z^2+1)\,\mathbf{a}_\rho-\rho z\cos\phi\,\mathbf{a}_\phi$<br>(b) $\v B=2r\sin\theta\cos\phi\,\mathbf{a}_r+r\cos\theta\cos\phi\,\mathbf{a}_\theta-r\sin\phi\,\mathbf{a}_\phi$`, String.raw`
<b>(a)</b> $A_x=A_\rho\cos\phi-A_\phi\sin\phi=\rho(z^2+1)\cos\phi+\rho z\cos\phi\sin\phi$, &nbsp; $A_y=A_\rho\sin\phi+A_\phi\cos\phi=\rho(z^2+1)\sin\phi-\rho z\cos^2\phi$, &nbsp; $A_z=0$.<br>
$\rho\cos\phi=x,\ \rho\sin\phi=y,\ \rho=\sqrt{x^2+y^2}$ ile:<br>
$\v A=\left[x(z^2+1)+\dfrac{xyz}{\sqrt{x^2+y^2}}\right]\ax+\left[y(z^2+1)-\dfrac{x^2z}{\sqrt{x^2+y^2}}\right]\ay$.<br>
<b>(b)</b> $B_x=B_r\sin\theta\cos\phi+B_\theta\cos\theta\cos\phi-B_\phi\sin\phi=r\cos^2\phi\,(2\sin^2\theta+\cos^2\theta)+r\sin^2\phi=r\,(1+\sin^2\theta\cos^2\phi)$<br>
$B_y=B_r\sin\theta\sin\phi+B_\theta\cos\theta\sin\phi+B_\phi\cos\phi=r\sin\phi\cos\phi\,(2\sin^2\theta+\cos^2\theta-1)=r\sin^2\theta\sin\phi\cos\phi$<br>
$B_z=B_r\cos\theta-B_\theta\sin\theta=r\sin\theta\cos\theta\cos\phi$.<br>
$r\sin\theta\cos\phi=x$ vb. kullanılınca ($r=\sqrt{x^2+y^2+z^2}$):<br>
$\v B=\dfrac{r^2+x^2}{r}\,\ax+\dfrac{xy}{r}\,\ay+\dfrac{xz}{r}\,\az$.`);

Q2("S2-6", G_SL, "Slayt Alıştırma 6 (s.63)", 12, String.raw`Aşağıdaki vektörleri kartezyen koordinatlara dönüştürün:<br>(a) $\v C=z\sin\phi\,\mathbf{a}_\rho-\rho\cos\phi\,\mathbf{a}_\phi+2\rho z\,\az$<br>(b) $\v D=\dfrac{\sin\theta}{r^2}\,\mathbf{a}_r+\dfrac{\cos\theta}{r^2}\,\mathbf{a}_\theta$`, String.raw`
<b>(a)</b> $C_x=C_\rho\cos\phi-C_\phi\sin\phi=(z+\rho)\sin\phi\cos\phi=\dfrac{(z+\rho)\,xy}{\rho^2}$<br>
$C_y=C_\rho\sin\phi+C_\phi\cos\phi=z\sin^2\phi-\rho\cos^2\phi=\dfrac{zy^2}{\rho^2}-\dfrac{x^2}{\rho}$, &nbsp; $C_z=2\rho z$ &nbsp; ($\rho=\sqrt{x^2+y^2}$).<br>
$\v C=\dfrac{(z+\rho)\,xy}{x^2+y^2}\,\ax+\left[\dfrac{zy^2}{x^2+y^2}-\dfrac{x^2}{\sqrt{x^2+y^2}}\right]\ay+2z\sqrt{x^2+y^2}\ \az$.<br>
<b>(b)</b> $D_x=D_r\sin\theta\cos\phi+D_\theta\cos\theta\cos\phi=\dfrac{\cos\phi}{r^2}(\sin^2\theta+\cos^2\theta)=\dfrac{\cos\phi}{r^2}$, &nbsp; $D_y=\dfrac{\sin\phi}{r^2}$,<br>
$D_z=D_r\cos\theta-D_\theta\sin\theta=\dfrac{\sin\theta\cos\theta-\cos\theta\sin\theta}{r^2}=0$.<br>
$\v D=\dfrac{x\,\ax+y\,\ay}{\sqrt{x^2+y^2}\,(x^2+y^2+z^2)}$ &nbsp; (yani $\v D=\mathbf{a}_\rho/r^2$).`);

Q2("S2-7", G_SL, "Slayt alıştırma (s.53)", 11, String.raw`Birim vektörlerin nokta çarpım özelliğini kullanarak şunların doğruluğunu gösterin: $\ax\cdot\mathbf{a}_\rho=\cos\phi,\ \ax\cdot\mathbf{a}_\phi=-\sin\phi,\ \ay\cdot\mathbf{a}_\rho=\sin\phi,\ \ay\cdot\mathbf{a}_\phi=\cos\phi,\ \ax\cdot\mathbf{a}_r=\sin\theta\cos\phi,\ \ax\cdot\mathbf{a}_\theta=\cos\theta\cos\phi,\ \ay\cdot\mathbf{a}_r=\sin\theta\sin\phi,\ \ay\cdot\mathbf{a}_\theta=\cos\theta\sin\phi,\ \az\cdot\mathbf{a}_r=\cos\theta,\ \az\cdot\mathbf{a}_\theta=-\sin\theta$.`, String.raw`
Şekilden: $\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay$, &nbsp; $\mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay$.<br>
$\ax\cdot\mathbf{a}_\rho=\cos\phi$, $\ \ax\cdot\mathbf{a}_\phi=-\sin\phi$, $\ \ay\cdot\mathbf{a}_\rho=\sin\phi$, $\ \ay\cdot\mathbf{a}_\phi=\cos\phi$ ✓ ($\ax\cdot\ax=1,\ \ax\cdot\ay=0$).<br>
Küresel birim vektörler $\rho z$ düzlemindeki dönmeyle: $\mathbf{a}_r=\sin\theta\,\mathbf{a}_\rho+\cos\theta\,\az$, &nbsp; $\mathbf{a}_\theta=\cos\theta\,\mathbf{a}_\rho-\sin\theta\,\az$.<br>
$\ax\cdot\mathbf{a}_r=\sin\theta\,(\ax\cdot\mathbf{a}_\rho)+0=\sin\theta\cos\phi$ &nbsp; $\ax\cdot\mathbf{a}_\theta=\cos\theta\cos\phi$<br>
$\ay\cdot\mathbf{a}_r=\sin\theta\sin\phi$ &nbsp; $\ay\cdot\mathbf{a}_\theta=\cos\theta\sin\phi$ &nbsp; $\az\cdot\mathbf{a}_r=\cos\theta$ &nbsp; $\az\cdot\mathbf{a}_\theta=-\sin\theta$ ✓.<br>
Bu çarpımlar dönüşüm matrislerinin elemanlarıdır (ör. $A_r=\v A\cdot\mathbf{a}_r$).`);

/* ---- Review Questions ---- */
Q2("RQ2.1", G_RQ, "Kitap Review Question 2.1", 6, String.raw`Eşitlik (2.17)'de verilen $\theta$ ve $\phi$ aralıkları tek olası aralıklar değildir. Aşağıdakilerin hepsi alternatif aralıktır, <b>biri/birkaçı hariç</b>:<br>(a) $0\le\theta<2\pi,\ 0\le\phi\le\pi$<br>(b) $0\le\theta<2\pi,\ 0\le\phi<2\pi$<br>(c) $-\pi\le\theta\le\pi,\ 0\le\phi\le\pi$<br>(d) $-\pi/2\le\theta\le\pi/2,\ 0\le\phi<2\pi$<br>(e) $0\le\theta\le\pi,\ -\pi\le\phi<\pi$<br>(f) $-\pi\le\theta<\pi,\ -\pi\le\phi<\pi$`, String.raw`
Standart: $0\le\theta\le\pi,\ 0\le\phi<2\pi$ (uzaydaki her nokta bir kez örtülür). Alternatif aralık da her noktayı <b>bir kez</b> örtmelidir.<br>
(b) ve (f)'de hem $\theta$ hem $\phi$ tam tur dolaşır; böylece her nokta iki kez örtülür (aynı nokta $(\theta,\phi)$ ve $(-\theta,\phi+\pi)$ ile gösterilir) ⇒ geçerli aralık değildir.<br>
<b>Cevap: (b) ve (f)</b> (kitap cevabı 2.1b,f).`);

Q2("RQ2.2", G_RQ, "Kitap Review Question 2.2", 6, String.raw`Kartezyen $(-3,4,-1)$ noktasında aşağıdakilerden hangisi <b>yanlıştır</b>?<br>(a) $\rho=-5$ &nbsp; (b) $r=\sqrt{26}$ &nbsp; (c) $\theta=\tan^{-1}\dfrac{5}{-1}$ &nbsp; (d) $\phi=\tan^{-1}\dfrac{4}{-3}$`, String.raw`
$\rho=\sqrt{9+16}=5$ (her zaman $\rho\ge0$), $r=\sqrt{9+16+1}=\sqrt{26}$, $\theta=\tan^{-1}\dfrac{\rho}{z}=\tan^{-1}\dfrac{5}{-1}$, $\phi=\tan^{-1}\dfrac{4}{-3}$.<br>
<b>(a) yanlıştır:</b> $\rho$ negatif olamaz.`);

Q2("RQ2.3", G_RQ, "Kitap Review Question 2.3", 6, String.raw`$(0,4,0)$ noktasında aşağıdakilerden hangisi geçerli <b>değildir</b>?<br>(a) $\mathbf{a}_\phi=-\ax$ &nbsp; (b) $\mathbf{a}_\theta=-\az$ &nbsp; (c) $\mathbf{a}_r=4\ay$ &nbsp; (d) $\mathbf{a}_\rho=\ay$`, String.raw`
Nokta: $\rho=4,\ \phi=90^\circ$; $r=4,\ \theta=90^\circ,\ \phi=90^\circ$.<br>
$\mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay=-\ax$ ✓ &nbsp; $\mathbf{a}_\theta=\cos\theta\cos\phi\,\ax+\cos\theta\sin\phi\,\ay-\sin\theta\,\az=-\az$ ✓ &nbsp; $\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay=\ay$ ✓.<br>
$\mathbf{a}_r=\ay$ (birim vektördür, büyüklüğü 1; $4\ay$ olamaz).<br>
<b>(c) geçerli değildir.</b>`);

Q2("RQ2.4", G_RQ, "Kitap Review Question 2.4", 5, String.raw`$\theta=30^\circ$ konisine birim normal vektör aşağıdakilerden hangisidir?<br>(a) $\mathbf{a}_r$ &nbsp; (b) $\mathbf{a}_\theta$ &nbsp; (c) $\mathbf{a}_\phi$ &nbsp; (d) hiçbiri`, String.raw`
$\theta=$ sabit yüzeyinde yalnız $r$ ve $\phi$ değişir; $\theta$ artarken yüzeyden uzaklaşılır ⇒ yüzeye dik yön $\mathbf{a}_\theta$'dır (kural: $n=$ sabit yüzeyinin normali $\pm\mathbf{a}_n$).<br>
<b>(b) $\mathbf{a}_\theta$</b>.`);

Q2("RQ2.5", G_RQ, "Kitap Review Question 2.5", 4, String.raw`Uzayın her noktasında $\mathbf{a}_\phi\cdot\mathbf{a}_\theta=1$ dir. (a) Doğru &nbsp; (b) Yanlış`, String.raw`
$\mathbf{a}_\phi$ ve $\mathbf{a}_\theta$ birbirine <b>diktir</b> (dik koordinat sistemi) ⇒ $\mathbf{a}_\phi\cdot\mathbf{a}_\theta=0\neq1$. &nbsp; <b>(b) Yanlış.</b>`);

Q2("RQ2.6", G_RQ, "Kitap Review Question 2.6", 6, String.raw`$\v H=4\,\mathbf{a}_\rho-3\,\mathbf{a}_\phi+5\,\az$ ise $(1,\pi/2,0)$ noktasında $\rho=1$ yüzeyine <b>paralel</b> (teğet) bileşeni nedir?<br>(a) $4\mathbf{a}_\rho$ &nbsp; (b) $5\az$ &nbsp; (c) $-3\mathbf{a}_\phi$ &nbsp; (d) $-3\mathbf{a}_\phi+5\az$ &nbsp; (e) $5\mathbf{a}_\phi+3\az$`, String.raw`
$\rho=1$ silindirinin normali $\mathbf{a}_\rho$'dur. Normal bileşen $4\mathbf{a}_\rho$; teğet bileşen geri kalanıdır:<br>
$\v H_t=\v H-4\mathbf{a}_\rho=-3\mathbf{a}_\phi+5\az$ &nbsp; ⇒ <b>(d)</b>.`);

Q2("RQ2.7", G_RQ, "Kitap Review Question 2.7", 6, String.raw`$\v G=20\,\mathbf{a}_r+50\,\mathbf{a}_\theta+40\,\mathbf{a}_\phi$ ise $(1,\pi/2,\pi/6)$ noktasında $\theta=\pi/2$ yüzeyine <b>dik</b> bileşeni nedir?<br>(a) $20\mathbf{a}_r$ &nbsp; (b) $50\mathbf{a}_\theta$ &nbsp; (c) $40\mathbf{a}_\phi$ &nbsp; (d) $20\mathbf{a}_r+40\mathbf{a}_\phi$ &nbsp; (e) $-40\mathbf{a}_r+20\mathbf{a}_\phi$`, String.raw`
$\theta=\pi/2$ yüzeyi ($xy$ düzlemi) için normal $\mathbf{a}_\theta$ ($=-\az$) olduğundan dik bileşen $G_\theta\,\mathbf{a}_\theta=50\,\mathbf{a}_\theta$ &nbsp; ⇒ <b>(b)</b>.`);

Q2("RQ2.8", G_RQ, "Kitap Review Question 2.8", 5, String.raw`$\rho=2$ ve $z=1$ yüzeylerinin kesiştiği yer nedir?<br>(a) sonsuz düzlem &nbsp; (b) yarı sonsuz düzlem &nbsp; (c) çember &nbsp; (d) silindir &nbsp; (e) koni`, String.raw`
$\rho=2$: $z$-ekseni çevresinde yarıçapı 2 olan silindir; $z=1$: $xy$ düzlemine paralel düzlem. Kesişim: $z=1$ yüksekliğinde yarıçapı 2 olan <b>çember</b> &nbsp; ⇒ <b>(c)</b>.`);

Q2("RQ2.9", G_RQ, "Kitap Review Question 2.9", 8, String.raw`Soldaki listeyi sağdaki listeyle eşleştirin (her cevap bir kez, birden fazla veya hiç kullanılmayabilir).<table class="mt"><tr><td>(a) $\theta=\pi/4$</td><td>(i) sonsuz düzlem</td></tr>
<tr><td>(b) $\phi=2\pi/3$</td><td>(ii) yarı sonsuz düzlem</td></tr>
<tr><td>(c) $x=-10$</td><td>(iii) çember</td></tr>
<tr><td>(d) $r=1,\ \theta=\pi/3,\ \phi=\pi/2$</td><td>(iv) yarım çember</td></tr>
<tr><td>(e) $\rho=5$</td><td>(v) doğru</td></tr>
<tr><td>(f) $\rho=3,\ \phi=5\pi/3$</td><td>(vi) koni</td></tr>
<tr><td>(g) $\rho=10,\ z=1$</td><td>(vii) silindir</td></tr>
<tr><td>(h) $r=4,\ \phi=\pi/6$</td><td>(viii) küre</td></tr>
<tr><td>(i) $r=5,\ \theta=\pi/3$</td><td>(ix) küp</td></tr>
<tr><td></td><td>(x) nokta</td></tr></table>`, String.raw`
(a) $\theta$ = sabit ⇒ <b>(vi) koni</b> &nbsp; (b) $\phi$ = sabit ⇒ <b>(ii) yarı sonsuz düzlem</b> &nbsp; (c) $x$ = sabit ⇒ <b>(i) sonsuz düzlem</b><br>
(d) üç yüzey (küre, koni, düzlem) kesişir ⇒ <b>(x) nokta</b> &nbsp; (e) $\rho$ = sabit ⇒ <b>(vii) silindir</b><br>
(f) silindir ∩ yarı düzlem ⇒ $z$ yönünde <b>(v) doğru</b> &nbsp; (g) silindir ∩ düzlem ⇒ <b>(iii) çember</b><br>
(h) küre ∩ yarı düzlem ⇒ <b>(iv) yarım çember</b> &nbsp; (i) küre ∩ koni ⇒ <b>(iii) çember</b>.`);

Q2("RQ2.10", G_RQ, "Kitap Review Question 2.10", 6, String.raw`Bir kama (wedge) $z=0,\ 30^\circ<\phi<60^\circ$ ile tanımlanıyor. Aşağıdakilerden hangisi <b>yanlıştır</b>?<br>(a) Kama $xy$ düzlemindedir. (b) Sonsuz uzunluktadır. (c) Kama üzerinde $0<\rho<\infty$ dır. (d) Kamaya birim normal $\pm\az$'dir. (e) Kama ne $x$ ne de $y$ eksenini içerir.`, String.raw`
$z=0$ ⇒ $xy$ düzlemi (a ✓). $\phi$ yalnız 30°–60° arasında, $\rho$ ise $0$'dan $\infty$'a gider (c ✓); normal $\pm\az$ (d ✓); sınırlar $\phi=0$ ($x$-ekseni) ve $\phi=90^\circ$ ($y$-ekseni) dışındadır (e ✓).<br>
(b) "sonsuz uzunlukta" ifadesi kitaba göre yanlıştır (kama açı bakımından sınırlı bir bölgedir, yalnız $\rho$ yönünde sınırsız uzanır). &nbsp; <b>Cevap: (b)</b> (kitap cevabı 2.10b).`);

/* ---- Problems (Kitap) ---- */
Q2("P2.1", G_PR, "Kitap Problem 2.1", 8, String.raw`Aşağıdaki kartezyen noktaları silindirik ve küresel koordinatlara çevirin: (a) $P(2,5,1)$ (b) $Q(-3,4,0)$ (c) $R(6,2,-4)$.`, String.raw`
(a) $\rho=\sqrt{29}=5.385,\ \phi=\tan^{-1}\dfrac52=68.2^\circ,\ z=1$; $\ r=\sqrt{30}=5.477,\ \theta=\cos^{-1}\dfrac{1}{5.477}=79.48^\circ$ ⇒ $P(5.385,68.2^\circ,1)=P(5.477,79.48^\circ,68.2^\circ)$.<br>
(b) $\rho=5,\ \phi=\tan^{-1}\dfrac{4}{-3}=126.87^\circ$ (2. bölge), $z=0$; $r=5,\ \theta=90^\circ$ ⇒ $Q(5,126.87^\circ,0)=Q(5,90^\circ,126.87^\circ)$.<br>
(c) $\rho=\sqrt{40}=6.325,\ \phi=18.43^\circ,\ z=-4$; $r=\sqrt{56}=7.483,\ \theta=\cos^{-1}\dfrac{-4}{7.483}=122.31^\circ$ ⇒ $R(6.325,18.43^\circ,-4)=R(7.483,122.31^\circ,18.43^\circ)$.`);

Q2("P2.2", G_PR, "Kitap Problem 2.2", 8, String.raw`Aşağıdaki noktaları kartezyen koordinatlarda yazın: (a) $P_1(2,30^\circ,5)$ (b) $P_2(1,90^\circ,-3)$ (c) $P_3(10,\pi/4,\pi/3)$ (d) $P_4(4,30^\circ,60^\circ)$.`, String.raw`
(a), (b) silindirik: $x=\rho\cos\phi,\ y=\rho\sin\phi$. (c), (d) küresel: $x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$.<br>
(a) $(2\cos30^\circ,\,2\sin30^\circ,\,5)=(1.732,\ 1,\ 5)$<br>
(b) $(1\cos90^\circ,\,1\sin90^\circ,\,-3)=(0,\ 1,\ -3)$<br>
(c) $(10\sin45^\circ\cos60^\circ,\ 10\sin45^\circ\sin60^\circ,\ 10\cos45^\circ)=(3.536,\ 6.124,\ 7.071)$<br>
(d) $(4\sin30^\circ\cos60^\circ,\ 4\sin30^\circ\sin60^\circ,\ 4\cos30^\circ)=(1,\ 1.732,\ 3.464)$.`);

Q2("P2.3", G_PR, "Kitap Problem 2.3", 6, String.raw`$P$ noktasının kartezyen koordinatları $(x=2,\ y=6,\ z=-4)$. (a) Silindirik koordinatları nelerdir? (b) Küresel koordinatları nelerdir?`, String.raw`
(a) $\rho=\sqrt{4+36}=6.325,\ \phi=\tan^{-1}\dfrac62=71.57^\circ,\ z=-4$ ⇒ $P(6.325,71.57^\circ,-4)$.<br>
(b) $r=\sqrt{4+36+16}=7.483,\ \theta=\cos^{-1}\dfrac{-4}{7.483}=122.31^\circ,\ \phi=71.57^\circ$ ⇒ $P(7.483,122.31^\circ,71.57^\circ)$.`);

Q2("P2.4", G_PR, "Kitap Problem 2.4", 6, String.raw`$Q$ noktasının silindirik koordinatları $\rho=5,\ \phi=120^\circ,\ z=1$. $Q$'yu kartezyen ve küresel koordinatlarda ifade edin.`, String.raw`
Kartezyen: $x=5\cos120^\circ=-2.5,\ y=5\sin120^\circ=4.330,\ z=1$ ⇒ $Q(-2.5,\ 4.330,\ 1)$.<br>
Küresel: $r=\sqrt{25+1}=5.099,\ \theta=\tan^{-1}\dfrac{5}{1}=78.69^\circ,\ \phi=120^\circ$ ⇒ $Q(5.099,78.69^\circ,120^\circ)$.`);

Q2("P2.5", G_PR, "Kitap Problem 2.5", 6, String.raw`Küresel koordinatlarda verilen $T(10,60^\circ,30^\circ)$ noktasını kartezyen ve silindirik koordinatlarda ifade edin.`, String.raw`
Kartezyen: $x=10\sin60^\circ\cos30^\circ=7.5,\ y=10\sin60^\circ\sin30^\circ=4.330,\ z=10\cos60^\circ=5$ ⇒ $T(7.5,\ 4.330,\ 5)$.<br>
Silindirik: $\rho=r\sin\theta=8.660,\ \phi=30^\circ,\ z=r\cos\theta=5$ ⇒ $T(8.660,30^\circ,5)$.`);

Q2("P2.6", G_PR, "Kitap Problem 2.6", 8, String.raw`(a) $V=xz-xy+yz$ ise $V$'yi silindirik koordinatlarda yazın.<br>(b) $U=x^2+2y^2+3z^2$ ise $U$'yu küresel koordinatlarda yazın.`, String.raw`
(a) $x=\rho\cos\phi,\ y=\rho\sin\phi$: $V=\rho z\cos\phi-\rho^2\cos\phi\sin\phi+\rho z\sin\phi$<br>
$V=\rho z(\cos\phi+\sin\phi)-\rho^2\sin\phi\cos\phi=\rho z(\cos\phi+\sin\phi)-\tfrac12\rho^2\sin2\phi$.<br>
(b) $U=r^2\sin^2\theta\cos^2\phi+2r^2\sin^2\theta\sin^2\phi+3r^2\cos^2\theta$<br>
$U=r^2\left[\sin^2\theta\,(1+\sin^2\phi)+3\cos^2\theta\right]=r^2\left(1+2\cos^2\theta+\sin^2\theta\sin^2\phi\right)$.`);

Q2("P2.7", G_PR, "Kitap Problem 2.7", 12, String.raw`Aşağıdaki vektörleri silindirik ve küresel sistemlere dönüştürün:<br>(a) $\v F=\dfrac{x\,\ax+y\,\ay+4\,\az}{\sqrt{x^2+y^2+z^2}}$<br>(b) $\v G=(x^2+y^2)\,\dfrac{x\,\ax+y\,\ay+z\,\az}{\sqrt{x^2+y^2+z^2}}$ &nbsp; (kitapta her terim ayrı kesirle yazılmış, aynı ifade)`, String.raw`
<b>(a)</b> $x\ax+y\ay=\rho\,\mathbf{a}_\rho$ olduğundan silindirik: $\v F=\dfrac{\rho\,\mathbf{a}_\rho+4\,\az}{\sqrt{\rho^2+z^2}}$.<br>
Küresel: $\rho=r\sin\theta,\ \mathbf{a}_\rho=\sin\theta\,\mathbf{a}_r+\cos\theta\,\mathbf{a}_\theta,\ \az=\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta$ ile<br>
$\v F=\left(\sin^2\theta+\dfrac{4\cos\theta}{r}\right)\mathbf{a}_r+\left(\sin\theta\cos\theta-\dfrac{4\sin\theta}{r}\right)\mathbf{a}_\theta$.<br>
<b>(b)</b> Köşeli parantez $\dfrac{x\ax+y\ay+z\az}{r}=\dfrac{\v r}{r}=\mathbf{a}_r$ ⇒ $\v G=\rho^2\,\mathbf{a}_r$.<br>
Küresel: $\v G=r^2\sin^2\theta\ \mathbf{a}_r$. Silindirik: $\mathbf{a}_r=\dfrac{\rho\,\mathbf{a}_\rho+z\,\az}{\sqrt{\rho^2+z^2}}$ ⇒ $\v G=\dfrac{\rho^2}{\sqrt{\rho^2+z^2}}\left(\rho\,\mathbf{a}_\rho+z\,\az\right)$.`);

Q2("P2.8", G_PR, "Kitap Problem 2.8", 8, String.raw`$\v B=\sqrt{x^2+y^2}\ \ax+\dfrac{y}{\sqrt{x^2+y^2}}\ \ay+z\,\az$ vektörünü silindirik koordinatlara dönüştürün.`, String.raw`
$B_x=\rho,\ B_y=\sin\phi,\ B_z=z$.<br>
$B_\rho=B_x\cos\phi+B_y\sin\phi=\rho\cos\phi+\sin^2\phi$<br>
$B_\phi=-B_x\sin\phi+B_y\cos\phi=-\rho\sin\phi+\sin\phi\cos\phi$<br>
$\v B=(\rho\cos\phi+\sin^2\phi)\,\mathbf{a}_\rho+(\sin\phi\cos\phi-\rho\sin\phi)\,\mathbf{a}_\phi+z\,\az$.`);

Q2("P2.9", G_PR, "Kitap Problem 2.9", 6, String.raw`$\v A=2\,\mathbf{a}_\rho+3\,\mathbf{a}_\phi+4\,\az$ vektörünü $(2,\pi/2,-1)$ noktasında kartezyen koordinatlara çevirin.`, String.raw`
$\phi=90^\circ$: $\cos\phi=0,\ \sin\phi=1$.<br>
$A_x=A_\rho\cos\phi-A_\phi\sin\phi=0-3=-3$, &nbsp; $A_y=A_\rho\sin\phi+A_\phi\cos\phi=2+0=2$, &nbsp; $A_z=4$.<br>
$\v A=-3\,\ax+2\,\ay+4\,\az$.`);

Q2("P2.10", G_PR, "Kitap Problem 2.10", 10, String.raw`Aşağıdaki vektörleri kartezyen koordinatlarda yazın:<br>(a) $\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-2z\,\az$<br>(b) $\v B=4r\cos\phi\,\mathbf{a}_r+r\,\mathbf{a}_\theta$`, String.raw`
<b>(a)</b> $A_x=\rho\sin\phi\cos\phi-\rho\cos\phi\sin\phi=0$, &nbsp; $A_y=\rho\sin^2\phi+\rho\cos^2\phi=\rho$, &nbsp; $A_z=-2z$.<br>
$\v A=\sqrt{x^2+y^2}\ \ay-2z\,\az$.<br>
<b>(b)</b> $B_x=B_r\sin\theta\cos\phi+B_\theta\cos\theta\cos\phi=r\cos\phi\,(4\sin\theta\cos\phi+\cos\theta)$, &nbsp; $B_y=r\sin\phi\,(4\sin\theta\cos\phi+\cos\theta)$, &nbsp; $B_z=4r\cos\phi\cos\theta-r\sin\theta$.<br>
$r\sin\theta\cos\phi=x,\ \cos\phi=x/\rho,\ \sin\phi=y/\rho,\ r\cos\theta=z,\ r\sin\theta=\rho$ ile:<br>
$\v B=\dfrac{(4x+z)\,(x\,\ax+y\,\ay)+(4xz-x^2-y^2)\,\az}{\sqrt{x^2+y^2}}$.`);

Q2("P2.11", G_PR, "Kitap Problem 2.11", 6, String.raw`$\v F=\dfrac{4\,\mathbf{a}_r}{r^2}$ vektör alanını kartezyen koordinatlarda yazın.`, String.raw`
$r\,\mathbf{a}_r=x\ax+y\ay+z\az$ ⇒ $\mathbf{a}_r=\dfrac{x\ax+y\ay+z\az}{\sqrt{x^2+y^2+z^2}}$ ve $r^2=x^2+y^2+z^2$.<br>
$\v F=\dfrac{4\,(x\,\ax+y\,\ay+z\,\az)}{(x^2+y^2+z^2)^{3/2}}$.`);

Q2("P2.12", G_PR, "Kitap Problem 2.12", 9, String.raw`$\v B=r\sin\theta\,\mathbf{a}_r-r^2\cos\phi\,\mathbf{a}_\phi$ ise (a) $B$'yi $(2,\pi/2,3\pi/2)$ noktasında bulun, (b) $\v B$'yi kartezyen koordinatlara çevirin.`, String.raw`
(a) $r=2,\ \theta=90^\circ,\ \phi=270^\circ$: $B_r=2\sin90^\circ=2,\ B_\phi=-4\cos270^\circ=0$ ⇒ $\v B=2\,\mathbf{a}_r$.<br>
$\mathbf{a}_r=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta)=(0,-1,0)$ ⇒ $\v B=-2\,\ay$.<br>
(b) $B_x=B_r\sin\theta\cos\phi-B_\phi\sin\phi=r\sin^2\theta\cos\phi+r^2\cos\phi\sin\phi$, &nbsp; $B_y=B_r\sin\theta\sin\phi+B_\phi\cos\phi=r\sin^2\theta\sin\phi-r^2\cos^2\phi$, &nbsp; $B_z=B_r\cos\theta=r\sin\theta\cos\theta$.<br>
$\rho=\sqrt{x^2+y^2}$, $r=\sqrt{x^2+y^2+z^2}$ ile:<br>
$B_x=\dfrac{x\rho}{r}+\dfrac{r^2xy}{\rho^2},\quad B_y=\dfrac{y\rho}{r}-\dfrac{r^2x^2}{\rho^2},\quad B_z=\dfrac{\rho z}{r}$.`);

Q2("P2.13", G_PR, "Kitap Problem 2.13", 8, String.raw`$\v B=x\,\az$ olsun. $\v B$'yi (a) silindirik koordinatlarda, (b) küresel koordinatlarda ifade edin.`, String.raw`
(a) $B_x=B_y=0,\ B_z=x=\rho\cos\phi$ ⇒ $B_\rho=B_\phi=0$: &nbsp; $\v B=\rho\cos\phi\ \az$.<br>
(b) $B_r=B_z\cos\theta,\ B_\theta=-B_z\sin\theta,\ B_\phi=0$ ve $x=r\sin\theta\cos\phi$:<br>
$\v B=r\sin\theta\cos\phi\,\left(\cos\theta\,\mathbf{a}_r-\sin\theta\,\mathbf{a}_\theta\right)$.`);

Q2("P2.14", G_PR, "Kitap Problem 2.14 (kitapta × yazılmış; nokta çarpımdır)", 10, String.raw`Aşağıdakileri ispatlayın:<br>(a) $\ax\cdot\mathbf{a}_\rho=\cos\phi,\ \ \ax\cdot\mathbf{a}_\phi=-\sin\phi,\ \ \ay\cdot\mathbf{a}_\rho=\sin\phi,\ \ \ay\cdot\mathbf{a}_\phi=\cos\phi$<br>(b) $\ax\cdot\mathbf{a}_r=\sin\theta\cos\phi,\ \ \ax\cdot\mathbf{a}_\theta=\cos\theta\cos\phi,\ \ \ay\cdot\mathbf{a}_r=\sin\theta\sin\phi$<br>(c) $\ay\cdot\mathbf{a}_\theta=\cos\theta\sin\phi,\ \ \az\cdot\mathbf{a}_r=\cos\theta,\ \ \az\cdot\mathbf{a}_\theta=-\sin\theta$`, String.raw`
Not: Kitapta işlemler yanlışlıkla "×" basılmış; sonuçlar skaler olduğundan bunlar nokta çarpımdır.<br>
(a) $\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay$, &nbsp; $\mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay$ olduğundan $\ax\cdot\mathbf{a}_\rho=\cos\phi$, $\ax\cdot\mathbf{a}_\phi=-\sin\phi$, $\ay\cdot\mathbf{a}_\rho=\sin\phi$, $\ay\cdot\mathbf{a}_\phi=\cos\phi$.<br>
(b) $\mathbf{a}_r=\sin\theta\cos\phi\,\ax+\sin\theta\sin\phi\,\ay+\cos\theta\,\az$ ve $\mathbf{a}_\theta=\cos\theta\cos\phi\,\ax+\cos\theta\sin\phi\,\ay-\sin\theta\,\az$ (şekil 2.5–2.6) ⇒ $\ax\cdot\mathbf{a}_r=\sin\theta\cos\phi$, $\ax\cdot\mathbf{a}_\theta=\cos\theta\cos\phi$, $\ay\cdot\mathbf{a}_r=\sin\theta\sin\phi$.<br>
(c) Aynı ifadelerden: $\ay\cdot\mathbf{a}_\theta=\cos\theta\sin\phi$, $\ \az\cdot\mathbf{a}_r=\cos\theta$, $\ \az\cdot\mathbf{a}_\theta=-\sin\theta$. ∎`);

Q2("P2.15", G_PR, "Kitap Problem 2.15", 11, String.raw`Aşağıdaki ifadeleri ispatlayın:<br>(a) $\mathbf{a}_\rho\times\mathbf{a}_\phi=\az,\ \ \az\times\mathbf{a}_\rho=\mathbf{a}_\phi,\ \ \mathbf{a}_\phi\times\az=\mathbf{a}_\rho$<br>(b) $\mathbf{a}_r\times\mathbf{a}_\theta=\mathbf{a}_\phi,\ \ \mathbf{a}_\theta\times\mathbf{a}_\phi=\mathbf{a}_r,\ \ \mathbf{a}_\phi\times\mathbf{a}_r=\mathbf{a}_\theta$`, String.raw`
(a) $\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay,\ \ \mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay$:<br>
$\mathbf{a}_\rho\times\mathbf{a}_\phi=\cos^2\phi\,(\ax\times\ay)-\sin^2\phi\,(\ay\times\ax)=(\cos^2\phi+\sin^2\phi)\,\az=\az$.<br>
$\az\times\mathbf{a}_\rho=\cos\phi\,(\az\times\ax)+\sin\phi\,(\az\times\ay)=\cos\phi\,\ay-\sin\phi\,\ax=\mathbf{a}_\phi$.<br>
$\mathbf{a}_\phi\times\az=-\sin\phi\,(\ax\times\az)+\cos\phi\,(\ay\times\az)=\sin\phi\,\ay+\cos\phi\,\ax=\mathbf{a}_\rho$.<br>
(b) $\mathbf{a}_r=\sin\theta\,\mathbf{a}_\rho+\cos\theta\,\az$, $\ \mathbf{a}_\theta=\cos\theta\,\mathbf{a}_\rho-\sin\theta\,\az$ ve (a) kullanılır ($\mathbf{a}_\rho\times\az=-\mathbf{a}_\phi$):<br>
$\mathbf{a}_r\times\mathbf{a}_\theta=-\sin^2\theta\,(\mathbf{a}_\rho\times\az)+\cos^2\theta\,(\az\times\mathbf{a}_\rho)=(\sin^2\theta+\cos^2\theta)\,\mathbf{a}_\phi=\mathbf{a}_\phi$.<br>
$\mathbf{a}_\theta\times\mathbf{a}_\phi=\cos\theta\,(\mathbf{a}_\rho\times\mathbf{a}_\phi)-\sin\theta\,(\az\times\mathbf{a}_\phi)=\cos\theta\,\az+\sin\theta\,\mathbf{a}_\rho=\mathbf{a}_r$.<br>
$\mathbf{a}_\phi\times\mathbf{a}_r=\sin\theta\,(\mathbf{a}_\phi\times\mathbf{a}_\rho)+\cos\theta\,(\mathbf{a}_\phi\times\az)=-\sin\theta\,\az+\cos\theta\,\mathbf{a}_\rho=\mathbf{a}_\theta$. ∎`);

Q2("P2.16", G_PR, "Kitap Problem 2.16", 12, String.raw`(a) Silindirik ve küresel koordinatlar arasındaki nokta dönüşümünün $r=\sqrt{\rho^2+z^2},\ \theta=\tan^{-1}\dfrac{\rho}{z},\ \phi=\phi$ (veya $\rho=r\sin\theta,\ z=r\cos\theta,\ \phi=\phi$) ile yapıldığını gösterin.<br>(b) Vektör dönüşümünün $\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}=\begin{bmatrix}\sin\theta&0&\cos\theta\\\cos\theta&0&-\sin\theta\\0&1&0\end{bmatrix}\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}$ ve tersi $\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}=\begin{bmatrix}\sin\theta&\cos\theta&0\\0&0&1\\\cos\theta&-\sin\theta&0\end{bmatrix}\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}$ olduğunu gösterin.`, String.raw`
(a) Şekil 2.6'dan $\rho$–$z$ düzleminde dik üçgen: hipotenüs $r$, $z$ ekseniyle açı $\theta$. $\rho=r\sin\theta,\ z=r\cos\theta$ ve $\phi$ ortaktır. Buradan $r^2=\rho^2+z^2$ ⇒ $r=\sqrt{\rho^2+z^2}$, $\tan\theta=\dfrac{\rho}{z}$ ⇒ $\theta=\tan^{-1}\dfrac{\rho}{z}$. ∎<br>
(b) Aynı düzlemde birim vektörler $\theta$ kadar dönmüş: $\mathbf{a}_r=\sin\theta\,\mathbf{a}_\rho+\cos\theta\,\az$, &nbsp; $\mathbf{a}_\theta=\cos\theta\,\mathbf{a}_\rho-\sin\theta\,\az$, &nbsp; $\mathbf{a}_\phi=\mathbf{a}_\phi$.<br>
$A_r=\v A\cdot\mathbf{a}_r=A_\rho\sin\theta+A_z\cos\theta$, &nbsp; $A_\theta=\v A\cdot\mathbf{a}_\theta=A_\rho\cos\theta-A_z\sin\theta$, &nbsp; $A_\phi=A_\phi$ ⇒ birinci matris.<br>
Matris diktir (satırları birbirine dik birim vektörler); tersi devriğidir ⇒ ikinci matris. ∎`);

Q2("P2.17", G_PR, "Kitap Problem 2.17", 6, String.raw`$P(2,0,-1)$ noktasında şu nokta çarpımları hesaplayın: (a) $\mathbf{a}_\rho\cdot\ax$ (b) $\mathbf{a}_\phi\cdot\ay$ (c) $\mathbf{a}_\rho\cdot\az$.`, String.raw`
$P$: $\rho=2,\ \phi=0$ ($y=0,\ x>0$).<br>
(a) $\mathbf{a}_\rho\cdot\ax=\cos\phi=\cos0=1$<br>
(b) $\mathbf{a}_\phi\cdot\ay=\cos\phi=1$<br>
(c) $\mathbf{a}_\rho\cdot\az=0$ (birbirine dik).`);

Q2("P2.18", G_PR, "Kitap Problem 2.18", 7, String.raw`$\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi+\rho\,\az$ ve $\v B=\rho\sin\phi\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-\rho\,\az$ vektör alanlarının her noktada birbirine dik olduğunu gösterin.`, String.raw`
Aynı noktada aynı taban kullanıldığından bileşen bileşen çarpılır:<br>
$\v A\cdot\v B=\rho^2\sin^2\phi+\rho^2\cos^2\phi-\rho^2=\rho^2-\rho^2=0$ ⇒ $\v A\perp\v B$ ($\rho\ne0$ olan her noktada). ∎`);

Q2("P2.19", G_PR, "Kitap Problem 2.19", 8, String.raw`$\v A=3\,\mathbf{a}_\rho+2\,\mathbf{a}_\phi+\az$ ve $\v B=5\,\mathbf{a}_\rho-8\,\az$ için bulun: (a) $\v A+\v B$, (b) $\v A\cdot\v B$, (c) $\v A\times\v B$, (d) $\v A$ ile $\v B$ arasındaki açı.`, String.raw`
(a) $\v A+\v B=8\,\mathbf{a}_\rho+2\,\mathbf{a}_\phi-7\,\az$.<br>
(b) $\v A\cdot\v B=15+0-8=7$.<br>
(c) $\v A\times\v B=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\3&2&1\\5&0&-8\end{vmatrix}=(-16,\ 29,\ -10)$ ⇒ $-16\,\mathbf{a}_\rho+29\,\mathbf{a}_\phi-10\,\az$.<br>
(d) $|\v A|=\sqrt{14},\ |\v B|=\sqrt{89}$ ⇒ $\cos\theta=\dfrac{7}{\sqrt{14\cdot89}}=0.1983$ ⇒ $\theta=78.57^\circ$.`);

Q2("P2.20", G_PR, "Kitap Problem 2.20", 8, String.raw`$\v G=3\rho\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-z^2\,\az$ ise $Q(3,-4,6)$ noktasında $\v G$'nin $\ax$ boyunca bileşenini bulun.`, String.raw`
$Q$: $\rho=5,\ \phi=\tan^{-1}\dfrac{-4}{3}=-53.13^\circ$ ($\cos\phi=0.6,\ \sin\phi=-0.8$), $z=6$.<br>
$G_\rho=15,\ G_\phi=5\cdot0.6=3,\ G_z=-36$.<br>
$G_x=\v G\cdot\ax=G_\rho\cos\phi-G_\phi\sin\phi=15(0.6)-3(-0.8)=9+2.4=11.4$.<br>
(Vektör bileşen: $11.4\,\ax$.)`);

Q2("P2.21", G_PR, "Kitap Problem 2.21", 8, String.raw`$\v G=yz\,\ax+xz\,\ay+xy\,\az$ olsun. $\v G$'yi silindirik koordinatlara dönüştürün.`, String.raw`
$x=\rho\cos\phi,\ y=\rho\sin\phi$ ⇒ $G_x=\rho z\sin\phi,\ G_y=\rho z\cos\phi,\ G_z=\rho^2\sin\phi\cos\phi$.<br>
$G_\rho=G_x\cos\phi+G_y\sin\phi=2\rho z\sin\phi\cos\phi=\rho z\sin2\phi$<br>
$G_\phi=-G_x\sin\phi+G_y\cos\phi=\rho z(\cos^2\phi-\sin^2\phi)=\rho z\cos2\phi$<br>
$G_z=\tfrac12\rho^2\sin2\phi$.<br>
$\v G=\rho z\sin2\phi\,\mathbf{a}_\rho+\rho z\cos2\phi\,\mathbf{a}_\phi+\tfrac12\rho^2\sin2\phi\,\az$.`);

Q2("P2.22", G_PR, "Kitap Problem 2.22", 11, String.raw`$(A_\rho,A_\phi,A_z)\to(A_x,A_y,A_z)$ dönüşümü [eş. (2.15)] eksiktir. $\cos\phi$ ve $\sin\phi$'yi $x,y,z$ cinsinden yazarak tamamlayın. Aynısını $(A_r,A_\theta,A_\phi)\to(A_x,A_y,A_z)$ dönüşümü [eş. (2.28)] için yapın.`, String.raw`
<b>Silindirik</b> ($\cos\phi=\dfrac{x}{\sqrt{x^2+y^2}},\ \sin\phi=\dfrac{y}{\sqrt{x^2+y^2}}$):<br>
$A_x=\dfrac{x\,A_\rho-y\,A_\phi}{\sqrt{x^2+y^2}},\quad A_y=\dfrac{y\,A_\rho+x\,A_\phi}{\sqrt{x^2+y^2}},\quad A_z=A_z$.<br>
<b>Küresel</b> ($\sin\theta=\dfrac{\sqrt{x^2+y^2}}{r},\ \cos\theta=\dfrac{z}{r}$, $r=\sqrt{x^2+y^2+z^2}$):<br>
$A_x=\dfrac{x}{r}A_r+\dfrac{xz}{r\sqrt{x^2+y^2}}A_\theta-\dfrac{y}{\sqrt{x^2+y^2}}A_\phi$<br>
$A_y=\dfrac{y}{r}A_r+\dfrac{yz}{r\sqrt{x^2+y^2}}A_\theta+\dfrac{x}{\sqrt{x^2+y^2}}A_\phi$<br>
$A_z=\dfrac{z}{r}A_r-\dfrac{\sqrt{x^2+y^2}}{r}A_\theta$.`);

Q2("P2.23", G_PR, "Kitap Problem 2.23", 12, String.raw`Practice Exercise 2.2'de $\v A=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho\cos\phi\,\mathbf{a}_\phi+\rho\cos\phi\sin\phi\,\az$ ve $\v B=r^2\mathbf{a}_r+\sin\theta\,\mathbf{a}_\phi$ verilmişti. $\v A$'yı küresel, $\v B$'yi silindirik koordinatlarda yazın; $\v A$'yı $(10,\pi/2,3\pi/4)$ ve $\v B$'yi $(2,\pi/6,1)$ noktasında hesaplayın.`, String.raw`
<b>$\v A$ küresel:</b> $\rho=r\sin\theta,\ z=r\cos\theta$: $A_\rho=r^2\sin\theta\cos\theta\sin\phi,\ A_\phi=3r\sin\theta\cos\phi,\ A_z=r\sin\theta\cos\phi\sin\phi$.<br>
$A_r=A_\rho\sin\theta+A_z\cos\theta=r\sin\theta\cos\theta\sin\phi\,(r\sin\theta+\cos\phi)$<br>
$A_\theta=A_\rho\cos\theta-A_z\sin\theta=r\sin\theta\sin\phi\,(r\cos^2\theta-\sin\theta\cos\phi)$, &nbsp; $A_\phi=3r\sin\theta\cos\phi$.<br>
<b>$(10,\pi/2,3\pi/4)$'te:</b> $\sin\theta=1,\ \cos\theta=0,\ \sin\phi=0.7071,\ \cos\phi=-0.7071$ ⇒ $A_r=0$, &nbsp; $A_\theta=10(0.7071)(0-(-0.7071))=5$, &nbsp; $A_\phi=-21.21$.<br>
$\v A=5\,\mathbf{a}_\theta-21.21\,\mathbf{a}_\phi$.<br>
<b>$\v B$ silindirik:</b> $\mathbf{a}_r=\sin\theta\,\mathbf{a}_\rho+\cos\theta\,\az$ ve $\sin\theta=\dfrac{\rho}{\sqrt{\rho^2+z^2}}$:<br>
$B_\rho=r^2\sin\theta=\rho\sqrt{\rho^2+z^2},\quad B_\phi=\dfrac{\rho}{\sqrt{\rho^2+z^2}},\quad B_z=r^2\cos\theta=z\sqrt{\rho^2+z^2}$.<br>
<b>$(2,\pi/6,1)$'de:</b> $\sqrt5=2.236$ ⇒ $\v B=4.472\,\mathbf{a}_\rho+0.894\,\mathbf{a}_\phi+2.236\,\az$.`);

Q2("P2.24", G_PR, "Kitap Problem 2.24", 12, String.raw`Aşağıdaki nokta çiftleri arasındaki uzaklığı hesaplayın:<br>(a) $(2,1,5)$ ve $(6,-1,2)$ &nbsp; (b) $(3,\pi/2,-1)$ ve $(5,3\pi/2,5)$ &nbsp; (c) $(10,\pi/4,3\pi/4)$ ve $(5,\pi/6,7\pi/4)$`, String.raw`
(a) Kartezyen: $d^2=(6-2)^2+(-1-1)^2+(2-5)^2=16+4+9=29$ ⇒ $d=5.385$.<br>
(b) Silindirik $(\rho,\phi,z)$: $d^2=\rho_2^2+\rho_1^2-2\rho_1\rho_2\cos(\phi_2-\phi_1)+(z_2-z_1)^2=25+9-30\cos\pi+36=100$ ⇒ $d=10$.<br>
(c) Küresel: $d^2=r_2^2+r_1^2-2r_1r_2\left[\cos\theta_2\cos\theta_1+\sin\theta_2\sin\theta_1\cos(\phi_2-\phi_1)\right]$<br>
$=25+100-100\left[\cos30^\circ\cos45^\circ+\sin30^\circ\sin45^\circ\cos\pi\right]=125-100\,(0.6124-0.3536)=99.12$ ⇒ $d=9.956$.`);

Q2("P2.25", G_PR, "Kitap Problem 2.25", 8, String.raw`$P(4,30^\circ,0)$ ve $Q(6,90^\circ,180^\circ)$ noktaları arasındaki uzaklığı hesaplayın (küresel koordinatlar $(r,\theta,\phi)$).`, String.raw`
Kartezyene çevirelim: $P=(4\sin30^\circ\cos0,\ 0,\ 4\cos30^\circ)=(2,\ 0,\ 3.464)$, &nbsp; $Q=(6\sin90^\circ\cos180^\circ,\ 0,\ 0)=(-6,\ 0,\ 0)$.<br>
$d=\sqrt{(-6-2)^2+0+(0-3.464)^2}=\sqrt{64+12}=\sqrt{76}=8.718$.<br>
(Küresel formül: $d^2=36+16-48[\cos90^\circ\cos30^\circ+\sin90^\circ\sin30^\circ\cos180^\circ]=52+24=76$ ✓.)`);

Q2("P2.26", G_PR, "Kitap Problem 2.26", 6, String.raw`$(0,4,-1)$ noktasında $\mathbf{a}_\rho$ ve $\mathbf{a}_\phi$'yi kartezyen koordinatlarda ifade edin.`, String.raw`
Nokta: $\phi=90^\circ$ ($x=0,\ y>0$).<br>
$\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay=\ay$, &nbsp; $\mathbf{a}_\phi=-\sin\phi\,\ax+\cos\phi\,\ay=-\ax$.`);

Q2("P2.27", G_PR, "Kitap Problem 2.27", 14, String.raw`$\v A=(2z-\sin\phi)\,\mathbf{a}_\rho+(4\rho+2\cos\phi)\,\mathbf{a}_\phi-3\rho z\,\az$ ve $\v B=\rho\cos\phi\,\mathbf{a}_\rho+\sin\phi\,\mathbf{a}_\phi+\az$ verilsin.<br>(a) $(1,60^\circ,-1)$ noktasında $\v A$ ile $\v B$ arasındaki (en küçük) açıyı bulun.<br>(b) $(1,90^\circ,0)$ noktasında her ikisine dik bir birim vektör bulun.`, String.raw`
(a) $\rho=1,\ \phi=60^\circ,\ z=-1$: $\v A=(-2-0.866,\ 4+1,\ 3)=(-2.866,\ 5,\ 3)$, &nbsp; $\v B=(0.5,\ 0.866,\ 1)$.<br>
$\v A\cdot\v B=-1.433+4.330+3=5.897$, $\ |\v A|=\sqrt{42.21}=6.497,\ |\v B|=\sqrt2=1.414$ ⇒ $\cos\theta=\dfrac{5.897}{9.188}=0.6418$ ⇒ $\theta=50.07^\circ$.<br>
(b) $\rho=1,\ \phi=90^\circ,\ z=0$: $\v A=(-1,\ 4,\ 0)$, &nbsp; $\v B=(0,\ 1,\ 1)$.<br>
$\v A\times\v B=\begin{vmatrix}\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\-1&4&0\\0&1&1\end{vmatrix}=(4,\ 1,\ -1)$, $\ |\cdot|=\sqrt{18}$.<br>
$\mathbf{a}_n=\pm\dfrac{4\,\mathbf{a}_\rho+\mathbf{a}_\phi-\az}{\sqrt{18}}=\pm(0.943\,\mathbf{a}_\rho+0.236\,\mathbf{a}_\phi-0.236\,\az)$.`);

Q2("P2.28", G_PR, "Kitap Problem 2.28", 12, String.raw`$\v A=2\ax+4\ay+10\az$ ve $\v B=-5\,\mathbf{a}_\rho+\mathbf{a}_\phi-3\,\az$ verilsin. $P(0,2,-5)$ noktasında bulun: (a) $\v A+\v B$ (b) $\v A$ ile $\v B$ arasındaki açı (c) $\v A$'nın $\v B$ boyunca skaler bileşeni.`, String.raw`
$P$'de $\phi=90^\circ$: $\mathbf{a}_\rho=\ay,\ \mathbf{a}_\phi=-\ax$ ⇒ $\v B=-5\ay-\ax-3\az=(-1,\,-5,\,-3)$.<br>
(a) $\v A+\v B=(1,\,-1,\,7)=\ax-\ay+7\az$.<br>
(b) $\v A\cdot\v B=-2-20-30=-52$, $\ |\v A|=\sqrt{120}=10.954,\ |\v B|=\sqrt{35}=5.916$ ⇒ $\cos\theta=\dfrac{-52}{64.81}=-0.8024$ ⇒ $\theta=143.4^\circ$.<br>
(c) $A_B=\dfrac{\v A\cdot\v B}{|\v B|}=\dfrac{-52}{5.916}=-8.79$.`);

Q2("P2.29", G_PR, "Kitap Problem 2.29", 7, String.raw`$\v B=\rho^2\sin\phi\,\mathbf{a}_\rho+(z-1)\cos\phi\,\mathbf{a}_\phi+z^2\,\az$ ise $(4,\pi/4,-1)$ noktasında $\v B\cdot\ax$ değerini bulun.`, String.raw`
$\rho=4,\ \phi=45^\circ,\ z=-1$: $B_\rho=16\sin45^\circ=11.314,\ B_\phi=(-2)\cos45^\circ=-1.414$.<br>
$\v B\cdot\ax=B_\rho\cos\phi-B_\phi\sin\phi=11.314(0.7071)-(-1.414)(0.7071)=8+1=9$.`);

Q2("P2.30", G_PR, "Kitap Problem 2.30", 14, String.raw`"Karışık" koordinat değişkenleriyle verilen alan: $\v G=\dfrac{x\cos\phi}{\rho}\,\ax+\dfrac{2yz}{\rho^2}\,\ay+\left(1-\dfrac{x^2}{\rho^2}\right)\az$. $\v G$'yi tamamen küresel sistemde ifade edin.`, String.raw`
Önce kartezyen bileşenler küresel değişkenlerle: $x=\rho\cos\phi,\ y=\rho\sin\phi,\ z/\rho=\cot\theta$ ⇒<br>
$G_x=\cos^2\phi,\quad G_y=2\sin\phi\cot\theta,\quad G_z=1-\cos^2\phi=\sin^2\phi$.<br>
$G_r=G_x\sin\theta\cos\phi+G_y\sin\theta\sin\phi+G_z\cos\theta=\sin\theta\cos^3\phi+2\sin^2\phi\cos\theta+\sin^2\phi\cos\theta$<br>
$G_r=\sin\theta\cos^3\phi+3\sin^2\phi\cos\theta$<br>
$G_\theta=G_x\cos\theta\cos\phi+G_y\cos\theta\sin\phi-G_z\sin\theta=\cos\theta\cos^3\phi+\dfrac{2\sin^2\phi\cos^2\theta}{\sin\theta}-\sin^2\phi\sin\theta$<br>
$G_\phi=-G_x\sin\phi+G_y\cos\phi=-\cos^2\phi\sin\phi+2\sin\phi\cos\phi\cot\theta$.<br>
$\v G=G_r\,\mathbf{a}_r+G_\theta\,\mathbf{a}_\theta+G_\phi\,\mathbf{a}_\phi$ (yukarıdaki bileşenlerle).`);

Q2("P2.31", G_PR, "Kitap Problem 2.31", 10, String.raw`Aşağıdaki yüzeylerin kesişimini tanımlayın:<br>(a) $x=2,\ y=5$ &nbsp; (b) $x=2,\ y=-1,\ z=10$ &nbsp; (c) $r=10,\ \theta=30^\circ$ &nbsp; (d) $\rho=5,\ \phi=40^\circ$ &nbsp; (e) $\phi=60^\circ,\ z=10$ &nbsp; (f) $r=5,\ \phi=90^\circ$`, String.raw`
(a) İki dik düzlem ⇒ $z$-eksenine paralel, $(2,5,z)$ <b>doğrusu</b>.<br>
(b) Üç düzlem ⇒ <b>nokta</b> $(2,-1,10)$.<br>
(c) Küre ∩ koni ⇒ $z=10\cos30^\circ=8.66$ yüksekliğinde, yarıçapı $10\sin30^\circ=5$ olan <b>çember</b>.<br>
(d) Silindir ∩ yarım düzlem ⇒ $z$ yönünde sonsuz <b>doğru</b> ($x=5\cos40^\circ,\ y=5\sin40^\circ$).<br>
(e) Yarım düzlem ∩ düzlem ⇒ $z=10$ düzleminde, $z$-ekseninden başlayarak $\phi=60^\circ$ yönünde <b>yarı sonsuz doğru</b>.<br>
(f) Küre ∩ yarım düzlem ($yz$ düzleminin $y>0$ yarısı) ⇒ yarıçapı 5 olan <b>yarım çember</b>.`);

Q2("P2.32", G_PR, "Kitap Problem 2.32", 14, String.raw`$\v J=r\sin\theta\cos\phi\,\mathbf{a}_r-\cos2\theta\sin\phi\,\mathbf{a}_\theta+\tan\dfrac{\theta}{2}\ln r\,\mathbf{a}_\phi$ olsun. $T(2,\pi/2,3\pi/2)$ noktasında $\v J$'nin şu doğrultudaki vektör bileşenini bulun:<br>(a) $\az$'ye paralel &nbsp; (b) $\phi=3\pi/2$ yüzeyine normal &nbsp; (c) $r=2$ küresel yüzeyine teğet &nbsp; (d) $y=-2,\ z=0$ doğrusuna paralel`, String.raw`
$r=2,\ \theta=90^\circ,\ \phi=270^\circ$: $J_r=2\cdot1\cdot\cos270^\circ=0$, $\ J_\theta=-\cos180^\circ\sin270^\circ=-1$, $\ J_\phi=\tan45^\circ\ln2=0.693$.<br>
$\v J=-\mathbf{a}_\theta+0.693\,\mathbf{a}_\phi$. $\ T$'de $\mathbf{a}_\theta=-\az,\ \mathbf{a}_\phi=\ax,\ \mathbf{a}_r=-\ay$ ⇒ $\v J=0.693\,\ax+\az$.<br>
(a) $(\v J\cdot\az)\az=\az$ (aynı zamanda $-\mathbf{a}_\theta$).<br>
(b) Normal $\mathbf{a}_\phi$ (kartezyen $\ax$): bileşen $J_\phi\,\mathbf{a}_\phi=0.693\,\mathbf{a}_\phi$.<br>
(c) Teğet = $\v J-J_r\mathbf{a}_r=-\mathbf{a}_\theta+0.693\,\mathbf{a}_\phi$ ($J_r=0$ olduğundan $\v J$'nin tamamı).<br>
(d) $y=-2,\ z=0$ doğrusu $x$-eksenine paraleldir ⇒ $(\v J\cdot\ax)\ax=0.693\,\ax\ (=0.693\,\mathbf{a}_\phi)$.`);

Q2("P2.33", G_PR, "Kitap Problem 2.33", 7, String.raw`$\v H=\rho^2\cos\phi\,\mathbf{a}_\rho-\rho\sin\phi\,\mathbf{a}_\phi$ ise $P(2,60^\circ,-1)$ noktasında $\v H\cdot\ax$ değerini bulun.`, String.raw`
$H_\rho=4\cos60^\circ=2,\ \ H_\phi=-2\sin60^\circ=-1.732$.<br>
$\v H\cdot\ax=H_\rho\cos\phi-H_\phi\sin\phi=2(0.5)+1.732(0.866)=1+1.5=2.5$.`);

Q2("P2.34", G_PR, "Kitap Problem 2.34", 8, String.raw`$\v r=x\,\ax+y\,\ay+z\,\az$ ise aşağıdakilerin tanımladığı yüzeyi anlatın:<br>(a) $\v r\cdot\ax+\v r\cdot\ay=5$ &nbsp; (b) $|\v r\times\az|=10$`, String.raw`
(a) $\v r\cdot\ax=x,\ \v r\cdot\ay=y$ ⇒ $x+y=5$: $z$-eksenine paralel, $(5,0,z)$ ve $(0,5,z)$ noktalarından geçen <b>düzlem</b>.<br>
(b) $\v r\times\az=(y,\,-x,\,0)$ ⇒ $|\v r\times\az|=\sqrt{x^2+y^2}=\rho=10$: $z$-ekseni çevresinde yarıçapı 10 olan sonsuz <b>silindir</b>.`);
})();
