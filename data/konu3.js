/* BÖLÜM 3 · VEKTÖR ANALİZİ — düz, formül ağırlıklı konu anlatımı
   Her satır: [etiket, formül, (isteğe bağlı) KISA not]. İç içe blok yok: her adım ayrı satır.
   KaTeX: \v{A} kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.lessons3 = [

/* ===================== 0 ===================== */
{ id:"L3.0", ch:3, pn:"0", grp:"Önce büyük resim", title:"Bu bölümde ne var?", ref:"Genel bakış",
  txt:"Dört işlem, iki teorem. Hepsi için tek soru: <b>ne girer, ne çıkar?</b><br>★ = sınavda ve sorularda en çok işe yarayan konular.",
  rows:[
    ["Gradyan: skaler → vektör", String.raw`\nabla V`, "En hızlı artış yönü (tepeyi tırmanma)."],
    ["Diverjans: vektör → skaler", String.raw`\nabla\cdot\v A`, "Noktadan çıkan net akı (kaynak / yutak)."],
    ["Rotasyonel: vektör → vektör", String.raw`\nabla\times\v A`, "Noktadaki dönme (çark)."],
    ["Laplasyen: skaler → skaler", String.raw`\nabla^2V=\nabla\cdot(\nabla V)`],
    ["Diverjans teoremi", String.raw`\oint_S\v A\cdot d\v S=\int_v\nabla\cdot\v A\,dv`],
    ["Stokes teoremi", String.raw`\oint_L\v A\cdot d\v l=\int_S(\nabla\times\v A)\cdot d\v S`],
    ["Hangi koordinat?", String.raw`\rho\to\text{silindirik},\qquad r,\theta\to\text{küresel}`, "Alanda hangisi geçiyorsa onun formülünü kullan."],
  ],
  kz:"" },

/* ===================== 1 ===================== */
{ id:"L3.1", ch:3, pn:"1", grp:"A · Küçük parçalar ve integraller", title:"★ Küçük parçalar: dl, dS, dv", ref:"Sadiku §3.2 · Slayt s.65–76",
  txt:"İntegralin ilk adımı küçük bir parça yazmaktır. <b>Açı uzunluk değildir</b>: açı koordinatının önüne yarıçap gelir.",
  rows:[
    ["Neden?", String.raw`\text{yay uzunluğu}=\rho\,d\phi`, "Yarıçapı ρ olan çemberde dφ kadar dönersen alınan yol ρ dφ."],
    ["dl · kartezyen", String.raw`d\v l=dx\,\ax+dy\,\ay+dz\,\az`],
    ["dl · silindirik", String.raw`d\v l=d\rho\,\mathbf{a}_\rho+\rho\,d\phi\,\mathbf{a}_\phi+dz\,\az`],
    ["dl · küresel", String.raw`d\v l=dr\,\mathbf{a}_r+r\,d\theta\,\mathbf{a}_\theta+r\sin\theta\,d\phi\,\mathbf{a}_\phi`],
    ["dS (yüzey) için", String.raw`\text{bkz. bir sonraki ders: sabit koordinat tablosu}`],
    ["dv · kartezyen", String.raw`dv=dx\,dy\,dz`],
    ["dv · silindirik", String.raw`dv=\rho\,d\rho\,d\phi\,dz`, "ρ çarpanını unutma."],
    ["dv · küresel", String.raw`dv=r^2\sin\theta\,dr\,d\theta\,d\phi`, "r² sinθ çarpanını unutma."],
    ["Örnek · küre hacmi", String.raw`V=\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^{a}r^2\sin\theta\,dr\,d\theta\,d\phi=\dfrac{a^3}{3}\cdot2\cdot2\pi=\dfrac43\pi a^3`],
  ],
  kz:"" },

