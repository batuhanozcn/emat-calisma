/* BÖLÜM 2 · KOORDİNAT SİSTEMLERİ — sade konu anlatımı (Sadiku Bölüm 2, slayt s.44–60)
   Her satır: [etiket, formül]. Formüller KaTeX; \v{A} = kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.lessons2 = [
{ id:"L2.1", ch:2, title:"Kartezyen koordinatlar (x, y, z)", ref:"Sadiku §2.2 · Slayt s.45",
  txt:"Üç eksen birbirine diktir ve sağ el kuralına uyar. Sabit yüzeyler sonsuz düzlemlerdir (ör. $x=\\text{sabit}$).",
  rows:[
    ["Aralıklar", String.raw`-\infty<x<\infty,\ \ -\infty<y<\infty,\ \ -\infty<z<\infty`],
    ["Vektör", String.raw`\v A=A_x\,\ax+A_y\,\ay+A_z\,\az`],
    ["Büyüklük", String.raw`|\v A|=\sqrt{A_x^2+A_y^2+A_z^2}`],
    ["Birim vektörler (sağ el)", String.raw`\ax\times\ay=\az,\ \ \ay\times\az=\ax,\ \ \az\times\ax=\ay`],
    ["Diferansiyel uzunluk", String.raw`d\v l=dx\,\ax+dy\,\ay+dz\,\az`],
    ["Diferansiyel yüzey", String.raw`d\v S=dy\,dz\,\ax,\ \ dx\,dz\,\ay,\ \ dx\,dy\,\az`],
    ["Diferansiyel hacim", String.raw`dv=dx\,dy\,dz`],
  ],
  kz:"" },

{ id:"L2.2", ch:2, title:"Silindirik koordinatlar (<span class=\"ph\">ρ, ϕ, z</span>)", ref:"Sadiku §2.3 · Slayt s.46",
  txt:"$\\rho$ z-ekseninden uzaklık, $\\phi$ x-ekseninden ölçülen açı, $z$ yükseklik. Birim vektörler $\\mathbf{a}_\\rho,\\mathbf{a}_\\phi,\\az$ her noktada değişir (yön bağımlı).",
  rows:[
    ["Aralıklar", String.raw`0\le\rho<\infty,\ \ 0\le\phi<2\pi,\ \ -\infty<z<\infty`],
    ["Vektör", String.raw`\v A=A_\rho\,\mathbf{a}_\rho+A_\phi\,\mathbf{a}_\phi+A_z\,\az`],
    ["Büyüklük", String.raw`|\v A|=\sqrt{A_\rho^2+A_\phi^2+A_z^2}`],
    ["Sağ el", String.raw`\mathbf{a}_\rho\times\mathbf{a}_\phi=\az,\ \ \mathbf{a}_\phi\times\az=\mathbf{a}_\rho,\ \ \az\times\mathbf{a}_\rho=\mathbf{a}_\phi`],
    ["Pozisyon vektörü", String.raw`\v r=\rho\,\mathbf{a}_\rho+z\,\az\quad(\phi\ \text{yönü yok})`],
    ["Sabit yüzeyler", String.raw`\begin{aligned}\rho=c&:\ \text{silindir}\\\phi=c&:\ \text{yarım düzlem}\\z=c&:\ \text{düzlem}\end{aligned}`],
    ["Diferansiyel uzunluk", String.raw`d\v l=d\rho\,\mathbf{a}_\rho+\rho\,d\phi\,\mathbf{a}_\phi+dz\,\az`,
      String.raw`<b>$\rho$ nereden geliyor?</b> Kartezyenden dönüşümün türevi alınır:
$$x=\rho\cos\phi,\qquad y=\rho\sin\phi,\qquad z=z$$
$$d\mathbf{l}=h_\rho\,d\rho\ \mathbf{a}_\rho+h_\phi\,d\phi\ \mathbf{a}_\phi+h_z\,dz\ \az$$
$$h_\rho=1,\qquad h_\phi=\rho,\qquad h_z=1$$`],
    ["Diferansiyel yüzey", String.raw`\begin{aligned}d\v S&=\rho\,d\phi\,dz\ \mathbf{a}_\rho,\ \ d\rho\,dz\ \mathbf{a}_\phi,\\&\quad\rho\,d\rho\,d\phi\ \az\end{aligned}`,
      String.raw`$$d\mathbf{S}=h_\phi h_z\,d\phi\,dz\ \mathbf{a}_\rho+h_\rho h_z\,d\rho\,dz\ \mathbf{a}_\phi+h_\rho h_\phi\,d\rho\,d\phi\ \az$$
$$h_\rho=1,\qquad h_\phi=\rho,\qquad h_z=1$$
$$d\mathbf{S}=\rho\,d\phi\,dz\ \mathbf{a}_\rho+d\rho\,dz\ \mathbf{a}_\phi+\rho\,d\rho\,d\phi\ \az$$`],
    ["Diferansiyel hacim", String.raw`dv=\rho\,d\rho\,d\phi\,dz`,
      String.raw`$$dv=h_\rho h_\phi h_z\,d\rho\,d\phi\,dz$$
$$h_\rho=1,\qquad h_\phi=\rho,\qquad h_z=1$$`],
  ],
  kz:"" },

{ id:"L2.3", ch:2, title:"Küresel koordinatlar (<span class=\"ph\">r, θ, ϕ</span>)", ref:"Sadiku §2.4 · Slayt s.50",
  txt:"$r$ orijinden uzaklık, $\\theta$ z-ekseninden ölçülen açı, $\\phi$ x-ekseninden ölçülen açı (xy düzleminde).",
  rows:[
    ["Aralıklar", String.raw`0\le r<\infty,\ \ 0\le\theta\le\pi,\ \ 0\le\phi<2\pi`],
    ["Vektör", String.raw`\v A=A_r\,\mathbf{a}_r+A_\theta\,\mathbf{a}_\theta+A_\phi\,\mathbf{a}_\phi`],
    ["Büyüklük", String.raw`|\v A|=\sqrt{A_r^2+A_\theta^2+A_\phi^2}`],
    ["Sağ el", String.raw`\mathbf{a}_r\times\mathbf{a}_\theta=\mathbf{a}_\phi,\ \ \mathbf{a}_\theta\times\mathbf{a}_\phi=\mathbf{a}_r,\ \ \mathbf{a}_\phi\times\mathbf{a}_r=\mathbf{a}_\theta`],
    ["Pozisyon vektörü", String.raw`\v r=r\,\mathbf{a}_r\quad(\theta,\phi\ \text{yönü yok})`],
    ["Sabit yüzeyler", String.raw`\begin{aligned}r=c&:\ \text{küre}\\\theta=c&:\ \text{koni}\\\phi=c&:\ \text{yarım düzlem}\end{aligned}`],
    ["Diferansiyel uzunluk", String.raw`d\v l=dr\,\mathbf{a}_r+r\,d\theta\,\mathbf{a}_\theta+r\sin\theta\,d\phi\,\mathbf{a}_\phi`,
      String.raw`<b>$r$ ve $r\sin\theta$ nereden geliyor?</b> Kartezyenden dönüşümün türevi alınır:
$$x=r\sin\theta\cos\phi,\qquad y=r\sin\theta\sin\phi,\qquad z=r\cos\theta$$
$$d\mathbf{l}=h_r\,dr\ \mathbf{a}_r+h_\theta\,d\theta\ \mathbf{a}_\theta+h_\phi\,d\phi\ \mathbf{a}_\phi$$
$$h_r=1,\qquad h_\theta=r,\qquad h_\phi=r\sin\theta$$`],
    ["Diferansiyel yüzey", String.raw`\begin{aligned}d\v S&=r^2\sin\theta\,d\theta\,d\phi\ \mathbf{a}_r,\ \ r\sin\theta\,dr\,d\phi\ \mathbf{a}_\theta,\\&\quad r\,dr\,d\theta\ \mathbf{a}_\phi\end{aligned}`,
      String.raw`$$d\mathbf{S}=h_\theta h_\phi\,d\theta\,d\phi\ \mathbf{a}_r+h_r h_\phi\,dr\,d\phi\ \mathbf{a}_\theta+h_r h_\theta\,dr\,d\theta\ \mathbf{a}_\phi$$
$$h_r=1,\qquad h_\theta=r,\qquad h_\phi=r\sin\theta$$
$$d\mathbf{S}=r^2\sin\theta\,d\theta\,d\phi\ \mathbf{a}_r+r\sin\theta\,dr\,d\phi\ \mathbf{a}_\theta+r\,dr\,d\theta\ \mathbf{a}_\phi$$`],
    ["Diferansiyel hacim", String.raw`dv=r^2\sin\theta\,dr\,d\theta\,d\phi`,
      String.raw`$$dv=h_r h_\theta h_\phi\,dr\,d\theta\,d\phi$$
$$h_r=1,\qquad h_\theta=r,\qquad h_\phi=r\sin\theta$$`],
  ],
  kz:"" },

{ id:"L2.4", ch:2, pn:"A", grp:"Koordinat dönüşümleri", title:"Kartezyen ↔ silindirik", ref:"Sadiku §2.3 · Slayt s.47–49",
  txt:"Nokta dönüşümünde $\\phi=\\tan^{-1}(y/x)$ hesaplanırken <b>çeyrek</b> kontrol edilir ($x<0$ ise $\\phi$ 2. veya 3. bölgededir). Vektör bileşenleri matrisle dönüştürülür; ters dönüşüm matrisin devriğidir.",
  rows:[
    ["Nokta: kartezyen → silindirik", String.raw`\rho=\sqrt{x^2+y^2},\ \ \phi=\tan^{-1}\dfrac{y}{x},\ \ z=z`],
    ["Nokta: silindirik → kartezyen", String.raw`x=\rho\cos\phi,\ \ y=\rho\sin\phi,\ \ z=z`],
    ["Vektör: kartezyen → silindirik", String.raw`\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}=\begin{bmatrix}\cos\phi&\sin\phi&0\\-\sin\phi&\cos\phi&0\\0&0&1\end{bmatrix}\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}`],
    ["Vektör: silindirik → kartezyen", String.raw`\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}=\begin{bmatrix}\cos\phi&-\sin\phi&0\\\sin\phi&\cos\phi&0\\0&0&1\end{bmatrix}\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}`],
    ["Birim vektör nokta çarpımları", String.raw`\begin{array}{c|ccc}\cdot&\mathbf{a}_\rho&\mathbf{a}_\phi&\az\\\hline\ax&\cos\phi&-\sin\phi&0\\\ay&\sin\phi&\cos\phi&0\\\az&0&0&1\end{array}`],
    ["Yararlı", String.raw`\cos\phi=\dfrac{x}{\rho},\ \ \sin\phi=\dfrac{y}{\rho}`],
  ],
  kz:"" },

{ id:"L2.5", ch:2, pn:"B", title:"Kartezyen ↔ küresel", ref:"Sadiku §2.4 · Slayt s.51–52",
  txt:"Aynı mantık: nokta formülle, vektör bileşenleri matrisle dönüştürülür; ters dönüşüm devrikle yapılır.",
  rows:[
    ["Nokta: kartezyen → küresel", String.raw`r=\sqrt{x^2+y^2+z^2},\ \ \theta=\tan^{-1}\dfrac{\sqrt{x^2+y^2}}{z},\ \ \phi=\tan^{-1}\dfrac{y}{x}`],
    ["Nokta: küresel → kartezyen", String.raw`x=r\sin\theta\cos\phi,\ \ y=r\sin\theta\sin\phi,\ \ z=r\cos\theta`],
    ["Vektör: kartezyen → küresel", String.raw`\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}=\begin{bmatrix}\sin\theta\cos\phi&\sin\theta\sin\phi&\cos\theta\\\cos\theta\cos\phi&\cos\theta\sin\phi&-\sin\theta\\-\sin\phi&\cos\phi&0\end{bmatrix}\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}`],
    ["Vektör: küresel → kartezyen", String.raw`\begin{bmatrix}A_x\\A_y\\A_z\end{bmatrix}=\begin{bmatrix}\sin\theta\cos\phi&\cos\theta\cos\phi&-\sin\phi\\\sin\theta\sin\phi&\cos\theta\sin\phi&\cos\phi\\\cos\theta&-\sin\theta&0\end{bmatrix}\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}`],
    ["Birim vektör nokta çarpımları", String.raw`\begin{array}{c|ccc}\cdot&\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\\hline\ax&\sin\theta\cos\phi&\cos\theta\cos\phi&-\sin\phi\\\ay&\sin\theta\sin\phi&\cos\theta\sin\phi&\cos\phi\\\az&\cos\theta&-\sin\theta&0\end{array}`],
  ],
  kz:"" },

{ id:"L2.6", ch:2, pn:"C", title:"Silindirik ↔ küresel", ref:"Sadiku §2.4 · Slayt s.51, 53",
  txt:"İki sistemde ortak olan $\\phi$ bileşeni değişmez; $\\rho$–$z$ düzlemi $\\theta$ kadar döner.",
  rows:[
    ["Nokta: silindirik → küresel", String.raw`r=\sqrt{\rho^2+z^2},\ \ \theta=\tan^{-1}\dfrac{\rho}{z},\ \ \phi=\phi`],
    ["Nokta: küresel → silindirik", String.raw`\rho=r\sin\theta,\ \ z=r\cos\theta,\ \ \phi=\phi`],
    ["Vektör: silindirik → küresel", String.raw`\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}=\begin{bmatrix}\sin\theta&0&\cos\theta\\\cos\theta&0&-\sin\theta\\0&1&0\end{bmatrix}\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}`],
    ["Vektör: küresel → silindirik", String.raw`\begin{bmatrix}A_\rho\\A_\phi\\A_z\end{bmatrix}=\begin{bmatrix}\sin\theta&\cos\theta&0\\0&0&1\\\cos\theta&-\sin\theta&0\end{bmatrix}\begin{bmatrix}A_r\\A_\theta\\A_\phi\end{bmatrix}`],
    ["Birim vektör nokta çarpımları", String.raw`\begin{array}{c|ccc}\cdot&\mathbf{a}_r&\mathbf{a}_\theta&\mathbf{a}_\phi\\\hline\mathbf{a}_\rho&\sin\theta&\cos\theta&0\\\mathbf{a}_\phi&0&0&1\\\az&\cos\theta&-\sin\theta&0\end{array}`],
    ["Yararlı", String.raw`\cos\theta=\dfrac{z}{r},\ \ \sin\theta=\dfrac{\rho}{r}`],
  ],
  kz:"" },

{ id:"L2.7", ch:2, pn:"★", grp:"Kısa yol: matris ezberlemeden", title:"Birim vektörün izdüşümünü oku", ref:"Pratik yöntem",
  txt:"Matrisi ezberlemene gerek yok. Satırları zaten <b>birim vektörlerin kartezyen bileşenleridir</b>: önce birim vektörü kartezyen eksenlere izdüşürüp yaz, sonra nokta çarpımla bileşeni bul. Eksenleri çizmek 10 saniye sürer.",
  rows:[
    ["1. Çiz ve izdüşür (silindirik)", String.raw`\begin{aligned}\mathbf{a}_\rho&=\cos\phi\,\ax+\sin\phi\,\ay\\\mathbf{a}_\phi&=-\sin\phi\,\ax+\cos\phi\,\ay\\\az&=\az\end{aligned}`,
      String.raw`<b>$\mathbf{a}_\rho$:</b> dik üçgenden x'e komşu kenar $\cos\phi$, y'ye karşı kenar $\sin\phi$.<br><b>$\mathbf{a}_\phi$:</b> $\mathbf{a}_\rho$'yu 90° döndür. x'te sola gider ($-\sin\phi$), y'de yukarı gider ($+\cos\phi$).`],
    ["2. Bileşen = nokta çarpım", String.raw`\begin{aligned}A_\rho&=\mathbf{A}\cdot\mathbf{a}_\rho=A_x\cos\phi+A_y\sin\phi\\A_\phi&=\mathbf{A}\cdot\mathbf{a}_\phi=-A_x\sin\phi+A_y\cos\phi\end{aligned}`,
      String.raw`Adım 1'deki sayılar matrisin satırıdır: $\mathbf{a}_\rho$ birinci satır, $\mathbf{a}_\phi$ ikinci satır, $\az$ son satır ($0,0,1$).`],
    ["3. Ters dönüşüm", String.raw`\text{satırlar} \to \text{sütun}\quad(\text{matrisin devriği})`,
      String.raw`Silindirik → kartezyen için aynı matrisi devirmen yeterli. Ya da yine nokta çarpım: $A_x=\mathbf{A}\cdot\ax$.`],
    ["Küresel için aynı mantık", String.raw`\begin{aligned}\mathbf{a}_r&=\sin\theta\cos\phi\,\ax+\sin\theta\sin\phi\,\ay+\cos\theta\,\az\\\mathbf{a}_\theta&=\cos\theta\cos\phi\,\ax+\cos\theta\sin\phi\,\ay-\sin\theta\,\az\\\mathbf{a}_\phi&=-\sin\phi\,\ax+\cos\phi\,\ay\end{aligned}`,
      String.raw`<b>$\mathbf{a}_r$:</b> noktanın yönüdür. z bileşeni $\cos\theta$, xy düzlemi bileşeni $\sin\theta$ (o da $\cos\phi,\sin\phi$ ile dağılır).<br><b>$\mathbf{a}_\theta$:</b> $\mathbf{a}_r$'da $\sin\theta\leftrightarrow\cos\theta$ yer değiştirir, z'ye eksi gelir (aşağı iner).<br><b>$\mathbf{a}_\phi$:</b> silindirikteki ile aynı, $\theta$ yok.`],
    ["Kontrol (ϕ = 0)", String.raw`\mathbf{a}_\rho=\ax,\qquad \mathbf{a}_\phi=\ay`,
      String.raw`Matris $\begin{bmatrix}1&0\\0&1\end{bmatrix}$ çıkmalı. Çıkmıyorsa işaret hatası vardır.`],
    ["Örnek: $\\mathbf{A}=y\\,\\ax$ silindiriğe", String.raw`A_\rho=y\cos\phi=\rho\sin\phi\cos\phi,\qquad A_\phi=-y\sin\phi=-\rho\sin^2\phi`,
      String.raw`$\mathbf{A}$'nın tek bileşeni $A_x=y$. Nokta çarpımda $\ax\cdot\mathbf{a}_\rho=\cos\phi$ ve $\ax\cdot\mathbf{a}_\phi=-\sin\phi$ olur. Sonra $y=\rho\sin\phi$ yazılır.`],
  ],
  kz:"" },

{ id:"L2.9", ch:2, title:"İki nokta arasındaki uzaklık", ref:"Sadiku §2.2–2.4 · Slayt s.54",
  txt:"Genel tanım $d=|\\v r_2-\\v r_1|$; her sistemde açık hâli aşağıdadır. Silindirik ve küresel sistemlerde noktalar kartezyene çevrilip $\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$ ile de bulunabilir.",
  rows:[
    ["Kartezyen", String.raw`d^2=(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2`],
    ["Silindirik", String.raw`d^2=\rho_2^2+\rho_1^2-2\rho_1\rho_2\cos(\phi_2-\phi_1)+(z_2-z_1)^2`],
    ["Küresel", String.raw`\begin{aligned}d^2&=r_2^2+r_1^2-2r_1r_2\cos\theta_2\cos\theta_1\\&\quad-2r_1r_2\sin\theta_2\sin\theta_1\cos(\phi_2-\phi_1)\end{aligned}`],
  ],
  kz:"" },

{ id:"L2.10", ch:2, title:"Dönüşüm adımları ve sonuç kontrolü", ref:"Sadiku §2.4 · Slayt s.55–60",
  txt:"Vektörü başka sisteme çevirirken sıra: (1) bileşenleri matrisle dönüştür, (2) eski değişkenleri ($\\phi$, $\\theta$, $\\rho$ …) yeni koordinatlara göre yaz. Bir noktada sayısal değer isteniyorsa önce noktayı dönüştürüp değerleri yerine koy.",
  rows:[
    ["Büyüklük korunur (kontrol)", String.raw`|\v A(x,y,z)|=|\v A(\rho,\phi,z)|=|\v A(r,\theta,\phi)|`],
    ["Birim vektörler yön bağımlı", String.raw`\mathbf{a}_\rho,\ \mathbf{a}_\phi,\ \mathbf{a}_r,\ \mathbf{a}_\theta\ \ \text{noktaya göre değişir; }\ \ax,\ay,\az\ \text{sabittir}`],
    ["Bir noktada birim vektör", String.raw`\mathbf{a}_\rho=\cos\phi\,\ax+\sin\phi\,\ay`],
  ],
  kz:"" },
];
