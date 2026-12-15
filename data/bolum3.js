/* BÖLÜM 3 · VEKTÖR ANALİZİ — kaynak: Sadiku, Elements of Electromagnetics, Bölüm 3 (+ hocanın slayt örnekleri s.64–123)
   Bu dosya: konu içi örnekler, Practice Exercise ve Review Questions. Problems → bolum3b/c/d.js
   Matematik KaTeX ile: $...$ satır içi. Makrolar: \v{A} kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.questions3 = [];
(function () {
const Q3 = (id, group, src, h, text, ans) => EMAT.questions3.push({ id, ch:3, group, src, h, text, ans });
const G_EX = "Konu içi örnekler (Kitap)", G_PE = "Practice Exercise (Kitap)", G_RQ = "Review Questions (Kitap)";

/* ---- Konu içi örnekler ---- */
Q3("Ex3.1", G_EX, "Kitap Örnek 3.1 · Slayt Örnek 3.1 (s.65–70)", 12, String.raw`Şekil 3.7'deki nesne yarıçapı 5, yüksekliği 10 olan çeyrek silindirdir:<br>$A(5,0,0),\ B(0,5,0)$,<br>$C(0,5,10),\ D(5,0,10)$,<br>$O$ başlangıç noktası, $F(0,0,10)$. Hesaplayın: (a) $BC$ uzunluğu, (b) $CD$ uzunluğu, (c) $ABCD$ yüzeyinin alanı, (d) $ABO$ yüzeyinin alanı, (e) $AOFD$ yüzeyinin alanı, (f) $ABDCFO$ hacmi.`, String.raw`
Nesne silindirik simetriktir ⇒ silindirik koordinatlar: $A(5,0^\circ,0),\ B(5,\pi/2,0),\ C(5,\pi/2,10),\ D(5,0^\circ,10)$.<br>
(a) $BC$ boyunca $d\mathbf{l}=dz\,\az$: $BC=\int_0^{10}dz=10$.<br>
(b) $CD$ boyunca $\rho=5$: $d\mathbf{l}=\rho\,d\phi\,\mathbf{a}_\phi$ ⇒ $CD=\int_0^{\pi/2}5\,d\phi=2.5\pi=7.854$.<br>
(c) $ABCD$ ($\rho=5$ yan yüzey): $S=\int_0^{10}\!\!\int_0^{\pi/2}\rho\,d\phi\,dz=5\cdot\dfrac{\pi}{2}\cdot10=25\pi=78.54$.<br>
(d) $ABO$ ($z=0$ çeyrek daire): $S=\int_0^{\pi/2}\!\!\int_0^5\rho\,d\rho\,d\phi=\dfrac{25}{2}\cdot\dfrac{\pi}{2}=\dfrac{25\pi}{4}=19.63$.<br>
(e) $AOFD$ ($\phi=0$ dikdörtgen): $S=\int_0^{10}\!\!\int_0^5d\rho\,dz=50$.<br>
(f) $V=\int\rho\,d\rho\,d\phi\,dz=\dfrac{25}{2}\cdot\dfrac{\pi}{2}\cdot10=\dfrac{125\pi}{2}=196.3$.`);

Q3("Ex3.3", G_EX, "Kitap Örnek 3.3 · Slayt Örnek 3.5 (s.89–92)", 12, String.raw`Aşağıdaki skaler alanların gradyanını bulun:<br>(a) $V=e^{-z}\sin2x\cosh y$<br>(b) $U=\rho^2z\cos2\phi$<br>(c) $W=10\,r\sin^2\theta\cos\phi$`, String.raw`
(a) Kartezyen: $\nabla V=\dfrac{\partial V}{\partial x}\ax+\dfrac{\partial V}{\partial y}\ay+\dfrac{\partial V}{\partial z}\az$<br>
$\nabla V=2e^{-z}\cos2x\cosh y\ \ax+e^{-z}\sin2x\sinh y\ \ay-e^{-z}\sin2x\cosh y\ \az$.<br>
(b) Silindirik: $\nabla U=\dfrac{\partial U}{\partial\rho}\mathbf{a}_\rho+\dfrac1\rho\dfrac{\partial U}{\partial\phi}\mathbf{a}_\phi+\dfrac{\partial U}{\partial z}\az$<br>
$\nabla U=2\rho z\cos2\phi\ \mathbf{a}_\rho-2\rho z\sin2\phi\ \mathbf{a}_\phi+\rho^2\cos2\phi\ \az$.<br>
(c) Küresel: $\nabla W=\dfrac{\partial W}{\partial r}\mathbf{a}_r+\dfrac1r\dfrac{\partial W}{\partial\theta}\mathbf{a}_\theta+\dfrac{1}{r\sin\theta}\dfrac{\partial W}{\partial\phi}\mathbf{a}_\phi$<br>
$\nabla W=10\sin^2\theta\cos\phi\ \mathbf{a}_r+20\sin\theta\cos\theta\cos\phi\ \mathbf{a}_\theta-10\sin\theta\sin\phi\ \mathbf{a}_\phi$.`);

Q3("Ex3.5", G_EX, "Kitap Örnek 3.5", 11, String.raw`$x=y=2z$ doğrusu ile $x^2+y^2+2z^2=10$ elipsoidinin kesişim noktasını bulun ve bu noktada doğru ile elipsoid yüzeyinin (teğet düzlemin) arasındaki açıyı hesaplayın.`, String.raw`
Doğru: $\v r=(2t,\,2t,\,t)$. Elipsoide yazarsak $4t^2+4t^2+2t^2=10$ ⇒ $t=1$ ⇒ kesişim noktası $(2,2,1)$.<br>
$f=x^2+y^2+2z^2-10$ ⇒ $\nabla f=2x\,\ax+2y\,\ay+4z\,\az=(4,4,4)$ ⇒ birim normal $\mathbf{a}_n=\dfrac{\ax+\ay+\az}{\sqrt3}$.<br>
Doğrunun yönü $\mathbf{a}_l=\dfrac{(2,2,1)}{3}$: $\cos\theta=\mathbf{a}_n\cdot\mathbf{a}_l=\dfrac{5}{3\sqrt3}=0.9623$ ⇒ $\theta=15.8^\circ$ (normalle açı).<br>
Doğru ile yüzey arasındaki açı: $90^\circ-15.8^\circ=74.2^\circ$.`);

