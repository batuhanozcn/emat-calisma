/* BÖLÜM 1 · VEKTÖRLER  — kaynak: Sadiku, Elements of Electromagnetics, Bölüm 1 (+ hocanın slayt alıştırmaları)
   Matematik KaTeX ile: $...$ satır içi, $$...$$ ortalı. Makrolar: \v{A} kalın vektör, \ax \ay \az birim vektörler. */
window.EMAT = window.EMAT || { lessons: [], questions: [] };

/* ================= SORULAR ================= */
const Q = (id, group, src, h, text, ans) => EMAT.questions.push({ id, ch:1, group, src, h, text, ans });
const G_EX = "Konu içi örnekler (Kitap)", G_PE = "Practice Exercise (Kitap)", G_SL = "Slayt alıştırmaları", G_RQ = "Review Questions (Kitap)", G_PR = "Problems (Kitap)";

/* ---- Konu içi örnekler ---- */
Q("Ex1.1", G_EX, "Kitap Örnek 1.1 · Slayt s.23", 7, String.raw`$\v A=10\ax-4\ay+6\az$ ve $\v B=2\ax+\ay$ ise: (a) $\v A$'nın $\ay$ boyunca bileşenini, (b) $|3\v A-\v B|$'yi, (c) $\v A+2\v B$ yönündeki birim vektörü bulun.`, String.raw`
(a) $A_y=-4$.<br>
(b) $3\v A-\v B=(30,-12,18)-(2,1,0)=(28,-13,18)$ ⇒ $|3\v A-\v B|=\sqrt{784+169+324}=\sqrt{1277}=35.74$.<br>
(c) $\v C=\v A+2\v B=(14,-2,6)$, $|\v C|=\sqrt{236}=15.36$ ⇒ $\mathbf{a}_C=0.9113\ax-0.1302\ay+0.3906\az$ ($|\mathbf{a}_C|=1$ kontrolü).`);

Q("Ex1.2", G_EX, "Kitap Örnek 1.2 · Slayt s.25", 8, String.raw`$P(0,2,4)$ ve $Q(-3,1,5)$ noktaları için: (a) $\v r_P$, (b) $P$'den $Q$'ya mesafe vektörü, (c) $P$–$Q$ uzaklığı, (d) $\overrightarrow{PQ}$'ya paralel, büyüklüğü 10 olan vektör.`, String.raw`
(a) $\v r_P=2\ay+4\az$.<br>
(b) $\v r_{PQ}=\v r_Q-\v r_P=(-3,-1,1)=-3\ax-\ay+\az$.<br>
(c) $d=|\v r_{PQ}|=\sqrt{9+1+1}=3.317$.<br>
(d) $\v A=\pm10\dfrac{(-3,-1,1)}{3.317}=\pm(-9.045,\,-3.015,\,3.015)$.`);

Q("Ex1.3", G_EX, "Kitap Örnek 1.3", 8, String.raw`Bir nehir güneydoğuya 10 km/h hızla akıyor ve üzerindeki tekne baş tarafı akış yönüne bakacak şekilde duruyor. Bir adam güvertede, teknenin gidiş yönüne dik ve sağa doğru 2 km/h hızla yürüyor. Adamın yere göre hızını bulun.`, String.raw`
Tekne: $\v u_b=10(\cos45^\circ\ax-\sin45^\circ\ay)=7.071\ax-7.071\ay$ (x = doğu, y = kuzey).<br>
Adam (tekneye göre, güneydoğunun sağı = güneybatı): $\v u_m=2(-\cos45^\circ\ax-\sin45^\circ\ay)=-1.414\ax-1.414\ay$.<br>
Mutlak hız $\v u_{ab}=\v u_b+\v u_m=5.657\ax-8.485\ay$ ⇒ $|\v u_{ab}|=10.2$ km/h, doğunun $56.3^\circ$ güneyinde.`);

Q("Ex1.4", G_EX, "Kitap Örnek 1.4 · Slayt Örnek 1.5 (s.35)", 8, String.raw`$\v A=3\ax+4\ay+\az$ ve $\v B=2\ay-5\az$ vektörleri arasındaki açıyı bulun.`, String.raw`
$\v A\cdot\v B=0+8-5=3$, $|\v A|=\sqrt{26}$, $|\v B|=\sqrt{29}$.<br>
$\cos\theta=\dfrac{3}{\sqrt{26\cdot29}}=0.1092$ ⇒ $\theta=83.73^\circ$.<br>
Kontrol (çapraz): $\v A\times\v B=(-22,15,6)$, $|\v A\times\v B|=\sqrt{745}$ ⇒ $\sin\theta=0.994$ ⇒ $83.73^\circ$.`);

Q("Ex1.5", G_EX, "Kitap Örnek 1.5 · Slayt Örnek 1.7 (s.37–38)", 13, String.raw`$\v P=2\ax-\az$, $\v Q=2\ax-\ay+2\az$, $\v R=2\ax-3\ay+\az$ için bulun: (a) $(\v P+\v Q)\times(\v P-\v Q)$, (b) $\v Q\cdot\v R\times\v P$, (c) $\v P\cdot\v Q\times\v R$, (d) $\sin\theta_{QR}$, (e) $\v P\times(\v Q\times\v R)$, (f) $\v Q$ ve $\v R$'ye dik birim vektör, (g) $\v P$'nin $\v Q$ boyunca bileşeni.`, String.raw`
(a) $(\v P+\v Q)\times(\v P-\v Q)=-2\,\v P\times\v Q=2\,\v Q\times\v P=2(1,6,2)=(2,12,4)$.<br>
(b) $\v R\times\v P=(3,4,6)$ ⇒ $\v Q\cdot(\v R\times\v P)=6-4+12=14$.<br>
(c) $\v Q\times\v R=(5,2,-4)$ ⇒ $\v P\cdot(\v Q\times\v R)=10+4=14$ (döngüsel kuralla (b) ile aynı).<br>
(d) $\sin\theta_{QR}=\dfrac{|\v Q\times\v R|}{|\v Q||\v R|}=\dfrac{\sqrt{45}}{3\sqrt{14}}=0.5976$.<br>
(e) $\v P\times(\v Q\times\v R)=(2,0,-1)\times(5,2,-4)=(2,3,4)$. Kontrol (bac–cab): $\v Q(\v P\cdot\v R)-\v R(\v P\cdot\v Q)=3(2,-1,2)-2(2,-3,1)=(2,3,4)$.<br>
(f) $\pm\dfrac{(5,2,-4)}{\sqrt{45}}=\pm(0.745,\,0.298,\,-0.596)$.<br>
(g) $\v P_Q=\dfrac{(\v P\cdot\v Q)\v Q}{|\v Q|^2}=\dfrac{2}{9}(2,-1,2)=(0.4444,\,-0.2222,\,0.4444)$.`);