/* ===================== 2 ===================== */
{ id:"L3.2", ch:3, pn:"2", title:"★ Hat ve yüzey integrali", ref:"Sadiku §3.3 · Slayt s.77–82",
  txt:"Hat integrali <b>iş</b>, yüzey integrali <b>akı</b>. İkisi de noktasal çarpımdan gelir; formül ezberlenmez, çıkarılır.",
  rows:[
    ["HAT İNTEGRALİ", String.raw`\int_L\v A\cdot d\v l`, "Açık hat: ∫. Kapalı hat: ∮."],
    ["Temel kural", String.raw`\mathbf{a}_i\cdot\mathbf{a}_i=1,\qquad\mathbf{a}_i\cdot\mathbf{a}_j=0\ \ (i\ne j)`, "Aynı yönler kalır, farklı yönler sıfırlanır."],
    ["Kartezyen · A", String.raw`\v A=A_x\ax+A_y\ay+A_z\az`],
    ["Kartezyen · dl", String.raw`d\v l=dx\,\ax+dy\,\ay+dz\,\az`],
    ["Kartezyen · sonuç", String.raw`\boxed{\int_L(A_x\,dx+A_y\,dy+A_z\,dz)}`],
    ["Silindirik · A", String.raw`\v A=A_\rho\mathbf{a}_\rho+A_\phi\mathbf{a}_\phi+A_z\az`],
    ["Silindirik · dl", String.raw`d\v l=d\rho\,\mathbf{a}_\rho+\rho\,d\phi\,\mathbf{a}_\phi+dz\,\az`, "h_φ = ρ"],
    ["Silindirik · sonuç", String.raw`\boxed{\int_L(A_\rho\,d\rho+\rho\,A_\phi\,d\phi+A_z\,dz)}`],
    ["Küresel · A", String.raw`\v A=A_r\mathbf{a}_r+A_\theta\mathbf{a}_\theta+A_\phi\mathbf{a}_\phi`],
    ["Küresel · dl", String.raw`d\v l=dr\,\mathbf{a}_r+r\,d\theta\,\mathbf{a}_\theta+r\sin\theta\,d\phi\,\mathbf{a}_\phi`, "h_θ = r,  h_φ = r sinθ"],
    ["Küresel · sonuç", String.raw`\boxed{\int_L(A_r\,dr+r\,A_\theta\,d\theta+r\sin\theta\,A_\phi\,d\phi)}`],
    ["Pratik", String.raw`\text{yolda sabit koordinat}\ \Rightarrow\ du=0`, "Örn. ρ = a çemberinde dρ = 0, dz = 0; sadece ρ A_φ dφ kalır."],
    ["YÜZEY İNTEGRALİ", String.raw`\iint_S\v A\cdot d\v S`, "Alanın yüzeye DİK bileşeni kalır. Yüzeyde sabit olan koordinatın yönü normaldir."],
    ["Kartezyen", String.raw`\begin{array}{c|c|c}\text{sabit}&d\v S&\text{yüzey integrali}\\\hline x&dy\,dz\ \ax&\iint A_x\,dy\,dz\\y&dx\,dz\ \ay&\iint A_y\,dx\,dz\\z&dx\,dy\ \az&\iint A_z\,dx\,dy\end{array}`],
    ["Silindirik", String.raw`\begin{array}{c|c|c}\text{sabit}&d\v S&\text{yüzey integrali}\\\hline \rho&\rho\,d\phi\,dz\ \mathbf{a}_\rho&\iint A_\rho\,\rho\,d\phi\,dz\\\phi&d\rho\,dz\ \mathbf{a}_\phi&\iint A_\phi\,d\rho\,dz\\z&\rho\,d\rho\,d\phi\ \az&\iint A_z\,\rho\,d\rho\,d\phi\end{array}`],
    ["Küresel", String.raw`\begin{array}{c|c|c}\text{sabit}&d\v S&\text{yüzey integrali}\\\hline r&r^2\sin\theta\,d\theta\,d\phi\ \mathbf{a}_r&\iint A_r\,r^2\sin\theta\,d\theta\,d\phi\\\theta&r\sin\theta\,dr\,d\phi\ \mathbf{a}_\theta&\iint A_\theta\,r\sin\theta\,dr\,d\phi\\\phi&r\,dr\,d\theta\ \mathbf{a}_\phi&\iint A_\phi\,r\,dr\,d\theta\end{array}`],
    ["Kapalı yüzey", String.raw`\oint_S\v A\cdot d\v S=\text{net akı}`, "dS dışarı bakar. Her yüzü (yan + kapaklar) ayrı hesapla, topla."],
    ["Örnek · hat", String.raw`\v A=y\ax+x\ay,\ y=x:\quad\int\v A\cdot d\v l=\int_0^1 2x\,dx=1`, "y = x ⇒ dy = dx ⇒ y dx + x dy = 2x dx."],
    ["Örnek · akı", String.raw`\v A=5\mathbf{a}_\rho,\ \rho=2,\ 0\le z\le3:\quad\Psi=\int_0^3\!\!\int_0^{2\pi}10\,d\phi\,dz=60\pi`],
  ],
  kz:"" },