Q3("Ex3.6", G_EX, "Kitap Örnek 3.6 · Slayt Örnek 3.8 (s.97–104)", 12, String.raw`Aşağıdaki vektör alanlarının diverjansını bulun:<br>(a) $\v P=x^2yz\,\ax+xz\,\az$<br>(b) $\v Q=\rho\sin\phi\,\mathbf{a}_\rho+\rho^2z\,\mathbf{a}_\phi+z\cos\phi\,\az$<br>(c) $\v T=\dfrac{1}{r^2}\cos\theta\,\mathbf{a}_r+r\sin\theta\cos\phi\,\mathbf{a}_\theta+\cos\theta\,\mathbf{a}_\phi$`, String.raw`
(a) $\nabla\cdot\v P=\dfrac{\partial(x^2yz)}{\partial x}+0+\dfrac{\partial(xz)}{\partial z}=2xyz+x=x(2yz+1)$.<br>
(b) $\nabla\cdot\v Q=\dfrac1\rho\dfrac{\partial(\rho\cdot\rho\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(\rho^2z)}{\partial\phi}+\dfrac{\partial(z\cos\phi)}{\partial z}=2\sin\phi+0+\cos\phi$.<br>
(c) $\nabla\cdot\v T=\dfrac1{r^2}\dfrac{\partial(\cos\theta)}{\partial r}+\dfrac1{r\sin\theta}\dfrac{\partial(r\sin^2\theta\cos\phi)}{\partial\theta}+\dfrac{1}{r\sin\theta}\dfrac{\partial(\cos\theta)}{\partial\phi}=0+2\cos\theta\cos\phi+0$<br>
$=2\cos\theta\cos\phi$.`);

Q3("Ex3.7", G_EX, "Kitap Örnek 3.7 · Slayt Örnek 3.9 (s.100–102)", 14, String.raw`$\v G=10e^{-2z}\left(\rho\,\mathbf{a}_\rho+\az\right)$ ise $\rho=1,\ 0\le z\le1$ silindirinin tüm yüzeyinden dışarı akıyı bulun. Sonucu diverjans teoremi ile doğrulayın.`, String.raw`
<b>Yüzey integrali</b> ($\Psi=\Psi_t+\Psi_b+\Psi_s$):<br>
Üst ($z=1,\ d\v S=\rho\,d\rho\,d\phi\,\az$): $\Psi_t=\int_0^{2\pi}\!\!\int_0^1 10e^{-2}\rho\,d\rho\,d\phi=10\pi e^{-2}$.<br>
Alt ($z=0,\ d\v S=-\rho\,d\rho\,d\phi\,\az$): $\Psi_b=-\int_0^{2\pi}\!\!\int_0^1 10\rho\,d\rho\,d\phi=-10\pi$.<br>
Yan ($\rho=1,\ d\v S=\rho\,d\phi\,dz\,\mathbf{a}_\rho$): $\Psi_s=\int_0^1\!\!\int_0^{2\pi}10e^{-2z}\rho\cdot\rho\,d\phi\,dz=20\pi\cdot\dfrac{1-e^{-2}}{2}=10\pi(1-e^{-2})$.<br>
$\Psi=10\pi e^{-2}-10\pi+10\pi-10\pi e^{-2}=0$.<br>
<b>Diverjans teoremi:</b> $\nabla\cdot\v G=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(10\rho^2e^{-2z}\right)+\dfrac{\partial}{\partial z}\left(10e^{-2z}\right)=20e^{-2z}-20e^{-2z}=0$ ⇒ $\int\nabla\cdot\v G\,dv=0$ ✓.`);

Q3("Ex3.10", G_EX, "Kitap Örnek 3.10", 8, String.raw`Herhangi bir $\v A$ vektör alanı için $\nabla\cdot(\nabla\times\v A)=0$ olduğunu gösterin (rotasyonelin diverjansı sıfırdır).`, String.raw`
Kartezyen koordinatlarda:<br>
$\nabla\times\v A=\left(\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}\right)\ax+\left(\dfrac{\partial A_x}{\partial z}-\dfrac{\partial A_z}{\partial x}\right)\ay+\left(\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}\right)\az$<br>
$\nabla\cdot(\nabla\times\v A)=\dfrac{\partial^2A_z}{\partial x\partial y}-\dfrac{\partial^2A_y}{\partial x\partial z}+\dfrac{\partial^2A_x}{\partial y\partial z}-\dfrac{\partial^2A_z}{\partial y\partial x}+\dfrac{\partial^2A_y}{\partial z\partial x}-\dfrac{\partial^2A_x}{\partial z\partial y}=0$<br>
(karışık türevler sırasız eşittir, terimler ikişer ikişer sadeleşir). ∎`);

Q3("Ex3.11", G_EX, "Kitap Örnek 3.11 · Slayt Örnek 3.14 (s.115–119)", 12, String.raw`Örnek 3.3'teki skaler alanların Laplasyenini bulun: (a) $V=e^{-z}\sin2x\cosh y$, (b) $U=\rho^2z\cos2\phi$, (c) $W=10r\sin^2\theta\cos\phi$.`, String.raw`
(a) $\nabla^2V=\dfrac{\partial^2V}{\partial x^2}+\dfrac{\partial^2V}{\partial y^2}+\dfrac{\partial^2V}{\partial z^2}=-4V+V+V=-2e^{-z}\sin2x\cosh y$.<br>
(b) $\nabla^2U=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(\rho\cdot2\rho z\cos2\phi\right)+\dfrac1{\rho^2}\dfrac{\partial^2U}{\partial\phi^2}+\dfrac{\partial^2U}{\partial z^2}=4z\cos2\phi-4z\cos2\phi+0=0$.<br>
(c) $\nabla^2W=\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(10r^2\sin^2\theta\cos\phi\right)+\dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\left(10r\sin\theta\cdot2\sin\theta\cos\theta\cos\phi\right)+\dfrac{1}{r^2\sin^2\theta}\left(-10r\sin^2\theta\cos\phi\right)$<br>
$=\dfrac{\cos\phi}{r}\left[20\sin^2\theta+20(2\cos^2\theta-\sin^2\theta)-10\right]=\dfrac{10\cos\phi}{r}\left(4\cos^2\theta-1\right)$.`);