Q("Ex1.6", G_EX, "Kitap Örnek 1.6 · Slayt Alıştırma 5 (s.42)", 9, String.raw`Bir üçgende kosinüs formülünü $a^2=b^2+c^2-2bc\cos A$ nokta çarpımla, sinüs formülünü $\dfrac{\sin A}{a}=\dfrac{\sin B}{b}=\dfrac{\sin C}{c}$ çapraz çarpımla türetin.`, String.raw`
Kenar vektörleri $\v a+\v b+\v c=0$ ⇒ $\v b+\v c=-\v a$.<br>
$a^2=\v a\cdot\v a=(\v b+\v c)\cdot(\v b+\v c)=b^2+c^2+2\,\v b\cdot\v c$. $\v b$ ile $\v c$ arasındaki açı $\pi-A$ olduğundan $\v b\cdot\v c=-bc\cos A$ ⇒ $a^2=b^2+c^2-2bc\cos A$.<br>
Üçgen alanı: $\tfrac12|\v a\times\v b|=\tfrac12|\v b\times\v c|=\tfrac12|\v c\times\v a|$ ⇒ $ab\sin C=bc\sin A=ca\sin B$. Hepsini $abc$'ye bölünce $\dfrac{\sin A}{a}=\dfrac{\sin B}{b}=\dfrac{\sin C}{c}$.`);

Q("Ex1.7", G_EX, "Kitap Örnek 1.7", 11, String.raw`$P_1(5,2,-4)$, $P_2(1,1,2)$ ve $P_3(-3,0,8)$ noktalarının aynı doğru üzerinde olduğunu gösterin. Doğru ile $P_4(3,-1,0)$ noktası arasındaki en kısa uzaklığı bulun.`, String.raw`
$\v r_{P_1P_2}=(-4,-1,6)$, $\v r_{P_1P_3}=(-8,-2,12)$ ⇒ $\v r_{P_1P_3}=2\,\v r_{P_1P_2}$, çapraz çarpım $=(0,0,0)$ ⇒ doğrusal. Doğru denklemi: $\v r=(5-4\lambda,\ 2-\lambda,\ -4+6\lambda)$ ($P_3$ için $\lambda=2$).<br>
$\v r_{P_1P_4}=(-2,-3,4)$. En kısa uzaklık: $d=|\v r_{P_1P_4}\times\mathbf{a}_{P_1P_2}|=\dfrac{|(-2,-3,4)\times(-4,-1,6)|}{|(-4,-1,6)|}=\dfrac{\sqrt{312}}{\sqrt{53}}=2.426$.`);

/* ---- Practice Exercise ---- */
Q("PE1.1", G_PE, "Kitap Practice Exercise 1.1", 7, String.raw`$\v A=\ax+3\az$ ve $\v B=5\ax+2\ay-6\az$ için: (a) $|\v A+\v B|$, (b) $5\v A-\v B$, (c) $\v A$'nın $\ay$ boyunca bileşeni, (d) $3\v A+\v B$'ye paralel birim vektör.`, String.raw`
(a) $\v A+\v B=(6,2,-3)$ ⇒ $|\cdot|=\sqrt{49}=7$.<br>
(b) $5\v A-\v B=(5,0,15)-(5,2,-6)=(0,-2,21)$.<br>
(c) $A_y=0$.<br>
(d) $3\v A+\v B=(8,2,3)$, $|\cdot|=\sqrt{77}$ ⇒ $\pm(0.9117,\,0.2279,\,0.3419)$.`);

Q("PE1.2", G_PE, "Kitap Practice Exercise 1.2 · Slayt Alıştırma 1.2 (s.24, 26)", 7, String.raw`$P(1,-3,5)$, $Q(2,4,6)$, $R(0,3,8)$ için: (a) $P$ ve $R$'nin pozisyon vektörleri, (b) $\v r_{QR}$, (c) $Q$–$R$ uzaklığı.`, String.raw`
(a) $\v r_P=\ax-3\ay+5\az$, $\v r_R=3\ay+8\az$.<br>
(b) $\v r_{QR}=\v r_R-\v r_Q=(-2,-1,2)$.<br>
(c) $d=\sqrt{4+1+4}=3$.`);

Q("PE1.3", G_PE, "Kitap Practice Exercise 1.3", 8, String.raw`Bir uçağın yere göre hızı batıya doğru 350 km/h'dir. Kuzeybatıdan esen 40 km/h hızında rüzgâr varsa, uçağın gerçek hava hızını ve yönünü bulun.`, String.raw`
Rüzgâr kuzeybatıdan eser (güneydoğuya doğru): $\v w=40(\cos45^\circ\ax-\sin45^\circ\ay)=(28.28,-28.28)$. Yer hızı $\v g=(-350,0)$.<br>
Hava hızı $\v a=\v g-\v w=(-378.28,\ 28.28)$ ⇒ $|\v a|=379.3$ km/h, yön: batının $\arctan\dfrac{28.28}{378.28}=4.275^\circ$ kuzeyi.`);

Q("PE1.4", G_PE, "Kitap Practice Exercise 1.4", 6, String.raw`$\v A=\ax+3\az$ ve $\v B=5\ax+2\ay-6\az$ ise $\theta_{AB}$'yi bulun.`, String.raw`
$\v A\cdot\v B=5-18=-13$, $|\v A|=\sqrt{10}$, $|\v B|=\sqrt{65}$.<br>
$\cos\theta=\dfrac{-13}{\sqrt{650}}=-0.5099$ ⇒ $\theta=120.66^\circ$.`);

Q("PE1.5", G_PE, "Kitap Practice Exercise 1.5 · Slayt Alıştırma 4 (s.42)", 8, String.raw`$\v E=3\ay+4\az$ ve $\v F=4\ax-10\ay+5\az$. (a) $\v E$'nin $\v F$ boyunca bileşenini bulun. (b) $\v E$ ve $\v F$'ye dik birim vektörü bulun.`, String.raw`
(a) $\v E\cdot\v F=-30+20=-10$, $|\v F|^2=141$ ⇒ $\v E_F=\dfrac{-10}{141}(4,-10,5)=(-0.2837,\ 0.7092,\ -0.3546)$.<br>
(b) $\v E\times\v F=(3\cdot5-4\cdot(-10),\ 4\cdot4-0,\ 0-3\cdot4)=(55,16,-12)$, $|\cdot|=\sqrt{3425}=58.5$ ⇒ $\pm(0.9398,\ 0.2734,\ -0.205)$.`);