/* ===================== 3 ===================== */
{ id:"L3.3", ch:3, pn:"3", grp:"B · Del operatörü ve gradyan", title:"Del operatörü ∇", ref:"Sadiku §3.4 · Slayt s.83–86",
  txt:"∇ bir <b>komuttur</b>: sağındakini türevle. Sağına ne yazdığın işlemi belirler.",
  rows:[
    ["Kartezyen", String.raw`\nabla=\ax\dfrac{\partial}{\partial x}+\ay\dfrac{\partial}{\partial y}+\az\dfrac{\partial}{\partial z}`],
    ["Silindirik", String.raw`\nabla=\mathbf{a}_\rho\dfrac{\partial}{\partial\rho}+\mathbf{a}_\phi\dfrac1\rho\dfrac{\partial}{\partial\phi}+\az\dfrac{\partial}{\partial z}`],
    ["Küresel", String.raw`\nabla=\mathbf{a}_r\dfrac{\partial}{\partial r}+\mathbf{a}_\theta\dfrac1r\dfrac{\partial}{\partial\theta}+\mathbf{a}_\phi\dfrac{1}{r\sin\theta}\dfrac{\partial}{\partial\phi}`, "1/ρ, 1/r gibi çarpanlar dl'deki yarıçaplardan gelir."],
    ["Kullanım", String.raw`\nabla V,\qquad\nabla\cdot\v A,\qquad\nabla\times\v A`, "Silindirik ve küreselde diverjans ve rotasyonel için hazır formülü kullan."],
  ],
  kz:"" },

/* ===================== 4 ===================== */
{ id:"L3.4", ch:3, pn:"4", title:"★ Gradyan", ref:"Sadiku §3.5 · Slayt s.87–96",
  txt:"Gradyan, skaler alanın <b>en hızlı arttığı yönü</b> ve hızını verir. V = sabit yüzeylerine diktir. Elektrikte $\\v E=-\\nabla V$.",
  rows:[
    ["Tanım", String.raw`dV=\nabla V\cdot d\v l`],
    ["Kartezyen", String.raw`\nabla V=\dfrac{\partial V}{\partial x}\ax+\dfrac{\partial V}{\partial y}\ay+\dfrac{\partial V}{\partial z}\az`],
    ["Silindirik · dV", String.raw`dV=\dfrac{\partial V}{\partial\rho}d\rho+\dfrac1\rho\dfrac{\partial V}{\partial\phi}\,\rho\,d\phi+\dfrac{\partial V}{\partial z}dz`, "dl = (dρ, ρ dφ, dz) ile eşleştir."],
    ["Silindirik", String.raw`\nabla V=\dfrac{\partial V}{\partial\rho}\mathbf{a}_\rho+\dfrac1\rho\dfrac{\partial V}{\partial\phi}\mathbf{a}_\phi+\dfrac{\partial V}{\partial z}\az`],
    ["Küresel", String.raw`\nabla V=\dfrac{\partial V}{\partial r}\mathbf{a}_r+\dfrac1r\dfrac{\partial V}{\partial\theta}\mathbf{a}_\theta+\dfrac{1}{r\sin\theta}\dfrac{\partial V}{\partial\phi}\mathbf{a}_\phi`],
    ["Örnek", String.raw`V=x^2y+z\ \Rightarrow\ \nabla V=2xy\,\ax+x^2\ay+\az\ \Rightarrow\ \nabla V\big|_{(1,2,3)}=4\ax+\ay+\az`],
    ["Yönlü türev", String.raw`\dfrac{dV}{dl}=\nabla V\cdot\mathbf{a}_l`, "a_l birim vektör. En büyük değer |∇V|, gradyan yönünde."],
    ["Yüzeye birim normal", String.raw`\mathbf{a}_n=\pm\dfrac{\nabla f}{|\nabla f|},\qquad f(x,y,z)=\text{sabit}`],
  ],
  kz:"" },

