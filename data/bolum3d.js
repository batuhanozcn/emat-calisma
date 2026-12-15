/* BÖLÜM 3 · Problems 3.50 – 3.70 (Sadiku) */
(function () {
const Q3 = (id, src, h, text, ans) => EMAT.questions3.push({ id, ch:3, group:"Problems (Kitap)", src, h, text, ans });

Q3("P3.50", "Kitap Problem 3.50", 9, String.raw`Sabit bir eksen etrafında açısal hızı $\boldsymbol\omega$ olan katı cisimde herhangi bir noktadaki hız $\v u$ ise $\boldsymbol\omega=\tfrac12\nabla\times\v u$ olduğunu gösterin.`, String.raw`
Dönmede $\v u=\boldsymbol\omega\times\v r$ ($\boldsymbol\omega$ sabit). Özdeşlik: $\nabla\times(\boldsymbol\omega\times\v r)=\boldsymbol\omega(\nabla\cdot\v r)-(\boldsymbol\omega\cdot\nabla)\v r$.<br>
$\nabla\cdot\v r=3$ ve $(\boldsymbol\omega\cdot\nabla)\v r=\boldsymbol\omega$ ⇒ $\nabla\times\v u=3\boldsymbol\omega-\boldsymbol\omega=2\boldsymbol\omega$ ⇒ $\boldsymbol\omega=\tfrac12\nabla\times\v u$ ∎<br>
(Kartezyen: $\boldsymbol\omega=\omega\,\az$ için $\v u=\omega(-y\,\ax+x\,\ay)$ ⇒ $\nabla\times\v u=2\omega\,\az$.)`);

Q3("P3.51", "Kitap Problem 3.51", 9, String.raw`$\v H=2xz\,\ax+5xyz\,\ay+8(y+z)\,\az$ ise (a) $\nabla\cdot\v H$ (b) $\nabla\times\v H$ bulun.`, String.raw`
(a) $\nabla\cdot\v H=2z+5xz+8$.<br>
(b) $\nabla\times\v H=\left(\dfrac{\partial H_z}{\partial y}-\dfrac{\partial H_y}{\partial z}\right)\ax+\left(\dfrac{\partial H_x}{\partial z}-\dfrac{\partial H_z}{\partial x}\right)\ay+\left(\dfrac{\partial H_y}{\partial x}-\dfrac{\partial H_x}{\partial y}\right)\az$<br>
$=(8-5xy)\ax+2x\,\ay+5yz\,\az$.`);

Q3("P3.52", "Kitap Problem 3.52", 10, String.raw`$\v B=r^2\,\mathbf{a}_r+4r\cos2\theta\,\mathbf{a}_\theta$ olsun. $\nabla\cdot\v B$ ve $\nabla\times\v B$'yi bulun.`, String.raw`
$\nabla\cdot\v B=\dfrac{1}{r^2}\dfrac{\partial(r^4)}{\partial r}+\dfrac{1}{r\sin\theta}\dfrac{\partial(4r\sin\theta\cos2\theta)}{\partial\theta}=4r+\dfrac{4(\cos\theta\cos2\theta-2\sin\theta\sin2\theta)}{\sin\theta}$<br>
$=4r+4\cot\theta\cos2\theta-8\sin2\theta$.<br>
$\nabla\times\v B$: yalnız $\phi$ bileşeni kalır ($B_\phi=0$, $\phi$'ye bağlılık yok):<br>
$(\nabla\times\v B)_\phi=\dfrac1r\left[\dfrac{\partial(rB_\theta)}{\partial r}-\dfrac{\partial B_r}{\partial\theta}\right]=\dfrac1r\left[8r\cos2\theta-0\right]=8\cos2\theta$ ⇒ $\nabla\times\v B=8\cos2\theta\,\mathbf{a}_\phi$.`);

Q3("P3.53", "Kitap Problem 3.53", 12, String.raw`$\v A$ vektör, $V$ skaler alan için kartezyen koordinatlarda gösterin: (a) $\nabla\cdot(V\nabla V)=V\nabla^2V+|\nabla V|^2$ (b) $\nabla\times(V\v A)=V\nabla\times\v A+\nabla V\times\v A$.`, String.raw`
(a) $\nabla\cdot(V\nabla V)=\sum\dfrac{\partial}{\partial x_i}\left(V\dfrac{\partial V}{\partial x_i}\right)=\sum\left[V\dfrac{\partial^2V}{\partial x_i^2}+\left(\dfrac{\partial V}{\partial x_i}\right)^2\right]=V\nabla^2V+|\nabla V|^2$ ∎<br>
(b) $x$ bileşeni: $\dfrac{\partial(VA_z)}{\partial y}-\dfrac{\partial(VA_y)}{\partial z}=V\left(\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}\right)+\left(\dfrac{\partial V}{\partial y}A_z-\dfrac{\partial V}{\partial z}A_y\right)=V(\nabla\times\v A)_x+(\nabla V\times\v A)_x$.<br>
$y$ ve $z$ bileşenleri de aynı biçimde ⇒ eşitlik ∎.`);

Q3("P3.54", "Kitap Problem 3.54", 12, String.raw`$\v B=x^2y\,\ax+(2x^2+y)\,\ay-(y-z)\,\az$ ise bulun: (a) $\nabla\cdot\v B$ (b) $\nabla\times\v B$ (c) $\nabla(\nabla\cdot\v B)$ (d) $\nabla\times\nabla\times\v B$.`, String.raw`
(a) $\nabla\cdot\v B=2xy+1+1=2xy+2$.<br>
(b) $\nabla\times\v B=\left(-1-0\right)\ax+\left(0-0\right)\ay+\left(4x-x^2\right)\az=-\ax+(4x-x^2)\az$.<br>
(c) $\nabla(2xy+2)=2y\,\ax+2x\,\ay$.<br>
(d) $\nabla\times\left[-\ax+(4x-x^2)\az\right]=\left(0-0\right)\ax+\left(0-(4-2x)\right)\ay+0=(2x-4)\,\ay$.`);

Q3("P3.55", "Kitap Problem 3.55", 11, String.raw`Aşağıdaki skaler alanların Laplasyenini bulun: (a) $V_1=x^3+y^3+z^3$ (b) $V_2=\rho z^2\sin2\phi$ (c) $V_3=r^2(1+\cos\theta\cos\phi)$.`, String.raw`
(a) $\nabla^2V_1=6x+6y+6z$.<br>
(b) $\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(\rho\,z^2\sin2\phi\right)=\dfrac{z^2\sin2\phi}{\rho}$; $\ \dfrac{1}{\rho^2}\dfrac{\partial^2V_2}{\partial\phi^2}=-\dfrac{4z^2\sin2\phi}{\rho}$; $\ \dfrac{\partial^2V_2}{\partial z^2}=2\rho\sin2\phi$.<br>
$\nabla^2V_2=\left(2\rho-\dfrac{3z^2}{\rho}\right)\sin2\phi$.<br>
(c) Radyal: $\dfrac1{r^2}\dfrac{\partial}{\partial r}\left[2r^3(1+\cos\theta\cos\phi)\right]=6(1+\cos\theta\cos\phi)$; $\theta$: $-2\cos\theta\cos\phi$; $\phi$: $-\dfrac{\cos\theta\cos\phi}{\sin^2\theta}$.<br>
$\nabla^2V_3=6+\cos\theta\cos\phi\left(4-\csc^2\theta\right)$.`);

Q3("P3.56", "Kitap Problem 3.56", 13, String.raw`Aşağıdaki skaler alanların Laplasyenini bulun ve belirtilen noktada hesaplayın: (a) $U=x^3y^2e^{xz}$, $(1,-1,1)$ (b) $V=\rho^2z(\cos\phi+\sin\phi)$, $(5,\pi/6,-2)$ (c) $W=e^{-r}\sin\theta\cos\phi$, $(1,\pi/3,\pi/6)$.`, String.raw`
(a) $\dfrac{\partial^2U}{\partial x^2}=y^2e^{xz}\left(6x+6x^2z+x^3z^2\right)$, &nbsp; $\dfrac{\partial^2U}{\partial y^2}=2x^3e^{xz}$, &nbsp; $\dfrac{\partial^2U}{\partial z^2}=x^5y^2e^{xz}$.<br>
$(1,-1,1)$: $e\left[(6+6+1)+2+1\right]=16e=43.49$.<br>
(b) $\nabla^2V=\dfrac1\rho\dfrac{\partial(2\rho^2zc)}{\partial\rho}+\dfrac{1}{\rho^2}\dfrac{\partial^2V}{\partial\phi^2}+0=4zc-zc=3z(\cos\phi+\sin\phi)$ ($c=\cos\phi+\sin\phi$).<br>
$(5,\pi/6,-2)$: $3(-2)(0.866+0.5)=-8.196$.<br>
(c) $\nabla^2W=e^{-r}\sin\theta\cos\phi\left(1-\dfrac2r\right)+\dfrac{e^{-r}\cos\phi\left(\cos2\theta-1\right)}{r^2\sin\theta}$ ($\theta$ ve $\phi$ terimleri birlikte) <br>
$r=1$: $e^{-1}\cos\phi\left[-\sin\theta-2\sin\theta\right]=-3e^{-1}\sin\theta\cos\phi=-3(0.3679)(0.866)(0.866)=-0.828$.`);

Q3("P3.57", "Kitap Problem 3.57", 9, String.raw`$\v r=x\,\ax+y\,\ay+z\,\az$, $r=|\v r|$ ise gösterin: (a) $\nabla(\ln r)=\dfrac{\v r}{r^2}$ (b) $\nabla^2(\ln r)=\dfrac{1}{r^2}$.`, String.raw`
(a) $\dfrac{\partial\ln r}{\partial x}=\dfrac1r\dfrac{\partial r}{\partial x}=\dfrac{x}{r^2}$ (y, z de aynı) ⇒ $\nabla\ln r=\dfrac{\v r}{r^2}$ ∎ (küresel: $\dfrac1r\mathbf{a}_r$).<br>
(b) $\nabla^2\ln r=\nabla\cdot\left(\dfrac1r\mathbf{a}_r\right)=\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(r^2\cdot\dfrac1r\right)=\dfrac{1}{r^2}$ ∎`);

Q3("P3.58", "Kitap Problem 3.58", 13, String.raw`Aşağıdakiler için $\nabla F$ ve $\nabla^2F$'yi bulun: (a) $U=xy^2z^3$ (b) $V=\dfrac{\sin\phi}{\rho}$ (c) $W=r^2\sin\theta\cos\phi$.`, String.raw`
(a) $\nabla U=\left(y^2z^3,\ 2xyz^3,\ 3xy^2z^2\right)$, &nbsp; $\nabla^2U=2xz^3+6xy^2z$.<br>
(b) $\nabla V=-\dfrac{\sin\phi}{\rho^2}\mathbf{a}_\rho+\dfrac{\cos\phi}{\rho^2}\mathbf{a}_\phi$; $\ \nabla^2V=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(-\dfrac{\sin\phi}{\rho}\right)+\dfrac{1}{\rho^2}\left(-\dfrac{\sin\phi}{\rho}\right)=\dfrac{\sin\phi}{\rho^3}-\dfrac{\sin\phi}{\rho^3}=0$.<br>
(c) $\nabla W=2r\sin\theta\cos\phi\,\mathbf{a}_r+r\cos\theta\cos\phi\,\mathbf{a}_\theta-r\sin\phi\,\mathbf{a}_\phi$; $\ \nabla^2W=6\sin\theta\cos\phi+\dfrac{\cos\phi(\cos2\theta-1)}{\sin\theta}=4\sin\theta\cos\phi$.`);

Q3("P3.59", "Kitap Problem 3.59", 8, String.raw`$V=\rho^2z\cos\phi$ ise $\nabla V$ ve $\nabla^2V$'yi bulun.`, String.raw`
$\nabla V=2\rho z\cos\phi\,\mathbf{a}_\rho-\rho z\sin\phi\,\mathbf{a}_\phi+\rho^2\cos\phi\,\az$.<br>
$\nabla^2V=\dfrac1\rho\dfrac{\partial(2\rho^2z\cos\phi)}{\partial\rho}+\dfrac{1}{\rho^2}\dfrac{\partial^2V}{\partial\phi^2}+0=4z\cos\phi-z\cos\phi=3z\cos\phi$.`);

Q3("P3.60", "Kitap Problem 3.60", 11, String.raw`$V=\dfrac{5\cos\phi}{r^2}$ ise bulun: (a) $\nabla V$ (b) $\nabla\cdot\nabla V$ (c) $\nabla\times\nabla V$.`, String.raw`
(a) $\nabla V=-\dfrac{10\cos\phi}{r^3}\mathbf{a}_r-\dfrac{5\sin\phi}{r^3\sin\theta}\mathbf{a}_\phi$ ($\theta$ bileşeni yok).<br>
(b) $\nabla^2V=\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(-\dfrac{10\cos\phi}{r}\right)+\dfrac{1}{r^2\sin^2\theta}\left(-\dfrac{5\cos\phi}{r^2}\right)=\dfrac{10\cos\phi}{r^4}-\dfrac{5\cos\phi}{r^4\sin^2\theta}=\dfrac{5\cos\phi}{r^4}\left(2-\csc^2\theta\right)$.<br>
(c) $\nabla\times\nabla V=0$.`);

Q3("P3.61", "Kitap Problem 3.61", 8, String.raw`$U=4xyz^2+10yz$ olsun. $\nabla^2U=\nabla\cdot\nabla U$ olduğunu gösterin.`, String.raw`
$\nabla U=\left(4yz^2,\ 4xz^2+10z,\ 8xyz+10y\right)$ ⇒ $\nabla\cdot\nabla U=0+0+8xy=8xy$.<br>
$\nabla^2U=\dfrac{\partial^2U}{\partial x^2}+\dfrac{\partial^2U}{\partial y^2}+\dfrac{\partial^2U}{\partial z^2}=0+0+8xy=8xy$ ⇒ eşit ∎.`);

Q3("P3.62", "Kitap Problem 3.62", 12, String.raw`Silindirik koordinatlarda $\nabla^2\v A=\left(\nabla^2A_\rho-\dfrac{2}{\rho^2}\dfrac{\partial A_\phi}{\partial\phi}-\dfrac{A_\rho}{\rho^2}\right)\mathbf{a}_\rho+\left(\nabla^2A_\phi+\dfrac{2}{\rho^2}\dfrac{\partial A_\rho}{\partial\phi}-\dfrac{A_\phi}{\rho^2}\right)\mathbf{a}_\phi+\nabla^2A_z\,\az$. $\v G=2\rho\sin\phi\,\mathbf{a}_\rho+4\rho\cos\phi\,\mathbf{a}_\phi+(z^2+1)\rho\,\az$ ise $\nabla^2\v G$'yi bulun.`, String.raw`
$\mathbf{a}_\rho$: $\nabla^2(2\rho\sin\phi)=\dfrac{2\sin\phi}{\rho}-\dfrac{2\sin\phi}{\rho}=0$; ⇒ $0-\dfrac{2}{\rho^2}(-4\rho\sin\phi)-\dfrac{2\rho\sin\phi}{\rho^2}=\dfrac{8\sin\phi-2\sin\phi}{\rho}=\dfrac{6\sin\phi}{\rho}$.<br>
$\mathbf{a}_\phi$: $\nabla^2(4\rho\cos\phi)=0$ ⇒ $0+\dfrac{2}{\rho^2}(2\rho\cos\phi)-\dfrac{4\rho\cos\phi}{\rho^2}=\dfrac{4\cos\phi-4\cos\phi}{\rho}=0$.<br>
$\az$: $\nabla^2\left[(z^2+1)\rho\right]=\dfrac{z^2+1}{\rho}+2\rho$.<br>
$\nabla^2\v G=\dfrac{6\sin\phi}{\rho}\,\mathbf{a}_\rho+\left(\dfrac{z^2+1}{\rho}+2\rho\right)\az$.`);

Q3("P3.63", "Kitap Problem 3.63", 10, String.raw`Eş. (3.64)'e göre $\nabla\times(\nabla\times\v A)=\nabla(\nabla\cdot\v A)-\nabla^2\v A$. $\v A=xz\,\ax+z^2\,\ay+yz\,\az$ bu özdeşliği sağlar mı? Gösterin.`, String.raw`
<b>Sol taraf:</b> $\nabla\times\v A=(z-2z)\ax+(x-0)\ay+(0-0)\az=-z\,\ax+x\,\ay$; $\ \nabla\times(-z\ax+x\ay)=(0-0)\ax+(-1-0)\ay+(1-0)\az=-\ay+\az$.<br>
<b>Sağ taraf:</b> $\nabla\cdot\v A=z+0+y$ ⇒ $\nabla(\nabla\cdot\v A)=\ay+\az$; $\ \nabla^2\v A=(\nabla^2(xz),\nabla^2(z^2),\nabla^2(yz))=(0,2,0)$.<br>
$\ay+\az-2\ay=-\ay+\az$ ✓ (iki taraf eşit).`);

Q3("P3.64", "Kitap Problem 3.64", 14, String.raw`Aşağıdaki alanlar verilsin: $\v A=x\,\ax+y\,\ay+z\,\az$, &nbsp; $\v B=2\rho\cos\phi\,\mathbf{a}_\rho-4\rho\sin\phi\,\mathbf{a}_\phi+3\,\az$, &nbsp; $\v C=\sin\theta\,\mathbf{a}_\theta+r\sin\theta\,\mathbf{a}_\phi$. Hangileri (a) solenoidaldir, (b) irrotasyoneldir?`, String.raw`
<b>$\v A$:</b> $\nabla\cdot\v A=3\neq0$ (solenoidal değil); $\nabla\times\v A=0$ ⇒ <b>irrotasyonel</b>.<br>
<b>$\v B$:</b> $\nabla\cdot\v B=\dfrac1\rho\dfrac{\partial(2\rho^2\cos\phi)}{\partial\rho}+\dfrac1\rho\dfrac{\partial(-4\rho\sin\phi)}{\partial\phi}=4\cos\phi-4\cos\phi=0$ ⇒ <b>solenoidal</b>. $(\nabla\times\v B)_z=\dfrac1\rho\left[\dfrac{\partial(-4\rho^2\sin\phi)}{\partial\rho}-\dfrac{\partial(2\rho\cos\phi)}{\partial\phi}\right]=-6\sin\phi\neq0$ ⇒ irrotasyonel değil.<br>
<b>$\v C$:</b> $\nabla\cdot\v C=\dfrac{1}{r\sin\theta}\dfrac{\partial(\sin^2\theta)}{\partial\theta}=\dfrac{2\cos\theta}{r}\neq0$; $\ (\nabla\times\v C)_r=\dfrac{1}{r\sin\theta}\dfrac{\partial(r\sin^2\theta)}{\partial\theta}=2\cos\theta\neq0$ ⇒ ne solenoidal ne irrotasyonel.<br>
Özet: (a) solenoidal: <b>$\v B$</b>; (b) irrotasyonel: <b>$\v A$</b>.`);

Q3("P3.65", "Kitap Problem 3.65", 12, String.raw`$\v G=(16xy-z)\,\ax+8x^2\,\ay-x\,\az$ alanı verilsin. (a) $\v G$ irrotasyonel (korunumlu) mudur? (b) $0<x,y,z<1$ küpünden net akıyı bulun. (c) $z=0,\ 0<x,y<1$ karesinin kenarı boyunca (saatin tersi yönü) dolaşımı bulun.`, String.raw`
(a) $\nabla\times\v G=\left(0-0\right)\ax+\left(-1-(-1)\right)\ay+\left(16x-16x\right)\az=0$ ⇒ <b>irrotasyoneldir</b>.<br>
(b) $\nabla\cdot\v G=16y+0+0$: $\Psi=\int_0^1\!\!\int_0^1\!\!\int_0^116y\,dx\,dy\,dz=8$.<br>
(c) Stokes: $\oint\v G\cdot d\mathbf{l}=\int(\nabla\times\v G)\cdot d\v S=0$.`);

Q3("P3.66", "Kitap Problem 3.66", 8, String.raw`Doğru yükünün elektrik alanı $\v E=\dfrac{\lambda}{2\pi\varepsilon\rho}\,\mathbf{a}_\rho$ ($\lambda$ sabit). $\v E$'nin solenoidal olduğunu, ayrıca korunumlu olduğunu gösterin.`, String.raw`
$\nabla\cdot\v E=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(\rho\cdot\dfrac{\lambda}{2\pi\varepsilon\rho}\right)=\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(\dfrac{\lambda}{2\pi\varepsilon}\right)=0$ ⇒ solenoidal ($\rho\neq0$).<br>
$\nabla\times\v E$: yalnız $E_\rho(\rho)$ var; $\ (\nabla\times\v E)_\phi=\dfrac{\partial E_\rho}{\partial z}-\dfrac{\partial E_z}{\partial\rho}=0$, $\ (\ldots)_z=-\dfrac1\rho\dfrac{\partial E_\rho}{\partial\phi}=0$, $\ (\ldots)_\rho=0$ ⇒ $\nabla\times\v E=0$ ⇒ korunumlu ∎.`);

Q3("P3.67", "Kitap Problem 3.67", 7, String.raw`$\v H=\dfrac{10}{r^2}\,\mathbf{a}_r$ olsun. Herhangi bir kapalı $L$ yolu için $\oint_L\v H\cdot d\mathbf{l}=0$ olduğunu gösterin.`, String.raw`
$\v H$ yalnız $r$'ye bağlı radyal bir alandır: $H_\theta=H_\phi=0$ ve $\partial H_r/\partial\theta=\partial H_r/\partial\phi=0$ ⇒ $\nabla\times\v H=0$.<br>
Stokes: $\oint_L\v H\cdot d\mathbf{l}=\int_S(\nabla\times\v H)\cdot d\v S=0$ ∎ (Doğrudan: $\v H=-\nabla\dfrac{10}{r}$, bir skaler potansiyelin gradyanı).`);

Q3("P3.68", "Kitap Problem 3.68", 8, String.raw`$\v B=(3x^2z+y^2)\,\ax+2xy\,\ay+x^3\,\az$ alanının korunumlu olduğunu gösterin.`, String.raw`
$\nabla\times\v B=\left(\dfrac{\partial B_z}{\partial y}-\dfrac{\partial B_y}{\partial z}\right)\ax+\left(\dfrac{\partial B_x}{\partial z}-\dfrac{\partial B_z}{\partial x}\right)\ay+\left(\dfrac{\partial B_y}{\partial x}-\dfrac{\partial B_x}{\partial y}\right)\az$<br>
$=(0-0)\ax+(3x^2-3x^2)\ay+(2y-2y)\az=0$ ⇒ korunumlu ∎ (potansiyel: $V=-(x^3z+xy^2)$).`);

Q3("P3.69", "Kitap Problem 3.69", 7, String.raw`$\v D=(3\rho+1)\sin\phi\,\az$ vektör alanının solenoidal olduğunu gösterin.`, String.raw`
$\v D$ yalnız $z$ bileşenine sahip ve $D_z$, $z$'ye bağlı değil:<br>
$\nabla\cdot\v D=\dfrac1\rho\dfrac{\partial(\rho D_\rho)}{\partial\rho}+\dfrac1\rho\dfrac{\partial D_\phi}{\partial\phi}+\dfrac{\partial D_z}{\partial z}=0+0+0=0$ ⇒ solenoidal ∎.`);

Q3("P3.70", "Kitap Problem 3.70", 9, String.raw`Elektrik dipolün alanı $\v E=k\,\dfrac{2\cos\theta\,\mathbf{a}_r+\sin\theta\,\mathbf{a}_\theta}{r^3}$ ($k$ sabit). $\v E$'nin korunumlu olduğunu gösterin.`, String.raw`
$E_r=\dfrac{2k\cos\theta}{r^3},\ E_\theta=\dfrac{k\sin\theta}{r^3},\ E_\phi=0$ ve $\phi$'ye bağlılık yok ⇒ $r$ ve $\theta$ bileşenleri sıfır, yalnız $\phi$:<br>
$(\nabla\times\v E)_\phi=\dfrac1r\left[\dfrac{\partial(rE_\theta)}{\partial r}-\dfrac{\partial E_r}{\partial\theta}\right]=\dfrac1r\left[-\dfrac{2k\sin\theta}{r^3}+\dfrac{2k\sin\theta}{r^3}\right]=0$.<br>
$\nabla\times\v E=0$ ⇒ korunumlu ∎ ($\v E=-\nabla V,\ V=\dfrac{k\cos\theta}{r^2}$).`);
})();