Q("PE1.6", G_PE, "Kitap Practice Exercise 1.6", 8, String.raw`$\v a=(4,0,-1)$, $\v b=(1,3,4)$, $\v c=(-5,-3,-3)$ vektörlerinin bir üçgenin kenarlarını oluşturduğunu gösterin. Bu dik üçgen midir? Üçgenin alanını hesaplayın.`, String.raw`
$\v a+\v b+\v c=(0,0,0)$ ⇒ kapalı üçgen.<br>
$\v a\cdot\v b=4+0-4=0$ ⇒ $\v a\perp\v b$ ⇒ <b>evet, dik üçgen</b>.<br>
Alan $=\tfrac12|\v a\times\v b|=\tfrac12|(3,-17,12)|=\tfrac12\sqrt{442}=10.51$.`);

Q("PE1.7", G_PE, "Kitap Practice Exercise 1.7", 9, String.raw`$P_1(1,2,-3)$, $P_2(-4,0,5)$ ise: (a) $P_1P_2$ uzaklığı, (b) $P_1P_2$ doğrusunun vektörel denklemi, (c) $P_3(7,-1,2)$'nin bu doğruya en kısa uzaklığı.`, String.raw`
(a) $\v r_{P_1P_2}=(-5,-2,8)$ ⇒ $d=\sqrt{25+4+64}=9.644$.<br>
(b) $\v r=\v r_{P_1}+\lambda\,\v r_{P_1P_2}=(1-5\lambda)\ax+2(1-\lambda)\ay+(8\lambda-3)\az$.<br>
(c) $\v r_{P_1P_3}=(6,-3,5)$, $d=\dfrac{|\v r_{P_1P_3}\times\v r_{P_1P_2}|}{|\v r_{P_1P_2}|}$, $(6,-3,5)\times(-5,-2,8)=(-14,-73,-27)$, $|\cdot|=79.08$ ⇒ $d=\dfrac{79.08}{9.644}=8.2$.`);

/* ---- Slayt alıştırmaları (kitapta olmayanlar) ---- */
Q("S1", G_SL, "Slayt Alıştırma 1 (s.40)", 9, String.raw`$\v A=3\ax+2\ay-\az$ ve $\v B=\ax-3\ay+2\az$ verilmiştir. $\v C=2\v A-3\v B$'yi bulun. $\mathbf{a}_c$ birim vektörünün $x,y,z$ eksenleriyle yaptığı açıları bulun.`, String.raw`
$\v C=2(3,2,-1)-3(1,-3,2)=(3,13,-8)$, $|\v C|=\sqrt{242}=15.556$.<br>
$\mathbf{a}_c=(0.193,\ 0.836,\ -0.514)$.<br>
$\theta_x=\cos^{-1}\dfrac{3}{15.556}=78.88^\circ$, &nbsp;$\theta_y=\cos^{-1}\dfrac{13}{15.556}=33.31^\circ$, &nbsp;$\theta_z=\cos^{-1}\dfrac{-8}{15.556}=120.95^\circ$.`);

Q("S2", G_SL, "Slayt Alıştırma 2 (s.41)", 5, String.raw`$\v A=4\ax+6\ay-2\az$ ve $\v B=-2\ax+4\ay+8\az$ vektörlerinin ortogonal olduğunu gösterin.`, String.raw`
$\v A\cdot\v B=(4)(-2)+(6)(4)+(-2)(8)=-8+24-16=0$ ⇒ ortogonal.`);

Q("S3", G_SL, "Slayt Alıştırma 3 (s.41)", 6, String.raw`$P(x_1,y_1,z_1)$ noktasından $Q(x_2,y_2,z_2)$ noktasına yönelmiş $\v R$ mesafe vektörünü bulun.`, String.raw`
$\v r_1=x_1\ax+y_1\ay+z_1\az$, $\v r_2=x_2\ax+y_2\ay+z_2\az$. Üçgen kuralı: $\v r_1+\v R=\v r_2$ ⇒<br>
$\v R=\v r_2-\v r_1=(x_2-x_1)\ax+(y_2-y_1)\ay+(z_2-z_1)\az$.`);

Q("S6", G_SL, "Slayt Alıştırma 6 (s.43)", 10, String.raw`Paralelkenar $ABCD$'nin köşeleri sırasıyla $(1,0,0)$, $(2,-1,0)$, $(0,-1,1)$, $(-1,0,1)$'dir. $ABD$ ve $BCD$ üçgenlerinin vektör alanlarını hesaplayın. İki vektör alanı eşit midir?`, String.raw`
$\v r_{AB}=(1,-1,0)$, $\v r_{AD}=(-2,0,1)$, $\v r_{BC}=(-2,0,1)$, $\v r_{BD}=(-3,1,1)$ ($\v r_{AB}=\v r_{DC}$ ⇒ paralelkenar).<br>
$\v S_{ABD}=\tfrac12\v r_{AB}\times\v r_{AD}=\tfrac12(-1,-1,-2)$.<br>
$\v S_{BCD}=\tfrac12\v r_{BC}\times\v r_{BD}=\tfrac12(-1,-1,-2)$.<br>
<b>Eşit</b> (aynı yönde); büyüklük $\tfrac12\sqrt6\approx1.225$. Paralelkenarın alanı $\sqrt6$.`);