{ id:"L3.5", ch:3, pn:"5", title:"Gradyan kuralları", ref:"Sadiku §3.5 · Slayt s.93–96",
  txt:"Sıradan türev kuralları geçerli. En çok kullanılan: r'nin kuvvetleri.",
  rows:[
    ["Toplam", String.raw`\nabla(V+U)=\nabla V+\nabla U`],
    ["Çarpım", String.raw`\nabla(VU)=V\nabla U+U\nabla V`],
    ["Kuvvet", String.raw`\nabla r^{\,n}=n\,r^{\,n-2}\,\v r=n\,r^{\,n-1}\mathbf{a}_r`],
    ["Örnek", String.raw`\nabla r^2=2\v r,\qquad\nabla\ln r=\dfrac{\v r}{r^2}`],
    ["1/r", String.raw`\nabla\!\left(\dfrac1r\right)=-\dfrac{\mathbf{a}_r}{r^2}`, "Nokta yükün E alanı (Coulomb) buradan çıkar."],
  ],
  kz:"" },

/* ===================== 5 ===================== */
{ id:"L3.6", ch:3, pn:"6", grp:"C · Diverjans ve rotasyonel", title:"★ Diverjans", ref:"Sadiku §3.6 · Slayt s.97–104",
  txt:"Noktadan <b>dışarı çıkan net akı</b>. Pozitif: kaynak. Negatif: yutak. Sonuç skaler.",
  rows:[
    ["Tanım", String.raw`\nabla\cdot\v A=\lim_{\Delta v\to0}\dfrac{\oint_S\v A\cdot d\v S}{\Delta v}`],
    ["Kartezyen", String.raw`\nabla\cdot\v A=\dfrac{\partial A_x}{\partial x}+\dfrac{\partial A_y}{\partial y}+\dfrac{\partial A_z}{\partial z}`],
    ["Silindirik", String.raw`\nabla\cdot\v A=\dfrac1\rho\dfrac{\partial(\rho A_\rho)}{\partial\rho}+\dfrac1\rho\dfrac{\partial A_\phi}{\partial\phi}+\dfrac{\partial A_z}{\partial z}`, "Türev ρA_ρ üzerinden."],
    ["Küresel", String.raw`\nabla\cdot\v A=\dfrac1{r^2}\dfrac{\partial(r^2A_r)}{\partial r}+\dfrac1{r\sin\theta}\dfrac{\partial(\sin\theta\,A_\theta)}{\partial\theta}+\dfrac1{r\sin\theta}\dfrac{\partial A_\phi}{\partial\phi}`, "Türev r²A_r ve sinθ A_θ üzerinden."],
    ["Örnek · silindirik", String.raw`\nabla\cdot(\rho\,\mathbf{a}_\rho)=\dfrac1\rho\dfrac{\partial(\rho^2)}{\partial\rho}=2`],
    ["Örnek · Coulomb", String.raw`\nabla\cdot\dfrac{\mathbf{a}_r}{r^2}=\dfrac1{r^2}\dfrac{\partial(1)}{\partial r}=0\quad(r\ne0)`],
    ["Diverjans teoremi", String.raw`\oint_S\v A\cdot d\v S=\int_v\nabla\cdot\v A\,dv`, "Ayrıntı: bir sonraki ders ★ Gauss."],
  ],
  kz:"" },

