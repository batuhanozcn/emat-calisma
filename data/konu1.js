/* BÖLÜM 1 · VEKTÖRLER — sade konu anlatımı (Sadiku Bölüm 1)
   Her satır: [etiket, formül]. Formüller KaTeX; \v{A} = kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };
EMAT.lessons = [
{ id:"L1.1", ch:1, title:"Skaler, vektör, alan", ref:"Sadiku §1.3",
  txt:"<b>Skaler</b> yalnız büyüklüktür (kütle, sıcaklık, potansiyel). <b>Vektör</b> büyüklük + yöndür (kuvvet, hız, elektrik alan). <b>Alan</b>, uzayın her noktasına bir değer veren fonksiyondur.",
  rows:[
    ["Skaler alan", String.raw`V(x,y,z)`],
    ["Vektör alan", String.raw`\v A(x,y,z)`],
    ["Vektörün büyüklüğü (skaler)", String.raw`A=|\v A|`],
  ],
  kz:"Bir büyüklüğün skaler mi vektör mü olduğunu ayırt eder, alan kavramını söylersin." },

{ id:"L1.2", ch:1, title:"Vektörün büyüklüğü ve birim vektör", ref:"Sadiku §1.4",
  txt:"$\\ax,\\ \\ay,\\ \\az$ eksen yönündeki birim vektörlerdir (büyüklükleri 1).",
  rows:[
    ["Kartezyen yazım", String.raw`\v A=A_x\,\ax+A_y\,\ay+A_z\,\az`],
    ["Büyüklük", String.raw`|\v A|=\sqrt{A_x^2+A_y^2+A_z^2}`],
    ["Birim vektör", String.raw`\mathbf{a}_A=\dfrac{\v A}{|\v A|}`],
    ["Geri dönüş", String.raw`\v A=|\v A|\,\mathbf{a}_A`],
  ],
  kz:"Bir vektörün büyüklüğünü ve yönündeki birim vektörü yazarsın." },

{ id:"L1.3", ch:1, title:"Toplama, çıkarma, pozisyon ve mesafe vektörü", ref:"Sadiku §1.5–1.6",
  txt:"İşlemler bileşen bileşen yapılır. Nokta vektör değildir; vektör olan, o noktanın pozisyon vektörüdür.",
  rows:[
    ["Toplama / çıkarma", String.raw`\begin{aligned}\v A\pm\v B&=(A_x\pm B_x)\ax+(A_y\pm B_y)\ay\\&\quad+(A_z\pm B_z)\az\end{aligned}`],
    ["Pozisyon vektörü  P(x,y,z)", String.raw`\v r_P=x\,\ax+y\,\ay+z\,\az`],
    ["Mesafe vektörü  P → Q", String.raw`\v r_{PQ}=\v r_Q-\v r_P`],
    ["İki nokta arası uzaklık", String.raw`d=|\v r_{PQ}|`],
    ["Kapalı üçgen", String.raw`\v r_{AB}+\v r_{BC}+\v r_{CA}=0`],
  ],
  kz:"İki nokta arasındaki vektörü ve uzaklığı bulursun." },

{ id:"L1.4", ch:1, title:"Skaler (nokta) çarpım", ref:"Sadiku §1.7-A",
  txt:"Sonuç <b>skalerdir</b>. Açı bulmak ve diklik kontrolü için kullanılır.",
  rows:[
    ["Tanım", String.raw`\v A\cdot\v B=|\v A||\v B|\cos\theta_{AB}`],
    ["Bileşenlerle", String.raw`\v A\cdot\v B=A_xB_x+A_yB_y+A_zB_z`],
    ["Aradaki açı", String.raw`\cos\theta_{AB}=\dfrac{\v A\cdot\v B}{|\v A|\,|\v B|}`],
    ["Dik olma koşulu", String.raw`\v A\cdot\v B=0\ \Longleftrightarrow\ \v A\perp\v B`],
    ["Kendisiyle çarpım", String.raw`\v A\cdot\v A=|\v A|^2`],
    ["Birim vektörler", String.raw`\begin{aligned}\ax\cdot\ax&=\ay\cdot\ay=\az\cdot\az=1\\ \ax\cdot\ay&=\ay\cdot\az=\az\cdot\ax=0\end{aligned}`],
  ],
  kz:"İki vektör arasındaki açıyı ve dik olup olmadıklarını bulursun." },

{ id:"L1.5", ch:1, title:"Vektörel (çapraz) çarpım", ref:"Sadiku §1.7-B",
  txt:"Sonuç <b>vektördür</b>; yönü sağ el kuralıyla $\\v A$'dan $\\v B$'ye bulunur. Alan ve dik vektör için kullanılır.",
  rows:[
    ["Determinant ile", String.raw`\v A\times\v B=\begin{vmatrix}\ax&\ay&\az\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}`],
    ["Büyüklük", String.raw`|\v A\times\v B|=|\v A||\v B|\sin\theta_{AB}`],
    ["Paralelkenar alanı", String.raw`S=|\v A\times\v B|`],
    ["Üçgen alanı", String.raw`S_\triangle=\tfrac12\,|\v A\times\v B|`],
    ["Sıra değişirse işaret döner", String.raw`\v A\times\v B=-\,\v B\times\v A`],
    ["Paralellik koşulu", String.raw`\v A\times\v B=0\ \Longleftrightarrow\ \v A\parallel\v B`],
    ["Birim vektörler (döngüsel)", String.raw`\ax\times\ay=\az,\ \ \ay\times\az=\ax,\ \ \az\times\ax=\ay`],
    ["Her ikisine dik birim vektör", String.raw`\mathbf{a}_n=\pm\dfrac{\v A\times\v B}{|\v A\times\v B|}`],
  ],
  kz:"Alan hesaplar, iki vektöre dik birim vektör bulur, paralellik kontrolü yaparsın." },

{ id:"L1.6", ch:1, title:"Üçlü çarpımlar", ref:"Sadiku §1.7-C,D",
  txt:"Skaler üçlü çarpımda sıra döngüsel değişebilir; vektörel üçlü çarpım bac–cab kuralıyla açılır.",
  rows:[
    ["Skaler üçlü çarpım", String.raw`\v A\cdot(\v B\times\v C)=\v B\cdot(\v C\times\v A)=\v C\cdot(\v A\times\v B)`],
    ["Determinant ile", String.raw`\v A\cdot(\v B\times\v C)=\begin{vmatrix}A_x&A_y&A_z\\B_x&B_y&B_z\\C_x&C_y&C_z\end{vmatrix}`],
    ["Paralelyüzlü hacmi", String.raw`V=\left|\,\v A\cdot(\v B\times\v C)\,\right|`],
    ["Vektörel üçlü (bac–cab)", String.raw`\v A\times(\v B\times\v C)=\v B\,(\v A\cdot\v C)-\v C\,(\v A\cdot\v B)`],
  ],
  kz:"Hacim hesaplar, üçlü çarpımı bac–cab ile açarsın." },

{ id:"L1.7", ch:1, title:"Bileşenler (izdüşüm)", ref:"Sadiku §1.8",
  txt:"$\\v A$'nın $\\v B$ yönündeki bileşeni, nokta çarpımla bulunur.",
  rows:[
    ["Skaler bileşen", String.raw`A_B=\v A\cdot\mathbf{a}_B`],
    ["Vektör bileşen", String.raw`\v A_B=A_B\,\mathbf{a}_B=\dfrac{(\v A\cdot\v B)\,\v B}{|\v B|^2}`],
    ["$\\v B$'ye dik bileşen", String.raw`\v A_\perp=\v A-\v A_B`],
    ["Eksenlerle yapılan açılar", String.raw`\cos\alpha=\dfrac{A_x}{|\v A|},\ \ \cos\beta=\dfrac{A_y}{|\v A|},\ \ \cos\gamma=\dfrac{A_z}{|\v A|}`],
    ["Kontrol", String.raw`\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1`],
  ],
  kz:"Bir vektörün başka bir vektör boyunca ve ona dik bileşenini, yön açılarını bulursun." },
];