Q3("Ex3.12", G_EX, "Kitap Örnek 3.12", 9, String.raw`$\v A$ vektör alanı şu özelliklerden birine sahipse korunumlu (konservatif) olduğunu gösterin: (a) $\v A$'nın teğet bileşeninin $P$'den $Q$'ya hat integrali yoldan bağımsızdır; (b) $\v A$'nın teğet bileşeninin herhangi kapalı yol boyunca integrali sıfırdır.`, String.raw`
(a) $\v A$ korunumluysa $\nabla\times\v A=0$ ⇒ $\v A=-\nabla V$ olacak bir potansiyel vardır:<br>
$\displaystyle\int_P^Q\v A\cdot d\mathbf{l}=-\int_P^Q\nabla V\cdot d\mathbf{l}=-\int_P^QdV=V(P)-V(Q)$ ⇒ sonuç yalnız uç noktalara bağlıdır, yoldan bağımsızdır.<br>
(b) Kapalı yolda $P=Q$ olduğundan $\oint\v A\cdot d\mathbf{l}=V(P)-V(P)=0$. Stokes teoremine göre $\oint\v A\cdot d\mathbf{l}=\int(\nabla\times\v A)\cdot d\v S=0$ her yüzey için sıfırdır ⇒ $\nabla\times\v A=0$. ∎`);

/* ---- Practice Exercise ---- */
Q3("PE3.1", G_PE, "Kitap Practice Exercise 3.1", 12, String.raw`Şekil 3.8'e bakın; diferansiyel uzunlukları dikkate almayın, nesne bir küresel kabuğun parçasıdır: $3\le r\le5,\ 60^\circ\le\theta\le90^\circ,\ 45^\circ\le\phi\le60^\circ$ ($r=3$ yüzeyi $AEHD$, $\theta=60^\circ$ yüzeyi $AEFB$, $\phi=45^\circ$ yüzeyi $ABCD$). Hesaplayın: (a) $DH$ yay uzunluğu, (b) $FG$ yay uzunluğu, (c) $AEHD$ yüzeyinin alanı, (d) $ABDC$ yüzeyinin alanı, (e) nesnenin hacmi.`, String.raw`
(a) $DH$: $r=3,\ \theta=90^\circ$, $\phi$ yönü: $\displaystyle\int r\sin\theta\,d\phi=3\cdot1\cdot\dfrac{\pi}{12}=0.7854$.<br>
(b) $FG$: $r=5$, $\theta$ yönü: $\displaystyle\int r\,d\theta=5\cdot\dfrac{\pi}{6}=2.618$.<br>
(c) $AEHD$ ($r=3$): $S=\displaystyle\int r^2\sin\theta\,d\theta\,d\phi=9\,(\cos60^\circ-\cos90^\circ)\dfrac{\pi}{12}=9\cdot0.5\cdot0.2618=1.178$.<br>
(d) $ABDC$ ($\phi=45^\circ$): $S=\displaystyle\int r\,dr\,d\theta=\dfrac{25-9}{2}\cdot\dfrac{\pi}{6}=4.189$.<br>
(e) $V=\displaystyle\int r^2\sin\theta\,dr\,d\theta\,d\phi=\dfrac{125-27}{3}\cdot0.5\cdot\dfrac{\pi}{12}=4.276$.`);

Q3("PE3.2", G_PE, "Kitap Practice Exercise 3.2 · Slayt Örnek 3.4 (s.72–76)", 11, String.raw`$\v A=\rho\cos\phi\,\mathbf{a}_\rho+z\sin\phi\,\az$ vektörünün Şekil 3.12'deki kama ($0\le\rho\le2,\ 0\le\phi\le60^\circ,\ z=0$) kenarı $L$ boyunca dolaşımını hesaplayın.`, String.raw`
$L$ üç parçadır:<br>
$L_1$ ($\phi=0$, $\rho:0\to2$): $d\mathbf{l}=d\rho\,\mathbf{a}_\rho$ ⇒ $\int_0^2\rho\cos0\,d\rho=2$.<br>
$L_2$ ($\rho=2$, $\phi:0\to60^\circ$): $d\mathbf{l}=\rho\,d\phi\,\mathbf{a}_\phi$, $A_\phi=0$ ⇒ $0$.<br>
$L_3$ ($\phi=60^\circ$, $\rho:2\to0$): $\int_2^0\rho\cos60^\circ\,d\rho=-1$.<br>
$\oint_L\v A\cdot d\mathbf{l}=2+0-1=1$.`);

