window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod3"] = (window.SF_EXTRA_QUESTIONS["mod3"] || []).concat(
[
  {
    "id": "m3_q026",
    "subtopic": "P3 - Fresado CNC",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la programació ISO en fresatge CNC (Pràctica P3) és FALSA:",
    "options": [
      "G0 ordena un posicionament ràpid sense tallar material, mentre que G1 ordena una interpolació lineal a la velocitat d'avanç F programada.",
      "G2 correspon a la interpolació circular en sentit horari i G3 a la interpolació circular en sentit antihorari.",
      "G41 i G42 activen la compensació de radi de la fresa (a l'esquerra i a la dreta del contorn, respectivament), i G40 l'anul·la.",
      "En un bloc G0 és obligatori programar un avanç F baix perquè l'eina talli amb seguretat mentre es posiciona."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: G0 és un desplaçament en ràpid fora de peça (sense tallar) a la velocitat màxima dels eixos; no utilitza l'avanç de treball F ni ha de tallar material."
  },
  {
    "id": "m3_q027",
    "subtopic": "Plat divisor i ranures helicoïdals",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el plat divisor (aparell divisor) en fresatge convencional és FALSA:",
    "options": [
      "Permet fer divisions angulars precises per mecanitzar cares poligonals, ranures equidistants o dents d'engranatges.",
      "En la divisió indirecta amb relació cargol sens fi-corona 40:1, cada volta completa de la manovella fa girar la peça 9°.",
      "Per mecanitzar una ranura helicoïdal en una fresadora universal, cal desacoblar completament el plat divisor del cargol d'avanç de la taula.",
      "En fresar una hèlix, la taula de la fresadora universal s'ha d'inclinar un angle igual a l'angle d'inclinació de l'hèlix."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: per mecanitzar una ranura helicoïdal cal SINCRONITZAR (acoblar mitjançant un tren d'engranatges) la rotació del plat divisor amb el desplaçament longitudinal de la taula, a més d'inclinar la taula segons l'angle de l'hèlix."
  },
  {
    "id": "m3_q028",
    "subtopic": "Fixació d'eines i cons portaeines",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els cons portaeines en fresatge és FALSA:",
    "options": [
      "Els cons ISO/SK i BT tenen una conicitat 7:24 i no són autoblocants, cosa que facilita el canvi automàtic d'eines (ATC).",
      "El con Morse és autoblocant (conicitat petita), per la qual cosa és el sistema preferit als centres de mecanitzat CNC d'alta velocitat amb ATC.",
      "El sistema HSK utilitza un con buit curt amb doble contacte simultani (superfície cònica i cara frontal), ideal per a altes revolucions.",
      "Els portaeines tipus Weldon fixen el mànec cilíndric de la fresa mitjançant un cargol lateral sobre un rebaix pla per evitar el lliscament."
    ],
    "correctIndex": 1,
    "explanation": "És falsa: precisament perquè el con Morse és autoblocant (s'clava per fricció i costa d'expulsar), NO és adequat per al canvi automàtic d'eines (ATC); en CNC s'usen cons no autoblocants 7:24 (ISO/BT/CAT) o HSK."
  },
  {
    "id": "m3_q029",
    "subtopic": "Tipus de fresadores",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els tipus de fresadores convencionals és FALSA:",
    "options": [
      "La fresadora horitzontal amb arbre portafreses suportat per una lluneta permet muntar freses de disc sense treballar en voladiu.",
      "La fresadora universal es distingeix de l'horitzontal simple perquè la seva taula pot girar en el pla horitzontal per fer fresat helicoïdal.",
      "Les fresadores de bancada fixa suporten peces més pesades i ofereixen major rigidesa que les fresadores de mènsula (consola).",
      "Les fresadores de mènsula tenen sempre major rigidesa vertical i capacitat de càrrega que les fresadores de pòrtic."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: en una fresadora de mènsula (consola), la taula reposa en voladiu sobre la consola que puja i baixa per la columna, limitant el pes i la rigidesa; les fresadores de bancada fixa i de pòrtic són molt més rígides i aptes per a peces pesades o grans."
  },
  {
    "id": "m3_q030",
    "subtopic": "Centres de mecanitzat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els centres de mecanitzat (CM) és FALSA:",
    "options": [
      "Incorporen un magatzem i un sistema de canvi automàtic d'eines (ATC) per reduir els temps improductius.",
      "Poden disposar de canviador automàtic de palets (APC) que permet carregar i descarregar una peça mentre la màquina mecanitza una altra.",
      "Augmentar el nombre d'eixos d'un centre de mecanitzat de 3 a 5 augmenta sempre la rigidesa estructural de la màquina.",
      "Acostumen a treballar amb cabina tancada i extractor automàtic de ferritja per seguretat i neteja."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: afegir eixos addicionals (de 3 a 4 o 5 eixos) aporta més versatilitat geomètrica i redueix lligades, però introdueix més unions mòbils i DISMINUEIX la rigidesa estructural respecte a una màquina de 3 eixos."
  },
  {
    "id": "m3_q031",
    "subtopic": "Màquines multifuncionals",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre les màquines multifuncionals (mill-turn) és FALSA:",
    "options": [
      "Combinen operacions de tornejament i fresatge en una mateixa màquina gràcies a capçals motoritzats orientables.",
      "Permeten completar peces complexes en una sola lligada (o mínimes lligades), reduint els errors de reposicionament.",
      "Són econòmicament òptimes per a peces molt simples de revolució en sèries massives on un torn automàtic és més ràpid i barat.",
      "Redueixen el temps de flux, el transport intern i l'estoc en curs entre diferents màquines convencionals."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: les màquines multifuncionals tenen un cost d'inversió i programació elevat; no tenen sentit per a peces senzilles de revolució en grans sèries (on un torn automàtic o multieix és molt més econòmic), sinó per a peces complexes de lots petits o mitjans."
  },
  {
    "id": "m3_q032",
    "subtopic": "Fixació d'eines i cons portaeines",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els sistemes de fixació de freses és FALSA:",
    "options": [
      "Les pinces elàstiques (com les ER) ofereixen versatilitat per subjectar mànecs cilíndrics de diferents diàmetres amb bona concentricitat.",
      "En una fresadora horitzontal, les freses amb forat central es munten sobre un arbre portafreses juntament amb anells separadors i xaveta.",
      "Els portaeines per contracció tèrmica (shrink-fit) o hidràulics ofereixen pitjor concentricitat i menys precisió que un portabroques convencional de cremallera.",
      "L'excés de voladiu (longitud en sortint) de la fresa redueix la rigidesa i afavoreix les vibracions (chatter)."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: al contrari, els portaeines hidràulics i els de contracció tèrmica (shrink-fit) proporcionen la màxima concentricitat (salts radials de poques micres) i rigidesa, molt superiors a un portabroques convencional."
  },
  {
    "id": "m3_q033",
    "subtopic": "P3 - Fresado CNC",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els orígens i la preparació d'una fresadora CNC (Pràctica P3) és FALSA:",
    "options": [
      "El zero màquina (M) és un punt fix definit pel fabricant, mentre que el zero peça (W) el defineix el programador (p. ex. amb G54).",
      "Cal mesurar i introduir a la taula d'eines el corrector de longitud (i el radi) de cada fresa abans d'executar el programa.",
      "En fresatge CNC amb cargols de boles sense joc, està prohibit mecanitzar en concordança perquè destrueix la femella.",
      "La simulació gràfica prèvia del programa ajuda a detectar col·lisions i errors de trajectòria abans de mecanitzar la peça real."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: precisament gràcies als cargols de boles precarregats (sense joc), les fresadores CNC SÍ permeten —i de fet prioritzen— el fresatge en concordança."
  },
  {
    "id": "m3_q034",
    "subtopic": "Centres de mecanitzat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els centres de mecanitzat horitzontals vs. verticals és FALSA:",
    "options": [
      "En un centre de mecanitzat horitzontal, la gravetat afavoreix la caiguda i evacuació de la ferritja fora de la zona de tall.",
      "Els centres de mecanitzat horitzontals sovint integren una taula giratòria indexada (eix B) que permet mecanitzar 4 cares de la peça en una sola lligada.",
      "Els centres de mecanitzat verticals solen tenir un cost d'adquisició inferior i una millor visibilitat de la peça per a l'operari.",
      "Els centres de mecanitzat verticals evacuen sempre la ferritja de cavitats profundes millor que els horitzontals gràcies a la gravetat."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: en un centre vertical, la ferritja tendeix a acumular-se dins les cavitats profundes (cal aire comprimit o refrigerant a pressió), mentre que en un d'horitzontal la gravetat facilita que caigui fora de la peça."
  },
  {
    "id": "m3_q035",
    "subtopic": "Plat divisor i ranures helicoïdals",
    "type": "certa",
    "diagramRef": null,
    "stem": "En un plat divisor universal amb relació de transmissió K = 40 (cargol sens fi d'1 entrada i corona de 40 dents), quantes voltes completes i fracció de volta ha de donar la manovella per mecanitzar un polígon regular de Z = 12 cares?",
    "options": [
      "3 voltes completes i 1/3 de volta",
      "4 voltes completes exactes",
      "2 voltes completes i 1/2 volta",
      "3 voltes completes i 1/4 de volta"
    ],
    "correctIndex": 0,
    "explanation": "El nombre de voltes de manovella per divisió és N = K / Z = 40 / 12 = 10 / 3 = 3 + 1/3 voltes (p. ex., 3 voltes i 6 forats en un cercle de 18 forats)."
  },
  {
    "id": "m3_q036",
    "subtopic": "Tipus de fresadores",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin avantatge mecànic principal ofereix una fresadora horitzontal equipada amb fresa de disc i lluneta de suport enfront d'una fresadora vertical amb fresa de mànec en ranurats profunds?",
    "options": [
      "L'arbre portafreses queda recolzat als dos extrems, evitant el treball en voladiu i augmentant notablement la rigidesa.",
      "Permet interpolar automàticament 5 eixos simultanis sense necessitat de control numèric.",
      "Elimina la necessitat de fluid de tall en qualsevol material metàl·lic.",
      "Redueix el nombre de dents en contacte a una sola dent per disminuir les forces."
    ],
    "correctIndex": 0,
    "explanation": "En la fresadora horitzontal, l'arbre portafreses està suportat pel capçal i per la lluneta a l'altre extrem (bi-recolzat, sense voladiu), fet que proporciona una gran rigidesa per a ranurats profunds o múltiples amb freses de disc."
  },
  {
    "id": "m3_q037",
    "subtopic": "Fixació d'eines i cons portaeines",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per què els portaeines HSK s'imposen sobre els cons 7:24 tradicionals (ISO/BT) en centres de mecanitzat d'alta velocitat (HSM, >15.000 rpm)?",
    "options": [
      "Perquè el con HSK és buit, més lleuger i assegura doble contacte simultani (con i cara frontal), evitant el retrocés axial per força centrífuga.",
      "Perquè el con HSK té una conicitat autoblocant tipus Morse que no necessita sistema de subjecció intern.",
      "Perquè els portaeines HSK només s'utilitzen amb eines d'acer ràpid (HSS) de baix cost.",
      "Perquè el sistema HSK impedeix el pas de refrigerant intern a través del capçal."
    ],
    "correctIndex": 0,
    "explanation": "A altes revolucions, la força centrífuga dilata el capçal: en un con 7:24 massís l'eina tendeix a enfonsar-se axialment perdent precisió en Z, mentre que el con buit HSK s'expandeix amb el capçal i manté el topall frontal gràcies al doble contacte."
  },
  {
    "id": "m3_q038",
    "subtopic": "Centres de mecanitzat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quins elements distingeixen pròpiament un centre de mecanitzat (CM) d'una fresadora CNC bàsica?",
    "options": [
      "La incorporació de perifèrics d'automatització com el canvi automàtic d'eines (ATC), el canvi de palets (APC) i l'evacuació automàtica de ferritja.",
      "L'ús exclusiu de cargols trapezoïdals manuals en comptes de cargols de boles.",
      "La incapacitat de realitzar operacions de foradament o roscat amb mascle.",
      "El fet que el centre de mecanitzat només disposa de 2 eixos controlats."
    ],
    "correctIndex": 0,
    "explanation": "Un centre de mecanitzat és una fresadora CNC equipada amb magatzem i canvi automàtic d'eines (ATC), sovint canviador de palets (APC) per treballar en temps emmascarat, cabina tancada i extractor automàtic de ferritja."
  },
  {
    "id": "m3_q039",
    "subtopic": "Màquines multifuncionals",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin és el principal benefici metrològic i productiu de fabricar una peça complexa (amb zones cilíndriques, plans i forats descentrats) en una màquina multifuncional en comptes de fer-ho en un torn i després en una fresadora?",
    "options": [
      "Es mecanitza tot en una única lligada, eliminant errors de reposicionament (concentricitat/perpendicularitat) i reduint temps de preparació i transport.",
      "La màquina multifuncional és sempre més barata que un torn convencional i no requereix programació CAM.",
      "Permet eliminar totes les toleràncies dimensionals dels plànols de fabricació.",
      "Aconsegueix sempre una rigidesa superior a la d'una fresadora de bancada fixa de 3 eixos."
    ],
    "correctIndex": 0,
    "explanation": "En concentrar torneig i fresatge en una sola màquina i lligada (filosofia 'done-in-one'), s'eviten els errors acumulats en deslligar i tornar a centrar la peça i s'eliminen esperes i transports entre màquines."
  },
  {
    "id": "m3_q040",
    "subtopic": "P3 - Fresado CNC",
    "type": "certa",
    "diagramRef": null,
    "stem": "En la programació d'un contorn exterior en fresatge CNC (P3) on l'eina recorre el perímetre en sentit horari per fresar en concordança, quina compensació de radi cal activar perquè la trajectòria quedi desplaçada a l'esquerra del contorn respecte al sentit d'avanç?",
    "options": [
      "G41 (compensació de radi a l'esquerra)",
      "G42 (compensació de radi a la dreta)",
      "G40 (anul·lació de compensació de radi)",
      "G54 (selecció d'origen de peça)"
    ],
    "correctIndex": 0,
    "explanation": "Si recorrem un contorn exterior en sentit horari, la peça queda a la nostra dreta i l'eina ha d'anar per l'ESQUERRA del perfil (fresat en concordança amb gir horari M03), la qual cosa correspon a G41."
  },
  {
    "id": "m3_q041",
    "subtopic": "Plat divisor i ranures helicoïdals",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quins moviments s'han de combinar simultàniament en una fresadora universal convencional per mecanitzar una ranura helicoïdal sobre un eix cilíndric?",
    "options": [
      "Rotació de la fresa, avanç longitudinal de la taula (inclinada l'angle de l'hèlix) i rotació sincronitzada de la peça mitjançant el plat divisor.",
      "Només rotació de la fresa i avanç vertical del capçal, mantenint la peça fixa al plat divisor.",
      "Avanç transversal de la taula sense inclinar-la i rotació manual lliure de la peça.",
      "Rotació de la peça a alta velocitat (com en un torn) mentre la fresa roman estàtica."
    ],
    "correctIndex": 0,
    "explanation": "Per generar una hèlix en fresadora universal cal sincronitzar l'avanç longitudinal de la taula amb el gir de la peça (plat divisor acoblat al cargol de la taula) i orientar la taula segons l'angle d'inclinació de l'hèlix."
  },
  {
    "id": "m3_q042",
    "subtopic": "Centres de mecanitzat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin efecte directe té incorporar un canviador automàtic de palets (APC) en un centre de mecanitzat en producció per lots mitjans?",
    "options": [
      "Permet fer la càrrega, fixació i descàrrega de peces en temps emmascarat (en paral·lel al mecanitzat), augmentant la disponibilitat productiva del capçal.",
      "Augmenta la velocitat de tall màxima admisible per la plaqueta de metall dur.",
      "Substitueix el magatzem d'eines (ATC), de manera que només es pot usar una fresa per peça.",
      "Elimina completament la necessitat de subjectar la peça amb brides o mordasses."
    ],
    "correctIndex": 0,
    "explanation": "L'APC (Automatic Pallet Changer) permet que l'operari o robot prepari el següent palet fora de la cabina mentre la màquina mecanitza el palet interior, reduint dràsticament els temps morts de càrrega/descàrrega."
  },
  {
    "id": "m3_q043",
    "subtopic": "Centres de mecanitzat",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre els CENTRES DE MECANITZAT són CERTES?\nI. Disposen de magatzem i canvi automàtic d'eines (ATC).\nII. Poden tenir canviador automàtic de palets (APC) per reduir temps improductius.\nIII. Un centre de 5 eixos té major rigidesa estructural que un de 3 eixos equivalent.\nIV. Incorporen cargols de boles sense joc que permeten fresar en concordança.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i IV (3 afirmacions). La III és falsa: passar de 3 a 5 eixos augmenta la versatilitat geomètrica però redueix la rigidesa estructural."
  },
  {
    "id": "m3_q044",
    "subtopic": "Fixació d'eines i cons portaeines",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre FIXACIÓ D'EINES en fresatge són CERTES?\nI. Els cons ISO/SK i BT tenen conicitat 7:24 i no són autoblocants.\nII. El con Morse és autoblocant.\nIII. El sistema HSK ofereix doble contacte (con i cara frontal) per a altes revolucions.\nIV. Els portaeines tipus Weldon tenen un cargol lateral que pressiona un pla del mànec de la fresa.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 3,
    "explanation": "Totes 4 afirmacions són certes i resumeixen els sistemes principals de subjecció de freses i cons portaeines."
  },
  {
    "id": "m3_q045",
    "subtopic": "Plat divisor i ranures helicoïdals",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents operacions es poden realitzar utilitzant un PLAT DIVISOR en una fresadora universal?\nI. Mecanitzar un hexàgon regular a l'extrem d'un eix.\nII. Tallar les dents rectes d'un engranatge cilíndric amb fresa mòdul.\nIII. Mecanitzar ranures helicoïdals sincronitzant el plat divisor amb l'avanç longitudinal de la taula.\nIV. Rectificar exteriors sense centres (centerless) a 30 m/s.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 operacions). La IV és falsa: el rectificat sense centres requereix una rectificadora centerless amb mola rectificadora i reguladora, no una fresadora amb plat divisor."
  },
  {
    "id": "m3_q046",
    "subtopic": "P3 - Fresado CNC",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents correspondències de codis ISO en fresatge CNC (P3) són CORRECTES?\nI. G0 → Desplaçament ràpid de posicionament.\nII. G2 → Interpolació circular en sentit horari.\nIII. G40 → Anul·lació de la compensació de radi d'eina.\nIV. G54 → Activació del gir del capçal en sentit antihorari.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són correctes I, II i III (3 correspondències). La IV és falsa: G54 selecciona el primer origen de coordenades de peça (el gir del capçal en sentit antihorari és M04)."
  },
  {
    "id": "m3_q047",
    "subtopic": "Fixació d'eines i cons portaeines",
    "type": "visual",
    "diagramRef": "m3_d2",
    "stem": "Observant el quadre 2 del diagrama m3_d2 (Cons portaeines), quina relació de conicitat identifica els cons ISO/SK i BT i per què s'utilitzen en màquines amb ATC?",
    "options": [
      "Conicitat 7:24; no són autoblocants, cosa que permet alliberar i canviar l'eina automàticament sense que quedi clavada.",
      "Conicitat 7:24; són fortament autoblocants per no necessitar tirant de retenció.",
      "Conicitat 1:20 (tipus Morse); permeten el canvi automàtic d'eines a altes revolucions.",
      "Conicitat 1:10; només s'usen en fresadores convencionals manuals sense capçal motoritzat."
    ],
    "correctIndex": 0,
    "explanation": "Com destaca el quadre 2 de m3_d2, els cons ISO/SK i BT tenen conicitat 7:24 i no són autoblocants, propietat imprescindible per al canvi automàtic d'eines (ATC)."
  },
  {
    "id": "m3_q048",
    "subtopic": "Centres de mecanitzat",
    "type": "visual",
    "diagramRef": "m3_d2",
    "stem": "Observant la columna central del quadre 3 del diagrama m3_d2 (Centre de Mecanitzat), quin avís en vermell apareix a la part inferior sobre el nombre d'eixos?",
    "options": [
      "+eixos = menys rigidesa",
      "+eixos = més rigidesa",
      "+eixos = no permet ATC",
      "+eixos = prohibeix el fresat en concordança"
    ],
    "correctIndex": 0,
    "explanation": "Al quadre 3 de m3_d2 s'adverteix explícitament '! +eixos = menys rigidesa': augmentar els eixos (de 3 a 5) dóna versatilitat geomètrica però penalitza la rigidesa estructural."
  },
  {
    "id": "m3_q049",
    "subtopic": "Màquines multifuncionals",
    "type": "visual",
    "diagramRef": "m3_d2",
    "stem": "A partir de la comparativa del quadre 3 del diagrama m3_d2, quina màquina combina torn + fresadora amb capçal motoritzat orientable per reduir errors de reposicionat en una sola lligada?",
    "options": [
      "La màquina multifuncional (columna C, groga).",
      "La fresadora CNC bàsica (columna A, blava).",
      "El plat divisor acoblat a una fresadora horitzontal.",
      "El centre de mecanitzat de 3 eixos amb canvi manual d'eina."
    ],
    "correctIndex": 0,
    "explanation": "La columna C (groga) del quadre 3 de m3_d2 descriu la màquina multifuncional: combina torn + fresadora amb capçal motoritzat orientable, mecanitzat complet en 1 lligada i reducció d'errors de reposicionat."
  },
  {
    "id": "m3_q050",
    "subtopic": "Plat divisor i ranures helicoïdals",
    "type": "visual",
    "diagramRef": "m3_d2",
    "stem": "Observant el quadre 2 del diagrama m3_d2 (esquerra: Plat divisor), quines dues funcions principals se li atribueixen?",
    "options": [
      "Indexat angular i mecanitzat de ranures helicoïdals.",
      "Planejat frontal d'alta velocitat i rectificat sense centres.",
      "Subjecció de cons HSK i evacuació automàtica de ferritja.",
      "Mesura de rugositat superficial Ra i control d'errors de concentricitat."
    ],
    "correctIndex": 0,
    "explanation": "Al quadre 2 de m3_d2 s'indiquen les dues funcions clau del plat divisor: indexat angular (divisions discretes) i ranures helicoïdals (quan se sincronitza amb l'avanç de la taula)."
  }
]
);