/* ===================== 6 ===================== */
{ id:"L3.7", ch:3, pn:"7", title:"★ Rotasyonel", ref:"Sadiku §3.7 · Slayt s.105–115",
  txt:"Noktadaki <b>dönme</b>: çark döner mi? Sonuç vektör; yön = dönme ekseni (sağ el). Sıfırsa alan irrotasyonel.",
  rows:[
    ["Tanım (z bileşeni)", String.raw`(\nabla\times\v A)_z=\lim_{\Delta S\to0}\dfrac{\oint\v A\cdot d\v l}{\Delta S}=\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}`],
    ["Kartezyen", String.raw`\nabla\times\v A=\begin{vmatrix}\ax&\ay&\az\\\partial_x&\partial_y&\partial_z\\A_x&A_y&A_z\end{vmatrix}`],
    ["Silindirik", String.raw`\nabla\times\v A=\dfrac1\rho\begin{vmatrix}\mathbf{a}_\rho&\rho\,\mathbf{a}_\phi&\az\\\partial_\rho&\partial_\phi&\partial_z\\A_\rho&\rho A_\phi&A_z\end{vmatrix}`, "ρA_φ türevlenir, A_φ değil."],
    ["Küresel", String.raw`\nabla\times\v A=\dfrac{1}{r^2\sin\theta}\begin{vmatrix}\mathbf{a}_r&r\,\mathbf{a}_\theta&r\sin\theta\,\mathbf{a}_\phi\\\partial_r&\partial_\theta&\partial_\phi\\A_r&rA_\theta&r\sin\theta\,A_\phi\end{vmatrix}`],
    ["Örnek · kartezyen", String.raw`\nabla\times(y\,\ax-x\,\ay)=\left(\dfrac{\partial(-x)}{\partial x}-\dfrac{\partial y}{\partial y}\right)\az=-2\,\az`],
    ["Örnek · silindirik", String.raw`\nabla\times(\rho\,\mathbf{a}_\phi)=\dfrac1\rho\dfrac{\partial(\rho^2)}{\partial\rho}\az=2\,\az`],
    ["Stokes teoremi", String.raw`\oint_L\v A\cdot d\v l=\int_S(\nabla\times\v A)\cdot d\v S`, "Ayrıntı: sonraki ders ★ Stokes."],
  ],
  kz:"" },

/* ===================== 6b · GAUSS ===================== */
{ id:"L3.8", ch:3, pn:"8", grp:"D · İki büyük teorem", title:"★ Diverjans (Gauss) teoremi", ref:"Sadiku §3.6 · Slayt s.103–104",
  txt:"Kapalı yüzeyden <b>çıkan toplam akı</b> = içerideki tüm kaynakların toplamı. Yüzey integralini <b>hacim integraline</b> çevirir.",
  rows:[
    ["Teorem", String.raw`\oint_S\v A\cdot d\v S=\int_v\nabla\cdot\v A\,dv`, "Sol: kapalı yüzey. Sağ: o yüzeyin sardığı hacim."],
    ["Şart 1", String.raw`S\ \text{kapalı olmalı}`, "Açık yüzeyse kapak(lar) ekleyip kapat."],
    ["Şart 2", String.raw`d\v S\ \text{dışa doğru}`, "Dışa çıkan akı pozitif sayılır."],
    ["Ne zaman kullanılır?", String.raw`\text{çok yüzlü kapalı cisim}`, "Küp, silindir (3 yüzey), yarım küre: tek tek yüzey yerine tek hacim integrali."],
    ["Adım 1", String.raw`\nabla\cdot\v A\ \text{hesapla}`, "Alanın koordinat sistemine uygun formülle."],
    ["Adım 2", String.raw`\int_v(\nabla\cdot\v A)\,dv`, "Sabitse: diverjans × hacim."],
    ["Hacim elemanı · kartezyen", String.raw`dv=dx\,dy\,dz`],
    ["Hacim elemanı · silindirik", String.raw`dv=\rho\,d\rho\,d\phi\,dz`],
    ["Hacim elemanı · küresel", String.raw`dv=r^2\sin\theta\,dr\,d\theta\,d\phi`],
    ["Küre hacmi", String.raw`\dfrac43\pi a^3`],
    ["Silindir hacmi", String.raw`\pi a^2h`],
    ["Özel durum", String.raw`\nabla\cdot\v A=0\ \Rightarrow\ \oint_S\v A\cdot d\v S=0`, "Kaynaksız (solenoidal) alan: giren = çıkan."],
    ["Örnek 1 · küre", String.raw`\v A=r\,\mathbf{a}_r:\ \ \nabla\cdot\v A=\dfrac1{r^2}\dfrac{\partial(r^3)}{\partial r}=3`],
    ["", String.raw`\oint_S\v A\cdot d\v S=3\cdot\dfrac43\pi a^3=4\pi a^3`],
    ["Örnek 2 · silindir", String.raw`\v A=\rho\,\mathbf{a}_\rho:\ \ \nabla\cdot\v A=\dfrac1\rho\dfrac{\partial(\rho^2)}{\partial\rho}=2`],
    ["", String.raw`\oint_S\v A\cdot d\v S=2\cdot\pi a^2h=2\pi a^2h`, "Üst ve alt kapaktan akı 0 (A_z yok); hepsi yan yüzeyden."],
    ["Örnek 3 · Coulomb", String.raw`\v A=\dfrac{\mathbf{a}_r}{r^2}:\ \ \nabla\cdot\v A=0\ (r\neq0)`, "Ama orijini saran kürede akı 4π: kaynak orijinde. Teorem orijini içeren hacimde doğrudan kullanılamaz."],
  ],
  kz:"" },