Q3("PE3.3", G_PE, "Kitap Practice Exercise 3.3", 13, String.raw`Aşağıdaki skaler alanların gradyanını bulun:<br>(a) $U=x^2y+xyz$<br>(b) $V=\rho z\sin\phi+z^2\cos^2\phi+\rho^2$<br>(c) $f=\cos\theta\sin\phi\,\ln r+r^2\phi$`, String.raw`
(a) $\nabla U=(2xy+yz)\ax+(x^2+xz)\ay+xy\,\az=y(2x+z)\ax+x(x+z)\ay+xy\,\az$.<br>
(b) $\nabla V=(z\sin\phi+2\rho)\,\mathbf{a}_\rho+\dfrac1\rho\left(\rho z\cos\phi-2z^2\sin\phi\cos\phi\right)\mathbf{a}_\phi+(\rho\sin\phi+2z\cos^2\phi)\,\az$<br>
$\ \ =(z\sin\phi+2\rho)\,\mathbf{a}_\rho+\left(z\cos\phi-\dfrac{z^2}{\rho}\sin2\phi\right)\mathbf{a}_\phi+(\rho\sin\phi+2z\cos^2\phi)\,\az$.<br>
(c) $\nabla f=\left(\dfrac{\cos\theta\sin\phi}{r}+2r\phi\right)\mathbf{a}_r-\dfrac{\sin\theta\sin\phi\ln r}{r}\,\mathbf{a}_\theta+\left(\dfrac{\cot\theta\cos\phi\ln r}{r}+\dfrac{r}{\sin\theta}\right)\mathbf{a}_\phi$.`);

Q3("PE3.4", G_PE, "Kitap Practice Exercise 3.4", 8, String.raw`$\Phi=xy+yz+xz$ verilsin. $(1,2,3)$ noktasında $\nabla\Phi$'yi ve $\Phi$'nin aynı noktada $(3,4,4)$ noktasına doğru yönlü türevini bulun.`, String.raw`
$\nabla\Phi=(y+z)\ax+(x+z)\ay+(x+y)\az$ ⇒ $(1,2,3)$'te $\nabla\Phi=5\ax+4\ay+3\az$.<br>
Yön: $(3,4,4)-(1,2,3)=(2,2,1)$, $\ \mathbf{a}_l=\dfrac{(2,2,1)}{3}$.<br>
$\dfrac{d\Phi}{dl}=\nabla\Phi\cdot\mathbf{a}_l=\dfrac{10+8+3}{3}=7$.`);

Q3("Ex3.8", G_EX, "Slayt Örnek 3.8 (s.96)", 7, String.raw`$W=x^2y^2+xyz$ fonksiyonu için $(2,-1,0)$ noktasında, $\vec l=3\ax+4\ay+12\az$ vektörü yönündeki $\dfrac{dW}{dl}$ değerini bulun.`, String.raw`
$\nabla W=(2xy^2+yz)\ax+(2x^2y+xz)\ay+(xy)\az$ ⇒ $(2,-1,0)$'da $\nabla W=4\ax-8\ay-2\az$.<br>
Birim vektör: $|\vec l|=\sqrt{9+16+144}=13$, $\ \mathbf{a}_l=\dfrac{(3,4,12)}{13}$.<br>
$\dfrac{dW}{dl}=\nabla W\cdot\mathbf{a}_l=\dfrac{12-32-24}{13}=-\dfrac{44}{13}\approx-3.38$.`);

Q3("SL3.12", G_EX, "Slayt Örnek 3.12 (s.111)", 12, String.raw`Aşağıdaki vektörlerin rotasyonellerini bulun:<br>(a) $\v P=x^2yz\,\ax+xz\,\az$<br>(b) $\v Q=\rho\sin\phi\,\mathbf{a}_\rho+\rho^2z\,\mathbf{a}_\phi+z\cos\phi\,\az$<br>(c) $\v T=\dfrac{1}{r^2}\cos\theta\,\mathbf{a}_r+r\sin\theta\cos\phi\,\mathbf{a}_\theta+\cos\theta\,\mathbf{a}_\phi$`, String.raw`
(a) Kartezyen: $\nabla\times\v P=(0-0)\ax+(x^2y-z)\ay+(0-x^2z)\az=(x^2y-z)\ay-x^2z\,\az$.<br>
(b) Silindirik: $\nabla\times\v Q=\left(-\dfrac{z\sin\phi}{\rho}-\rho^2\right)\mathbf{a}_\rho+0\cdot\mathbf{a}_\phi+\left(3\rho z-\cos\phi\right)\az=-\dfrac1\rho\,(z\sin\phi+\rho^3)\,\mathbf{a}_\rho+(3\rho z-\cos\phi)\,\az$.<br>
(c) Küresel: $\nabla\times\v T=\left(\dfrac{\cos2\theta}{r\sin\theta}+\sin\phi\right)\mathbf{a}_r-\dfrac{\cos\theta}{r}\,\mathbf{a}_\theta+\left(2\cos\phi+\dfrac1{r^3}\right)\sin\theta\,\mathbf{a}_\phi$.`);

Q3("SL3.13", G_EX, "Slayt Örnek 3.13 (s.112–114)", 12, String.raw`$\v A=\rho\cos\phi\,\mathbf{a}_\rho+\sin\phi\,\mathbf{a}_\phi$ için, şekildeki $L$ yolu ($a\to b\to c\to d\to a$; $2\le\rho\le5,\ 30^\circ\le\phi\le60^\circ,\ z=0$) üzerinde Stokes teoremini kullanarak $\oint_L\v A\cdot d\mathbf{l}$ değerini hesaplayın.`, String.raw`
$\nabla\times\v A=\dfrac1\rho\left[\dfrac{\partial(\rho A_\phi)}{\partial\rho}-\dfrac{\partial A_\rho}{\partial\phi}\right]\az=\dfrac1\rho\,(\sin\phi+\rho\sin\phi)\,\az=\dfrac{(1+\rho)\sin\phi}{\rho}\,\az$, $\ d\mathbf{S}=\rho\,d\rho\,d\phi\,\az$.<br>
$\displaystyle\oint_L\v A\cdot d\mathbf{l}=\int_{30^\circ}^{60^\circ}\!\sin\phi\,d\phi\int_2^5(1+\rho)\,d\rho=\left[-\cos\phi\right]_{30^\circ}^{60^\circ}\left[\rho+\dfrac{\rho^2}{2}\right]_2^5=\dfrac{\sqrt3-1}{2}\cdot\dfrac{27}{2}=\dfrac{27}{4}(\sqrt3-1)\approx4.941$.<br>
(Kontrol: dört kenarın doğrudan integrali de aynı sonucu verir.)`);