/* ---- Review Questions ---- */
Q("RQ1.1", G_RQ, "Review Question 1.1", 3, String.raw`Aşağıdakilerden hangisi vektör <b>değildir</b>? (a) kuvvet, (b) momentum, (c) ivme, (d) iş, (e) ağırlık.`, String.raw`<b>(d) iş</b> — iş $W=\v F\cdot\v d$ skalerdir.`);
Q("RQ1.2", G_RQ, "Review Question 1.2", 4, String.raw`Hangisi skaler alan <b>değildir</b>? (a) Bir sivrisineğin uzaydaki yer değiştirmesi, (b) oturma odasındaki ışık şiddeti, (c) sınıfındaki sıcaklık dağılımı, (d) bir bölgedeki atmosfer basıncı, (e) bir şehrin nemi.`, String.raw`<b>(a)</b> — yer değiştirme vektörel bir büyüklüktür.`);
Q("RQ1.3", G_RQ, "Review Question 1.3", 4, String.raw`Şekil 1.13'teki (a)–(f) dikdörtgensel eksen takımlarından hangileri sağ-el kuralına uymaz?`, String.raw`<b>(b) ve (e)</b>. Yöntem: $x$ ekseninden $y$ eksenine sağ elin parmaklarını kıvırırken başparmak $z$ yönünü göstermeli ($\ax\times\ay=\az$); göstermiyorsa sol-el sistemidir.`);
Q("RQ1.4", G_RQ, "Review Question 1.4", 5, String.raw`Hangisi doğrudur? (a) $\v A\times\v A=|\v A|^2$, (b) $\v A\times\v B+\v B\times\v A=0$, (c) $\v A\cdot\v B\cdot\v C=\v B\cdot\v C\cdot\v A$, (d) $\ax\cdot\ay=\az$, (e) $\mathbf{a}_k=\ax-\ay$ (birim vektör).`, String.raw`<b>(b)</b> — çapraz çarpım antikomütatiftir. (a) $\v A\times\v A=0$; (d) $\ax\cdot\ay=0$ (skaler); (e) büyüklüğü $\sqrt2$; (c) anlamsız.`);
Q("RQ1.5", G_RQ, "Review Question 1.5", 5, String.raw`Hangi özdeşlik geçerli <b>değildir</b>? (a) $a(\v b+\v c)=ab+bc$, (b) $\v a\times(\v b+\v c)=\v a\times\v b+\v a\times\v c$, (c) $\v a\cdot\v b=\v b\cdot\v a$, (d) $\v c\cdot(\v a\times\v b)=-\v b\cdot(\v a\times\v c)$, (e) $\mathbf{a}_A\cdot\mathbf{a}_B=\cos\theta_{AB}$.`, String.raw`<b>(a)</b> — doğrusu $a(b+c)=ab+ac$. (d): $\v c\cdot(\v a\times\v b)=\v b\cdot(\v c\times\v a)=-\v b\cdot(\v a\times\v c)$ ✔.`);
Q("RQ1.6", G_RQ, "Review Question 1.6", 5, String.raw`Hangi ifadeler anlamsızdır? (a) $\v A\cdot\v B+2\v A=0$, (b) $\v A\cdot\v B+5=2\v A$, (c) $\v A(\v A+\v B)+2=0$, (d) $\v A\cdot\v A+\v B\cdot\v B=0$.`, String.raw`<b>Anlamsız olanlar: (a), (b), (c).</b> Kural: toplama/eşitlikte iki taraf aynı türden olmalı (skaler↔skaler, vektör↔vektör); ayrıca vektörler arasında yalnızca $\cdot$ ve $\times$ tanımlıdır.<br><br>
<b>(a) Anlamsız.</b> $\v A\cdot\v B$ bir <b>skalerdir</b> (nokta çarpım sonucu sayı), $2\v A$ ise bir <b>vektördür</b>. Skaler + vektör toplanamaz. Ayrıca sağ taraf $0$ skaler olduğundan vektörle eşitlenemez.<br><br>
<b>(b) Anlamsız.</b> Sol taraf $\v A\cdot\v B+5$: skaler + skaler = <b>skaler</b>. Sağ taraf $2\v A$: <b>vektör</b>. Skaler = vektör olamaz; iki taraf farklı türde.<br><br>
<b>(c) Anlamsız.</b> $\v A(\v A+\v B)$ yazımında araya nokta ya da çarpı konmamış; iki vektörün çıplak yan yana çarpımı <b>tanımsızdır</b> (yalnızca $\v A\cdot(\cdot)$ veya $\v A\times(\cdot)$ vardır). Üstelik sonuç vektör gibi kalırsa $+2$ (skaler) ile toplanamaz.<br><br>
<b>(d) Anlamlı.</b> $\v A\cdot\v A=|\v A|^2$ ve $\v B\cdot\v B=|\v B|^2$ ikisi de skalerdir; skaler + skaler = skaler, sağ taraf $0$ da skaler. (Yalnızca $\v A=\v B=\v 0$ iken sağlanır ama ifade tür bakımından geçerlidir.)`);
Q("RQ1.7", G_RQ, "Review Question 1.7", 5, String.raw`$\v F=2\ax-6\ay+10\az$ ve $\v G=\ax+G_y\ay+5\az$. $\v F$ ve $\v G$ aynı birim vektöre sahipse $G_y$ kaç? (a) 6, (b) −3, (c) 0, (d) ±6.`, String.raw`<b>(b) −3.</b> Paralel ve aynı yönlü ⇒ $\v F=2\v G$ ⇒ $-6=2G_y$ ⇒ $G_y=-3$ (z: $10=2\cdot5$ ✔).`);
Q("RQ1.8", G_RQ, "Review Question 1.8", 5, String.raw`$\v A=\ax+\alpha\ay+\az$ ve $\v B=\alpha\ax+\ay+\az$ birbirine dik ise $\alpha$ kaçtır? (a) −2, (b) −1/2, (c) 0, (d) 1, (e) 2.`, String.raw`<b>(b) −1/2.</b> $\v A\cdot\v B=\alpha+\alpha+1=0$ ⇒ $\alpha=-\tfrac12$.`);
Q("RQ1.9", G_RQ, "Review Question 1.9", 5, String.raw`$6\ax+2\ay-3\az$ vektörünün $3\ax-4\ay$ boyunca bileşeni nedir? (a) $-12\ax-9\ay-3\az$, (b) $30\ax-40\ay$, (c) 10/7, (d) 2, (e) 10.`, String.raw`<b>(d) 2.</b> Skaler bileşen $=\v A\cdot\mathbf{a}_B=\dfrac{(6)(3)+(2)(-4)}{5}=\dfrac{10}{5}=2$.`);
Q("RQ1.10", G_RQ, "Review Question 1.10", 4, String.raw`$\v A=-6\ax+3\ay+2\az$ için $\v A$'nın $\ay$ üzerindeki izdüşümü nedir? (a) −12, (b) −4, (c) 3, (d) 7, (e) 12.`, String.raw`<b>(c) 3.</b> $\v A\cdot\ay=A_y=3$.`);