/* ===================== 6c · STOKES ===================== */
{ id:"L3.9", ch:3, pn:"9", title:"★ Stokes teoremi", ref:"Sadiku §3.7 · Slayt s.113–115",
  txt:"Kapalı hat boyunca <b>dolaşım</b> = o hattın çevirdiği yüzeydeki toplam dönme. Hat integralini <b>yüzey integraline</b> çevirir.",
  rows:[
    ["Teorem", String.raw`\oint_L\v A\cdot d\v l=\int_S(\nabla\times\v A)\cdot d\v S`, "Sol: kapalı hat. Sağ: o hattın sınırladığı yüzey."],
    ["Yön kuralı", String.raw`\text{parmaklar}\to d\v l,\quad\text{başparmak}\to d\v S`, "Sağ el: hat yönü dS yönünü belirler."],
    ["Yüzey seçimi", String.raw`\text{aynı hattı çeviren her }S\ \text{aynı sonucu verir}`, "En kolayını seç: genelde düz disk veya düz kare."],
    ["Adım 1", String.raw`\nabla\times\v A\ \text{hesapla}`],
    ["Adım 2", String.raw`d\v S\ \text{yönünü sağ elle belirle}`, "Düzlem z=sabit ise dS = ± ρ dρ dφ a_z."],
    ["Adım 3", String.raw`\int_S(\nabla\times\v A)\cdot d\v S`, "Rotasyonel sabitse: (rot · a_n) × alan."],
    ["Özel durum 1", String.raw`\nabla\times\v A=0\ \Rightarrow\ \oint_L\v A\cdot d\v l=0`, "İrrotasyonel (korunumlu) alan: kapalı yolda iş sıfır."],
    ["Özel durum 2", String.raw`\oint_S(\nabla\times\v A)\cdot d\v S=0`, "Kapalı yüzeyde hat yok: kenarı olmayan yüzeyde sonuç sıfır."],
    ["Örnek 1 · hat tarafı", String.raw`\v A=\rho\,\mathbf{a}_\phi,\ \ \rho=a:\ \ \oint\v A\cdot d\v l=\int_0^{2\pi}a\cdot a\,d\phi=2\pi a^2`],
    ["Örnek 1 · yüzey tarafı", String.raw`\nabla\times\v A=\dfrac1\rho\dfrac{\partial(\rho^2)}{\partial\rho}\az=2\,\az\ \Rightarrow\ \int(2\,\az)\cdot\rho\,d\rho\,d\phi\,\az=2\pi a^2`, "İki taraf eşit: teorem doğrulandı."],
    ["Örnek 2 · kartezyen", String.raw`\v A=y\,\ax-x\,\ay:\ \ \nabla\times\v A=-2\,\az`],
    ["", String.raw`\oint\v A\cdot d\v l=\int(-2\,\az)\cdot\az\,dS=-2\pi a^2`, "Çember x²+y²=a², saat yönünün tersi, dS = +a_z."],
  ],
  kz:"" },

/* ===================== 6d · KARŞILAŞTIRMA ===================== */
{ id:"L3.9b", ch:3, pn:"9b", title:"Gauss mu, Stokes mu?", ref:"Karşılaştırma",
  txt:"Hangi teoremi kullanacağını soruya bak: <b>kapalı yüzey</b> mi var, <b>kapalı hat</b> mı?",
  rows:[
    ["Gauss: sınır", String.raw`\text{kapalı yüzey }S\ \to\ \text{hacim }v`],
    ["Gauss: türev", String.raw`\nabla\cdot\v A\ \ (\text{diverjans})`],
    ["Gauss: sonuç", String.raw`\text{akı (skaler)}`],
    ["Stokes: sınır", String.raw`\text{kapalı hat }L\ \to\ \text{yüzey }S`],
    ["Stokes: türev", String.raw`\nabla\times\v A\ \ (\text{rotasyonel})`],
    ["Stokes: sonuç", String.raw`\text{dolaşım (skaler)}`],
    ["Ortak fikir", String.raw`\text{sınırdaki integral}=\text{içerideki türevin integrali}`, "Boyut bir azalır: hacim → yüzey, yüzey → hat."],
  ],
  kz:"" },

