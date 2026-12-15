/* BÖLÜM 4 · ELEKTROSTATİK ALANLAR — konu anlatımı (Sadiku Bölüm 4, slayt s.124–188)
   Her satır: [etiket, formül, türetme]. Türetme düz yazı değil, "şu sabit/şu orantı ⇒ denklem bu forma girer" zinciridir.
   Formüller KaTeX; \v{A} = kalın vektör, \ax \ay \az birim vektörler. Slaytta olmayan alt başlıklar (dipol, enerji, sonlu hat...) yoktur. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.lessons4 = [
{ id:"L4.1", ch:4, title:"Coulomb yasası ve elektrik alan şiddeti", ref:"Sadiku §4.2 · Slayt s.126–133",
  txt:"Her soruda önce <b>yükten alan noktasına</b> giden $\\v R=\\v r-\\v r'$ vektörünü kurun; sonra formüller sayıya dönüşür. Birden çok yükün alanı <b>vektörel</b> toplanır.",
  rows:[
    ["Sabitler", String.raw`k=\dfrac{1}{4\pi\varepsilon_0}=9\times10^{9},\qquad \varepsilon_0=\dfrac{10^{-9}}{36\pi}=8.854\times10^{-12}\ \text{F/m}`,
      String.raw`$\varepsilon_0=\dfrac{10^{-9}}{36\pi}$ ⇒ $4\pi\varepsilon_0=\dfrac{4\pi\cdot10^{-9}}{36\pi}=\dfrac{10^{-9}}{9}$ ⇒ $\dfrac1{4\pi\varepsilon_0}=9\times10^{9}$.<br>Hat ve levha formüllerinde de çıkar: $\dfrac1{2\pi\varepsilon_0}=18\times10^9$, $\ \dfrac1{2\varepsilon_0}=18\pi\times10^9$.`],
    ["Coulomb kuvveti (Q₁'in Q₂'ye etkisi)", String.raw`\v F_{12}=\dfrac{Q_1Q_2}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R=\dfrac{Q_1Q_2\,(\v r_2-\v r_1)}{4\pi\varepsilon_0\,|\v r_2-\v r_1|^3}`,
      String.raw`Deney: $F\propto Q_1Q_2$ ve $F\propto\dfrac1{R^2}$ ⇒ $F=k\,\dfrac{Q_1Q_2}{R^2}$.<br>SI'da $k=\dfrac1{4\pi\varepsilon_0}$ ⇒ $F=\dfrac{Q_1Q_2}{4\pi\varepsilon_0R^2}$ (büyüklük).<br>Yön: iki yükü birleştiren doğru ⇒ $\mathbf{a}_R=\dfrac{\v R}{R}$ ⇒ $\v F_{12}=\dfrac{Q_1Q_2}{4\pi\varepsilon_0R^2}\mathbf{a}_R$.<br>$\mathbf{a}_R=\v R/R$ yazılırsa paydada $R^2\cdot R=R^3$ ⇒ $\dfrac{Q_1Q_2\,\v R}{4\pi\varepsilon_0R^3}$ (sağdaki biçim; bileşenle hesapta en kullanışlısı).`],
    ["Kuvvetin yönü", String.raw`\v F_{21}=-\v F_{12};\qquad Q_1Q_2>0\Rightarrow\text{itme},\quad Q_1Q_2<0\Rightarrow\text{çekme}`,
      String.raw`$Q_1Q_2>0$ ⇒ $\v F_{12}$, $\mathbf{a}_R$ ile aynı yönde (itme).<br>$Q_1Q_2<0$ ⇒ $\v F_{12}$, $-\mathbf{a}_R$ yönünde (çekme).<br>$\v R_{21}=-\v R_{12}$ olduğundan $\v F_{21}=-\v F_{12}$.`],
    ["Çok yükün kuvveti", String.raw`\v F=\dfrac{Q}{4\pi\varepsilon_0}\sum_{k=1}^{N}\dfrac{Q_k\,(\v r-\v r_k)}{|\v r-\v r_k|^3}`,
      String.raw`Her yük diğerlerinden bağımsız kuvvet uygular (süperpozisyon) ⇒ $\v F=\v F_1+\v F_2+\cdots+\v F_N$.<br>Her terim tek yükün Coulomb ifadesi, $\v R_k=\v r-\v r_k$ ⇒ yukarıdaki toplam.<br>Vektörel toplam: $\ax,\ay,\az$ bileşenleri ayrı ayrı toplanır.`],
    ["Elektrik alan tanımı", String.raw`\v E=\dfrac{\v F}{Q}\quad(\text{V/m veya N/C})`,
      String.raw`Kuvvet $\v F=Q\,\v E$ biçiminde yazılırsa $Q$ (deneme yükü) ayrılır ⇒ $\v E=\v F/Q$.<br>$\v E$ yük orada olmasa da vardır: 'oraya +1 C koysam ne kadar iterdi?'`],
    ["Noktasal yükün alanı", String.raw`\v E=\dfrac{Q}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R=\dfrac{Q\,(\v r-\v r')}{4\pi\varepsilon_0\,|\v r-\v r'|^3}`,
      String.raw`Coulomb: $\v F=\dfrac{Q\,Q_2}{4\pi\varepsilon_0R^2}\mathbf{a}_R$ ⇒ deneme yükü $Q_2=1$ koyun ⇒ $\v E=\dfrac{Q}{4\pi\varepsilon_0R^2}\mathbf{a}_R$.<br>Sayıya çevirme: $\dfrac{Q}{4\pi\varepsilon_0R^2}=\dfrac{9\times10^9\,Q}{R^2}$ (büyüklük) $\times\ \mathbf{a}_R$ (yön).`],
    ["Çok yükün alanı", String.raw`\v E=\dfrac{1}{4\pi\varepsilon_0}\sum_{k}\dfrac{Q_k\,(\v r-\v r_k)}{|\v r-\v r_k|^3}`,
      String.raw`Çok yükün kuvveti $\v F$'yi $Q$'ya bölün ⇒ $\v E=\dfrac{\v F}{Q}=\dfrac1{4\pi\varepsilon_0}\sum\dfrac{Q_k\v R_k}{R_k^3}$.<br>Hat + nokta + levha birlikteyse: $\v E=\v E_L+\v E_Q+\v E_S$ (her birini kendi formülüyle bul, bileşenleri topla).`],
  ],
  kz:"" },

{ id:"L4.2", ch:4, title:"Hat yükünün elektrik alanı", ref:"Sadiku §4.3 · Slayt s.133–136, 142–149",
  txt:"Yük bir tel boyunca yayılmışsa tek tek nokta yük sayamazsınız; teli küçük $dl$ parçalarına bölersiniz. Her parça nokta yük gibi alan üretir ve alanların toplamı integral olur. Hat yükü ile ilgili <b>her şey (sonsuz hat, genel konum, halka, sınav)</b> bu başlığın altında.",
  rows:[
    ["1) Kurulum: yoğunluk, $dQ$ ve ana integral", String.raw`\v E=\int_L\dfrac{\rho_L\,dl}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R`,
      String.raw`$\rho_L$ (C/m) uzunluk başına yüktür. $dl$ uzunluğundaki parçanın yükü:
$$dQ=\rho_L\,dl,\qquad Q=\int_L\rho_L\,dl\ \ (\rho_L\ \text{sabitse } Q=\rho_L L).$$
Nokta yükün alanı $\dfrac{Q}{4\pi\varepsilon_0R^2}\mathbf{a}_R$ idi. Parça için $Q\to dQ$ yazıp tüm parçaları toplarsak yukarıdaki integral çıkar. $R$ ve $\mathbf{a}_R$ her parça için değiştiğinden integralin içinde kalır.<br>
$dl$ yolun küçük parçasıdır: doğru teldе $dx$, $dz$; çemberde $a\,d\phi$.`],

    ["2) Sonsuz hat ($z$ ekseni boyunca)", String.raw`\v E=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\,\mathbf{a}_\rho=\dfrac{18\times10^{9}\,\rho_L}{\rho}\,\mathbf{a}_\rho`,
      String.raw`Hat $z$ ekseni, alan noktası hatta $\rho$ kadar dik uzaklıkta olsun. Hat üzerinde $z$ noktasındaki parça: $dQ=\rho_L\,dz$, uzaklık $R=\sqrt{\rho^2+z^2}$.<br>
<b>Simetri:</b> $+z$ ve $-z$ taraflarındaki parçaların $\az$ bileşenleri zıt işaretli ve eşit ⇒ birbirini götürür. Geriye yalnızca hatta dik ($\mathbf{a}_\rho$) bileşen kalır; onun payı $\cos\alpha=\dfrac{\rho}{R}$:
$$dE_\rho=\dfrac{\rho_L\,dz}{4\pi\varepsilon_0R^2}\cdot\dfrac{\rho}{R}=\dfrac{\rho_L\,\rho\,dz}{4\pi\varepsilon_0(\rho^2+z^2)^{3/2}}$$
Hat sonsuz olduğundan $z$ için sınırlar $-\infty$'dan $+\infty$'a ve $\displaystyle\int_{-\infty}^{\infty}\dfrac{dz}{(\rho^2+z^2)^{3/2}}=\dfrac{2}{\rho^2}$:
$$E_\rho=\dfrac{\rho_L\,\rho}{4\pi\varepsilon_0}\cdot\dfrac{2}{\rho^2}=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}$$
Sayıya çevirme: $\dfrac{1}{2\pi\varepsilon_0}=18\times10^9$. Alan hattan <b>dışarı</b> (yük pozitifse), $z$'ye bağlı değil, $\rho$ ile $1/\rho$ gibi azalır.`],

    ["3) Hat eksen değilse: $\\rho$ ve $\\mathbf{a}_\\rho$ nasıl bulunur", String.raw`\rho=|\v R_\perp|,\qquad \mathbf{a}_\rho=\dfrac{\v R_\perp}{|\v R_\perp|}`,
      String.raw`Sonsuz hattın formülü hangi doğru olursa olsun aynıdır; yalnızca $\rho$ (hatta <b>dik</b> uzaklık) ve $\mathbf{a}_\rho$ (hattan noktaya dik yön) değişir.<br>
Yol: hat yönündeki bileşeni atın, kalan vektör $\v R_\perp$ olur.<br>
Örnek: hat $x$ ekseni, nokta $(1,1,1)$. $x$ bileşeni (hat yönü) atılır:
$$\v R_\perp=(0,1,1),\quad \rho=\sqrt2,\quad \mathbf{a}_\rho=\dfrac{\ay+\az}{\sqrt2}\ \Rightarrow\ \v E=\dfrac{\rho_L}{2\pi\varepsilon_0\sqrt2}\cdot\dfrac{\ay+\az}{\sqrt2}$$
Hat birden çok ise (hat + nokta + levha) her kaynağın alanı ayrı bulunur, bileşenler toplanır.`],

    ["4) Halka (yarıçap $a$, eksen üstünde $h$)", String.raw`\v E=\dfrac{\rho_L\,a\,h}{2\varepsilon_0\,(h^2+a^2)^{3/2}}\,\az=\dfrac{Q\,h}{4\pi\varepsilon_0\,(h^2+a^2)^{3/2}}\,\az`,
      String.raw`Halka $xy$ düzleminde, alan noktası eksen üstünde $z=h$. Halkadaki her parça: $dQ=\rho_L\,a\,d\phi$ ve noktaya uzaklık sabit: $R^2=h^2+a^2$.<br>
<b>Simetri:</b> karşılıklı parçaların yatay (radyal) bileşenleri götürülür, yalnız $\az$ kalır; payı $\cos\alpha=\dfrac hR$:
$$dE_z=\dfrac{\rho_L\,a\,d\phi}{4\pi\varepsilon_0R^2}\cdot\dfrac hR$$
$R$ ve $h$ $\phi$'den bağımsız, yani sabit: $\displaystyle\int_0^{2\pi}d\phi=2\pi$.
$$E_z=\dfrac{\rho_L\,a\,h\cdot2\pi}{4\pi\varepsilon_0R^3}=\dfrac{\rho_L\,a\,h}{2\varepsilon_0(h^2+a^2)^{3/2}}$$
Toplam yük $Q=\rho_L\cdot2\pi a$ yazılırsa sağdaki biçim çıkar.<br>
<b>Maksimum alan (Örnek 4.3 b):</b> $E\propto\dfrac{h}{(h^2+a^2)^{3/2}}$, $\dfrac{dE}{dh}=0$:
$$(h^2+a^2)-3h^2=0\ \Rightarrow\ h^2=\dfrac{a^2}{2}\ \Rightarrow\ h=\dfrac{a}{\sqrt2}$$
<b>Kontrol:</b> $a\to0$ ⇒ $(h^2+a^2)^{3/2}\to h^3$ ⇒ $E\to\dfrac{Q}{4\pi\varepsilon_0h^2}$ (nokta yük gibi, beklenen sonuç).`,"F.halka"],

    ["5) Sınavda hat yükü nasıl gelir, ne yaparsın?", "",
      String.raw`<b>Hat sonsuz uzunsa:</b> integral kurmazsın, 2. maddedeki formülü yazarsın (çıkmış 2024 Ç3, 2020 Ç3). Tek iş $\rho$ ve $\mathbf{a}_\rho$'yu doğru bulmaktır (3. madde).<br>
<b>Halka verilirse:</b> 4. madde, ve genellikle "$E$'nin en büyük olduğu $h$" ya da "$Q$ cinsinden $E$" sorulur.<br>
<b>Hat sonlu ise ve integral isteniyorsa:</b> 1. maddedeki integralde $dQ=\rho_L\,dl$ yazar, $R$ ve bileşenleri kurar, sınırları yerine koyarsın (slaytta bu türde örnek yok).<br>
Birden çok kaynak varsa: $\v E=\v E_{hat}+\v E_{nokta}+\v E_{levha}$, bileşen bileşen topla.`],
  ],
  kz:"" },

{ id:"L4.3", ch:4, title:"Yüzey yükünün elektrik alanı", ref:"Sadiku §4.3 · Slayt s.137–139, 150–152",
  txt:"Yük bir levha ya da diskin yüzeyine yayılmışsa onu küçük $dS$ parçalarına bölersiniz. Önce diskin eksenindeki alanı çıkarırız; sonsuz levha, diskin sınır halidir. Yüzey yükü ile ilgili <b>her şey (disk, sonsuz levha, iki levha, $\\rho_S$ değişen disk, sınav)</b> bu başlığın altında.",
  rows:[
    ["1) Kurulum: yoğunluk, $dQ$ ve ana integral", String.raw`\v E=\int_S\dfrac{\rho_S\,dS}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R`,
      String.raw`$\rho_S$ (C/m²) alan başına yüktür. $dS$ alanındaki parçanın yükü:
$$dQ=\rho_S\,dS,\qquad Q=\int_S\rho_S\,dS$$
Nokta yük alanında $Q\to dQ$ yazıp topladığımızda yukarıdaki integral çıkar.<br>
$dS$ koordinata göre: kartezyen $dx\,dy$, silindirik $\rho\,d\rho\,d\phi$ (<b>çarpan $\rho$'yu unutma</b>). $\rho_S$ konuma bağlıysa (örn. $10^{-4}/\rho$) önce yoğunluğu yerine yaz.`],

    ["2) Disk ($z=0$ düzleminde, yarıçap $a$), eksen üstü $h$", String.raw`\v E=\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+a^2}}\right]\az`,
      String.raw`Diski $\rho$ yarıçaplı, $d\rho$ kalınlıklı halkalara böl. Parça: $dQ=\rho_S\,\rho\,d\rho\,d\phi$, $R^2=\rho^2+h^2$.<br>
<b>Simetri:</b> diskin karşılıklı parçaları yatay bileşenleri götürür; yalnız $\az$ kalır, payı $\dfrac hR$:
$$E_z=\dfrac{\rho_S\,h}{4\pi\varepsilon_0}\int_0^{2\pi}\!\!d\phi\int_0^a\dfrac{\rho\,d\rho}{(\rho^2+h^2)^{3/2}}$$
$\phi$ integrali $2\pi$. $\rho$ integrali: $\displaystyle\int_0^a\dfrac{\rho\,d\rho}{(\rho^2+h^2)^{3/2}}=\dfrac1h-\dfrac1{\sqrt{a^2+h^2}}$. Yerine koyunca $2\pi$, $4\pi$ ile sadeleşir ve $h$ parantezde dağılır:
$$E_z=\dfrac{\rho_S}{2\varepsilon_0}\left[1-\dfrac{h}{\sqrt{h^2+a^2}}\right]$$
<b>Kontrol ($a\ll h$):</b> $\dfrac{h}{\sqrt{h^2+a^2}}\approx1-\dfrac{a^2}{2h^2}$ ⇒ köşeli parantez $\approx\dfrac{a^2}{2h^2}$ ⇒ $E\approx\dfrac{\rho_S\,a^2}{4\varepsilon_0h^2}$. $Q=\rho_S\pi a^2$ yazılırsa $\dfrac{Q}{4\pi\varepsilon_0h^2}$ (nokta yük).`],

    ["3) Sonsuz levha", String.raw`\v E=\dfrac{\rho_S}{2\varepsilon_0}\,\mathbf{a}_n=18\pi\times10^{9}\,\rho_S\,\mathbf{a}_n`,
      String.raw`Sonsuz levha, diskin $a\to\infty$ halidir: $\dfrac{h}{\sqrt{h^2+a^2}}\to0$, köşeli parantez $\to1$:
$$E=\dfrac{\rho_S}{2\varepsilon_0}$$
Formülde $h$ yok ⇒ alan <b>levhadan uzaklığa bağlı değildir</b> ve levhaya diktir.<br>
$\mathbf{a}_n$ levhadan alan noktasına doğru dik birim vektördür. Levha $y=3$, nokta $y=4$ ise $\mathbf{a}_n=+\ay$; nokta $y=1$ ise $\mathbf{a}_n=-\ay$ (iki yanda alan zıt yöne bakar).<br>
Sayıya çevirme: $\dfrac{1}{2\varepsilon_0}=18\pi\times10^9$.`,"F.levha"],

    ["4) Zıt yüklü iki paralel levha", String.raw`E_{ara}=\dfrac{\rho_S}{\varepsilon_0},\qquad E_{dışarı}=0`,
      String.raw`Her levha kendi alanını üretir, süperpozisyonla toplanır. Arada iki alan aynı yöne bakar:
$$\dfrac{\rho_S}{2\varepsilon_0}+\dfrac{\rho_S}{2\varepsilon_0}=\dfrac{\rho_S}{\varepsilon_0}$$
Dışarıda zıt yönlere bakar ve götürülür: $\dfrac{\rho_S}{2\varepsilon_0}-\dfrac{\rho_S}{2\varepsilon_0}=0$. (Paralel levhalı kondansatörün alanı budur.)`],

    ["5) $\\rho_S$ konuma bağlı disk (integral gerektiren durum)", String.raw`E_z=\dfrac{h}{4\pi\varepsilon_0}\iint\dfrac{\rho_S\,\rho\,d\rho\,d\phi}{(\rho^2+h^2)^{3/2}}`,
      String.raw`2. maddedeki adımların aynısı; fark yalnızca $\rho_S$'nin integralin içinde kalmasıdır.<br>
<b>Çıkmış 2024 Ç4:</b> $\rho_S=\dfrac{10^{-4}}{\rho}$, $\rho\le4$, nokta $(0,0,3)$ ⇒ $h=3$.<br>
$\rho_S\,\rho=10^{-4}$ olduğundan $\rho$ çarpanı sadeleşir: $dQ=10^{-4}\,d\rho\,d\phi$.
$$E_z=\dfrac{3\cdot10^{-4}\cdot2\pi}{4\pi\varepsilon_0}\int_0^4\dfrac{d\rho}{(\rho^2+9)^{3/2}},\qquad \int_0^4\dfrac{d\rho}{(\rho^2+9)^{3/2}}=\dfrac{\rho}{9\sqrt{\rho^2+9}}\Big|_0^4=\dfrac{4}{45}$$
$$E_z=\dfrac{3\cdot10^{-4}}{2\varepsilon_0}\cdot\dfrac4{45}\approx1.51\times10^{6}\ \text{V/m}\ \ (\az\ \text{yönünde})$$`],

    ["6) Sınavda yüzey yükü nasıl gelir, ne yaparsın?", "",
      String.raw`<b>Sonsuz levha verilirse:</b> integral yok, 3. maddedeki formülü yaz; tek iş $\mathbf{a}_n$ (nokta hangi tarafta?). Çıkmış 2020 Ç3 buna benziyor.<br>
<b>Sonlu disk, $\rho_S$ sabit:</b> 2. maddedeki sonuç hazırdır.<br>
<b>$\rho_S$ konuma bağlı disk/yüzey:</b> 5. madde. $dQ=\rho_S\,dS$ yaz, $\rho_S\,\rho$ sadeleşiyor mu bak, simetriyle yatay bileşeni at, integre et (2024 Ç4).<br>
Hat + nokta + levha birlikte ise her kaynağı ayrı bul, bileşenleri topla.`],
  ],
  kz:"" },

{ id:"L4.4", ch:4, title:"Hacim yükünün elektrik alanı", ref:"Sadiku §4.3 · Slayt s.139–141",
  txt:"Yük bir cismin içine yayılmışsa küçük $dv$ parçalarına bölersiniz. Hacim yüklerinde doğrudan alan integrali çok zordur; sınavlarda hacim yükü hemen her zaman <b>küresel simetrik</b> gelir ve iş 'içerideki yükü bulmak'a iner. Hacim yükü ile ilgili <b>her şey (düzgün küre, $\\rho_v(r)$, sınav)</b> bu başlığın altında.",
  rows:[
    ["1) Kurulum: yoğunluk, $dQ$ ve ana integral", String.raw`\v E=\int_v\dfrac{\rho_v\,dv}{4\pi\varepsilon_0R^2}\,\mathbf{a}_R`,
      String.raw`$\rho_v$ (C/m³) hacim başına yüktür. $dv$ hacmindeki parçanın yükü:
$$dQ=\rho_v\,dv,\qquad Q=\int_v\rho_v\,dv$$
Nokta yük alanında $Q\to dQ$ yazıp topladığımızda yukarıdaki integral çıkar.<br>
$dv$: kartezyen $dx\,dy\,dz$; silindirik $\rho\,d\rho\,d\phi\,dz$; küresel $r^2\sin\theta\,dr\,d\theta\,d\phi$.<br>
Slayt s.139–141: bu integral küre için çözülür ve <b>kürenin dışında alan, tüm yük merkezdeymiş gibi nokta yük alanı</b> çıkar (aşağıdaki 2. madde).`],

    ["2) Düzgün yüklü küre (yarıçap $a$, $\\rho_v$ sabit)", String.raw`\v E=\begin{cases}\dfrac{\rho_v\,r}{3\varepsilon_0}\,\mathbf{a}_r=\dfrac{Q\,r}{4\pi\varepsilon_0a^3}\,\mathbf{a}_r,&r\le a\\[3mm]\dfrac{Q}{4\pi\varepsilon_0r^2}\,\mathbf{a}_r,&r\ge a\end{cases}`,
      String.raw`Toplam yük (yoğunluk × hacim): $Q=\rho_v\cdot\dfrac43\pi a^3$.<br>
Simetri: alan radyal ve yalnızca $r$'ye bağlıdır. Yarıçapı $r$ olan küre yüzeyi üzerinde alan sabit ve yüzeye diktir ⇒ yüzeyden geçen akı alan × yüzey alanı $=E\cdot4\pi r^2$, bu da içerideki yükün $1/\varepsilon_0$ katıdır (Gauss yasası, sonraki başlıkta ayrıntılı):
$$E\cdot4\pi r^2=\dfrac{Q_{enc}}{\varepsilon_0}$$
<b>Dışarıda ($r\ge a$):</b> yüzeyin içinde bütün yük var, $Q_{enc}=Q$ ⇒ $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$ (nokta yük).<br>
<b>İçeride ($r\le a$):</b> yüzeyin içinde yalnızca yarıçapı $r$ olan küre var, $Q_{enc}=\rho_v\cdot\dfrac43\pi r^3$ ⇒
$$E\cdot4\pi r^2=\dfrac{\rho_v\frac43\pi r^3}{\varepsilon_0}\ \Rightarrow\ E=\dfrac{\rho_v\,r}{3\varepsilon_0}$$
$\rho_v=\dfrac{Q}{\frac43\pi a^3}$ yazılırsa $E=\dfrac{Q\,r}{4\pi\varepsilon_0a^3}$. $r=a$'da iki ifade eşittir (alan süreklidir); merkezde $E=0$.`,"F.kureE"],

    ["3) Küresel simetrik ama $\\rho_v(r)$ değişiyor", String.raw`Q_{enc}=\int_0^r\rho_v\,4\pi r'^2\,dr',\qquad E_r=\dfrac{Q_{enc}}{4\pi\varepsilon_0r^2}`,
      String.raw`$\rho_v$ yarıçapa bağlıysa $Q_{enc}$'i çarpma ile bulamazsın, kabuklarla topla. Yarıçapı $r'$, kalınlığı $dr'$ ince kabuk: hacmi $4\pi r'^2\,dr'$ ⇒
$$dQ=\rho_v(r')\,4\pi r'^2\,dr',\qquad Q_{enc}=\int_0^r\rho_v\,4\pi r'^2\,dr'$$
Alanı yine $E\cdot4\pi r^2=\dfrac{Q_{enc}}{\varepsilon_0}$ verir.<br>
<b>Alan noktası yük bölgesinin dışındaysa</b> üst sınır $r$ değil, yükün bittiği yarıçaptır.<br>
<b>Çıkmış 2020 Ç4:</b> $\rho_v=2r$ nC/m³ ($r\le10$). Önce bölgeyi belirle: $r=2$ içeride, $r=12$ dışarıda.
$$Q_{enc}(r\le10)=\int_0^r2r'\cdot4\pi r'^2\,dr'=2\pi r^4\ \Rightarrow\ E_r=\dfrac{2\pi r^4}{4\pi\varepsilon_0r^2}=\dfrac{r^2}{2\varepsilon_0}$$
$$r=2:\ E=\dfrac{r^2}{2\varepsilon_0}\cdot10^{-9}\approx226\ \text{V/m}\ \ (\rho_v\ \text{nC/m}^3\ \text{olduğu için})$$
$$r=12:\ Q_{enc}=2\pi\cdot10^4=20000\pi\ \Rightarrow\ E=\dfrac{20000\pi}{4\pi\varepsilon_0\cdot144}\approx3.92\times10^3\ \text{V/m}$$`],

    ["4) Sınavda hacim yükü nasıl gelir, ne yaparsın?", "",
      String.raw`<b>1)</b> Alan noktası yük bölgesinin içinde mi dışında mı? <b>2)</b> Simetri küresel mi? <b>3)</b> $Q_{enc}$: $\rho_v$ sabitse hacimle çarp, $r$'ye bağlıysa 3. maddedeki kabuk integrali. <b>4)</b> $E=\dfrac{Q_{enc}}{4\pi\varepsilon_0r^2}$.<br>
Doğrudan $\displaystyle\int\dfrac{\rho_v\,dv}{4\pi\varepsilon_0R^2}\mathbf{a}_R$ integrali sınavda beklenmez; simetri yoksa bile slaytta örneği yok.`],
  ],
  kz:"" },

{ id:"L4.5", ch:4, title:"Elektrik akı yoğunluğu D", ref:"Sadiku §4.4 · Slayt s.153–155",
  txt:"$\\v D$ ortamdan bağımsızdır: serbest uzayda $\\v D=\\varepsilon_0\\v E$. $\\v E$'nin her formülünü $\\varepsilon_0$ ile çarparsanız $\\v D$ olur.",
  rows:[
    ["Tanım", String.raw`\v D=\varepsilon_0\v E\quad(\text{C/m}^2)`,
      String.raw`$\v E$ birimi V/m; $\varepsilon_0$ birimi F/m ⇒ $\varepsilon_0\v E$ birimi C/m² (alan başına yük).<br>Her $\v E$ formülü $\varepsilon_0$ ile çarpılırsa $\varepsilon_0$ sadeleşir.`],
    ["Akı", String.raw`\Psi=\int_S\v D\cdot d\v S\quad(\text{coulomb})`,
      String.raw`Akı = (yüzeye dik $D$) × (yüzey alanı) ⇒ $\Psi=\int\v D\cdot d\v S$.<br>Birim: (C/m²)(m²) = C.`],
    ["Nokta yük", String.raw`\v D=\dfrac{Q}{4\pi R^2}\,\mathbf{a}_R`,
      String.raw`$\v E=\dfrac{Q}{4\pi\varepsilon_0R^2}\mathbf{a}_R$ ⇒ $\ \v D=\varepsilon_0\v E=\dfrac{Q}{4\pi R^2}\mathbf{a}_R$ ($\varepsilon_0$ gitti).`],
    ["Sonsuz hat", String.raw`\v D=\dfrac{\rho_L}{2\pi\rho}\,\mathbf{a}_\rho`,
      String.raw`$\v E=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho$ ⇒ $\ \varepsilon_0$ ile çarp ⇒ $\dfrac{\rho_L}{2\pi\rho}\mathbf{a}_\rho$.`],
    ["Sonsuz levha", String.raw`\v D=\dfrac{\rho_S}{2}\,\mathbf{a}_n`,
      String.raw`$\v E=\dfrac{\rho_S}{2\varepsilon_0}\mathbf{a}_n$ ⇒ $\ \varepsilon_0$ ile çarp ⇒ $\dfrac{\rho_S}{2}\mathbf{a}_n$.`],
    ["Hacim yükü", String.raw`\v D=\int_v\dfrac{\rho_v\,dv}{4\pi R^2}\,\mathbf{a}_R`,
      String.raw`$\v E=\displaystyle\int\dfrac{\rho_v\,dv}{4\pi\varepsilon_0R^2}\mathbf{a}_R$ ⇒ $\ \varepsilon_0$ ile çarp ⇒ yukarıdaki.`],
  ],
  kz:"" },

{ id:"L4.6", ch:4, title:"Gauss yasası (1. Maxwell denklemi)", ref:"Sadiku §4.5 · Slayt s.156–162",
  txt:"Kapalı yüzeyden çıkan akı = içindeki yük. $\\v D$'yi bulmak için simetri gerekir ve Gauss yüzeyi alanın simetrisine göre seçilir. Önce $Q_{enc}$, sonra $D=Q_{enc}/\\text{alan}$.",
  rows:[
    ["İntegral biçim", String.raw`\Psi=\oint_S\v D\cdot d\v S=Q_{enc}=\int_v\rho_v\,dv`,
      String.raw`Sol: yüzeyden <b>çıkan akı</b>; sağ: yüzeyin <b>içindeki yük</b>.<br>1 C yük 1 C akı yayar ⇒ $\Psi=Q_{enc}$.`],
    ["Diferansiyel biçim", String.raw`\nabla\cdot\v D=\rho_v`,
      String.raw`Diverjans teoremi: $\oint\v D\cdot d\v S=\int_v(\nabla\cdot\v D)\,dv$.<br>Gauss: $\oint\v D\cdot d\v S=\int_v\rho_v\,dv$.<br>Eşitlersek $\int(\nabla\cdot\v D)\,dv=\int\rho_v\,dv$ her hacim için ⇒ $\nabla\cdot\v D=\rho_v$.`],
    ["Simetri ve yüzey", String.raw`\text{nokta, küre}\to\text{küre};\quad\text{hat, silindir}\to\text{silindir};\quad\text{levha}\to\text{kutu}`,
      String.raw`Yüzey öyle seçilir ki $\v D$ ya yüzeye dik ve sabit ($\v D\cdot d\v S=D\,dS$) ya da teğet ($\v D\cdot d\v S=0$) olur.<br>Böylece $\oint\v D\cdot d\v S=D\cdot(\text{yüzey alanı})$ ve $D=\dfrac{Q_{enc}}{\text{alan}}$.`],
    ["Nokta yük (küre yüzeyi)", String.raw`D_r\,4\pi r^2=Q\ \Rightarrow\ \v D=\dfrac{Q}{4\pi r^2}\,\mathbf{a}_r`,
      String.raw`Akı $=D_r\cdot4\pi r^2$ (küre alanı), içerideki yük $=Q$.<br>Eşitle ⇒ $D_r=\dfrac{Q}{4\pi r^2}$.`],
    ["Sonsuz hat (silindir yüzeyi)", String.raw`D_\rho\,2\pi\rho\,\ell=\rho_L\,\ell\ \Rightarrow\ \v D=\dfrac{\rho_L}{2\pi\rho}\,\mathbf{a}_\rho`,
      String.raw`Yan yüz alanı $2\pi\rho\,\ell$; kapaklarda $\v D$ teğet (akı 0).<br>Akı $=D_\rho\,2\pi\rho\,\ell$, içerideki yük $=\rho_L\,\ell$.<br>Eşitle, $\ell$ sadeleşir ⇒ $D_\rho=\dfrac{\rho_L}{2\pi\rho}$.`],
    ["Sonsuz levha (kutu)", String.raw`D\,(2A)=\rho_S\,A\ \Rightarrow\ \v D=\dfrac{\rho_S}{2}\,\mathbf{a}_n`,
      String.raw`İki kapak, her biri $A$ ⇒ akı $=D\cdot2A$ (yan yüzlerde akı 0).<br>İçerideki yük $=\rho_S\,A$.<br>Eşitle ⇒ $D=\dfrac{\rho_S}{2}$.`],
    ["Düzgün yüklü küre", String.raw`\v D=\begin{cases}\dfrac{\rho_v\,r}{3}\,\mathbf{a}_r,&r\le a\\[2mm]\dfrac{a^3\rho_v}{3r^2}\,\mathbf{a}_r,&r\ge a\end{cases}`,
      String.raw`İçeride $Q_{enc}=\rho_v\dfrac43\pi r^3$ ⇒ $D\,4\pi r^2=\rho_v\dfrac43\pi r^3$ ⇒ $D=\dfrac{\rho_v r}{3}$.<br>Dışarıda $Q_{enc}=\rho_v\dfrac43\pi a^3$ ⇒ $D=\dfrac{\rho_v a^3}{3r^2}$.`],
    ["Küresel simetrik $\\rho_v(r)$", String.raw`Q_{enc}=\int_0^r\rho_v\,4\pi r^2\,dr,\qquad E_r=\dfrac{Q_{enc}}{4\pi\varepsilon_0r^2}`,
      String.raw`İnce kabuk: hacim $4\pi r^2\,dr$ ⇒ yük $dQ=\rho_v\,4\pi r^2\,dr$ ⇒ toplam $Q_{enc}$.<br>Gauss: $E_r\,4\pi r^2=\dfrac{Q_{enc}}{\varepsilon_0}$ ⇒ $E_r=\dfrac{Q_{enc}}{4\pi\varepsilon_0r^2}$.<br>Alan noktası yük bölgesinin dışındaysa üst sınır $r$ değil, yükün bittiği yarıçap (örn. 10 m).<br>Çıkmış: $\rho_v=2r$ ⇒ $Q_{enc}=2\pi r^4$; $r=2$: $32\pi$ nC ⇒ $225.9$ V/m; $r=12$: $20000\pi$ nC ⇒ $3921.6$ V/m.`],
  ],
  kz:"" },

{ id:"L4.7", ch:4, title:"Elektrik potansiyeli", ref:"Sadiku §4.7 · Slayt s.167–175",
  txt:"Potansiyel, birim yük başına iştir. $V_{AB}$ yoldan bağımsızdır. Referans sonsuzda değilse $V=\\dfrac{Q}{4\\pi\\varepsilon_0r}+C$ ve fark alınırken $C$ sadeleşir.",
  rows:[
    ["Dış kuvvetin işi", String.raw`W=-Q\int_A^B\v E\cdot d\v l`,
      String.raw`Alan yüke $Q\v E$ uygular. Yükü yavaşça taşımak için ters kuvvet gerekir: $\v F_{dış}=-Q\v E$.<br>İş = kuvvet · yol ⇒ $W=\int\v F_{dış}\cdot d\v l=-Q\int_A^B\v E\cdot d\v l$.`],
    ["Potansiyel farkı", String.raw`V_{AB}=\dfrac{W}{Q}=-\int_A^B\v E\cdot d\v l=V_B-V_A`,
      String.raw`İşi yüke böl: $V_{AB}=\dfrac{W}{Q}=-\int_A^B\v E\cdot d\v l$.<br>Alan korunumlu ⇒ sonuç yoldan bağımsız ⇒ en kolay yolu seç.<br>Kitapta $V_{AB}=V_B-V_A$ (bazı çözümlerde $V_A-V_B$; soruda hangisi kullanılıyorsa onu izle).`],
    ["Nokta yük (sonsuz referans)", String.raw`V=\dfrac{Q}{4\pi\varepsilon_0r}`,
      String.raw`$\v E=\dfrac{Q}{4\pi\varepsilon_0r^2}\mathbf{a}_r$ ve $d\v l=dr\,\mathbf{a}_r$.<br>$V=-\displaystyle\int_\infty^r\dfrac{Q}{4\pi\varepsilon_0r^2}dr=-\dfrac{Q}{4\pi\varepsilon_0}\left[-\dfrac1r\right]_\infty^r=\dfrac{Q}{4\pi\varepsilon_0r}$.<br>Sonsuzda $V=0$ alındı.`],
    ["Başka referans noktası", String.raw`V=\dfrac{Q}{4\pi\varepsilon_0r}+C`,
      String.raw`Referans başka noktadaysa tüm $V$'ler aynı miktar kayar ⇒ sabit $C$ eklenir.<br>Verilen nokta: $V_0=\dfrac{Q}{4\pi\varepsilon_0r_0}+C$ ⇒ $C=V_0-\dfrac{Q}{4\pi\varepsilon_0r_0}$.<br>Fark alınırsa: $V_A-V_B=\dfrac{Q}{4\pi\varepsilon_0}\left(\dfrac1{r_A}-\dfrac1{r_B}\right)$ ($C$ sadeleşti).<br>Çıkmış 2020 Ç5: $\dfrac Q{4\pi\varepsilon_0}=45$; $r=10$, $V=2$ ⇒ $C=2-4.5=-2.5$ V.`],
    ["Konum $\\v r'$'deki yük", String.raw`V(\v r)=\dfrac{Q}{4\pi\varepsilon_0\,|\v r-\v r'|}`,
      String.raw`Yük orijinde değilse $r$ yerine alan noktasının yüke uzaklığı: $r\to|\v r-\v r'|=R$.`],
    ["Çok yük", String.raw`V=\dfrac{1}{4\pi\varepsilon_0}\sum_k\dfrac{Q_k}{|\v r-\v r_k|}`,
      String.raw`Potansiyel skaler ⇒ her yükün $V_k=\dfrac{Q_k}{4\pi\varepsilon_0R_k}$ değeri işaretiyle doğrudan toplanır.`],
    ["Sürekli dağılım", String.raw`V=\dfrac{1}{4\pi\varepsilon_0}\int\dfrac{dQ}{R},\qquad dQ=\rho_L\,dl,\ \rho_S\,dS,\ \rho_v\,dv`,
      String.raw`Nokta yük: $V=\dfrac{Q}{4\pi\varepsilon_0R}$ ⇒ $Q\to dQ$, $\sum\to\int$ ⇒ yukarıdaki.<br>$\v E$ integralinden kolaydır: vektör değil skaler toplanır.`],
    ["$\\v E$ biliniyorsa", String.raw`V=-\int\v E\cdot d\v l+C`,
      String.raw`$V_{AB}=-\int_A^B\v E\cdot d\v l$ ifadesinin belirsiz integrali ⇒ $V=-\int\v E\cdot d\v l+C$.<br>Kolay yolu seç: önce $x$ yönünde, sonra $y$ yönünde.`],
    ["İşaret", String.raw`V_{AB}<0:\ \text{alan iş yapar};\qquad V_{AB}>0:\ \text{dış kuvvet iş yapar}`,
      String.raw`$V_{AB}<0$ ⇒ $W=QV_{AB}<0$ ⇒ yük alan yönünde, potansiyel kaybı var.<br>$V_{AB}>0$ ⇒ $W>0$ ⇒ alana karşı taşıdınız, dışarıdan enerji harcadınız.`],
  ],
  kz:"" },

{ id:"L4.8", ch:4, title:"E ve V ilişkisi (2. Maxwell denklemi)", ref:"Sadiku §4.8 · Slayt s.176–178",
  txt:"Elektrostatik alan korunumludur ⇒ $\\v E=-\\nabla V$. Alan eşpotansiyel yüzeylere diktir ve potansiyelin azaldığı yöne bakar.",
  rows:[
    ["Kapalı yol", String.raw`\oint_L\v E\cdot d\v l=0`,
      String.raw`$V_{AB}=-\int_A^B\v E\cdot d\v l$ yoldan bağımsız.<br>Kapalı yolda $A=B$ ⇒ $V_{AA}=0$ ⇒ $\oint\v E\cdot d\v l=0$.`],
    ["Rotasyonel", String.raw`\nabla\times\v E=0`,
      String.raw`Stokes: $\oint\v E\cdot d\v l=\int(\nabla\times\v E)\cdot d\v S$.<br>Sol taraf $0$ her yüzey için ⇒ $\nabla\times\v E=0$ (irrotasyonel).`],
    ["Alan ve potansiyel", String.raw`\v E=-\nabla V`,
      String.raw`$\nabla\times\v E=0$ ⇒ $\v E$ bir skaler fonksiyonun gradyanı (Bölüm 3: $\nabla\times\nabla V=0$).<br>Gradyan potansiyelin arttığı yönü gösterir; alan azaldığı yöne bakar ⇒ eksi işareti: $\v E=-\nabla V$.`],
    ["Kartezyen", String.raw`E_x=-\dfrac{\partial V}{\partial x},\quad E_y=-\dfrac{\partial V}{\partial y},\quad E_z=-\dfrac{\partial V}{\partial z}`,
      String.raw`$\nabla V=\dfrac{\partial V}{\partial x}\ax+\dfrac{\partial V}{\partial y}\ay+\dfrac{\partial V}{\partial z}\az$ ⇒ her bileşeni eksi ile al.<br>Örnek: $V=x-y+xy+2z$ ⇒ $\v E=-\big[(1+y)\ax+(x-1)\ay+2\az\big]$ ⇒ $(1,2,3)$: $-3\ax-2\az$.`],
    ["İş (hızlı yol)", String.raw`W=Q\,(V_B-V_A)`,
      String.raw`$V_{AB}=V_B-V_A=\dfrac WQ$ ⇒ $W=Q\,(V_B-V_A)$.<br>Slayt s.178: $\Delta W=Q(V_2-V_1)$. İntegral gerekmez, iki nokta yeter.`],
    ["Eşpotansiyel", String.raw`V=\text{sabit}\ \Rightarrow\ \v E\perp\text{yüzey}`,
      String.raw`Yüzey üzerinde ilerlersen $dV=0$ ⇒ $\v E\cdot d\v l=0$ ⇒ $\v E$ yüzeye teğet bileşen taşımaz ⇒ alan yüzeye diktir.`],
  ],
  kz:"" },

{ id:"L4.9", ch:4, title:"Hangi yöntem ne zaman? (sınav kontrolü)", ref:"Slayt s.179–188 · Çalışma soruları",
  txt:"Önce ne verilmiş, ne isteniyor? Sonra: simetri var mı? Varsa Gauss, yoksa Coulomb integrali.",
  rows:[
    ["Nokta yüklerin $\\v E$ / $\\v F$ / $V$", String.raw`\text{her yük için }\v R=\v r-\v r_k;\ \v E,\v F\text{ vektörel; }V\text{ skaler topla}`,
      String.raw`$\v E=\sum\dfrac{Q_k\v R_k}{4\pi\varepsilon_0R_k^3}$ (bileşen bileşen), $V=\sum\dfrac{Q_k}{4\pi\varepsilon_0R_k}$ (sayı olarak).`],
    ["Hat + nokta + levha birlikte", String.raw`\v E=\v E_L+\v E_Q+\v E_S`,
      String.raw`Her kaynak kendi formülüyle: hat $\dfrac{\rho_L}{2\pi\varepsilon_0\rho}\mathbf{a}_\rho$, nokta $\dfrac{Q}{4\pi\varepsilon_0R^2}\mathbf{a}_R$, levha $\dfrac{\rho_S}{2\varepsilon_0}\mathbf{a}_n$.<br>$\ax,\ay,\az$ bileşenleri topla (2024 Ç3, 2020 Ç3).`],
    ["Simetrik yük, $\\v D$ isteniyor", String.raw`D\cdot S_{Gauss}=Q_{enc}`,
      String.raw`Yüzeyi seç ⇒ alanını yaz ⇒ $Q_{enc}$'i bul ⇒ $D=\dfrac{Q_{enc}}{S_{Gauss}}$.`],
    ["Simetri yok, sürekli yük", String.raw`\v E=\int\dfrac{dQ}{4\pi\varepsilon_0R^2}\mathbf{a}_R`,
      String.raw`$dQ$ yaz, $\v R$ kur, simetriyle sıfırlanan bileşenleri at, integre et (disk, 2024 Ç4).`],
    ["$\\v D$ biliniyor, $\\rho_v$ isteniyor", String.raw`\rho_v=\nabla\cdot\v D`,
      String.raw`Gauss'un diferansiyel biçimi: $\nabla\cdot\v D=\rho_v$.`],
    ["$V$ biliniyor, $\\v E$ isteniyor", String.raw`\v E=-\nabla V`,
      String.raw`Kısmi türevleri al, eksi koy.`],
    ["İş isteniyor", String.raw`W=Q\,(V_B-V_A)\ \ \text{veya}\ \ W=-Q\int\v E\cdot d\v l`,
      String.raw`İki noktadaki potansiyel biliniyorsa ilk biçim; alan biliniyorsa ikincisi.`],
    ["Referans sonsuzda değil", String.raw`V=\dfrac{Q}{4\pi\varepsilon_0r}+C`,
      String.raw`Verilen noktadan $C=V_0-\dfrac{Q}{4\pi\varepsilon_0r_0}$. Fark isteniyorsa $C$ sadeleşir (2020 Ç5).`],
    ["Kontrol", String.raw`\text{birim, işaret ve yön, simetriyle sıfırlanan bileşen}`,
      String.raw`E: V/m, D: C/m², V: volt. $\mathbf{a}_R$ yükten noktaya, $\mathbf{a}_n$ levhadan noktaya, $\mathbf{a}_\rho$ hattan noktaya.`],
  ],
  kz:"" },
];