Q3("PE3.5", G_PE, "Kitap Practice Exercise 3.5", 9, String.raw`$x^2y+z=3$ ve $x\ln z-y^2=-4$ yüzeylerinin $(-1,2,1)$ kesişim noktasındaki normalleri arasındaki açıyı bulun.`, String.raw`
$f_1=x^2y+z$: $\nabla f_1=(2xy,\ x^2,\ 1)=(-4,\ 1,\ 1)$.<br>
$f_2=x\ln z-y^2$: $\nabla f_2=(\ln z,\ -2y,\ x/z)=(0,\ -4,\ -1)$.<br>
$\cos\theta=\dfrac{\nabla f_1\cdot\nabla f_2}{|\nabla f_1||\nabla f_2|}=\dfrac{-5}{\sqrt{18}\sqrt{17}}=-0.2858$ ⇒ $106.6^\circ$; iki normal arasındaki dar açı $180^\circ-106.6^\circ=73.4^\circ$.`);

Q3("PE3.6", G_PE, "Kitap Practice Exercise 3.6", 12, String.raw`Aşağıdaki vektör alanlarının diverjansını bulun ve verilen noktalarda hesaplayın:<br>(a) $\v A=yz\,\ax+4xy\,\ay+y\,\az$ &nbsp; $(1,-2,3)$'te<br>(b) $\v B=\rho z\sin\phi\,\mathbf{a}_\rho+3\rho z^2\cos\phi\,\mathbf{a}_\phi$ &nbsp; $(5,\pi/2,1)$'de<br>(c) $\v C=2r\cos\theta\cos\phi\,\mathbf{a}_r+r^{1/2}\mathbf{a}_\phi$ &nbsp; $(1,\pi/6,\pi/3)$'te`, String.raw`
(a) $\nabla\cdot\v A=0+4x+0=4x$ ⇒ $(1,-2,3)$'te <b>4</b>.<br>
(b) $\nabla\cdot\v B=\dfrac1\rho\dfrac{\partial(\rho^2z\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(3\rho z^2\cos\phi)}{\partial\phi}=2z\sin\phi-3z^2\sin\phi$ ⇒ $z=1,\ \phi=\pi/2$: $2-3=$ <b>−1</b>.<br>
(c) $\nabla\cdot\v C=\dfrac1{r^2}\dfrac{\partial(2r^3\cos\theta\cos\phi)}{\partial r}+0+0=6\cos\theta\cos\phi$ ⇒ $6\cdot0.866\cdot0.5=$ <b>2.598</b>.`);

Q3("PE3.7", G_PE, "Kitap Practice Exercise 3.7", 13, String.raw`$\v D=\rho^2\cos^2\phi\,\mathbf{a}_\rho+z\sin\phi\,\mathbf{a}_\phi$ alanının $0\le z\le1,\ \rho=4$ silindirinin kapalı yüzeyinden akısını bulun. Diverjans teoremini doğrulayın.`, String.raw`
<b>Hacim:</b> $\nabla\cdot\v D=\dfrac1\rho\dfrac{\partial(\rho^3\cos^2\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(z\sin\phi)}{\partial\phi}=3\rho\cos^2\phi+\dfrac{z\cos\phi}{\rho}$<br>
$\displaystyle\int\nabla\cdot\v D\,dv=\int_0^1\!\!\int_0^{2\pi}\!\!\int_0^4\left(3\rho\cos^2\phi+\dfrac{z\cos\phi}{\rho}\right)\rho\,d\rho\,d\phi\,dz=64\cdot\pi\cdot1+0=64\pi$.<br>
<b>Yüzey:</b> $\v D$'nin $z$ bileşeni yok ⇒ alt/üst yüzeyden akı yok; $\mathbf{a}_\phi$ bileşeni yan yüzeyin normaline dik. Yalnız $\rho=4$:<br>
$\displaystyle\oint\v D\cdot d\v S=\int_0^1\!\!\int_0^{2\pi}16\cos^2\phi\cdot4\,d\phi\,dz=64\pi$ ✓. &nbsp; <b>Akı $=64\pi=201.06$.</b>`);

Q3("PE3.8", G_PE, "Kitap Practice Exercise 3.8", 14, String.raw`Practice Exercise 3.6'daki vektör alanlarının rotasyonelini bulun ve verilen noktalarda hesaplayın.`, String.raw`
(a) $\nabla\times\v A=\left(\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}\right)\ax+\left(\dfrac{\partial A_x}{\partial z}-\dfrac{\partial A_z}{\partial x}\right)\ay+\left(\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}\right)\az=\ax+y\,\ay+(4y-z)\,\az$<br>
$(1,-2,3)$'te: $\ax-2\ay-11\az$.<br>
(b) $(\nabla\times\v B)_\rho=\dfrac1\rho\dfrac{\partial B_z}{\partial\phi}-\dfrac{\partial B_\phi}{\partial z}=-6\rho z\cos\phi$, &nbsp; $(\nabla\times\v B)_\phi=\dfrac{\partial B_\rho}{\partial z}-\dfrac{\partial B_z}{\partial\rho}=\rho\sin\phi$,<br>
$(\nabla\times\v B)_z=\dfrac1\rho\left[\dfrac{\partial(\rho B_\phi)}{\partial\rho}-\dfrac{\partial B_\rho}{\partial\phi}\right]=\dfrac1\rho\left(6\rho z^2\cos\phi-\rho z\cos\phi\right)=(6z^2-z)\cos\phi$.<br>
$(5,\pi/2,1)$'de: $\cos\phi=0,\ \sin\phi=1$ ⇒ $5\,\mathbf{a}_\phi$.<br>
(c) $(\nabla\times\v C)_r=\dfrac{1}{r\sin\theta}\dfrac{\partial(\sin\theta\,C_\phi)}{\partial\theta}=\dfrac{\cot\theta}{\sqrt r}$, &nbsp; $(\nabla\times\v C)_\theta=\dfrac1r\left[\dfrac{1}{\sin\theta}\dfrac{\partial C_r}{\partial\phi}-\dfrac{\partial(rC_\phi)}{\partial r}\right]=-2\cot\theta\sin\phi-\dfrac{3}{2\sqrt r}$, &nbsp; $(\nabla\times\v C)_\phi=\dfrac1r\left[\dfrac{\partial(rC_\theta)}{\partial r}-\dfrac{\partial C_r}{\partial\theta}\right]=2\sin\theta\cos\phi$.<br>
$(1,\pi/6,\pi/3)$'te: $1.732\,\mathbf{a}_r-4.5\,\mathbf{a}_\theta+0.5\,\mathbf{a}_\phi$.`);