/* ===================== 7 ===================== */
{ id:"L3.10", ch:3, pn:"10", grp:"E · Laplasyen ve alan türleri", title:"Laplasyen", ref:"Sadiku §3.8 · Slayt s.115–119",
  txt:"Gradyanın diverjansı. Sonuç skaler. Sıfırsa $V$ <b>harmonik</b> (Laplace denklemi).",
  rows:[
    ["Tanım", String.raw`\nabla^2V=\nabla\cdot(\nabla V)`],
    ["Kartezyen", String.raw`\nabla^2V=\dfrac{\partial^2V}{\partial x^2}+\dfrac{\partial^2V}{\partial y^2}+\dfrac{\partial^2V}{\partial z^2}`],
    ["Silindirik", String.raw`\nabla^2V=\dfrac1\rho\dfrac{\partial}{\partial\rho}\!\left(\rho\dfrac{\partial V}{\partial\rho}\right)+\dfrac1{\rho^2}\dfrac{\partial^2V}{\partial\phi^2}+\dfrac{\partial^2V}{\partial z^2}`],
    ["Küresel", String.raw`\nabla^2V=\dfrac1{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial V}{\partial r}\right)+\dfrac1{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial V}{\partial\theta}\right)+\dfrac1{r^2\sin^2\theta}\dfrac{\partial^2V}{\partial\phi^2}`],
    ["Örnek · harmonik", String.raw`V=x^2+y^2-2z^2\ \Rightarrow\ \nabla^2V=2+2-4=0`],
    ["Örnek · ln ρ", String.raw`\nabla^2\ln\rho=\dfrac1\rho\dfrac{\partial}{\partial\rho}\!\left(\rho\cdot\dfrac1\rho\right)=0`],
    ["Örnek · 1/r", String.raw`\nabla^2\dfrac1r=\dfrac1{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\cdot\dfrac{-1}{r^2}\right)=0`],
    ["Örnek · r²", String.raw`\nabla^2r^2=\dfrac1{r^2}\dfrac{\partial(2r^3)}{\partial r}=6`, "Sıfır değil, harmonik değil."],
  ],
  kz:"" },

/* ===================== 8 ===================== */
{ id:"L3.11", ch:3, pn:"11", title:"Alan türleri", ref:"Sadiku §3.9 · Slayt s.120–123",
  txt:"İki soru: <b>kaynağı var mı</b> (diverjans)? <b>Dönüyor mu</b> (rotasyonel)?",
  rows:[
    ["Solenoidal (kaynaksız)", String.raw`\nabla\cdot\v A=0\ \Longleftrightarrow\ \oint_S\v A\cdot d\v S=0`, "Örn. manyetik alan."],
    ["İrrotasyonel (dönmesiz)", String.raw`\nabla\times\v A=0\ \Longleftrightarrow\ \oint_L\v A\cdot d\v l=0\ \Longleftrightarrow\ \v A=-\nabla V`, "Örn. elektrostatik alan."],
    ["Özdeşlik 1", String.raw`\nabla\times(\nabla V)=0`],
    ["Özdeşlik 2", String.raw`\nabla\cdot(\nabla\times\v A)=0`],
    ["Örnek · potansiyel", String.raw`\v A=y\ax+x\ay:\ \nabla\times\v A=0\ \Rightarrow\ -\dfrac{\partial V}{\partial x}=y,\ -\dfrac{\partial V}{\partial y}=x\ \Rightarrow\ V=-xy`],
    ["4 sınıf", String.raw`\begin{array}{c|cc}&\nabla\times\v A=0&\nabla\times\v A\ne0\\\hline\nabla\cdot\v A=0&\ax&y\ax-x\ay\\\nabla\cdot\v A\ne0&\v r&x\ax+x^2\ay\end{array}`],
  ],
  kz:"" },
];
