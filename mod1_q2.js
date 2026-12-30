window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod1"] = (window.SF_EXTRA_QUESTIONS["mod1"] || []).concat([
  {
    "id": "m1_q026",
    "subtopic": "T2 · Normalització i intercanviabilitat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb la normalització i la intercanviabilitat en fabricació mecànica, quina afirmació és FALSA?",
    "options": [
      "La intercanviabilitat permet muntar qualsevol peça fabricada dins de toleràncies amb la seva parella sense necessitat de retocs manuals ni ajustos individuals.",
      "La normalització redueix la varietat innecessària d'eines, calibres i elements comercials, abaixant els costos de producció i manteniment.",
      "Per aconseguir la intercanviabilitat total en producció en sèrie, totes les peces han de fabricar-se exactament a la dimensió nominal amb error nul.",
      "Les toleràncies dimensionals defineixen l'interval admès de variació d'una cota dins del qual la peça continua complint la seva funció."
    ],
    "correctIndex": 2,
    "explanation": "Fabricar una dimensió exacta sense cap error és físicament impossible i econòmicament inviable. La intercanviabilitat es basa precisament a definir toleràncies dins de les quals qualsevol peça funciona correctament."
  },
  {
    "id": "m1_q027",
    "subtopic": "T2 · Els 3 principis del sistema ISO 286",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a l'estructura i els principis fonamentals del sistema de toleràncies i ajustos ISO 286, quina afirmació és FALSA?",
    "options": [
      "Els diàmetres nominals s'agrupen en escalons o grups de diàmetres per evitar disposar d'una taula infinita de valors.",
      "Dins de cada grup de diàmetres, la tolerància es calcula a partir de la mitjana aritmètica dels dos extrems de l'interval.",
      "La magnitud (amplada) de la zona de tolerància s'expressa mitjançant la qualitat IT, mentre que la seva ubicació respecte a la línia de referència s'indica amb una lletra.",
      "Les lletres majúscules (A–ZC) designen exclusivament posicions de tolerància de forats, i les minúscules (a–zc) designen posicions d'eixos."
    ],
    "correctIndex": 1,
    "explanation": "En el sistema ISO 286, el diàmetre representatiu D de cada escaló per calcular la unitat de tolerància i és la mitjana GEOMÈTRICA dels extrems del grup (D = √(D1·D2)), no pas la mitjana aritmètica."
  },
  {
    "id": "m1_q028",
    "subtopic": "T2 · Unitat de tolerància i (ISO 286)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre la unitat de tolerància ISO, i = 0,45·∛D + 0,001·D (en μm, amb D en mm per a D ≤ 500 mm), quina afirmació és FALSA?",
    "options": [
      "El terme 0,45·∛D reflecteix empíricament que la dificultat de fabricar i mesurar una peça augmenta de forma no lineal amb la seva dimensió.",
      "El terme lineal 0,001·D té en compte la incidència dels errors deguts a les variacions de temperatura i dilatació tèrmica.",
      "Per a un mateix grau de qualitat IT (per exemple IT7), la tolerància en micròmetres es manté constant i independent del diàmetre nominal D.",
      "La fórmula d'i s'aplica per determinar les toleràncies fonamentals de les qualitats IT5 a IT18 fins a 500 mm."
    ],
    "correctIndex": 2,
    "explanation": "Com que la tolerància fonamental és un múltiple de la unitat i (IT = k·i) i i creix amb el diàmetre D, un mateix grau IT7 correspon a una tolerància en μm més gran com més gran és el diàmetre nominal."
  },
  {
    "id": "m1_q029",
    "subtopic": "T2 · Qualitats IT i selecció tecnològica",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb les qualitats de tolerància ISO (IT01 a IT18), quina de les següents afirmacions és FALSA?",
    "options": [
      "Les qualitats més fines (IT01 a IT4) es reserven principalment per a calibres, blocs patró i peces de molt alta precisió.",
      "Les qualitats intermèdies (IT5 a IT11) són les més habituals per a peces mecàniques que formen ajustos.",
      "Com més elevat és el número de qualitat IT (per exemple, passar d'IT6 a IT11), més estreta és la tolerància i més precís ha de ser el procés.",
      "Les qualitats més grosses (IT12 a IT18) s'associen a peces en brut (fosa, forja, laminació) o cotes sense funció d'ajust."
    ],
    "correctIndex": 2,
    "explanation": "És exactament al revés: com més petit és el número IT, més estreta és la zona de tolerància i més exigent i car és el procés de fabricació."
  },
  {
    "id": "m1_q030",
    "subtopic": "T2 · Posicions de tolerància i línia de referència",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre les posicions de tolerància i la línia de referència (LR) en el sistema ISO 286, quina afirmació és FALSA?",
    "options": [
      "En les posicions JS (forat) i js (eix), la zona de tolerància se situa simètricament respecte a la línia de referència (±IT/2).",
      "El sistema ISO exclou les lletres I, L, O, Q i W (i les seves minúscules) per evitar confusions tipogràfiques o amb xifres.",
      "Per a un forat amb posició H, la diferència superior és zero (Ds = 0) i tota la tolerància queda per sota de la línia de referència.",
      "Per a un eix amb posició h, la diferència superior és zero (ds = 0) i la dimensió màxima coincideix amb la dimensió nominal."
    ],
    "correctIndex": 2,
    "explanation": "En un forat H, la diferència INFERIOR és zero (Di = 0), de manera que Dmín = DN i tota la zona de tolerància queda per SOBRE de la línia de referència (+)."
  },
  {
    "id": "m1_q031",
    "subtopic": "T2 · Sistema forat base vs. eix base",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En comparar el sistema de forat base (H) amb el sistema d'eix base (h), quina afirmació és FALSA?",
    "options": [
      "El sistema de forat base és el més utilitzat industrialment perquè redueix el nombre d'escariadors, broques i calibres tampó necessaris.",
      "El sistema d'eix base és recomanable quan s'utilitzen barres comercials calibrades (trefilades o rectificades) sense mecanitzar-ne el diàmetre exterior.",
      "El sistema d'eix base s'empra sovint quan sobre un mateix eix llis s'han de muntar diverses peces amb ajustos diferents (p. ex. rodaments i engranatges).",
      "En el sistema d'eix base, tots els ajustos obtinguts amb qualsevol forat de l'alfabet ISO (A fins a ZC) són necessàriament ajustos amb serratge."
    ],
    "correctIndex": 3,
    "explanation": "En eix base (h), el tipus d'ajust depèn de la posició del forat: els forats A–G donen joc, H–N solen donar indeterminat (amb H/h de joc mínim zero) i P–ZC donen serratge."
  },
  {
    "id": "m1_q032",
    "subtopic": "T2 · Tipus d'ajustos i càlculs",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Pel que fa als tres tipus d'ajust (joc, indeterminat i serratge) i les seves fórmules de càlcul, quina afirmació és FALSA?",
    "options": [
      "En un ajust amb joc, la dimensió mínima del forat és sempre més gran o igual que la dimensió màxima de l'eix (Dmín ≥ dmàx).",
      "En un ajust indeterminat, les zones de tolerància del forat i de l'eix se superposen parcialment o totalment, podent resultar joc o serratge segons la parella muntada.",
      "En un ajust amb serratge, el serratge mínim es calcula com Amín = dmàx − Dmín.",
      "La tolerància total d'un ajust és sempre igual a la suma de les toleràncies individuals del forat i de l'eix (Tajust = T + t)."
    ],
    "correctIndex": 2,
    "explanation": "El serratge MÀXIM és Amàx = dmàx − Dmín (eix més gran amb forat més petit). El serratge MÍNIM és Amín = dmín − Dmàx (eix més petit amb forat més gran)."
  },
  {
    "id": "m1_q033",
    "subtopic": "T2 · Recomanacions de combinació forat/eix",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a les combinacions recomanades de qualitats en un ajust (com H7/g6, H7/k6 o H8/f7), quina afirmació és FALSA?",
    "options": [
      "S'acostuma a assignar al forat un grau IT una unitat més gran (tolerància més ampla) que a l'eix, ja que mecanitzar un forat precís és més difícil i costós.",
      "Combinar un forat IT5 amb un eix IT11 en un ajust funcional és una pràctica recomanada perquè equilibra els costos de fabricació.",
      "Un ajust H7/h6 garanteix sempre un joc mínim igual a zero i mai no presenta serratge.",
      "En ajustos mòbils amb gran joc (per exemple en eixos llargs o amb alineació imperfecta) es recorre a qualitats més amples com H11/d11 o H8/e7."
    ],
    "correctIndex": 1,
    "explanation": "Combinar qualitats molt dispars (com IT5 amb IT11) no té sentit econòmic ni tècnic: es paga molt car un forat precisíssim mentre la gran dispersió de l'eix domina igualment la tolerància de l'ajust."
  },
  {
    "id": "m1_q034",
    "subtopic": "T2 · Interpretació de notació ISO",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Donat un ajust designat com Ø40 H7/p6, quina de les següents interpretacions és FALSA?",
    "options": [
      "La dimensió nominal comuna tant per al forat com per a l'eix és de 40 mm.",
      "L'ajust pertany al sistema de forat base, ja que el forat té posició H.",
      "El forat té qualitat IT7 i l'eix té qualitat IT6 (l'eix té una banda de tolerància més estreta que el forat).",
      "Es tracta d'un ajust mòbil amb joc garantit adequat per a peces que giren a alta velocitat."
    ],
    "correctIndex": 3,
    "explanation": "Amb forat base H7 i eix p6 (lletra p, per sobre de la línia zero i per sobre de H7), l'eix és sempre més gran que el forat: és un ajust fix amb SERRATGE (apretament), no un ajust mòbil amb joc."
  },
  {
    "id": "m1_q035",
    "subtopic": "T2 · Càlcul d'ajust amb serratge (exemple oficial)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Un ajust Ø50 N8/r5 té per al forat Ds = −3 μm, Di = −42 μm (IT8 = 39 μm) i per a l'eix ds = +45 μm, di = +34 μm (IT5 = 11 μm). Quins són els valors de serratge mínim (Amín) i màxim (Amàx)?",
    "options": [
      "Amín = 37 μm i Amàx = 87 μm.",
      "Amín = 31 μm i Amàx = 87 μm.",
      "Amín = 37 μm i Amàx = 50 μm.",
      "Es tracta d'un ajust indeterminat amb Jmàx = 37 μm i Amàx = 87 μm."
    ],
    "correctIndex": 0,
    "explanation": "Forat: Dmàx = 49,997 mm, Dmín = 49,958 mm. Eix: dmàx = 50,045 mm, dmín = 50,034 mm. Amín = dmín − Dmàx = 34 − (−3) = 37 μm; Amàx = dmàx − Dmín = 45 − (−42) = 87 μm. Comprovació: Amàx − Amín = 50 μm = 39 + 11."
  },
  {
    "id": "m1_q036",
    "subtopic": "T2 · Càlcul de la unitat de tolerància i",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per a l'escaló de diàmetres nominals > 30 a 50 mm (mitjana geomètrica D ≈ 38,73 mm), quin és l'ordre de magnitud correcte de la unitat de tolerància i = 0,45·∛D + 0,001·D?",
    "options": [
      "i ≈ 0,16 μm",
      "i ≈ 1,56 μm",
      "i ≈ 15,6 μm",
      "i ≈ 156 μm"
    ],
    "correctIndex": 1,
    "explanation": "∛38,73 ≈ 3,383; llavors 0,45 × 3,383 = 1,522 μm, més 0,001 × 38,73 = 0,039 μm → i ≈ 1,56 μm. Com que IT7 = 16·i, resulta IT7 ≈ 25 μm (valor exacte de taula ISO per a 30–50 mm!)."
  },
  {
    "id": "m1_q037",
    "subtopic": "T2 · Relació entre qualitats IT",
    "type": "certa",
    "diagramRef": null,
    "stem": "En el sistema ISO 286 (per a qualitats a partir d'IT5/IT6), com varia aproximadament l'amplada de la tolerància cada vegada que s'augmenta en 5 graus la qualitat IT (per exemple, d'IT6 a IT11)?",
    "options": [
      "Es multiplica aproximadament per 2.",
      "Es multiplica aproximadament per 5.",
      "Es multiplica aproximadament per 10.",
      "Es divideix per 10."
    ],
    "correctIndex": 2,
    "explanation": "Les qualitats IT segueixen una sèrie geomètrica de raó 10^(1/5) ≈ 1,585 (sèrie R5): augmentar 5 graus IT multiplica la tolerància per 10 (p. ex. IT6 = 10i, IT11 = 100i; IT7 = 16i, IT12 = 160i)."
  },
  {
    "id": "m1_q038",
    "subtopic": "T2 · Sistema forat base (H)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per què el sistema de forat base (H) és el preferit en la gran majoria d'aplicacions mecàniques respecte al sistema d'eix base (h)?",
    "options": [
      "Perquè en el sistema de forat base no cal utilitzar mai lubricants en els ajustos mòbils.",
      "Perquè mecanitzar i verificar forats precisos exigeix eines de mida fixa (broques, escariadors) i calibres tampó cars, mentre que variar el diàmetre d'un eix al torn o rectificadora és molt més econòmic.",
      "Perquè les toleràncies dels forats H són sempre iguals a zero, eliminant el cost de verificació.",
      "Perquè el sistema d'eix base no permet obtenir ajustos amb serratge."
    ],
    "correctIndex": 1,
    "explanation": "Mantenir el forat fix en posició H permet estandarditzar un sol joc d'escariadors, brotxes i calibres tampó per diàmetre nominal, aconseguint tots els ajustos variant només l'eix."
  },
  {
    "id": "m1_q039",
    "subtopic": "T2 · Ajustos en sistema forat base",
    "type": "certa",
    "diagramRef": null,
    "stem": "En el sistema de forat base (forat H7), quina de les següents seqüències d'eixos passa correctament d'ajust amb JOC → ajust INDETERMINAT → ajust amb SERRATGE?",
    "options": [
      "g6 → k6 → p6",
      "p6 → k6 → g6",
      "k6 → g6 → p6",
      "h6 → f6 → d6"
    ],
    "correctIndex": 0,
    "explanation": "En forat base H7: els eixos a–h donen joc (g6 < 0), els eixos js–n se superposen amb H7 donant ajust indeterminat (k6), i els eixos p–zc queden per sobre de H7 donant serratge (p6)."
  },
  {
    "id": "m1_q040",
    "subtopic": "T2 · Càlcul d'ajust indeterminat",
    "type": "certa",
    "diagramRef": null,
    "stem": "En un ajust Ø30 H7/k6, el forat té Ds = +21 μm, Di = 0 μm i l'eix té ds = +15 μm, di = +2 μm. Quin tipus d'ajust és i quins són els seus valors extrems?",
    "options": [
      "Ajust amb joc: Jmàx = 19 μm, Jmín = 6 μm.",
      "Ajust indeterminat: Jmàx = 19 μm, Amàx = 15 μm.",
      "Ajust amb serratge: Amàx = 21 μm, Amín = 2 μm.",
      "Ajust indeterminat: Jmàx = 23 μm, Amàx = 13 μm."
    ],
    "correctIndex": 1,
    "explanation": "Jmàx = Ds − di = 21 − 2 = 19 μm (> 0); Amàx = ds − Di = 15 − 0 = 15 μm (> 0). Com que hi pot haver joc o serratge, és un ajust indeterminat. Comprovació: Jmàx + Amàx = 34 μm = 21 + 13 = T + t."
  },
  {
    "id": "m1_q041",
    "subtopic": "T2 · Tolerància d'un ajust",
    "type": "certa",
    "diagramRef": null,
    "stem": "Si un ajust entre un forat i un eix presenta un joc màxim Jmàx = 52 μm i un joc mínim Jmín = 14 μm, i sabem que la tolerància de l'eix és t = 16 μm, quina és la tolerància T del forat?",
    "options": [
      "T = 22 μm",
      "T = 38 μm",
      "T = 50 μm",
      "T = 66 μm"
    ],
    "correctIndex": 0,
    "explanation": "La tolerància de l'ajust és Tajust = Jmàx − Jmín = 52 − 14 = 38 μm. Com que Tajust = T + t, tenim T = 38 − 16 = 22 μm."
  },
  {
    "id": "m1_q042",
    "subtopic": "T2 · Aplicació del sistema d'eix base",
    "type": "certa",
    "diagramRef": null,
    "stem": "En quina de les següents situacions industrials està especialment justificat utilitzar el sistema d'eix base (h)?",
    "options": [
      "Quan es fabriquen blocs motor de fosa amb forats escariats que reben pistons mecanitzats a mida.",
      "Quan es parteix d'una barra comercial calibrada (p. ex. h9 o h6) on s'acoblen diverses peces sense haver de tornejar tota la longitud de l'eix.",
      "Sempre que la dimensió nominal sigui inferior a 50 mm.",
      "Sempre que l'ajust requerit sigui de tipus indeterminat."
    ],
    "correctIndex": 1,
    "explanation": "El sistema d'eix base (h) estalvia operacions de mecanitzat quan l'eix prové directament de barra estirada/calibrada comercial o quan un eix llis ha d'allotjar diversos components amb diferents ajustos."
  },
  {
    "id": "m1_q043",
    "subtopic": "T2 · Sistema ISO 286 (conceptes clau)",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre el sistema ISO 286 són CERTES?\n(I) La diferència fonamental és la diferència (superior o inferior) més propera a la línia de referència.\n(II) En la posició H, la diferència inferior del forat és 0 per a tots els diàmetres nominals.\n(III) En la posició h, la diferència inferior de l'eix és 0 per a tots els diàmetres nominals.\n(IV) Un grau IT7 correspon a una tolerància més ampla que un grau IT6 per al mateix diàmetre nominal.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (IV) → 3 afirmacions. La (III) és falsa perquè en l'eix h és la diferència SUPERIOR la que val zero (ds = 0), mentre que di = −IT < 0."
  },
  {
    "id": "m1_q044",
    "subtopic": "T2 · Ajustos i toleràncies",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre ajustos ISO són CERTES?\n(I) En un ajust amb joc, Dmín − dmàx ≥ 0.\n(II) En un ajust amb serratge, dmín − Dmàx > 0.\n(III) En un ajust indeterminat, la tolerància de l'ajust és igual a Jmàx + Amàx.\n(IV) L'ajust H7/h6 pot presentar serratge si el forat surt a la seva cota mínima i l'eix a la seva cota màxima.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (III) → 3 afirmacions. La (IV) és falsa: en H7/h6, quan el forat és a Dmín (= DN) i l'eix a dmàx (= DN), el joc és exactament 0 (mai serratge)."
  },
  {
    "id": "m1_q045",
    "subtopic": "T2 · Unitat i i qualitats IT",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre la unitat de tolerància i i les qualitats IT són CERTES?\n(I) A igual qualitat IT, una peça de Ø200 mm té una tolerància (en μm) més gran que una de Ø20 mm.\n(II) Passar d'IT7 a IT6 redueix l'amplada de tolerància i incrementa el cost de fabricació.\n(III) En la fórmula i = 0,45·∛D + 0,001·D, el diàmetre D s'introdueix en metres i i s'obté en mil·límetres.\n(IV) Les qualitats IT01 a IT4 s'utilitzen habitualment en blocs patró i calibres de verificació.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (IV) → 3 afirmacions. La (III) és falsa perquè en la fórmula normalitzada D s'introdueix en mil·límetres (mm) i i s'obté en micròmetres (μm)."
  },
  {
    "id": "m1_q046",
    "subtopic": "T2 · Sistema forat base vs. eix base",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents parelles d'ajustos pertanyen al sistema d'EIX BASE?\n(I) Ø25 H7/g6\n(II) Ø25 G7/h6\n(III) Ø25 P7/h6\n(IV) Ø25 H7/p6",
    "options": [
      "Només 1 parella.",
      "Només 2 parelles.",
      "Només 3 parelles.",
      "Totes 4 parelles."
    ],
    "correctIndex": 1,
    "explanation": "Només (II) G7/h6 i (III) P7/h6 tenen l'eix en posició h (eix base) → 2 parelles. Les parelles (I) i (IV) tenen el forat en posició H (forat base)."
  },
  {
    "id": "m1_q047",
    "subtopic": "T2 · Diagrama ISO 286 — Diferències (m1_d2)",
    "type": "visual",
    "diagramRef": "m1_d2",
    "stem": "Observa el panell superior esquerre del diagrama m1_d2 («Línia de Referència i Diferències»). Per a l'eix g6 situat completament per sota de la línia zero LR, quin signe tenen les seves diferències ds i di, i com es calcula la seva tolerància t?",
    "options": [
      "ds > 0 i di < 0; t = ds + di.",
      "ds < 0 i di < 0 (amb |di| > |ds|); t = ds − di.",
      "ds > 0 i di > 0; t = di − ds.",
      "ds = 0 i di < 0; t = ds + di."
    ],
    "correctIndex": 1,
    "explanation": "Tal com es veu al panell superior esquerre de m1_d2, la zona g6 està totalment sota LR: tant ds com di són negatives, amb di més allunyada de 0, i la tolerància sempre és t = ds − di (> 0)."
  },
  {
    "id": "m1_q048",
    "subtopic": "T2 · Diagrama ISO 286 — Forat/Eix base (m1_d2)",
    "type": "visual",
    "diagramRef": "m1_d2",
    "stem": "Observa el panell inferior esquerre del diagrama m1_d2 («Sistema Forat Base vs. Eix Base»). Com se situen les zones H i h respecte a la línia de referència (LR)?",
    "options": [
      "H recolza el seu límit inferior sobre LR (Di = 0, zona cap amunt), mentre que h recolza el seu límit superior sobre LR (ds = 0, zona cap avall).",
      "Tant H com h queden completament per sobre de LR amb diferència inferior igual a zero.",
      "H recolza el seu límit superior sobre LR (Ds = 0), mentre que h recolza el seu límit inferior sobre LR (di = 0).",
      "Tant H com h se situen simètricament dividides per la línia de referència LR."
    ],
    "correctIndex": 0,
    "explanation": "Al diagrama m1_d2 s'observa clarament la simetria respecte a LR: el bloc blau H puja des de LR (Di = 0) i el bloc taronja h baixa des de LR (ds = 0)."
  },
  {
    "id": "m1_q049",
    "subtopic": "T2 · Diagrama ISO 286 — Els 3 tipus d'ajust (m1_d2)",
    "type": "visual",
    "diagramRef": "m1_d2",
    "stem": "Observa el panell dret del diagrama m1_d2 («Els 3 Tipus d'Ajust»). En el cas 2 (Ajust Indeterminat, H7/js6 o H7/k6), quina característica visual confirma immediatament que l'ajust és indeterminat?",
    "options": [
      "La banda del forat H7 queda totalment per sobre de la banda de l'eix sense tocar-se.",
      "La banda de l'eix queda totalment per sobre de la banda del forat H7 sense tocar-se.",
      "Les zones de tolerància del forat i de l'eix se superposen en altura, donant alhora Jmàx > 0 i Amàx > 0.",
      "Tant el forat com l'eix tenen la mateixa amplada de tolerància."
    ],
    "correctIndex": 2,
    "explanation": "A m1_d2, l'ajust indeterminat es reconeix visualment perquè el rectangle taronja de l'eix se solapa verticalment amb el rectangle blau del forat H7, permetent tant joc (Jmàx > 0) com serratge (Amàx > 0)."
  },
  {
    "id": "m1_q050",
    "subtopic": "T2 · Diagrama ISO 286 — Serratge vs. Joc (m1_d2)",
    "type": "visual",
    "diagramRef": "m1_d2",
    "stem": "A partir del cas 3 del panell dret del diagrama m1_d2 (Ajust amb serratge H7/p6), quina expressió correspon al serratge MÍNIM (Amín) i quin signe ha de tenir per garantir serratge en totes les parelles?",
    "options": [
      "Amín = Dmín − dmàx > 0",
      "Amín = dmín − Dmàx > 0",
      "Amín = dmàx − Dmín > 0",
      "Amín = Dmàx − dmín > 0"
    ],
    "correctIndex": 1,
    "explanation": "En el cas 3 de m1_d2 (H7/p6), la vora inferior de l'eix (dmín) queda estrictament per sobre de la vora superior del forat (Dmàx), de manera que Amín = dmín − Dmàx > 0 garanteix sempre serratge."
  }
]);