Q3("PE3.9", G_PE, "Kitap Practice Exercise 3.9", 10, String.raw`Practice Exercise 3.2'deki sonucu Stokes teoremi ile doğrulayın.`, String.raw`
$\nabla\times\v A$ ($\v A=\rho\cos\phi\,\mathbf{a}_\rho+z\sin\phi\,\az$): $(\nabla\times\v A)_\rho=\dfrac1\rho\dfrac{\partial A_z}{\partial\phi}-\dfrac{\partial A_\phi}{\partial z}=\dfrac{z\cos\phi}{\rho}$, $\ (\nabla\times\v A)_\phi=\dfrac{\partial A_\rho}{\partial z}-\dfrac{\partial A_z}{\partial\rho}=0$, $\ (\nabla\times\v A)_z=\dfrac1\rho\left[0-\dfrac{\partial(\rho\cos\phi)}{\partial\phi}\right]=\sin\phi$.<br>
Kama $z=0$ düzleminde: $d\v S=\rho\,d\rho\,d\phi\,\az$ ⇒<br>
$\displaystyle\int(\nabla\times\v A)\cdot d\v S=\int_0^{\pi/3}\!\!\int_0^2\sin\phi\ \rho\,d\rho\,d\phi=2\,(1-\cos60^\circ)=1$ ✓ (PE 3.2'deki dolaşımla aynı).`);

Q3("PE3.10", G_PE, "Kitap Practice Exercise 3.10", 6, String.raw`Skaler bir $V$ alanı için $\nabla\times\nabla V=0$ olduğunu gösterin (gradyanın rotasyoneli sıfırdır).`, String.raw`
$\nabla V=\dfrac{\partial V}{\partial x}\ax+\dfrac{\partial V}{\partial y}\ay+\dfrac{\partial V}{\partial z}\az$ ⇒<br>
$\nabla\times\nabla V=\left(\dfrac{\partial^2V}{\partial y\partial z}-\dfrac{\partial^2V}{\partial z\partial y}\right)\ax+\left(\dfrac{\partial^2V}{\partial z\partial x}-\dfrac{\partial^2V}{\partial x\partial z}\right)\ay+\left(\dfrac{\partial^2V}{\partial x\partial y}-\dfrac{\partial^2V}{\partial y\partial x}\right)\az=0$ ∎`);

Q3("PE3.11", G_PE, "Kitap Practice Exercise 3.11", 12, String.raw`Practice Exercise 3.3'teki skaler alanların Laplasyenini bulun: (a) $U=x^2y+xyz$, (b) $V=\rho z\sin\phi+z^2\cos^2\phi+\rho^2$, (c) $f=\cos\theta\sin\phi\ln r+r^2\phi$.`, String.raw`
(a) $\nabla^2U=2y+0+0=2y$.<br>
(b) $\rho z\sin\phi$ terimi: $\dfrac{z\sin\phi}{\rho}-\dfrac{z\sin\phi}{\rho}=0$; $z^2\cos^2\phi$: $-\dfrac{2z^2\cos2\phi}{\rho^2}+2\cos^2\phi$; $\rho^2$: $4$.<br>
$\nabla^2V=4+2\cos^2\phi-\dfrac{2z^2}{\rho^2}\cos2\phi$.<br>
(c) Radyal: $\dfrac{\cos\theta\sin\phi}{r^2}+6\phi$; $\theta$: $-\dfrac{2\cos\theta\sin\phi\ln r}{r^2}$; $\phi$: $-\dfrac{\cos\theta\sin\phi\ln r}{r^2\sin^2\theta}$ ⇒<br>
$\nabla^2f=\dfrac{\cos\theta\sin\phi}{r^2}\left(1-2\ln r-\csc^2\theta\ln r\right)+6\phi$.`);

Q3("PE3.12", G_PE, "Kitap Practice Exercise 3.12", 8, String.raw`$\v B=(y+z\cos xz)\,\ax+x\,\ay+x\cos xz\,\az$ alanının korunumlu olduğunu hiçbir integral almadan gösterin.`, String.raw`
Korunumlu ⇔ $\nabla\times\v B=0$:<br>
$\ax:\ \dfrac{\partial B_z}{\partial y}-\dfrac{\partial B_y}{\partial z}=0-0=0$<br>
$\ay:\ \dfrac{\partial B_x}{\partial z}-\dfrac{\partial B_z}{\partial x}=(\cos xz-xz\sin xz)-(\cos xz-xz\sin xz)=0$<br>
$\az:\ \dfrac{\partial B_y}{\partial x}-\dfrac{\partial B_x}{\partial y}=1-1=0$ ⇒ $\nabla\times\v B=0$ ∎`);