/* ---- Problems ---- */
Q("P1.1", G_PR, "Problem 1.1", 5, String.raw`$O$ orijin ve $P=(4,-5,1)$ olmak üzere $OP$ yönündeki birim vektörü bulun.`, String.raw`
$|\overrightarrow{OP}|=\sqrt{16+25+1}=\sqrt{42}=6.481$ ⇒ $\mathbf{a}=(0.6172,\ -0.7715,\ 0.1543)$.<br>
<i>Not: kitabın ek-E cevabı (0.8704, −0.3482, −0.3482) bu yazımdaki $P$ ile uyuşmuyor; hesap yukarıdaki gibi.</i>`);
Q("P1.2", G_PR, "Problem 1.2", 6, String.raw`$A(4,-6,2)$, $B(-2,0,3)$, $C(10,1,-7)$ bir üçgen oluşturur. $\v r_{AB}+\v r_{BC}+\v r_{CA}=0$ olduğunu gösterin.`, String.raw`
$\v r_{AB}=(-6,6,1)$, $\v r_{BC}=(12,1,-10)$, $\v r_{CA}=(-6,-7,9)$. Toplam $=(0,0,0)$ ✔ (kapalı yol).`);
Q("P1.3", G_PR, "Problem 1.3", 9, String.raw`$\v A=4\ax-2\ay+6\az$, $\v B=12\ax+18\ay-8\az$ ise: (a) $\v A-3\v B$, (b) $(2\v A+5\v B)/|\v B|$, (c) $\ax\times\v A$, (d) $(\v B\times\ax)\cdot\ay$.`, String.raw`
(a) $(4-36,\,-2-54,\,6+24)=(-32,\,-56,\,30)$.<br>
(b) $2\v A+5\v B=(68,86,-28)$, $|\v B|=\sqrt{144+324+64}=23.07$ ⇒ $(2.948,\ 3.729,\ -1.214)$.<br>
(c) $\ax\times(-2\ay+6\az)=-2\az-6\ay=(0,-6,-2)$.<br>
(d) $\v B\times\ax=(0,\,B_z,\,-B_y)=(0,-8,-18)$ ⇒ $\cdot\ay=-8$.<br>
<i>Not: kitabın ek-E cevabı bu verilerle uyuşmuyor.</i>`);
Q("P1.4", G_PR, "Problem 1.4", 6, String.raw`$\v A=10\ax-6\ay+8\az$ ve $\v B=\ax+2\az$. Bulun: (a) $\v A\cdot\v B$, (b) $\v A\times\v B$, (c) $2\v A-3\v B$.`, String.raw`
(a) $10+0+16=26$.<br>
(b) $(-6\cdot2-8\cdot0,\ 8\cdot1-10\cdot2,\ 0-(-6)(1))=(-12,-12,6)$.<br>
(c) $(20-3,\ -12,\ 16-6)=(17,-12,10)$.`);
Q("P1.5", G_PR, "Problem 1.5", 8, String.raw`$\v A=-2\ax+5\ay+\az$, $\v B=\ax+3\az$, $\v C=4\ax-6\ay+10\az$. (a) $\v A-\v B+\v C$, (b) $\v A\cdot(\v B\times\v C)$, (c) $\v A$ ile $\v B$ arasındaki açı.`, String.raw`
(a) $(-2-1+4,\ 5-0-6,\ 1-3+10)=(1,-1,8)$.<br>
(b) $\v B\times\v C=(0\cdot10-3\cdot(-6),\ 3\cdot4-1\cdot10,\ 1\cdot(-6)-0)=(18,2,-6)$ ⇒ $\v A\cdot(\cdot)=-36+10-6=-32$.<br>
(c) $\v A\cdot\v B=-2+3=1$, $|\v A|=\sqrt{30}$, $|\v B|=\sqrt{10}$ ⇒ $\cos\theta=0.0577$ ⇒ $\theta=86.69^\circ$.`);
Q("P1.6", G_PR, "Problem 1.6", 9, String.raw`$\v A=\ax-\az$, $\v B=\ax+\ay+\az$, $\v C=\ay+2\az$. Bulun: (a) $\v A\cdot(\v B\times\v C)$, (b) $(\v A\times\v B)\cdot\v C$, (c) $\v A\times(\v B\times\v C)$, (d) $(\v A\times\v B)\times\v C$.`, String.raw`
$\v B\times\v C=(1\cdot2-1\cdot1,\ 1\cdot0-1\cdot2,\ 1\cdot1-0)=(1,-2,1)$; &nbsp;$\v A\times\v B=(0\cdot1-(-1)\cdot1,\ (-1)\cdot1-1\cdot1,\ 1\cdot1-0)=(1,-2,1)$.<br>
(a) $\v A\cdot(1,-2,1)=1-1=0$.<br>
(b) $(1,-2,1)\cdot(0,1,2)=-2+2=0$ (a ile aynı: döngüsel kural).<br>
(c) $\v A\times(1,-2,1)=(0\cdot1-(-1)(-2),\ (-1)(1)-1\cdot1,\ 1\cdot(-2)-0)=(-2,-2,-2)$.<br>
(d) $(1,-2,1)\times(0,1,2)=(-2\cdot2-1\cdot1,\ 1\cdot0-1\cdot2,\ 1\cdot1-0)=(-5,-2,1)$.`);
Q("P1.7", G_PR, "Problem 1.7", 6, String.raw`$T$ ve $S$ noktalarının pozisyon vektörleri $4\ax+6\ay-\az$ ve $10\ax+12\ay+8\az$'dir. (a) Koordinatlar, (b) $T$'den $S$'ye mesafe vektörü, (c) $T$–$S$ uzaklığı.`, String.raw`
(a) $T(4,6,-1)$, $S(10,12,8)$.<br>
(b) $\v r_{TS}=6\ax+6\ay+9\az$.<br>
(c) $d=\sqrt{36+36+81}=\sqrt{153}=12.37$.`);
Q("P1.8", G_PR, "Problem 1.8", 8, String.raw`$\v A=4\ax+2\ay-\az$ ve $\v B=\alpha\ax+\beta\ay+3\az$. (a) $\v A\parallel\v B$ ise $\alpha,\beta$; (b) $\v A\perp\v B$ ise $\alpha,\beta$ ilişkisini bulun.`, String.raw`
(a) $\v B=k\v A$, $z$: $3=-k$ ⇒ $k=-3$ ⇒ $\alpha=-12$, $\beta=-6$.<br>
(b) $\v A\cdot\v B=4\alpha+2\beta-3=0$ ⇒ tek denklem, sonsuz çözüm: $\beta=\dfrac{3-4\alpha}{2}$ (ör. $\alpha=1,\ \beta=-\tfrac12$).`);
Q("P1.9", G_PR, "Problem 1.9", 7, String.raw`$\v A=10\ax+5\ay-2\az$. (a) $\v A\times\ay$, (b) $\v A\cdot\az$, (c) $\v A$ ile $\az$ arasındaki açı.`, String.raw`
(a) $(5\cdot0-(-2)\cdot1,\ (-2)\cdot0-10\cdot0,\ 10\cdot1-0)=(2,0,10)$.<br>
(b) $-2$.<br>
(c) $\cos\theta=\dfrac{-2}{\sqrt{129}}=-0.1761$ ⇒ $\theta=100.14^\circ$.`);
Q("P1.10", G_PR, "Problem 1.10", 8, String.raw`(a) $(\v A\cdot\v B)^2+|\v A\times\v B|^2=(AB)^2$ olduğunu gösterin. (b) $\ax=\dfrac{\ay\times\az}{\ax\cdot\ay\times\az}$, $\ay=\dfrac{\az\times\ax}{\ax\cdot\ay\times\az}$, $\az=\dfrac{\ax\times\ay}{\ax\cdot\ay\times\az}$ olduğunu gösterin.`, String.raw`
(a) $(AB\cos\theta)^2+(AB\sin\theta)^2=A^2B^2(\cos^2\theta+\sin^2\theta)=(AB)^2$.<br>
(b) Sağ-el sisteminde $\ay\times\az=\ax$ ve $\ax\cdot(\ay\times\az)=\ax\cdot\ax=1$. Paydası 1 olduğundan $\dfrac{\ay\times\az}{1}=\ax$. Diğer ikisi döngüsel permütasyonla: $\az\times\ax=\ay$, $\ax\times\ay=\az$ ve $\ay\cdot(\az\times\ax)=\az\cdot(\ax\times\ay)=1$.`);
Q("P1.11", G_PR, "Problem 1.11", 12, String.raw`$\v P=2\ax-\ay-2\az$, $\v Q=4\ax+3\ay+2\az$, $\v R=-\ax+\ay+2\az$. Bulun: (a) $|\v P+\v Q-\v R|$, (b) $\v P\cdot\v Q\times\v R$, (c) $\v Q\times\v P\cdot\v R$, (d) $(\v P\times\v Q)\cdot(\v Q\times\v R)$, (e) $(\v P\times\v Q)\times(\v Q\times\v R)$, (f) $\cos\theta_{PR}$, (g) $\sin\theta_{PQ}$.`, String.raw`
$\v P\times\v Q=(4,-12,10)$, $\v Q\times\v R=(4,-10,7)$.<br>
(a) $\v P+\v Q-\v R=(2+4+1,\ -1+3-1,\ -2+2-2)=(7,1,-2)$ ⇒ $\sqrt{49+1+4}=\sqrt{54}=7.348$.<br>
(b) $\v P\cdot(\v Q\times\v R)=8+10-14=4$.<br>
(c) $(\v Q\times\v P)\cdot\v R=-(4,-12,10)\cdot(-1,1,2)=-(−4−12+20)=-4$.<br>
(d) $16+120+70=206$.<br>
(e) $(4,-12,10)\times(4,-10,7)=(-84+100,\ 40-28,\ -40+48)=(16,12,8)$.<br>
(f) $\cos\theta_{PR}=\dfrac{-2-1-4}{3\sqrt6}=-0.9526$ ($\theta=162.3^\circ$).<br>
(g) $\sin\theta_{PQ}=\dfrac{\sqrt{260}}{3\sqrt{29}}=0.9981$ ($\theta=86.45^\circ$).`);
Q("P1.12", G_PR, "Problem 1.12", 8, String.raw`$\v A=4\ax-6\ay+\az$ ve $\v B=2\ax+5\az$. (a) $\v A\cdot\v B+2|\v B|^2$, (b) $\v A$ ve $\v B$'ye dik birim vektör.`, String.raw`
(a) $\v A\cdot\v B=8+5=13$, $|\v B|^2=29$ ⇒ $13+58=71$.<br>
(b) $\v A\times\v B=(-30,-18,12)$, $|\cdot|=\sqrt{1368}=36.99$ ⇒ $\pm(-0.8111,\ -0.4867,\ 0.3244)$.`);
Q("P1.13", G_PR, "Problem 1.13", 7, String.raw`$\v P=2\ax-6\ay+5\az$ ve $\v Q=3\ay+\az$ için nokta çarpımı, çapraz çarpımı ve aralarındaki açıyı bulun.`, String.raw`
$\v P\cdot\v Q=-18+5=-13$.<br>
$\v P\times\v Q=(-21,-2,6)$.<br>
$\cos\theta=\dfrac{-13}{\sqrt{65}\sqrt{10}}=-0.5099$ ⇒ $\theta=120.66^\circ$.`);
Q("P1.14", G_PR, "Problem 1.14", 5, String.raw`$\v P=2\ax+4\ay-6\az$ ve $\v Q=5\ax+2\ay-3\az$ vektörlerinin ortogonal olduğunu ispatlayın.`, String.raw`
Yazıldığı haliyle $\v P\cdot\v Q=10+8+18=36\neq0$ — yani <b>ortogonal değil</b>. Kitabın basımında $\v Q$'nun $z$ bileşeni $+3$ olmalı gibi görünüyor ($\v Q=5\ax+2\ay+3\az$ ⇒ $10+8-18=0$ ✔). İspat yöntemi: nokta çarpım sıfır çıkmalı.`);
Q("P1.15", G_PR, "Problem 1.15", 7, String.raw`Sadeleştirin: (a) $\v A\times(\v A\times\v B)$, (b) $\v A\times[\v A\times(\v A\times\v B)]$.`, String.raw`
(a) bac–cab: $\v A\times(\v A\times\v B)=\v A(\v A\cdot\v B)-\v B(\v A\cdot\v A)=(\v B\cdot\v A)\v A-A^2\v B$.<br>
(b) $\v A\times[\v A(\v A\cdot\v B)-A^2\v B]=0-A^2(\v A\times\v B)=-A^2(\v A\times\v B)$.`);
Q("P1.16", G_PR, "Problem 1.16", 8, String.raw`Bir dik üçgenin köşeleri $P_1(5,-3,1)$, $P_2(1,-2,4)$, $P_3(3,3,5)$'tir. (a) Hangi köşe diktir? (b) Alanı bulun.`, String.raw`
Kenarlar $P_2$'den: $\v r_{21}=(4,-1,-3)$, $\v r_{23}=(2,5,1)$ ⇒ $\v r_{21}\cdot\v r_{23}=8-5-3=0$ ⇒ <b>dik açı $P_2$'de</b> (diğer köşelerde nokta çarpım 26 ve 30, sıfır değil).<br>
Alan $=\tfrac12|\v r_{21}||\v r_{23}|=\tfrac12\sqrt{26}\sqrt{30}=13.96$.`);
Q("P1.17", G_PR, "Problem 1.17", 12, String.raw`$P(-1,4,8)$, $Q(2,-1,3)$, $R(-1,2,3)$. (a) $P$–$Q$ uzaklığı, (b) $P$'den $R$'ye mesafe vektörü, (c) $QP$ ile $QR$ arasındaki açı, (d) $PQR$ üçgeninin alanı, (e) çevresi.`, String.raw`
(a) $\v r_{PQ}=(3,-5,-5)$ ⇒ $d=\sqrt{59}=7.681$.<br>
(b) $\v r_{PR}=(0,-2,-5)$.<br>
(c) $\v r_{QP}=(-3,5,5)$, $\v r_{QR}=(-3,3,0)$: $\cos\theta=\dfrac{24}{7.681\cdot4.243}=0.7364$ ⇒ $42.57^\circ$.<br>
(d) $\v r_{QP}\times\v r_{QR}=(-15,-15,6)$, $|\cdot|=\sqrt{486}$ ⇒ alan $=\tfrac12\sqrt{486}=11.02$.<br>
(e) $7.681+|\v r_{QR}|(4.243)+|\v r_{PR}|(5.385)=17.31$.`);
Q("P1.18", G_PR, "Problem 1.18", 7, String.raw`$P(2,4,-1)$ ve $Q(12,16,9)$ bir doğru oluşturur. Sonar sinyali 300 m/s hızla orijinden $PQ$'nun orta noktasına kaç saniyede ulaşır? (Koordinatlar metre.)`, String.raw`
Orta nokta $M=\dfrac{P+Q}{2}=(7,10,4)$. Uzaklık $|OM|=\sqrt{49+100+16}=\sqrt{165}=12.845$ m.<br>
$t=\dfrac{12.845}{300}=0.0428$ s (≈ 42.8 ms).`);
Q("P1.19", G_PR, "Problem 1.19", 6, String.raw`$\v D=4\ax+\ay+5\az$ ve $\v E=-\ax+2\ay+3\az$ vektörlerinin oluşturduğu paralelkenarın alanını bulun.`, String.raw`
$\v D\times\v E=(1\cdot3-5\cdot2,\ 5\cdot(-1)-4\cdot3,\ 4\cdot2-1\cdot(-1))=(-7,-17,9)$.<br>
Alan $=|\v D\times\v E|=\sqrt{49+289+81}=\sqrt{419}=20.47$.<br>
<i>Not: kitabın ek-E cevabı (8.646) bu verilerle uyuşmuyor.</i>`);
Q("P1.20", G_PR, "Problem 1.20 (*)", 12, String.raw`(a) $\v P=\cos\theta_1\ax+\sin\theta_1\ay$ ve $\v Q=\cos\theta_2\ax+\sin\theta_2\ay$'nin $xy$-düzleminde, $x$ ekseniyle $\theta_1,\theta_2$ açıları yapan birim vektörler olduğunu gösterin. (b) Nokta çarpımla $\cos(\theta_2-\theta_1)$ formülünü çıkarın; benzer şekilde $\cos(\theta_2+\theta_1)$'i çıkarın. (c) $\theta$, $\v P$ ve $\v Q$ arasındaki açı ise $\tfrac12|\v P-\v Q|$'yu $\theta$ cinsinden bulun.`, String.raw`
(a) $|\v P|^2=\cos^2\theta_1+\sin^2\theta_1=1$, aynısı $\v Q$ için. $x$ ekseniyle açı: $\cos\angle=\v P\cdot\ax=\cos\theta_1$.<br>
(b) $\v P\cdot\v Q=\cos(\theta_2-\theta_1)$ (aradaki açı) $=\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2$. $\v P'=\cos\theta_1\ax-\sin\theta_1\ay$ ($-\theta_1$ açısı) alınırsa $\v P'\cdot\v Q=\cos(\theta_2+\theta_1)=\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2$.<br>
(c) $|\v P-\v Q|^2=1+1-2\cos\theta=4\sin^2\dfrac\theta2$ ⇒ $\tfrac12|\v P-\v Q|=\sin\dfrac\theta2$.`);
Q("P1.21", G_PR, "Problem 1.21", 9, String.raw`Rijit bir cisim, $\ax-2\ay+2\az$'ye paralel ve $(2,-3,1)$ noktasından geçen bir eksen etrafında 3 rad/s ile dönüyor. $\v u=\boldsymbol\omega\times\v r$ olduğuna göre cismin $(1,3,4)$ noktasındaki hızını bulun.`, String.raw`
$\boldsymbol\omega=3\,\dfrac{(1,-2,2)}{3}=(1,-2,2)$ rad/s. $\v r=(1,3,4)-(2,-3,1)=(-1,6,3)$.<br>
$\v u=\boldsymbol\omega\times\v r=((-2)(3)-(2)(6),\ (2)(-1)-(1)(3),\ (1)(6)-(-2)(-1))=(-18,-5,4)$ m/s.`);
Q("P1.22", G_PR, "Problem 1.22", 7, String.raw`Bir kenarı 1 m olan küpün bir köşesi orijindedir. Küpün iki cisim köşegeni arasındaki açıyı bulun.`, String.raw`
Köşegenler: $\v d_1=(1,1,1)$, $\v d_2=(1,1,-1)$ (başka bir köşeden). $\cos\theta=\dfrac{1+1-1}{3}=\dfrac13$ ⇒ $\theta=70.53^\circ$ (bütünleyeni $109.47^\circ$).`);
Q("P1.23", G_PR, "Problem 1.23", 9, String.raw`$\v T=2\ax-6\ay+3\az$ ve $\v S=\ax+2\ay+\az$. (a) $\v T$'nin $\v S$ üzerindeki skaler izdüşümü, (b) $\v S$'nin $\v T$ üzerindeki vektör izdüşümü, (c) aralarındaki küçük açı.`, String.raw`
$\v T\cdot\v S=2-12+3=-7$; $|\v T|=7$, $|\v S|=\sqrt6$.<br>
(a) $\dfrac{\v T\cdot\v S}{|\v S|}=\dfrac{-7}{\sqrt6}=-2.858$.<br>
(b) $\dfrac{\v S\cdot\v T}{|\v T|^2}\v T=-\dfrac17(2,-6,3)=(-0.2857,\ 0.8571,\ -0.4286)$.<br>
(c) $\cos\theta=\dfrac{-7}{7\sqrt6}=-0.408$ ⇒ $114.09^\circ$; küçük (dar) açı $=180^\circ-114.09^\circ=65.91^\circ$.`);
Q("P1.24", G_PR, "Problem 1.24", 7, String.raw`$\v A$ ve $\v B$ için, $\v A$'nın $\v B$'ye dik vektör bileşeninin $\v C=\v A-\dfrac{\v A\cdot\v B}{\v B\cdot\v B}\v B$ olduğunu gösterin.`, String.raw`
$\v B$ boyunca vektör bileşen $\v A_B=(\v A\cdot\mathbf{a}_B)\mathbf{a}_B=\dfrac{(\v A\cdot\v B)}{\v B\cdot\v B}\v B$. Dik bileşen $\v C=\v A-\v A_B$.<br>
Kontrol: $\v C\cdot\v B=\v A\cdot\v B-\dfrac{\v A\cdot\v B}{\v B\cdot\v B}(\v B\cdot\v B)=0$ ✔ ($\v C\perp\v B$).`);
Q("P1.25", G_PR, "Problem 1.25", 7, String.raw`$\v A=20\ax+15\ay-10\az$ ve $\v B=\ax+\ay$. Bulun: (a) $\v A\cdot\v B$, (b) $\v A\times\v B$, (c) $\v A$'nın $\v B$ boyunca bileşeni.`, String.raw`
(a) $20+15=35$.<br>
(b) $(15\cdot0-(-10)\cdot1,\ (-10)\cdot1-20\cdot0,\ 20\cdot1-15\cdot1)=(10,-10,5)$.<br>
(c) vektör bileşen $=\dfrac{35}{2}(1,1,0)=(17.5,\ 17.5,\ 0)$; skaler bileşen $=\dfrac{35}{\sqrt2}=24.75$.<br>
<i>Not: kitabın ek-E cevabı bu verilerle uyuşmuyor.</i>`);
Q("P1.26", G_PR, "Problem 1.26", 7, String.raw`$\v A=2\ax-4\ay+6\az$ için eksenlerle yaptığı yön açılarını ($\alpha,\beta,\gamma$) bulun.`, String.raw`
$|\v A|=\sqrt{4+16+36}=\sqrt{56}=7.483$.<br>
$\alpha=\cos^{-1}\dfrac{2}{7.483}=74.5^\circ$, &nbsp;$\beta=\cos^{-1}\dfrac{-4}{7.483}=122.3^\circ$, &nbsp;$\gamma=\cos^{-1}\dfrac{6}{7.483}=36.7^\circ$.`);
Q("P1.27", G_PR, "Problem 1.27", 8, String.raw`$\v H=2xy\ax-(x+z)\ay+z^2\az$ ise: (a) $P(1,3,-2)$'de $\v H$'ye paralel birim vektör, (b) $|\v H|=10$ olan yüzeyin denklemi.`, String.raw`
(a) $\v H(P)=(6,\ 1,\ 4)$, $|\cdot|=\sqrt{53}$ ⇒ $(0.8242,\ 0.1374,\ 0.5494)$.<br>
(b) $|\v H|^2=4x^2y^2+(x+z)^2+z^4=100$.`);
Q("P1.28", G_PR, "Problem 1.28", 7, String.raw`$\v P=2\ax-4\ay+\az$ ve $\v Q=\ax+2\ay$. $\v P$ ve $\v Q$'ya dik, büyüklüğü 4 olan $\v R$'yi bulun.`, String.raw`
$\v P\times\v Q=(-2,1,8)$, $|\cdot|=\sqrt{69}=8.307$.<br>
$\v R=\pm4\dfrac{(-2,1,8)}{8.307}=\pm(-0.963,\ 0.481,\ 3.852)$.`);
Q("P1.29", G_PR, "Problem 1.29", 9, String.raw`$\v G=x^2\ax-y\ay+2z\az$, $\v H=yz\ax+3\ay-xz\az$. $(1,-2,3)$ noktasında: (a) $|\v G|$ ve $|\v H|$, (b) $\v G\cdot\v H$, (c) aralarındaki açı.`, String.raw`
$\v G=(1,2,6)$, $\v H=(-6,3,-3)$.<br>
(a) $|\v G|=\sqrt{41}=6.403$, $|\v H|=\sqrt{54}=7.348$.<br>
(b) $-6+6-18=-18$.<br>
(c) $\cos\theta=\dfrac{-18}{6.403\cdot7.348}=-0.3826$ ⇒ $\theta=112.5^\circ$.`);
Q("P1.30", G_PR, "Problem 1.30", 8, String.raw`$\v H=10yz^2\ax-8xyz\ay+12y^2\az$. (a) $P(-1,2,4)$'te $\v H$'yi bulun. (b) $P$'de $\v H$'nin $\ax-\ay$ boyunca bileşenini bulun.`, String.raw`
(a) $10(2)(16)=320$; $-8(-1)(2)(4)=64$; $12(4)=48$ ⇒ $\v H=(320,\ 64,\ 48)$.<br>
(b) $\mathbf{a}=\dfrac{(1,-1,0)}{\sqrt2}$: skaler bileşen $=\dfrac{320-64}{\sqrt2}=181.02$; vektör bileşen $=128\ax-128\ay$.`);
Q("P1.31", G_PR, "Problem 1.31", 10, String.raw`$\v E=2x\ax+\ay+yz\az$ ve $\v F=xy\ax-y^2\ay+xyz\az$. Bulun: (a) $(1,2,3)$'te $|\v E|$, (b) $(1,2,3)$'te $\v E$'nin $\v F$ boyunca bileşeni, (c) $(0,1,-3)$'te $\v E$ ve $\v F$'ye dik birim vektör.`, String.raw`
(a) $\v E=(2,1,6)$ ⇒ $|\v E|=\sqrt{41}=6.403$.<br>
(b) $\v F=(2,-4,6)$; $\v E\cdot\v F=4-4+36=36$, $|\v F|^2=56$ ⇒ $\v E_F=\dfrac{36}{56}(2,-4,6)=(1.286,\ -2.571,\ 3.857)$.<br>
(c) $(0,1,-3)$'te $\v E=(0,1,-3)$, $\v F=(0,-1,0)$; $\v E\times\v F=(-3,0,0)$ ⇒ birim vektör $\pm\ax$.`);
Q("P1.32", G_PR, "Problem 1.32", 8, String.raw`$\v D=yz\ax+xz\ay+xy\az$ ve $\v E=5xy\ax+6(x^2+3)\ay+8z^2\az$. (a) $P(-1,2,4)$'te $\v C=\v D+\v E$'yi bulun. (b) $\v C$'nin $P$'de $x$ ekseniyle yaptığı açıyı bulun.`, String.raw`
(a) $\v D=(8,-4,-2)$, $\v E=(-10,24,128)$ ⇒ $\v C=(-2,\ 20,\ 126)$.<br>
(b) $|\v C|=127.59$, $\cos\alpha=\dfrac{-2}{127.59}=-0.01568$ ⇒ $\alpha=90.9^\circ$.`);
