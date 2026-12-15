/* BÖLÜM 3 · Problems 3.1 – 3.26 (Sadiku) */
(function () {
const Q3 = (id, src, h, text, ans) => EMAT.questions3.push({ id, ch:3, group:"Problems (Kitap)", src, h, text, ans });

Q3("P3.1", "Kitap Problem 3.1", 8, String.raw`Diferansiyel uzunluğu kullanarak şu eğrilerin uzunluğunu bulun: (a) $\rho=3,\ \pi/4<\phi<\pi/2,\ z=$ sabit (b) $r=1,\ \theta=30^\circ,\ 0<\phi<60^\circ$ (c) $r=4,\ 30^\circ<\theta<90^\circ,\ \phi=$ sabit.`, String.raw`
(a) $dl=\rho\,d\phi$: $L=3\left(\dfrac\pi2-\dfrac\pi4\right)=\dfrac{3\pi}{4}=2.356$.<br>
(b) $dl=r\sin\theta\,d\phi$: $L=1\cdot\sin30^\circ\cdot\dfrac\pi3=\dfrac\pi6=0.5236$.<br>
(c) $dl=r\,d\theta$: $L=4\cdot\dfrac\pi3=4.189$.`);

Q3("P3.2", "Kitap Problem 3.2", 10, String.raw`Diferansiyel yüzey alanını kullanarak hesaplayın: (a) $\rho=2,\ 0<z<5,\ \pi/3<\phi<\pi/2$ (b) $z=1,\ 1<\rho<3,\ 0<\phi<\pi/4$ (c) $r=10,\ \pi/4<\theta<2\pi/3,\ 0<\phi<2\pi$ (d) $0<r<4,\ 60^\circ<\theta<90^\circ,\ \phi=$ sabit.`, String.raw`
(a) $dS=\rho\,d\phi\,dz$: $S=2\cdot\dfrac\pi6\cdot5=\dfrac{5\pi}{3}=5.236$.<br>
(b) $dS=\rho\,d\rho\,d\phi$: $S=\dfrac{9-1}{2}\cdot\dfrac\pi4=\pi=3.142$.<br>
(c) $dS=r^2\sin\theta\,d\theta\,d\phi$: $S=100\cdot2\pi\,(\cos45^\circ-\cos120^\circ)=200\pi(0.7071+0.5)=758.4$.<br>
(d) $dS=r\,dr\,d\theta$: $S=\dfrac{16}{2}\cdot\dfrac\pi6=\dfrac{4\pi}{3}=4.189$.`);

Q3("P3.3", "Kitap Problem 3.3", 10, String.raw`Diferansiyel hacmi kullanarak hacimleri bulun: (a) $0<x<1,\ 1<y<2,\ -3<z<3$ (b) $2<\rho<5,\ \pi/3<\phi<\pi,\ -1<z<4$ (c) $1<r<3,\ \pi/2<\theta<2\pi/3,\ \pi/6<\phi<\pi/2$.`, String.raw`
(a) $V=1\cdot1\cdot6=6$.<br>
(b) $V=\int\rho\,d\rho\,d\phi\,dz=\dfrac{25-4}{2}\cdot\dfrac{2\pi}{3}\cdot5=35\pi=109.96$.<br>
(c) $V=\int r^2\sin\theta\,dr\,d\theta\,d\phi=\dfrac{27-1}{3}\,(\cos90^\circ-\cos120^\circ)\,\dfrac\pi3=\dfrac{26}{3}\cdot\dfrac12\cdot\dfrac\pi3=\dfrac{13\pi}{9}=4.538$.`);

Q3("P3.4", "Kitap Problem 3.4", 6, String.raw`Silindirik koordinatlarda $P_1(4,0^\circ,0)$ noktasından $P_2(4,30^\circ,0)$ noktasına $\rho=4$ çemberi boyunca yolun uzunluğunu bulun.`, String.raw`
$\rho=4$ sabit: $dl=\rho\,d\phi$ ⇒ $L=4\cdot\dfrac{\pi}{6}=\dfrac{2\pi}{3}=2.094$.`);

Q3("P3.5", "Kitap Problem 3.5", 6, String.raw`$r=5,\ 0<\theta<\pi/4,\ 0<\phi<\pi/2$ yüzeyinin alanını hesaplayın.`, String.raw`
$S=\int r^2\sin\theta\,d\theta\,d\phi=25\,(1-\cos45^\circ)\cdot\dfrac\pi2=25\cdot0.2929\cdot1.5708=11.50$.`);

Q3("P3.6", "Kitap Problem 3.6", 6, String.raw`$2<\rho<5,\ 0<\phi<30^\circ,\ 0<z<10$ ile tanımlı hacmi hesaplayın.`, String.raw`
$V=\dfrac{25-4}{2}\cdot\dfrac\pi6\cdot10=\dfrac{35\pi}{2}=54.98$.`);

Q3("P3.7", "Kitap Problem 3.7", 9, String.raw`$\v H=xy^2\,\ax+x^2y\,\ay$ olsun. $P(1,1,0)$ noktasından $Q(16,4,0)$ noktasına $x=y^2$ parabolü boyunca hat integralini hesaplayın.`, String.raw`
$d\mathbf{l}=dx\,\ax+dy\,\ay$, parabol üzerinde $x=y^2,\ dx=2y\,dy$:<br>
$\displaystyle\int\v H\cdot d\mathbf{l}=\int(xy^2\,dx+x^2y\,dy)$, $\ xy^2=y^4,\ x^2y=y^5$ ($y:1\to4$):<br>
$=\int_1^4\left(y^4\cdot2y+y^5\right)dy=3\int_1^4y^5dy=\dfrac{3}{6}\left(4^6-1\right)=\dfrac{4095}{2}=2047.5$.`);

Q3("P3.8", "Kitap Problem 3.8", 9, String.raw`$L$ yolu $P(1,-1,2)$ noktasından $Q(3,1,2)$ noktasına doğrusaldır. $\displaystyle\int_L(2x^2-4xy)\,dx+(3xy-2x^2y)\,dy$ integralini hesaplayın.`, String.raw`
Doğru ($z=2$ sabit): eğim $=\dfrac{1-(-1)}{3-1}=1$ ⇒ $y=x-2$, $\ dy=dx$, $\ x:1\to3$.<br>
$(2x^2-4x(x-2))+(3x(x-2)-2x^2(x-2))=2x^2-4x^2+8x+3x^2-6x-2x^3+4x^2=-2x^3+5x^2+2x$<br>
$\displaystyle\int_1^3\left(-2x^3+5x^2+2x\right)dx=\left[-\dfrac{x^4}{2}+\dfrac{5x^3}{3}+x^2\right]_1^3=13.5-2.167=11.33$ &nbsp; ($=34/3$).`);

Q3("P3.9", "Kitap Problem 3.9", 12, String.raw`$\displaystyle\int_A^B\v F\cdot d\mathbf{l}$ bir parçacığı $A$'dan $B$'ye götürmek için yapılan iş olsun. $\v F=2xy\,\ax+(x^2-z^2)\,\ay-3xz^2\,\az$ kuvvet alanında $A(0,0,0)$'dan $B(2,1,3)$'e giden parçacık için işi bulun: (a) $(0,0,0)\to(0,1,0)\to(2,1,0)\to(2,1,3)$ doğru parçaları boyunca, (b) $(0,0,0)$'dan $(2,1,3)$'e doğrusal yol boyunca.`, String.raw`
(a) <b>1. parça</b> ($x=0,z=0$; $y:0\to1$): $F_y=x^2-z^2=0$ ⇒ $0$.<br>
<b>2. parça</b> ($y=1,z=0$; $x:0\to2$): $F_x=2xy=2x$ ⇒ $\int_0^22x\,dx=4$.<br>
<b>3. parça</b> ($x=2,y=1$; $z:0\to3$): $F_z=-3xz^2=-6z^2$ ⇒ $\int_0^3-6z^2dz=-54$.<br>
$W=0+4-54=-50$.<br>
(b) $x=2t,\ y=t,\ z=3t$ ($t:0\to1$), $dx=2dt,\ dy=dt,\ dz=3dt$:<br>
$\v F\cdot d\mathbf{l}=4t^2\cdot2dt+(4t^2-9t^2)dt-3(2t)(9t^2)\cdot3dt=(8t^2-5t^2-162t^3)dt=(3t^2-162t^3)dt$<br>
$W=\left[t^3-40.5t^4\right]_0^1=-39.5$. <b>(Alan korunumlu olmadığından iki yol farklıdır.)</b>`);

Q3("P3.10", "Kitap Problem 3.10", 11, String.raw`$\v F=\rho^2\,\mathbf{a}_\rho+z\,\mathbf{a}_\phi+\cos\phi\,\az$ (Newton) kuvvet alanı için $P(2,0^\circ,0)$'dan $Q(2,\pi/4,3)$'e yapılan işi $\int_L\v F\cdot d\mathbf{l}$ ile bulun. $L$ iki parçadır: $\rho=2,\ z=0,\ 0<\phi<\pi/4$ yayı, sonra $\rho=2,\ \phi=\pi/4,\ 0<z<3$ doğrusu.`, String.raw`
Yay ($z=0$): $d\mathbf{l}=\rho\,d\phi\,\mathbf{a}_\phi$, $F_\phi=z=0$ ⇒ $0$.<br>
Doğru ($\phi=\pi/4$): $d\mathbf{l}=dz\,\az$, $F_z=\cos\dfrac\pi4=0.7071$ ⇒ $\int_0^3 0.7071\,dz=2.121$.<br>
$W=2.121$ J.`);

Q3("P3.13", "Kitap Problem 3.13", 7, String.raw`$\v A=y\,\ax+z\,\ay+x\,\az$ olsun. $y=1,\ 0<x<1,\ 0<z<2$ yüzeyinden $\v A$'nın akısını bulun.`, String.raw`
Yüzey $y=1$ düzlemi: $d\v S=dx\,dz\,\ay$ (yön $+\ay$ alınırsa).<br>
$\Psi=\int\v A\cdot d\v S=\int_0^1\!\!\int_0^2z\,dz\,dx=1\cdot\dfrac{4}{2}=2$.`);

Q3("P3.14", "Kitap Problem 3.14", 11, String.raw`$\v D=x^2z\,\ax+y^3\,\ay+yz^2\,\az$ ise $x=-1,\ x=1,\ y=0,\ y=4,\ z=1,\ z=3$ düzlemleriyle sınırlı hacimden geçen akıyı hesaplayın.`, String.raw`
Diverjans teoremi: $\nabla\cdot\v D=2xz+3y^2+2yz$.<br>
$\Psi=\int_{-1}^{1}\!\int_0^4\!\int_1^3(2xz+3y^2+2yz)\,dz\,dy\,dx$.<br>
$2xz$ terimi $x$ üzerinden tek fonksiyon ⇒ $0$. $\ 3y^2$: $2\cdot64\cdot2=256$. $\ 2yz$: $2\cdot\dfrac{16}{2}\cdot4\cdot2=128$.<br>
$\Psi=256+128=384$.`);

Q3("P3.15", "Kitap Problem 3.15", 12, String.raw`$\v A=r\,\mathbf{a}_r-3\,\mathbf{a}_\theta+5\phi\,\mathbf{a}_\phi$ vektör alanı veriliyor. $0<r<4,\ 0<\theta<\pi/2,\ 0<\phi<\phi_1$ ile tanımlı kapalı yüzeyden dışarı akıyı bulun (kitapta $\phi_1$ baskıda net değil; $\phi_1=\pi/2$ ve $3\pi/2$ için sonuçlar verilmiştir).`, String.raw`
Diverjans teoremi: $\nabla\cdot\v A=\dfrac{1}{r^2}\dfrac{\partial(r^3)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(-3\sin\theta)}{\partial\theta}+\dfrac{1}{r\sin\theta}\dfrac{\partial(5\phi)}{\partial\phi}=3-\dfrac{3\cot\theta}{r}+\dfrac{5}{r\sin\theta}$.<br>
$\Psi=\int(\ldots)\,r^2\sin\theta\,dr\,d\theta\,d\phi$:<br>
$3r^2\sin\theta$ terimi: $3\cdot\dfrac{64}{3}\cdot1\cdot\phi_1=64\phi_1$ &nbsp; $-3r\cos\theta$ terimi: $-3\cdot8\cdot1\cdot\phi_1=-24\phi_1$ &nbsp; $5r$ terimi: $5\cdot8\cdot\dfrac\pi2\cdot\phi_1=20\pi\phi_1$<br>
$\Psi=(40+20\pi)\,\phi_1$.<br>
$\phi_1=\pi/2$: $\Psi=20\pi+10\pi^2=161.5$. &nbsp; $\phi_1=3\pi/2$: $\Psi=60\pi+30\pi^2=484.6$.`);

Q3("P3.16", "Kitap Problem 3.16", 9, String.raw`(a) $\displaystyle\int_vxy\,dv$ integralini hesaplayın; $v$: $0<x<1,\ 0<y<1,\ 0<z<2$.<br>(b) $\displaystyle\int_v\rho z\,dv$ integralini bulun; $v$: $1<\rho<3,\ 0<\phi<\pi,\ 0<z<2$.`, String.raw`
(a) $\int_0^1x\,dx\int_0^1y\,dy\int_0^2dz=\dfrac12\cdot\dfrac12\cdot2=\dfrac12$.<br>
(b) $dv=\rho\,d\rho\,d\phi\,dz$: $\displaystyle\int_1^3\rho^2d\rho\int_0^\pi d\phi\int_0^2z\,dz=\dfrac{26}{3}\cdot\pi\cdot2=\dfrac{52\pi}{3}=54.45$.`);

Q3("P3.17", "Kitap Problem 3.17", 10, String.raw`Aşağıdakilerin gradyanını bulun: (a) $V_1=6xy-2xz+z$ &nbsp; (b) $V_2=10\rho\cos\phi-\rho z$ &nbsp; (c) $V_3=\dfrac{2}{r}\cos\phi$.`, String.raw`
(a) $\nabla V_1=(6y-2z)\ax+6x\,\ay+(1-2x)\az$.<br>
(b) $\nabla V_2=(10\cos\phi-z)\,\mathbf{a}_\rho-10\sin\phi\,\mathbf{a}_\phi-\rho\,\az$.<br>
(c) $\nabla V_3=-\dfrac{2\cos\phi}{r^2}\,\mathbf{a}_r-\dfrac{2\sin\phi}{r^2\sin\theta}\,\mathbf{a}_\phi$ ($\theta$ bileşeni yok).`);

Q3("P3.18", "Kitap Problem 3.18", 11, String.raw`Aşağıdaki skaler alanların gradyanını bulun ve belirtilen noktada hesaplayın: (a) $V=10xyz-2x^2z$, $P(-1,4,3)$ (b) $U=2\rho\sin\phi+\rho z$, $Q(2,90^\circ,-1)$ (c) $W=\dfrac4r\sin\theta\cos\phi$, $R(1,\pi/6,\pi/2)$.`, String.raw`
(a) $\nabla V=(10yz-4xz)\ax+10xz\,\ay+(10xy-2x^2)\az$ ⇒ $P$'de $(120+12,\ -30,\ -40-2)=(132,\,-30,\,-42)$.<br>
(b) $\nabla U=(2\sin\phi+z)\,\mathbf{a}_\rho+2\cos\phi\,\mathbf{a}_\phi+\rho\,\az$ ⇒ $Q$'da $(2-1)\mathbf{a}_\rho+0+2\az=\mathbf{a}_\rho+2\az$.<br>
(c) $\nabla W=-\dfrac{4\sin\theta\cos\phi}{r^2}\mathbf{a}_r+\dfrac{4\cos\theta\cos\phi}{r^2}\mathbf{a}_\theta-\dfrac{4\sin\phi}{r^2}\mathbf{a}_\phi$ ⇒ $R$'de $\cos\phi=0,\ \sin\phi=1$: $-4\,\mathbf{a}_\phi$.`);

Q3("P3.19", "Kitap Problem 3.19", 8, String.raw`$\v r=x\,\ax+y\,\ay+z\,\az$ konum vektörü, $r=|\v r|$ ve $n$ tamsayı ise $\nabla r^n=n\,r^{n-2}\,\v r$ olduğunu gösterin.`, String.raw`
$r=(x^2+y^2+z^2)^{1/2}$ ⇒ $\dfrac{\partial r}{\partial x}=\dfrac{x}{r}$ (benzer şekilde $y,z$).<br>
$\dfrac{\partial r^n}{\partial x}=n\,r^{n-1}\dfrac{x}{r}=n\,r^{n-2}x$.<br>
$\nabla r^n=n\,r^{n-2}\left(x\,\ax+y\,\ay+z\,\az\right)=n\,r^{n-2}\,\v r$ ∎ &nbsp; (Küresel koordinatla da: $\nabla r^n=n r^{n-1}\mathbf{a}_r$.)`);

Q3("P3.20", "Kitap Problem 3.20", 8, String.raw`Bir salonda sıcaklık $T=x^2+y^2-z$ ile verilmiştir. Salonda $(1,1,2)$ noktasındaki sivrisinek mümkün olan en hızlı ısınmak istiyor. Hangi yöne uçmalıdır?`, String.raw`
En hızlı artış yönü gradyandır: $\nabla T=2x\,\ax+2y\,\ay-\az$ ⇒ $(1,1,2)$'de $2\ax+2\ay-\az$.<br>
Birim yön: $\mathbf{a}=\dfrac{2\ax+2\ay-\az}{3}$ &nbsp; ($|\nabla T|=3$ °/m en büyük artış hızı). Soğumak isteseydi $-\nabla T$ yönüne uçardı.`);

Q3("P3.21", "Kitap Problem 3.21", 6, String.raw`Bir düzlem ailesi $F=x-2y+z$ ile tanımlanıyor. Düzlemlere birim normal $\mathbf{a}_n$'yi bulun.`, String.raw`
Düzlemler $F=$ sabit yüzeyleridir; normal $\nabla F$ yönündedir: $\nabla F=\ax-2\ay+\az$, $\ |\nabla F|=\sqrt6$.<br>
$\mathbf{a}_n=\pm\dfrac{\ax-2\ay+\az}{\sqrt6}=\pm(0.408\,\ax-0.816\,\ay+0.408\,\az)$.`);

Q3("P3.22", "Kitap Problem 3.22", 9, String.raw`$T=r\sin\theta\cos\phi$ skaler fonksiyonu için $P(2,60^\circ,30^\circ)$ noktasında maksimum değişim hızının büyüklüğünü ve yönünü bulun (kitapta nokta $P(2,\ 6^\circ,\ 30^\circ)$ gibi basılmış; $\theta=60^\circ$ alındı).`, String.raw`
$\nabla T=\sin\theta\cos\phi\,\mathbf{a}_r+\cos\theta\cos\phi\,\mathbf{a}_\theta-\sin\phi\,\mathbf{a}_\phi$.<br>
$\theta=60^\circ,\ \phi=30^\circ$: $\sin\theta\cos\phi=0.75$, $\cos\theta\cos\phi=0.433$, $\sin\phi=0.5$ ⇒ $\nabla T=0.75\,\mathbf{a}_r+0.433\,\mathbf{a}_\theta-0.5\,\mathbf{a}_\phi$.<br>
$|\nabla T|=\sqrt{0.5625+0.1875+0.25}=1$ ⇒ maksimum değişim hızı <b>1</b>, yön: $0.75\,\mathbf{a}_r+0.433\,\mathbf{a}_\theta-0.5\,\mathbf{a}_\phi$ (birim vektör).`);

Q3("P3.23", "Kitap Problem 3.23", 9, String.raw`$f=x^2y-2xy^2+z^3$ olsun. $(2,4,-3)$ noktasında $f$'nin $\ax+2\ay-\az$ yönündeki yönlü türevini bulun.`, String.raw`
$\nabla f=(2xy-2y^2)\ax+(x^2-4xy)\ay+3z^2\az$ ⇒ $(2,4,-3)$'te $(16-32,\ 4-32,\ 27)=(-16,\ -28,\ 27)$.<br>
$\mathbf{a}_l=\dfrac{(1,2,-1)}{\sqrt6}$ ⇒ $\dfrac{df}{dl}=\dfrac{-16-56-27}{\sqrt6}=\dfrac{-99}{2.449}=-40.4$.`);

Q3("P3.24", "Kitap Problem 3.24", 12, String.raw`(a) Gradyan kavramını kullanarak $ax+by+cz=d$ ve $\alpha x+\beta y+\gamma z=\delta$ düzlemleri arasındaki açının $\theta=\cos^{-1}\dfrac{a\alpha+b\beta+c\gamma}{\sqrt{(a^2+b^2+c^2)(\alpha^2+\beta^2+\gamma^2)}}$ olduğunu ispatlayın.<br>(b) $x+2y+3z=5$ ve $x+y=0$ düzlemleri arasındaki açıyı bulun.`, String.raw`
(a) Düzlemlerin normali gradyanlarıdır: $\v n_1=\nabla(ax+by+cz)=(a,b,c)$, $\ \v n_2=(\alpha,\beta,\gamma)$. Düzlemler arasındaki açı normaller arasındaki açıdır:<br>
$\cos\theta=\dfrac{\v n_1\cdot\v n_2}{|\v n_1||\v n_2|}=\dfrac{a\alpha+b\beta+c\gamma}{\sqrt{(a^2+b^2+c^2)(\alpha^2+\beta^2+\gamma^2)}}$ ∎<br>
(b) $\v n_1=(1,2,3),\ \v n_2=(1,1,0)$: $\cos\theta=\dfrac{1+2}{\sqrt{14}\sqrt2}=0.5669$ ⇒ $\theta=55.5^\circ$.`);

Q3("P3.25", "Kitap Problem 3.25", 9, String.raw`$V=4xye^z$ olsun. $(3,1,-2)$ noktasında $V$'nin maksimum değişim hızını ve bunun oluştuğu yönü bulun.`, String.raw`
$\nabla V=4ye^z\ax+4xe^z\ay+4xye^z\az$ ⇒ $(3,1,-2)$'de $e^{-2}=0.1353$:<br>
$\nabla V=0.5413\,\ax+1.624\,\ay+1.624\,\az$.<br>
Maksimum değişim hızı $|\nabla V|=\sqrt{0.293+2.637+2.637}=2.36$; yön $\mathbf{a}=(0.229,\ 0.688,\ 0.688)$.`);

Q3("P3.26", "Kitap Problem 3.26", 10, String.raw`(a) $V$ ve $U$ skaler alanları için $\nabla(UV)=U\nabla V+V\nabla U$ olduğunu ispatlayın. (b) $V=5x^2y+2yz$ ve $U=3xyz$ alırsanız (a)'yı doğrulayın.`, String.raw`
(a) $\dfrac{\partial(UV)}{\partial x}=U\dfrac{\partial V}{\partial x}+V\dfrac{\partial U}{\partial x}$ (y ve z için de aynı) ⇒ bileşenleri toplayınca $\nabla(UV)=U\nabla V+V\nabla U$ ∎<br>
(b) $UV=3xyz(5x^2y+2yz)=15x^3y^2z+6xy^2z^2$ ⇒ $\nabla(UV)=(45x^2y^2z+6y^2z^2,\ 30x^3yz+12xyz^2,\ 15x^3y^2+12xy^2z)$.<br>
$\nabla V=(10xy,\ 5x^2+2z,\ 2y)$, $\ \nabla U=(3yz,\ 3xz,\ 3xy)$:<br>
$U\nabla V+V\nabla U$, $x$-bileşeni: $3xyz\cdot10xy+(5x^2y+2yz)3yz=30x^2y^2z+15x^2y^2z+6y^2z^2=45x^2y^2z+6y^2z^2$ ✓ (diğer bileşenler de aynı biçimde sağlanır).`);
})();