/* ---- Review Questions ---- */
Q3("RQ3.1", G_RQ, "Kitap Review Question 3.1 (Şekil 3.25)", 6, String.raw`Şekil 3.25'teki küpün diferansiyel hacmi için soldaki ifadeleri sağdakilerle eşleştirin:<br><table class="mt"><tr><td>(a) $d\mathbf{l}$, $A$'dan $B$'ye</td><td>(i) $dy\,dz\ \ax$</td></tr>
<tr><td>(b) $d\mathbf{l}$, $A$'dan $D$'ye</td><td>(ii) $-dx\,dz\ \ay$</td></tr>
<tr><td>(c) $d\mathbf{l}$, $A$'dan $E$'ye</td><td>(iii) $dx\,dy\ \az$</td></tr>
<tr><td>(d) $d\v S$, $ABCD$ yüzeyi</td><td>(iv) $-dx\,dy\ \az$</td></tr>
<tr><td>(e) $d\v S$, $AEHD$ yüzeyi</td><td>(v) $dx\ \ax$</td></tr>
<tr><td>(f) $d\v S$, $DCGH$ yüzeyi</td><td>(vi) $dy\ \ay$</td></tr>
<tr><td>(g) $d\v S$, $ABFE$ yüzeyi</td><td>(vii) $dz\ \az$</td></tr></table>`, String.raw`
Kural: $d\mathbf{l}$ kenar yönünde tek eksendir (örn. $dy\,\ay$); $d\v S$ iki kenarın çarpımı × yüzeye dik, <b>dışarı bakan</b> birim vektördür (arka/sol/alt yüzeylerde eksi işaret gelir).<br>
Kitap cevabı: <b>a-(vi), b-(vii), c-(v), d-(i), e-(ii), f-(iv), g-(iii)</b>.`);

Q3("RQ3.2", G_RQ, "Kitap Review Question 3.2 (Şekil 3.26)", 8, String.raw`Şekil 3.26'daki silindirik diferansiyel hacim için soldaki ifadeleri sağdakilerle eşleştirin.<br>
<table class="mt"><tr><td>(a) $d\mathbf{l}$, $E$'den $A$'ya</td><td>(i) $-\rho\,d\phi\,dz\ \mathbf{a}_\rho$</td></tr>
<tr><td>(b) $d\mathbf{l}$, $B$'den $A$'ya</td><td>(ii) $-d\rho\,dz\ \mathbf{a}_\phi$</td></tr>
<tr><td>(c) $d\mathbf{l}$, $D$'den $A$'ya</td><td>(iii) $-\rho\,d\rho\,d\phi\ \mathbf{a}_z$</td></tr>
<tr><td>(d) $d\v S$, $ABCD$ yüzeyi</td><td>(iv) $\rho\,d\rho\,d\phi\ \mathbf{a}_z$</td></tr>
<tr><td>(e) $d\v S$, $AEHD$ yüzeyi</td><td>(v) $d\rho\ \mathbf{a}_\rho$</td></tr>
<tr><td>(f) $d\v S$, $ABFE$ yüzeyi</td><td>(vi) $\rho\,d\phi\ \mathbf{a}_\phi$</td></tr>
<tr><td>(g) $d\v S$, $DCGH$ yüzeyi</td><td>(vii) $dz\ \mathbf{a}_z$</td></tr></table>`, String.raw`
Kural: $d\mathbf{l}=h_i\,du_i\,\mathbf{a}_i$ (silindirik: $h_\rho=1,\ h_\phi=\rho,\ h_z=1$); $d\v S$ = yüzeyi oluşturan iki kenarın çarpımı × dışarı bakan normal.<br>
<b>(a)→(vi)</b> $\rho\,d\phi\,\mathbf{a}_\phi$ &nbsp; <b>(b)→(v)</b> $d\rho\,\mathbf{a}_\rho$ &nbsp; <b>(c)→(vii)</b> $dz\,\mathbf{a}_z$<br>
<b>(d)→(ii)</b> $-d\rho\,dz\,\mathbf{a}_\phi$ &nbsp; <b>(e)→(i)</b> $-\rho\,d\phi\,dz\,\mathbf{a}_\rho$ &nbsp; <b>(f)→(iv)</b> $\rho\,d\rho\,d\phi\,\mathbf{a}_z$ &nbsp; <b>(g)→(iii)</b> $-\rho\,d\rho\,d\phi\,\mathbf{a}_z$.`);

Q3("RQ3.3", G_RQ, "Kitap Review Question 3.3 (Şekil 3.8)", 7, String.raw`Şekil 3.8'deki küresel diferansiyel hacim için soldaki ifadeleri sağdakilerle eşleştirin:<br>
<table class="mt"><tr><td>(a) $d\mathbf{l}$, $A$'dan $D$'ye</td><td>(i) $-r^2\sin\theta\,d\theta\,d\phi\ \mathbf{a}_r$</td></tr>
<tr><td>(b) $d\mathbf{l}$, $E$'den $A$'ya</td><td>(ii) $-r\sin\theta\,dr\,d\phi\ \mathbf{a}_\theta$</td></tr>
<tr><td>(c) $d\mathbf{l}$, $A$'dan $B$'ye</td><td>(iii) $r\,dr\,d\theta\ \mathbf{a}_\phi$</td></tr>
<tr><td>(d) $d\v S$, $EFGH$ yüzeyi</td><td>(iv) $dr\ \mathbf{a}_r$</td></tr>
<tr><td>(e) $d\v S$, $AEHD$ yüzeyi</td><td>(v) $r\,d\theta\ \mathbf{a}_\theta$</td></tr>
<tr><td>(f) $d\v S$, $ABFE$ yüzeyi</td><td>(vi) $r\sin\theta\,d\phi\ \mathbf{a}_\phi$</td></tr></table>`, String.raw`
Küresel ölçek çarpanları: $h_r=1,\ h_\theta=r,\ h_\phi=r\sin\theta$ ⇒ $d\mathbf{l}$: $dr\,\mathbf{a}_r,\ r\,d\theta\,\mathbf{a}_\theta,\ r\sin\theta\,d\phi\,\mathbf{a}_\phi$; $d\v S$: iki kenar çarpımı × dışarı bakan normal (iç/alt/arka yüzeylerde eksi).<br>
Kitap cevabı: <b>a-(v), b-(vi), c-(iv), d-(iii), e-(i), f-(ii)</b>.`);

