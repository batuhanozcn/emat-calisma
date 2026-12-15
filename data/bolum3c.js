/* BÖLÜM 3 · Problems 3.27 – 3.48 (Sadiku). Şekle bağlı 3.11, 3.12, 3.49 kapsam dışı bırakıldı. */
(function () {
const Q3 = (id, src, h, text, ans) => EMAT.questions3.push({ id, ch:3, group:"Problems (Kitap)", src, h, text, ans });

Q3("P3.27", "Kitap Problem 3.27", 11, String.raw`Aşağıdaki vektör alanlarının diverjansını bulun:<br>(a) $\v A=xy\,\ax+y^2\,\ay-xz\,\az$<br>(b) $\v B=\rho z^2\,\mathbf{a}_\rho+\rho\sin^2\phi\,\mathbf{a}_\phi+2\rho z\sin^2\phi\,\az$<br>(c) $\v C=r\,\mathbf{a}_r+r\cos^2\theta\,\mathbf{a}_\phi$`, String.raw`
(a) $\nabla\cdot\v A=y+2y-x=3y-x$.<br>
(b) $\nabla\cdot\v B=\dfrac1\rho\dfrac{\partial(\rho^2z^2)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(\rho\sin^2\phi)}{\partial\phi}+\dfrac{\partial(2\rho z\sin^2\phi)}{\partial z}=2z^2+\sin2\phi+2\rho\sin^2\phi$.<br>
(c) $\nabla\cdot\v C=\dfrac1{r^2}\dfrac{\partial(r^3)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(r\cos^2\theta)}{\partial\phi}=3+0=3$.`);

Q3("P3.28", "Kitap Problem 3.28", 11, String.raw`(a) $\v A=x^2y\,\ax+x\,\ay+2yz\,\az$ ise $(-3,4,2)$'de $\nabla\cdot\v A$.<br>(b) $\v B=3\rho\sin\phi\,\mathbf{a}_\rho-5\rho^2z\,\mathbf{a}_\phi+8z\cos^2\phi\,\az$ ise $(5,30^\circ,1)$'de $\nabla\cdot\v B$.<br>(c) $\v C=r^2\cos\phi\,\mathbf{a}_r+2r\,\mathbf{a}_\phi$ ise $(2,\pi/3,\pi/2)$'de $\nabla\cdot\v C$.`, String.raw`
(a) $\nabla\cdot\v A=2xy+0+2y$ ⇒ $2(-3)(4)+8=-16$.<br>
(b) $\nabla\cdot\v B=\dfrac1\rho\dfrac{\partial(3\rho^2\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(-5\rho^2z)}{\partial\phi}+8\cos^2\phi=6\sin\phi+0+8\cos^2\phi$ ⇒ $6(0.5)+8(0.75)=9$.<br>
(c) $\nabla\cdot\v C=\dfrac1{r^2}\dfrac{\partial(r^4\cos\phi)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(2r)}{\partial\phi}=4r\cos\phi$ ⇒ $\phi=\pi/2$: $0$.`);

Q3("P3.29", "Kitap Problem 3.29", 9, String.raw`Isı akış vektörü $\v H=k\nabla T$ ($T$ sıcaklık, $k$ ısıl iletkenlik). $T=50\sin\dfrac{\pi x}{2}\cosh\dfrac{\pi y}{2}$ ise $\nabla\cdot\v H=0$ olduğunu gösterin.`, String.raw`
$\nabla\cdot\v H=k\,\nabla\cdot\nabla T=k\nabla^2T$.<br>
$\dfrac{\partial^2T}{\partial x^2}=-\left(\dfrac\pi2\right)^2T$, &nbsp; $\dfrac{\partial^2T}{\partial y^2}=+\left(\dfrac\pi2\right)^2T$, &nbsp; $\dfrac{\partial^2T}{\partial z^2}=0$ ⇒ $\nabla^2T=0$ ⇒ $\nabla\cdot\v H=0$ ∎ (T harmoniktir).`);

Q3("P3.30", "Kitap Problem 3.30", 10, String.raw`(a) $\nabla\cdot(V\v A)=V\nabla\cdot\v A+\v A\cdot\nabla V$ olduğunu ispatlayın. (b) $\v A=2x\,\ax+3y\,\ay-4z\,\az$ ve $V=xyz$ için $\nabla\cdot(V\v A)$'yı bulun.`, String.raw`
(a) $\nabla\cdot(V\v A)=\sum\dfrac{\partial(VA_i)}{\partial x_i}=\sum\left(V\dfrac{\partial A_i}{\partial x_i}+A_i\dfrac{\partial V}{\partial x_i}\right)=V\nabla\cdot\v A+\v A\cdot\nabla V$ ∎<br>
(b) $\nabla\cdot\v A=2+3-4=1$, $\ \nabla V=(yz,xz,xy)$ ⇒ $\v A\cdot\nabla V=2xyz+3xyz-4xyz=xyz$.<br>
$\nabla\cdot(V\v A)=xyz\cdot1+xyz=2xyz$.`);

Q3("P3.31", "Kitap Problem 3.31", 12, String.raw`$\v r=x\,\ax+y\,\ay+z\,\az$ ve $\v T=2zy\,\ax+xy^2\,\ay+x^2yz\,\az$ ise bulun: (a) $(\nabla\cdot\v r)\v T$ (b) $(\v r\cdot\nabla)\v T$ (c) $\nabla\cdot\v r(\v r\cdot\v T)$ (d) $(\v r\cdot\nabla)r^2$.`, String.raw`
(a) $\nabla\cdot\v r=3$ ⇒ $3\v T=(6yz,\ 3xy^2,\ 3x^2yz)$.<br>
(b) $(\v r\cdot\nabla)=x\partial_x+y\partial_y+z\partial_z$ (Euler: derece $\times$ fonksiyon). $T_x=2yz$ (derece 2) ⇒ $4yz$; $T_y=xy^2$ (derece 3) ⇒ $3xy^2$; $T_z=x^2yz$ (derece 4) ⇒ $4x^2yz$.<br>
$(\v r\cdot\nabla)\v T=4yz\,\ax+3xy^2\,\ay+4x^2yz\,\az$.<br>
(c) $f=\v r\cdot\v T=2xyz+xy^3+x^2yz^2$; $\nabla\cdot(f\v r)=3f+\v r\cdot\nabla f=3f+(3\cdot2xyz+4xy^3+5x^2yz^2)$<br>
$=12xyz+7xy^3+8x^2yz^2$.<br>
(d) $r^2=x^2+y^2+z^2$ (derece 2) ⇒ $(\v r\cdot\nabla)r^2=2r^2=2(x^2+y^2+z^2)$.`);

Q3("P3.32", "Kitap Problem 3.32", 10, String.raw`$\v A=2x\,\ax-z^2\,\ay+3xy\,\az$ ise $\rho=2,\ 0<\phi<\pi/2,\ 0<z<1$ yüzeyinden $\v A$'nın akısını bulun.`, String.raw`
$d\v S=\rho\,d\phi\,dz\,\mathbf{a}_\rho$; $\ A_\rho=A_x\cos\phi+A_y\sin\phi=2x\cos\phi-z^2\sin\phi=4\cos^2\phi-z^2\sin\phi$ ($\rho=2$).<br>
$\Psi=\int_0^1\!\!\int_0^{\pi/2}\left(4\cos^2\phi-z^2\sin\phi\right)2\,d\phi\,dz=2\left[\pi\cdot1-\dfrac13\cdot1\right]=2\pi-\dfrac23=5.617$.`);

Q3("P3.33", "Kitap Problem 3.33", 12, String.raw`$\v D=2\rho z^2\,\mathbf{a}_\rho+\rho\cos^2\phi\,\az$ olsun. $2\le\rho\le5,\ -1\le z\le1,\ 0\le\phi\le2\pi$ bölgesi üzerinde hesaplayın: (a) $\oint_S\v D\cdot d\v S$ &nbsp; (b) $\int_v\nabla\cdot\v D\,dv$.`, String.raw`
(b) $\nabla\cdot\v D=\dfrac1\rho\dfrac{\partial(2\rho^2z^2)}{\partial\rho}+\dfrac{\partial(\rho\cos^2\phi)}{\partial z}=4z^2$.<br>
$\int4z^2\rho\,d\rho\,d\phi\,dz=4\cdot\dfrac23\cdot\dfrac{25-4}{2}\cdot2\pi=56\pi=175.9$.<br>
(a) Dış yüzey $\rho=5$: $D_\rho=10z^2$, $dS=5\,d\phi\,dz$ ⇒ $50\cdot2\pi\cdot\dfrac23=\dfrac{200\pi}{3}$; iç yüzey $\rho=2$ (dışarı normal $-\mathbf{a}_\rho$): $-8\cdot2\pi\cdot\dfrac23=-\dfrac{32\pi}{3}$; üst ($z=1$): $\int\rho\cos^2\phi\,\rho\,d\rho\,d\phi=39\pi$, alt ($z=-1$, $-\az$): $-39\pi$.<br>
Toplam $=\dfrac{200\pi-32\pi}{3}=56\pi$ ✓ (diverjans teoremi sağlanıyor).`);

Q3("P3.34", "Kitap Problem 3.34", 8, String.raw`$\v H=10\cos\theta\,\mathbf{a}_r$ ise $r=1,\ 0<\phi<2\pi,\ 0<\theta<\pi/2$ yarım küresi üzerinden $\int_S\v H\cdot d\v S$ değerini hesaplayın.`, String.raw`
$d\v S=r^2\sin\theta\,d\theta\,d\phi\,\mathbf{a}_r$ ($r=1$):<br>
$\displaystyle\int\v H\cdot d\v S=\int_0^{2\pi}\!\!\int_0^{\pi/2}10\cos\theta\sin\theta\,d\theta\,d\phi=10\cdot\dfrac12\cdot2\pi=10\pi=31.42$.`);

Q3("P3.35", "Kitap Problem 3.35", 14, String.raw`$\v H=2xy\,\ax+(x^2+z^2)\,\ay+2yz\,\az$ alanı ve $0<x<1,\ 1<y<2,\ -1<z<3$ dikdörtgen bölgesi için diverjans teoreminin her iki tarafını hesaplayın.`, String.raw`
<b>Hacim:</b> $\nabla\cdot\v H=2y+0+2y=4y$ ⇒ $\int4y\,dv=1\cdot\left[2y^2\right]_1^2\cdot4=1\cdot6\cdot4=24$.<br>
<b>Yüzey:</b> $x=1$: $H_x=2y$ ⇒ $\int2y\,dy\,dz=3\cdot4=12$; $x=0$: $0$.<br>
$y=2$ ve $y=1$: $H_y=x^2+z^2$ aynı, normaller zıt ⇒ toplamları $0$.<br>
$z=3$: $H_z=6y$ ⇒ $\int6y\,dx\,dy=9$; $z=-1$ ($-\az$): $-(2y)(-1)=2y$ ⇒ $\int2y\,dx\,dy=3$.<br>
Toplam $=12+0+9+3=24$ ✓ (iki taraf eşit).`);

Q3("P3.36", "Kitap Problem 3.36", 12, String.raw`$\v H=4\rho^2\,\mathbf{a}_\rho-2z\,\az$ olsun. $\rho=10,\ 0<\phi<2\pi,\ 0<z<3$ silindirik bölgesi için diverjans teoremini doğrulayın.`, String.raw`
<b>Hacim:</b> $\nabla\cdot\v H=\dfrac1\rho\dfrac{\partial(4\rho^3)}{\partial\rho}-2=12\rho-2$ ⇒<br>
$\int_0^3\!\!\int_0^{2\pi}\!\!\int_0^{10}(12\rho-2)\rho\,d\rho\,d\phi\,dz=(4000-100)\cdot2\pi\cdot3=23400\pi$.<br>
<b>Yüzey:</b> yan ($\rho=10$): $4\cdot100\cdot(10\cdot2\pi\cdot3)=24000\pi$; üst ($z=3$): $H_z=-6$ ⇒ $-6\cdot\pi\cdot100=-600\pi$; alt ($z=0$): $0$.<br>
Toplam $=24000\pi-600\pi=23400\pi$ ✓ $=73513$.`);

Q3("P3.37", "Kitap Problem 3.37", 10, String.raw`Diverjans teoremini kullanarak $\oint_S\v A\cdot d\v S$ hesaplayın: $\v A=x^2\,\ax+y^2\,\ay+z^2\,\az$, $S$: $\rho=1$ silindiri ile $z=2$, $z=4$ düzlemlerinin sınırladığı cismin yüzeyi.`, String.raw`
$\nabla\cdot\v A=2x+2y+2z$. $\ x=\rho\cos\phi,\ y=\rho\sin\phi$ terimleri $\phi$ üzerinden integralde sıfır olur ($\int_0^{2\pi}\cos\phi\,d\phi=0$).<br>
$\Psi=\int_2^4\!\!\int_0^{2\pi}\!\!\int_0^1 2z\,\rho\,d\rho\,d\phi\,dz=2\cdot\dfrac12\cdot2\pi\cdot\dfrac{16-4}{2}=12\pi=37.70$.`);

Q3("P3.38", "Kitap Problem 3.38", 12, String.raw`$\v A=r^2\,\mathbf{a}_r+r\sin\theta\cos\phi\,\mathbf{a}_\theta$ fonksiyonu için, $0<r<3,\ 0<\phi<\pi/2,\ 0<\theta<\pi/2$ küre dilimi (yarım kürenin dörtte biri) yüzeyi üzerinde diverjans teoremini doğrulayın.`, String.raw`
<b>Hacim:</b> $\nabla\cdot\v A=\dfrac{1}{r^2}\dfrac{\partial(r^4)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(r\sin^2\theta\cos\phi)}{\partial\theta}=4r+2\cos\theta\cos\phi$.<br>
$\int(4r+2\cos\theta\cos\phi)r^2\sin\theta\,dr\,d\theta\,d\phi=4\cdot\dfrac{81}{4}\cdot1\cdot\dfrac\pi2+2\cdot9\cdot\dfrac12\cdot1=\dfrac{81\pi}{2}+9=136.2$.<br>
<b>Yüzey:</b> $r=3$: $A_r=9$ ⇒ $9\cdot9\cdot1\cdot\dfrac\pi2=\dfrac{81\pi}{2}$; $\theta=\pi/2$ ($+\mathbf{a}_\theta$, $dS=r\sin\theta\,dr\,d\phi$): $A_\theta=r\cos\phi$ ⇒ $\int r^2dr\int\cos\phi\,d\phi=9\cdot1=9$; $\phi=0,\pi/2$ yüzeylerinde $A_\phi=0$.<br>
Toplam $=\dfrac{81\pi}{2}+9=136.2$ ✓.`);

Q3("P3.39", "Kitap Problem 3.39", 10, String.raw`$\v F=\rho^2\sin\phi\,\mathbf{a}_\rho+z\cos\phi\,\mathbf{a}_\phi+\rho z\,\az$ vektörünün $2\le\rho\le3,\ 0\le z\le5$ içi boş silindirden toplam dışarı akısını bulun.`, String.raw`
$\nabla\cdot\v F=\dfrac1\rho\dfrac{\partial(\rho^3\sin\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(z\cos\phi)}{\partial\phi}+\dfrac{\partial(\rho z)}{\partial z}=3\rho\sin\phi-\dfrac{z\sin\phi}{\rho}+\rho$.<br>
$\phi$ üzerinden ($0\to2\pi$) $\sin\phi$ terimleri sıfır olur:<br>
$\Psi=\int_0^5\!\!\int_0^{2\pi}\!\!\int_2^3\rho\cdot\rho\,d\rho\,d\phi\,dz=\dfrac{27-8}{3}\cdot2\pi\cdot5=\dfrac{190\pi}{3}=198.97$.`);

Q3("P3.40", "Kitap Problem 3.40", 13, String.raw`Aşağıdaki vektör alanlarının rotasyonelini bulun:<br>(a) $\v A=xy\,\ax+y^2\,\ay-xz\,\az$<br>(b) $\v B=\rho z^2\,\mathbf{a}_\rho+\rho\sin^2\phi\,\mathbf{a}_\phi+2\rho z\sin^2\phi\,\az$<br>(c) $\v C=r\,\mathbf{a}_r+r\cos^2\theta\,\mathbf{a}_\phi$`, String.raw`
(a) $\nabla\times\v A=(0-0)\ax+(0+z)\ay+(0-x)\az=z\,\ay-x\,\az$.<br>
(b) $(\nabla\times\v B)_\rho=\dfrac1\rho\dfrac{\partial B_z}{\partial\phi}-\dfrac{\partial B_\phi}{\partial z}=2z\sin2\phi$; &nbsp; $(\ldots)_\phi=\dfrac{\partial B_\rho}{\partial z}-\dfrac{\partial B_z}{\partial\rho}=2\rho z-2z\sin^2\phi$; &nbsp; $(\ldots)_z=\dfrac1\rho\left[\dfrac{\partial(\rho^2\sin^2\phi)}{\partial\rho}-\dfrac{\partial B_\rho}{\partial\phi}\right]=2\sin^2\phi$.<br>
(c) $(\nabla\times\v C)_r=\dfrac{1}{r\sin\theta}\dfrac{\partial(\sin\theta\,r\cos^2\theta)}{\partial\theta}=\dfrac{\cos\theta\left(\cos^2\theta-2\sin^2\theta\right)}{\sin\theta}$; &nbsp; $(\ldots)_\theta=\dfrac1r\left[-\dfrac{\partial(r\cdot r\cos^2\theta)}{\partial r}\right]=-2\cos^2\theta$; &nbsp; $(\ldots)_\phi=\dfrac1r\left[\dfrac{\partial(rC_\theta)}{\partial r}-\dfrac{\partial C_r}{\partial\theta}\right]=0$.`);

Q3("P3.41", "Kitap Problem 3.41", 13, String.raw`Aşağıdaki alanlar için $\nabla\times\v A$ ve $\nabla\cdot(\nabla\times\v A)$ bulun:<br>(a) $\v A=x^2y\,\ax+y^2z\,\ay-2xz\,\az$<br>(b) $\v A=\rho^2z\,\mathbf{a}_\rho+\rho^3\,\mathbf{a}_\phi+3\rho z^2\,\az$<br>(c) $\v A=\dfrac{\sin\phi}{r^2}\mathbf{a}_r-\dfrac{\cos\phi}{r^2}\mathbf{a}_\theta$`, String.raw`
(a) $\nabla\times\v A=(0-y^2)\ax+(0+2z)\ay+(0-x^2)\az=-y^2\ax+2z\,\ay-x^2\az$; &nbsp; $\nabla\cdot(\nabla\times\v A)=0+0+0=0$.<br>
(b) $(\nabla\times\v A)_\rho=0-0=0$; $\ (\ldots)_\phi=\rho^2-3z^2$; $\ (\ldots)_z=\dfrac1\rho\left[\dfrac{\partial\rho^4}{\partial\rho}-0\right]=4\rho^2$ ⇒ $(\rho^2-3z^2)\mathbf{a}_\phi+4\rho^2\az$.<br>
$\nabla\cdot(\nabla\times\v A)=\dfrac1\rho\dfrac{\partial(\rho^2-3z^2)}{\partial\phi}+\dfrac{\partial(4\rho^2)}{\partial z}=0$.<br>
(c) $(\nabla\times\v A)_r=-\dfrac{1}{r\sin\theta}\dfrac{\partial A_\theta}{\partial\phi}=-\dfrac{\sin\phi}{r^3\sin\theta}$; $\ (\ldots)_\theta=\dfrac{\cos\phi}{r^3\sin\theta}$; $\ (\ldots)_\phi=\dfrac1r\dfrac{\partial(rA_\theta)}{\partial r}=\dfrac{\cos\phi}{r^3}$.<br>
$\nabla\cdot(\nabla\times\v A)=0$ (her alan için sıfır).`);

Q3("P3.42", "Kitap Problem 3.42", 10, String.raw`$\v H=\rho\sin\phi\,\mathbf{a}_\rho+\rho\cos\phi\,\mathbf{a}_\phi-\rho\,\az$ olsun. $\nabla\times\v H$ ve $\nabla\times\nabla\times\v H$'ı bulun.`, String.raw`
$(\nabla\times\v H)_\rho=\dfrac1\rho\dfrac{\partial H_z}{\partial\phi}-\dfrac{\partial H_\phi}{\partial z}=0$; &nbsp; $(\ldots)_\phi=\dfrac{\partial H_\rho}{\partial z}-\dfrac{\partial H_z}{\partial\rho}=1$; &nbsp; $(\ldots)_z=\dfrac1\rho\left[2\rho\cos\phi-\rho\cos\phi\right]=\cos\phi$.<br>
$\nabla\times\v H=\mathbf{a}_\phi+\cos\phi\,\az$.<br>
İkinci rotasyonel: $(\ldots)_\rho=\dfrac1\rho\dfrac{\partial(\cos\phi)}{\partial\phi}-0=-\dfrac{\sin\phi}{\rho}$; $\ (\ldots)_\phi=0$; $\ (\ldots)_z=\dfrac1\rho\dfrac{\partial(\rho\cdot1)}{\partial\rho}=\dfrac1\rho$.<br>
$\nabla\times\nabla\times\v H=-\dfrac{\sin\phi}{\rho}\,\mathbf{a}_\rho+\dfrac1\rho\,\az$.`);

Q3("P3.43", "Kitap Problem 3.43", 7, String.raw`$\v A=\dfrac{x\,\ax+y\,\ay+z\,\az}{(x^2+y^2+z^2)^{3/2}}$ ise $\nabla\times\v A=0$ olduğunu gösterin.`, String.raw`
$\v A=\dfrac{\v r}{r^3}=\dfrac{1}{r^2}\mathbf{a}_r$ yalnız $r$'ye bağlı radyal bir alandır: $A_\theta=A_\phi=0$ ve $A_r=A_r(r)$.<br>
Küresel rotasyonelin her bileşeni $\partial A_r/\partial\theta$, $\partial A_r/\partial\phi$ (veya $A_\theta,A_\phi$) içerir ⇒ hepsi $0$ ⇒ $\nabla\times\v A=0$ ∎.<br>
(Kartezyen kontrol: $\partial_yA_z-\partial_zA_y=-3yz\,r^{-5}+3zy\,r^{-5}=0$.)`);

Q3("P3.44", "Kitap Problem 3.44 (Şekil 3.30)", 13, String.raw`$\v F=x^2y\,\ax-y\,\ay$ olsun. Şekil 3.30'daki $L$ yolu, köşeleri $(0,0),\ (1,1),\ (2,0)$ olan üçgendir (oklara göre saat yönünde: $(0,0)\to(1,1)\to(2,0)\to(0,0)$). Bulun: (a) $\oint_L\v F\cdot d\mathbf{l}$, (b) $\int_S(\nabla\times\v F)\cdot d\v S$, (c) Stokes teoremi sağlanıyor mu?`, String.raw`
(a) <b>1. kenar</b> ($y=x$, $x:0\to1$): $\int(x^3-x)dx=\dfrac14-\dfrac12=-\dfrac14$.<br>
<b>2. kenar</b> ($y=2-x$, $x:1\to2$, $dy=-dx$): $\int\left[x^2(2-x)+(2-x)\right]dx=\left[\dfrac{2x^3}{3}-\dfrac{x^4}{4}+2x-\dfrac{x^2}{2}\right]_1^2=1.4167$.<br>
<b>3. kenar</b> ($y=0$): $0$. &nbsp; $\oint=-0.25+1.4167=\dfrac76=1.167$.<br>
(b) $\nabla\times\v F=\left(\dfrac{\partial F_y}{\partial x}-\dfrac{\partial F_x}{\partial y}\right)\az=-x^2\az$. Saat yönü ⇒ $d\v S=-\az\,dx\,dy$: $\int x^2\,dx\,dy=\int_0^1x^3dx+\int_1^2x^2(2-x)dx=\dfrac14+0.9167=\dfrac76$.<br>
(c) Evet, iki taraf eşit ($7/6$) ⇒ Stokes teoremi sağlanır. (Yol saat yönünün tersine alınırsa her iki taraf da $-7/6$ olur.)`);

Q3("P3.45", "Kitap Problem 3.45 (Şekil 3.31)", 13, String.raw`$\v A=\rho\sin\phi\,\mathbf{a}_\rho+\rho^2\,\mathbf{a}_\phi$ olsun. $L$, Şekil 3.31'deki çeyrek halka konturudur ($1\le\rho\le2,\ 0\le\phi\le\pi/2,\ z=0$). $\oint_L\v A\cdot d\mathbf{l}$'yi hesaplayın (saatin tersi yönünde alın).`, String.raw`
Saatin tersi yönü: $(1,0)\to(2,0)$, dış yay $\phi:0\to\pi/2$, $(0,2)\to(0,1)$, iç yay $\phi:\pi/2\to0$.<br>
$\phi=0$ doğrusu: $A_\rho=\rho\sin0=0$ ⇒ $0$.<br>
Dış yay ($\rho=2$): $\int A_\phi\,\rho\,d\phi=\int_0^{\pi/2}4\cdot2\,d\phi=4\pi$.<br>
$\phi=\pi/2$ doğrusu ($\rho:2\to1$): $\int_2^1\rho\,d\rho=-\dfrac32$.<br>
İç yay ($\rho=1$, $\phi:\pi/2\to0$): $\int1\cdot1\,d\phi=-\dfrac\pi2$.<br>
$\oint=4\pi-1.5-\dfrac\pi2=3.5\pi-1.5=9.496$.<br>
<b>Kontrol (Stokes):</b> $(\nabla\times\v A)_z=\dfrac1\rho\left[\dfrac{\partial(\rho^3)}{\partial\rho}-\dfrac{\partial(\rho\sin\phi)}{\partial\phi}\right]=3\rho-\cos\phi$ ⇒ $\int(3\rho-\cos\phi)\rho\,d\rho\,d\phi=7\cdot\dfrac\pi2-1.5=9.496$ ✓. (Saat yönünde dolaşılırsa $-9.496$.)`);

Q3("P3.46", "Kitap Problem 3.46", 13, String.raw`$\v F=2\rho z\,\mathbf{a}_\rho+3z\sin\phi\,\mathbf{a}_\phi-4\rho\cos\phi\,\az$ için $z=1,\ 0<\rho<2,\ 0<\phi<45^\circ$ açık yüzeyinde Stokes teoremini doğrulayın.`, String.raw`
<b>Çizgi integrali</b> ($z=1$, saatin tersi yönünde):<br>
$\phi=0$, $\rho:0\to2$: $\int2\rho\,d\rho=4$. &nbsp; Yay $\rho=2$, $\phi:0\to\pi/4$: $\int3\sin\phi\cdot2\,d\phi=6(1-\cos45^\circ)=1.757$. &nbsp; $\phi=\pi/4$, $\rho:2\to0$: $\int_2^02\rho\,d\rho=-4$.<br>
$\oint\v F\cdot d\mathbf{l}=1.757$.<br>
<b>Yüzey integrali:</b> $(\nabla\times\v F)_z=\dfrac1\rho\left[\dfrac{\partial(3\rho z\sin\phi)}{\partial\rho}-\dfrac{\partial(2\rho z)}{\partial\phi}\right]=\dfrac{3z\sin\phi}{\rho}$.<br>
$d\v S=\rho\,d\rho\,d\phi\,\az$: $\int_0^{\pi/4}\!\!\int_0^23\sin\phi\,d\rho\,d\phi=6(1-\cos45^\circ)=1.757$ ✓.`);

Q3("P3.47", "Kitap Problem 3.47", 6, String.raw`$\v A=4x^2e^{-y}\,\ax-8xe^{-y}\,\ay$ olsun. $\nabla\times\left[\nabla(\nabla\cdot\v A)\right]$'yı belirleyin.`, String.raw`
$\nabla\cdot\v A$ bir skalerdir; $\nabla(\nabla\cdot\v A)$ onun gradyanıdır. Gradyanın rotasyoneli her zaman sıfırdır (PE 3.10):<br>
$\nabla\times\left[\nabla(\nabla\cdot\v A)\right]=0$.`);

Q3("P3.48", "Kitap Problem 3.48", 11, String.raw`$V=\dfrac{\sin\theta\cos\phi}{r}$ olsun. Bulun: (a) $\nabla V$ (b) $\nabla\times\nabla V$ (c) $\nabla\cdot\nabla V$.`, String.raw`
(a) $\nabla V=-\dfrac{\sin\theta\cos\phi}{r^2}\,\mathbf{a}_r+\dfrac{\cos\theta\cos\phi}{r^2}\,\mathbf{a}_\theta-\dfrac{\sin\phi}{r^2}\,\mathbf{a}_\phi$.<br>
(b) $\nabla\times\nabla V=0$.<br>
(c) $\nabla\cdot\nabla V=\nabla^2V=\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(-\sin\theta\cos\phi\right)+\dfrac{\cos2\theta\cos\phi}{r^3\sin\theta}-\dfrac{\cos\phi}{r^3\sin\theta}=\dfrac{\cos\phi\,(\cos2\theta-1)}{r^3\sin\theta}=-\dfrac{2\sin\theta\cos\phi}{r^3}$.`);
})();
