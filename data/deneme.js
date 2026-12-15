/* DENEME SINAVLARI — her konudan 10 soru: vizede çıkmış (R…) + ★ vize tarzı (Y…) + kitaptan seçilmiş sorular.
   ids: EMAT.exam ve bölüm sorularındaki id'ler. Sıra: önce çıkmışlar ve ★'lar, sonda kitap soruları. */
window.EMAT = window.EMAT || {};
EMAT.deneme = [
  { key:"vektor", grp:"Temel konular", title:"Vektör cebiri",
    ids:["R20-T1","R-T2","R-T3","R24-T4","YA1","YA2","YA3","YA4","PE1.5","P1.11"] },
  { key:"koordinat", grp:"Temel konular", title:"Koordinat sistemleri ve diferansiyel elemanlar",
    ids:["R24-T1","R20-T4","R20-T5","R20-C1a","YB1","YB2","YB3","YB4","RQ2.2","P2.1"] },
  { key:"hat", grp:"İntegral türleri", title:"Hat integrali (iş, çizgi integrali)",
    ids:["R24-T1","YH1","YH2","YH3","YH4","P3.7","P3.8"] },
  { key:"yuzey", grp:"İntegral türleri", title:"Yüzey integrali (alan ve akı)",
    ids:["R20-T4","YB2","P3.13","P3.32","P3.34","YS1","YS2"] },
  { key:"hacim", grp:"İntegral türleri", title:"Hacim integrali (hacim hesabı)",
    ids:["YV1","YV2","P3.3","P3.16","Ex3.1","PE3.1","P3.6","YV5","YV6"] },
  { key:"va-gradyan", grp:"Vektör Analizi serisi", title:"Vektör Analizi · Gradyan",
    ids:["R24-T5","YC1","PE3.3","YC4","P3.17","P3.18","YC5","P3.20","P3.21","P3.23","PE3.4","Ex3.8"] },
  { key:"va-diverjans", grp:"Vektör Analizi serisi", title:"Vektör Analizi · Diverjans",
    ids:["R-C1","YC2","Ex3.6","YJ1","P3.27","P3.28","YJ3","YJ4","YJ5"] },
  { key:"va-rotasyonel", grp:"Vektör Analizi serisi", title:"Vektör Analizi · Rotasyonel",
    ids:["R24-C1d","YC3","YR3","YR1","YR2","SL3.12","P3.40","P3.41","YR4","YR5","YR6"] },
  { key:"va-gauss", grp:"Vektör Analizi serisi", title:"Vektör Analizi · Diverjans (Gauss) teoremi",
    ids:["R24-C2","YD1","Ex3.7","P3.35","P3.37","P3.38","YG1"] },
  { key:"va-stokes", grp:"Vektör Analizi serisi", title:"Vektör Analizi · Stokes teoremi",
    ids:["R20-C2","YD2","SL3.13","P3.44","P3.45","P3.46","YK1"] },
  { key:"es-hat", grp:"Elektrostatik", title:"Elektrostatik · Hat yükü",
    ids:["YE5","YE6","R24-C3","YE1","S4-5","S4-17","S4-18"] },
  { key:"es-yuzey", grp:"Elektrostatik", title:"Elektrostatik · Yüzey yükü",
    ids:["YE7","YE8","R24-C4","R20-C3","YDK1","YDK2","S4-1"] },
  { key:"es-hacim", grp:"Elektrostatik", title:"Elektrostatik · Hacim yükü ve Gauss",
    ids:["YE10","YE9","R20-C4","YE3","Ex4.9","P4.34","P4.44"] },
  { key:"es-potansiyel", grp:"Elektrostatik", title:"Elektrostatik · Potansiyel",
    ids:["YE11","YE12","R20-C5","YE4","Ex4.10","PE4.12","P4.40"] }
];