Q3("RQ3.4", G_RQ, "Kitap Review Question 3.4", 6, String.raw`$\v r=x\,\ax+y\,\ay+z\,\az$ konum vektörü ve $r=|\v r|$ ise aşağıdakilerden hangisi <b>yanlıştır</b>?<br>(a) $\nabla r=\v r/r$ &nbsp; (b) $\nabla\cdot\v r=1$ &nbsp; (c) $\nabla^2(\v r\cdot\v r)=6$ &nbsp; (d) $\nabla\times\v r=0$`, String.raw`
(a) $\nabla r=\mathbf{a}_r=\v r/r$ ✓ &nbsp; (c) $\v r\cdot\v r=x^2+y^2+z^2$ ⇒ $\nabla^2=2+2+2=6$ ✓ &nbsp; (d) $\nabla\times\v r=0$ ✓<br>
(b) $\nabla\cdot\v r=\dfrac{\partial x}{\partial x}+\dfrac{\partial y}{\partial y}+\dfrac{\partial z}{\partial z}=3\neq1$ ⇒ <b>(b) yanlıştır</b>.`);

Q3("RQ3.5", G_RQ, "Kitap Review Question 3.5", 6, String.raw`Aşağıdakilerden hangisi matematiksel olarak tanımlıdır?<br>(a) $\nabla\times\nabla\cdot\v A$ &nbsp; (b) $\nabla\cdot(\nabla\cdot\v A)$ &nbsp; (c) $\nabla(\nabla V)$ &nbsp; (d) $\nabla(\nabla\cdot\v A)$`, String.raw`
$\nabla\cdot\v A$ bir <b>skalerdir</b>; skalerin rotasyoneli (a) ve skalerin diverjansı (b) tanımsızdır. $\nabla V$ vektördür; vektörün gradyanı (c) tanımsızdır. Skalerin gradyanı tanımlıdır ⇒ <b>(d)</b>.`);

Q3("RQ3.6", G_RQ, "Kitap Review Question 3.6", 4, String.raw`Aşağıdakilerden hangisi sıfırdır?<br>(a) grad div &nbsp; (b) div grad &nbsp; (c) curl grad &nbsp; (d) curl curl`, String.raw`
$\nabla(\nabla\cdot\v A)\neq0$, $\ \nabla\cdot\nabla V=\nabla^2V\neq0$, $\ \nabla\times\nabla V=0$, $\ \nabla\times(\nabla\times\v A)\neq0$ (genel olarak). &nbsp; <b>(c) curl grad</b> daima sıfırdır.`);

Q3("RQ3.7", G_RQ, "Kitap Review Question 3.7", 8, String.raw`$\v A=3x^2yz\,\ax+x^3z\,\ay+(x^3y-2z)\,\az$ alanı için hangisi söylenebilir?<br>(a) Harmonik &nbsp; (b) Diverjanssız &nbsp; (c) Solenoidal &nbsp; (d) Rotasyonel &nbsp; (e) Korunumlu (konservatif)`, String.raw`
$\nabla\times\v A=\left(x^3-x^3\right)\ax+\left(3x^2y-3x^2y\right)\ay+\left(3x^2z-3x^2z\right)\az=0$ ⇒ <b>irrotasyonel = korunumlu</b>.<br>
$\nabla\cdot\v A=6xyz+0-2=6xyz-2\neq0$ ⇒ diverjanssız/solenoidal değil. Harmonik (skaler için $\nabla^2V=0$) tanımı da burada geçerli değil.<br>
<b>(e) korunumlu.</b>`);

Q3("RQ3.8", G_RQ, "Kitap Review Question 3.8 (Şekil 3.27)", 5, String.raw`Dikdörtgen dalga kılavuzunda yüzey akım yoğunluğu $\v J$ Şekil 3.27'de çizilmiştir. Şekilden $\v J$'nin üst duvarda diverjans yaptığı (kaynak çizgileri), yan duvarda ise diverjanssız olduğu anlaşılıyor. (a) Doğru &nbsp; (b) Yanlış`, String.raw`
Üst duvarda akım çizgileri iki noktadan yayılıp başka noktalara toplanır (kaynak/yutak) ⇒ $\nabla\cdot\v J\neq0$. Yan duvarda çizgiler birbirine paralel ve düzgün ⇒ $\nabla\cdot\v J=0$. &nbsp; Kitap cevabı: <b>(a) Doğru</b>.`);

Q3("RQ3.9", G_RQ, "Kitap Review Question 3.9", 5, String.raw`Stokes teoremi yalnızca kapalı bir yol varsa ve vektör alanı ile türevleri yol içinde sürekli ise uygulanabilir. (a) Doğru &nbsp; (b) Yanlış &nbsp; (c) Zorunlu değil`, String.raw`
Stokes teoremi $\oint_L\v A\cdot d\mathbf{l}=\int_S(\nabla\times\v A)\cdot d\v S$: gerçekten kapalı bir $L$ yolu ve $S$ yüzeyi içinde $\v A$ ile türevlerinin sürekli olmasını gerektirir. &nbsp; Kitap cevabı: <b>(a) Doğru</b>.`);

Q3("RQ3.10", G_RQ, "Kitap Review Question 3.10", 6, String.raw`$\v Q$ solenoidal bir vektör alanı ise aşağıdakilerden hangisi doğrudur?<br>(a) $\oint_L\v Q\cdot d\mathbf{l}=0$ &nbsp; (b) $\oint_S\v Q\cdot d\v S=0$ &nbsp; (c) $\nabla\times\v Q=0$ &nbsp; (d) $\nabla\times\v Q\neq0$ &nbsp; (e) $\nabla^2\v Q=0$`, String.raw`
Solenoidal ⇔ $\nabla\cdot\v Q=0$ ⇔ diverjans teoremine göre $\oint_S\v Q\cdot d\v S=\int\nabla\cdot\v Q\,dv=0$ (her kapalı yüzeyden net akı sıfır). &nbsp; <b>(b)</b>.<br>
(a), (c) irrotasyonel alanın özelliğidir; (d), (e) solenoidal olmaktan çıkmaz.`);
})();
