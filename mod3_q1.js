window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod3"] = (window.SF_EXTRA_QUESTIONS["mod3"] || []).concat(
[
  {
    "id": "m3_q001",
    "subtopic": "Oposició vs. concordança",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el fresatge perifèric en oposició (up milling) és FALSA:",
    "options": [
      "El gruix de la ferritja comença en un valor pràcticament nul i augmenta progressivament fins al màxim a la sortida.",
      "La component vertical de la força de tall tendeix a aixecar la peça de la taula, fet que exigeix una subjecció sòlida.",
      "S'elimina el joc del sistema cargol-femella de la taula, per la qual cosa és el mètode recomanat en fresadores convencionals.",
      "Proporciona millor acabat superficial i menor desgast a la cara d'incidència que el fresatge en concordança."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: en oposició, l'entrada amb gruix de ferritja gairebé nul provoca fregament i lliscament inicial de l'aresta abans de tallar, cosa que empitjora la rugositat superficial (Ra) i accelera el desgast de la cara d'incidència respecte a la concordança."
  },
  {
    "id": "m3_q002",
    "subtopic": "Oposició vs. concordança",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el fresatge en concordança (down milling) és FALSA:",
    "options": [
      "La velocitat d'avanç de la peça va en el mateix sentit que la velocitat de tall de la dent en la zona de contacte.",
      "La força de tall prem la peça contra la taula, fet que millora l'estabilitat en peces primes o xapes.",
      "És el mètode més recomanable en fresadores convencionals antigues amb cargol trapezoïdal per evitar vibracions.",
      "En peces amb crosta superficial dura de fosa o forja, l'impacte inicial amb gruix màxim castiga fortament l'aresta."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: en fresadores convencionals el joc del sistema cargol-femella fa que la fresa 'arrossegui' la taula a batzegades en concordança, provocant vibracions i risc de trencament. La concordança requereix cargols de boles sense joc (CNC)."
  },
  {
    "id": "m3_q003",
    "subtopic": "Condicions de tall en fresat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els paràmetres de tall en fresatge (v_c, a_z, a_v, v_a) és FALSA:",
    "options": [
      "En l'expressió v_c = (π · D · n) / 1000, el diàmetre D correspon al diàmetre de la fresa en mil·límetres.",
      "La velocitat d'avanç v_a (mm/min) es calcula com v_a = a_z · z · n, on z és el nombre de dents de la fresa.",
      "L'avanç per volta a_v és igual a l'avanç per dent multiplicat pel nombre de dents (a_v = a_z · z).",
      "Si es mantenen constants v_c i a_z, doblar el nombre de dents z de la fresa redueix a la meitat la velocitat d'avanç v_a."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: com que v_a = a_z · z · n, si mantenim v_c (i per tant n) i a_z constants, doblar el nombre de dents z DOBLA la velocitat d'avanç v_a i redueix a la meitat el temps de tall."
  },
  {
    "id": "m3_q004",
    "subtopic": "Característiques del fresatge",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre les característiques generals del procés de fresatge és FALSA:",
    "options": [
      "El moviment principal de tall correspon a la rotació de l'eina multiaresta.",
      "El tall és interromput, cosa que genera impactes periòdics sobre les arestes i ferritges curtes.",
      "La secció de ferritja arrencada per cada dent es manté estrictament constant al llarg de tot l'arc de contacte.",
      "El moviment d'avanç pot tenir fins a 3 graus de llibertat lineals (X, Y, Z), oferint una gran versatilitat geomètrica."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: en fresatge, la secció (i el gruix) de la ferritja NO és constant; varia en forma de coma des de 0 fins al màxim (en oposició) o des del màxim fins a 0 (en concordança)."
  },
  {
    "id": "m3_q005",
    "subtopic": "Planejat frontal i perifèric",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el planejat frontal amb plat de planejar és FALSA:",
    "options": [
      "L'eix de revolució de la fresa és perpendicular a la superfície plana que es mecanitza.",
      "Habitualment s'empra un plat de planejar del menor diàmetre possible per maximitzar el nombre de passades radials.",
      "La rugositat superficial es pot reduir incorporant una aresta complementària (plaqueta rascadora / wiper).",
      "Permet que diverses dents treballin simultàniament, fent l'esforç més regular i augmentant el cabal de ferritja."
    ],
    "correctIndex": 1,
    "explanation": "És falsa: al contrari, en planejat frontal s'empra un plat de planejar del MAJOR diàmetre possible (compatible amb la potència i rigidesa de la màquina) per MINIMITZAR el nombre de passades radials."
  },
  {
    "id": "m3_q006",
    "subtopic": "Planejat frontal i perifèric",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el fresatge perifèric (cilíndric) és FALSA:",
    "options": [
      "L'eix de revolució de l'eina és paral·lel a la superfície mecanitzada.",
      "En operacions de planejat perifèric en múltiples passades, la distància radial entre passades pot ser superior al diàmetre de l'eina.",
      "Les dents helicoïdals ajuden a suavitzar l'entrada en contacte i reduir les fluctuacions de força respecte a les dents rectes.",
      "En general, el planejat cilíndric és menys rígid i menys productiu que el planejat frontal per a grans superfícies."
    ],
    "correctIndex": 1,
    "explanation": "És falsa: en fresatge perifèric (i en general en passades paral·leles), la distància radial entre passades ha de ser INFERIOR al diàmetre (o amplada útil) de l'eina per garantir el solapament i no deixar material sense tallar."
  },
  {
    "id": "m3_q007",
    "subtopic": "Forces i potències en fresat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la potència i el cabal de ferritja (MRR) en fresatge és FALSA:",
    "options": [
      "La taxa d'arrencament de material (MRR) en planejat es pot calcular com MRR = b · p · v_a (en mm³/min).",
      "La potència de tall es pot estimar multiplicant el cabal de material arrencat per la potència unitària (o energia específica) del material.",
      "La potència del motor necessària sempre és inferior a la potència de tall degut al rendiment mecànic de la transmissió.",
      "Augmentar la profunditat de passada p o la velocitat d'avanç v_a incrementa proporcionalment la potència de tall requerida."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: la potència del motor P_m = P_c / η sempre és SUPERIOR a la potència de tall P_c perquè el rendiment mecànic η de la màquina és inferior a 1 (típicament 0,7–0,85)."
  },
  {
    "id": "m3_q008",
    "subtopic": "Geometria d'eines de fresat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre les freses de perfil constant (dents estalonades) és FALSA:",
    "options": [
      "Habitualment presenten un angle de despreniment γ = 0°.",
      "Es reesmolen per la cara de despreniment per mantenir inalterat el perfil geomètric de la dent.",
      "S'utilitzen per fresar perfils especials com dents d'engranatges o ranures amb forma determinada.",
      "S'esmolen habitualment per la cara d'incidència per reduir el cost de manteniment de l'eina."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: les freses de dents estalonades (perfil constant) s'esmolen SEMPRE per la cara de despreniment (amb γ = 0°) precisament perquè el perfil de la dent no variï després de cada reesmolat."
  },
  {
    "id": "m3_q009",
    "subtopic": "Forces i potències en fresat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre les forces de tall en fresatge és FALSA:",
    "options": [
      "La força de tall instantània varia cíclicament a mesura que entren i surten dents de l'arc de contacte.",
      "La direcció de la força resultant depèn tant del sentit d'avanç (oposició o concordança) com de la geometria de la fresa.",
      "En el fresatge frontal amb angle de posició principal κ_r menor de 90°, apareix una component axial de força dirigida cap al capçal.",
      "La força específica de tall (k_c o f_c) és completament independent del material de la peça i només depèn del diàmetre de la fresa."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: la força específica de tall depèn fonamentalment del material de la peça (duresa, resistència a tracció) i del gruix mitjà de ferritja, no del diàmetre de la fresa de manera exclusiva."
  },
  {
    "id": "m3_q010",
    "subtopic": "Planejat frontal i perifèric",
    "type": "certa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la posició de l'eix de l'eina en fresatge és CERTA:",
    "options": [
      "Al fresatge perifèric l'eix de l'eina és paral·lel a la superfície que es fresa.",
      "Al fresatge perifèric l'eix de l'eina és perpendicular a la superfície que es fresa.",
      "Al fresatge frontal l'eix de l'eina ha d'estar obligatòriament inclinat 45° respecte a la superfície de la peça.",
      "Tant al fresatge frontal com al perifèric l'eix de l'eina és sempre paral·lel a la superfície generada."
    ],
    "correctIndex": 0,
    "explanation": "És certa (pregunta clàssica d'examen ETSEIB): al fresatge perifèric (o cilíndric) l'eix de l'eina és paral·lel a la superfície mecanitzada, mentre que al frontal hi és perpendicular."
  },
  {
    "id": "m3_q011",
    "subtopic": "Geometria d'eines de fresat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Assenyaleu quines de les següents característiques són pròpies de les freses amb dents estalonades:",
    "options": [
      "Habitualment, γ ≠ 0 i s'esmola per la cara d'incidència.",
      "Habitualment, γ = 0 i s'esmola per la cara d'incidència.",
      "Habitualment, γ ≠ 0 i s'esmola per la cara de despreniment.",
      "Habitualment, γ = 0 i s'esmola per la cara de despreniment."
    ],
    "correctIndex": 3,
    "explanation": "És certa (pregunta oficial d'examen): les freses amb dents estalonades tenen habitualment angle de despreniment nul (γ = 0°) i es reesmolen per la cara de despreniment per conservar intacte el perfil."
  },
  {
    "id": "m3_q012",
    "subtopic": "Condicions de tall en fresat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Es mecanitza un contorn amb una fresa frontal de D = 30 mm i z = 5 dents, a v_c = 80 m/min i a_z = 0,3 mm/dent. Quin és el valor aproximat de la velocitat d'avanç v_a?",
    "options": [
      "v_a ≈ 255 mm/min",
      "v_a ≈ 1273 mm/min",
      "v_a ≈ 849 mm/min",
      "v_a ≈ 424 mm/min"
    ],
    "correctIndex": 1,
    "explanation": "Primer calculem n = (1000 · v_c) / (π · D) = (1000 · 80) / (π · 30) ≈ 848,83 rpm. Després v_a = a_z · z · n = 0,3 · 5 · 848,83 ≈ 1273,2 mm/min."
  },
  {
    "id": "m3_q013",
    "subtopic": "Condicions de tall en fresat",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una operació de planejat amb una fresa de D = 80 mm i z = 6 dents, girant a n = 500 rpm amb un avanç per dent a_z = 0,15 mm, quant temps de tall es necessita per recórrer una longitud total L = 270 mm?",
    "options": [
      "t_c = 0,60 min",
      "t_c = 3,60 min",
      "t_c = 1,20 min",
      "t_c = 0,30 min"
    ],
    "correctIndex": 0,
    "explanation": "La velocitat d'avanç és v_a = a_z · z · n = 0,15 · 6 · 500 = 450 mm/min. Per tant, el temps de tall és t_c = L / v_a = 270 / 450 = 0,60 min."
  },
  {
    "id": "m3_q014",
    "subtopic": "Forces i potències en fresat",
    "type": "certa",
    "diagramRef": null,
    "stem": "En un planejat frontal d'amplada b = 50 mm i profunditat de passada p = 2 mm amb v_a = 300 mm/min sobre un acer d'energia específica P_u = 3,0 W·s/mm³ (≡ 0,05 W·min/mm³), quina és la potència de tall P_c aproximada?",
    "options": [
      "P_c = 1,5 kW",
      "P_c = 3,0 kW",
      "P_c = 9,0 kW",
      "P_c = 0,5 kW"
    ],
    "correctIndex": 0,
    "explanation": "El cabal de ferritja és MRR = b · p · v_a = 50 · 2 · 300 = 30.000 mm³/min = 500 mm³/s. La potència de tall és P_c = MRR · P_u = 500 mm³/s · 3,0 J/mm³ = 1500 W = 1,5 kW."
  },
  {
    "id": "m3_q015",
    "subtopic": "Oposició vs. concordança",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina estratègia de fresatge és més adequada per mecanitzar una peça prima (xapa) en una fresadora CNC equipada amb cargols de boles sense joc?",
    "options": [
      "Fresatge en concordança, perquè la component vertical de la força prem la peça contra la taula i millora l'estabilitat i l'acabat.",
      "Fresatge en oposició, perquè la força vertical prem la xapa contra la taula i redueix les vibracions.",
      "Fresatge en oposició, perquè el gruix de ferritja comença al valor màxim i evita l'aixecament de la xapa.",
      "És indiferent, ja que la direcció de la força vertical és idèntica en oposició i en concordança."
    ],
    "correctIndex": 0,
    "explanation": "En CNC no hi ha joc al cargol-femella, de manera que el fresatge en concordança és ideal per a xapes fines: la força vertical empeny la peça contra la taula (en oposició la tendiria a aixecar)."
  },
  {
    "id": "m3_q016",
    "subtopic": "Planejat frontal i perifèric",
    "type": "certa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el planejat frontal és CERTA:",
    "options": [
      "Només es poden utilitzar eines amb angle de posició principal igual a 90°.",
      "És possible fer servir eines amb angle de posició principal menor de 90° (com 45°), fet que suavitza l'entrada i distribueix la força.",
      "Sempre ofereix pitjor planitud que el planejat cilíndric perquè només talla una dent alhora.",
      "No permet augmentar el cabal de ferritja respecte al fresatge perifèric a causa de la baixa rigidesa del plat."
    ],
    "correctIndex": 1,
    "explanation": "És certa: al planejat frontal (sense esglaó a 90°), es poden usar plaquetes amb angle de posició principal menor de 90° (típicament 45°), que aprimen la ferritja, redueixen l'impacte d'entrada i donen molt bona planitud."
  },
  {
    "id": "m3_q017",
    "subtopic": "Forces i potències en fresat",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una operació de fresatge que requereix una potència de tall P_c = 2,8 kW en una màquina amb rendiment mecànic η = 0,70, quina potència mínima ha de subministrar el motor principal?",
    "options": [
      "P_m = 1,96 kW",
      "P_m = 3,50 kW",
      "P_m = 4,00 kW",
      "P_m = 2,80 kW"
    ],
    "correctIndex": 2,
    "explanation": "La potència del motor es calcula com P_m = P_c / η = 2,8 / 0,70 = 4,00 kW."
  },
  {
    "id": "m3_q018",
    "subtopic": "Oposició vs. concordança",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre el fresatge en OPOSICIÓ vs. CONCORDANÇA són CERTES?\nI. En oposició el gruix de ferritja passa de 0 a un valor màxim.\nII. En concordança la força vertical tendeix a aixecar la peça de la taula.\nIII. En fresadora convencional amb cargol trapezoïdal es recomana fresar en oposició.\nIV. En concordança el lliscament inicial de la dent causa un desgast intens de la cara d'incidència.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 1,
    "explanation": "Són certes I i III (2 afirmacions). II és falsa (en concordança la força prem la peça cap avall) i IV és falsa (el lliscament inicial i desgast d'incidència és propi de l'oposició, no de la concordança)."
  },
  {
    "id": "m3_q019",
    "subtopic": "Condicions de tall en fresat",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents relacions matemàtiques per al fresatge són CORRECTES?\nI. v_c = (π · D_eina · n) / 1000\nII. a_v = a_z / z\nIII. v_a = a_z · z · n\nIV. t_c = L / v_a (amb v_a constant)",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són correctes I, III i IV (3 afirmacions). La II és incorrecta perquè l'avanç per volta és el producte a_v = a_z · z, no el quocient."
  },
  {
    "id": "m3_q020",
    "subtopic": "Planejat frontal i perifèric",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre el PLANEJAT FRONTAL són CERTES?\nI. L'eix de l'eina és perpendicular a la superfície planejada.\nII. Convé triar un plat de planejar del major diàmetre possible per reduir el nombre de passades radials.\nIII. L'ús d'una aresta complementària permet reduir la rugositat superficial.\nIV. Permet treballar amb diverses dents simultàniament i aconseguir un esforç més regular.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 3,
    "explanation": "Totes 4 afirmacions són certes i corresponen literalment als avantatges i definició del planejat frontal als apunts d'ETSEIB."
  },
  {
    "id": "m3_q021",
    "subtopic": "Forces i potències en fresat",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents accions AUGMENTEN la potència de tall P_c requerida en una operació de fresatge (mantenint la resta de paràmetres constants)?\nI. Augmentar la profunditat de passada axial p.\nII. Augmentar l'avanç per dent a_z.\nIII. Mecanitzar un material amb major energia específica (més dur/resistent).\nIV. Reduir l'amplada de tall b.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Augmenten P_c les accions I, II i III (3 accions), ja que P_c = MRR · P_u = (b · p · a_z · z · n) · P_u. Reduir l'amplada de tall b (IV) disminueix MRR i per tant disminueix P_c."
  },
  {
    "id": "m3_q022",
    "subtopic": "Oposició vs. concordança",
    "type": "visual",
    "diagramRef": "m3_d1",
    "stem": "Observant el diagrama m3_d1 (panell esquerre: fresatge en oposició), què indiquen la forma de la coma de ferritja i el vector força F en vermell?",
    "options": [
      "La ferritja comença amb gruix nul i creix fins al màxim, i la força F tendeix a aixecar la peça de la taula.",
      "La ferritja comença amb gruix màxim i acaba en zero, i la força F prem la peça contra la taula.",
      "La ferritja manté un gruix constant i la força F és purament horitzontal cap a l'esquerra.",
      "La ferritja comença amb gruix nul i la força F estabilitza la peça cap avall contra la taula."
    ],
    "correctIndex": 0,
    "explanation": "Al panell esquerre de m3_d1 (oposició), la dent entra pel punt inferior amb gruix 0 i surt per dalt amb gruix màxim, generant una resultant F dirigida cap amunt que tendeix a aixecar la peça."
  },
  {
    "id": "m3_q023",
    "subtopic": "Oposició vs. concordança",
    "type": "visual",
    "diagramRef": "m3_d1",
    "stem": "Observant el diagrama m3_d1 (panell dret: fresatge en concordança), per què la fletxa d'avanç (a) apunta cap a l'esquerra mentre la fresa gira en sentit horari?",
    "options": [
      "Perquè en el punt de contacte inferior la perifèria de la fresa es mou cap a l'esquerra, en el mateix sentit que l'avanç de la peça.",
      "Perquè en concordança la peça sempre s'ha de moure en sentit oposat a la velocitat tangencial de la fresa.",
      "Perquè en girar en sentit horari la dent entra per la part inferior amb gruix de ferritja nul.",
      "Perquè el moviment cap a l'esquerra elimina automàticament el joc del cargol-femella en fresadores convencionals."
    ],
    "correctIndex": 0,
    "explanation": "Amb gir horari, la part inferior de la fresa es desplaça cap a l'esquerra. Com que la peça també avança cap a l'esquerra, tots dos moviments van en concordança (mateix sentit) i la dent ataca per dalt amb gruix màxim."
  },
  {
    "id": "m3_q024",
    "subtopic": "Planejat frontal i perifèric",
    "type": "visual",
    "diagramRef": "m3_d2",
    "stem": "Observant el quadre 1 del diagrama m3_d2 (Planejat frontal vs. cilíndric), quina diferència geomètrica i productiva es mostra entre les dues configuracions?",
    "options": [
      "En el frontal l'eix és perpendicular a la peça (més rígid i productiu), mentre que en el cilíndric l'eix és paral·lel a la superfície mecanitzada.",
      "En el frontal l'eix és paral·lel a la peça i treballa amb dents helicoïdals perifèriques.",
      "En el cilíndric l'eix és perpendicular a la peça i s'usa sempre un plat de plaquetes intercanviables.",
      "Tots dos tenen l'eix perpendicular a la peça, però el cilíndric gira a menor velocitat."
    ],
    "correctIndex": 0,
    "explanation": "Tal com mostra el quadre 1 de m3_d2, el planejat frontal situa l'eix perpendicular (⊥) a la peça oferint major rigidesa i productivitat, mentre que el cilíndric el situa paral·lel (∥)."
  },
  {
    "id": "m3_q025",
    "subtopic": "Oposició vs. concordança",
    "type": "visual",
    "diagramRef": "m3_d1",
    "stem": "A partir de la comparativa del diagrama m3_d1, quin dels dos mètodes de fresatge genera el pitjor acabat superficial (major Ra) però és el segur per a una fresadora convencional?",
    "options": [
      "El del panell esquerre (en oposició), ja que elimina el joc cargol-femella a costa del fregament inicial de la dent.",
      "El del panell dret (en concordança), ja que l'impacte inicial millora la seguretat en cargols trapezoïdals.",
      "El del panell dret (en concordança), ja que la força cap avall elimina qualsevol vibració per joc.",
      "Cap dels dos: en fresadora convencional només es pot fer planejat frontal i mai perifèric."
    ],
    "correctIndex": 0,
    "explanation": "Com resumeix el panell esquerre de m3_d1, el fresatge en oposició elimina el joc del cargol-femella (ideal per a fresadora convencional), però el fregament inicial provoca pitjor Ra i més desgast d'incidència."
  }
]
);
