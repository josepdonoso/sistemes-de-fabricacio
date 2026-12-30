window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod1"] = (window.SF_EXTRA_QUESTIONS["mod1"] || []).concat([
  {
    "id": "m1_q076",
    "subtopic": "T2 · Rugositat (Ra, Rt) i perfil real",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb l'acabat superficial i els paràmetres de rugositat, quina afirmació és FALSA?",
    "options": [
      "Ra és la mitjana aritmètica de les desviacions absolutes del perfil de rugositat respecte a la línia mitjana dins una longitud bàsica.",
      "Rt és la distància vertical entre el pic més alt i la vall més profunda del perfil avaluat.",
      "Un valor de Ra baix garanteix per si sol que la peça no tingui cap ratllada profunda aïllada ni cap error de macrogeometria.",
      "L'ondulació superficial sol associar-se a vibracions de la màquina-eina, excentricitats o deformacions elàstiques, a diferència de la rugositat fina deguda als solcs de l'eina."
    ],
    "correctIndex": 2,
    "explanation": "Ra és un valor mitjà i pot emmascarar una ratllada profunda aïllada (que sí que augmenta Rt) o errors de forma/ondulació (macrogeometria)."
  },
  {
    "id": "m1_q077",
    "subtopic": "T2 · Classes N i simbologia ISO 1302",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a les classes de rugositat N i la simbologia en plànols (ISO 1302), quina afirmació és FALSA?",
    "options": [
      "Com més petita és la classe N (p. ex. N4 davant de N8), més fina és la rugositat i més costós acostuma a ser el procés d'obtenció.",
      "En l'escala normalitzada de classes N, cada salt d'una classe duplica aproximadament el valor de Ra (p. ex. N6 ≈ 0,8 μm, N7 ≈ 1,6 μm, N8 ≈ 3,2 μm).",
      "El símbol de rugositat amb un cercle interior significa que la superfície s'ha d'obtenir obligatòriament mitjançant rectificat amb mola.",
      "El símbol de rugositat amb triangle tancat exigeix l'obtenció de la superfície mitjançant arrencament de material."
    ],
    "correctIndex": 2,
    "explanation": "El cercle dins del símbol de rugositat significa exactament el contrari: PROHIBIT l'arrencament de material (estat brut de fosa, forja, laminació, etc.)."
  },
  {
    "id": "m1_q078",
    "subtopic": "T2 · Coherència dimensional vs. rugositat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En l'especificació d'un plànol mecànic, quina afirmació sobre la relació entre tolerància dimensional i rugositat és FALSA?",
    "options": [
      "La rugositat superficial (i especialment Rt) ha de ser una fracció petita de la tolerància dimensional per evitar que els pics superin la zona permesa.",
      "Si una superfície ha de treballar en un ajust lliscant precís, normalment cal associar-hi una rugositat baixa (classes N baixes).",
      "És tècnicament coherent especificar una tolerància dimensional IT5 (p. ex. ±4 μm) i alhora una rugositat N11 (Ra = 25 μm) sobre la mateixa superfície.",
      "Millorar el procés d'acabat (p. ex. passar de tornejat a rectificat) redueix tant la dispersió dimensional com la rugositat."
    ],
    "correctIndex": 2,
    "explanation": "Una rugositat N11 (Ra = 25 μm, amb Rt molt superior) és incompatible amb una banda dimensional d'unes poques micròmetres: la pròpia textura superficial destruiria la cota."
  },
  {
    "id": "m1_q079",
    "subtopic": "T2 · Toleràncies geomètriques — Forma vs. Datum",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre les toleràncies geomètriques (ISO 1101) i l'ús de referències (datums), quina afirmació és FALSA?",
    "options": [
      "Les toleràncies de forma (rectitud, planitud, rodonesa, cilindricitat) avaluen un element respecte a la seva pròpia geometria ideal i no porten datum.",
      "Les toleràncies d'orientació (paral·lelisme, perpendicularitat, inclinació) requereixen sempre un o més datums de referència.",
      "La cilindricitat és una tolerància de forma 3D que controla simultàniament rodonesa, rectitud de generatrius i conicitat.",
      "La planitud d'una cara es verifica habitualment amb un rellotge comparador respecte a un pla datum perpendicular anomenat A."
    ],
    "correctIndex": 3,
    "explanation": "La planitud és una tolerància de FORMA pura: no té datum. Es verifica respecte a un pla de referència ideal ajustat a la mateixa superfície (no respecte a un altre datum A)."
  },
  {
    "id": "m1_q080",
    "subtopic": "T2 · Toleràncies geomètriques — Posició i oscil·lació",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les següents afirmacions sobre les toleràncies de posició i oscil·lació és FALSA?",
    "options": [
      "Una tolerància de posició amb símbol Ø defineix una zona de tolerància cilíndrica al voltant de la posició teòrica exacta.",
      "L'oscil·lació circular mesura la variació d'un comparador en una secció transversal en girar la peça 360° al voltant d'un eix datum.",
      "El modificador de màxim material (Ⓜ) en un quadre de control no pot alterar mai la zona de tolerància disponible en funció de la mida real de la peça.",
      "L'ordre de les lletres de datum (A, B, C) en el quadre de control és rellevant perquè defineix la jerarquia d'assentament de la peça."
    ],
    "correctIndex": 2,
    "explanation": "El requisit de màxim material (Ⓜ / MMR) permet un «bonus» de tolerància geomètrica addicional quan l'element real s'allunya de la condició de màxim material."
  },
  {
    "id": "m1_q081",
    "subtopic": "T2 · Autocontrol i inspecció",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb l'autocontrol en un lloc de treball industrial, quina afirmació és FALSA?",
    "options": [
      "Consisteix que l'operari del procés verifiqui les peces que fabrica per detectar desviacions a l'origen.",
      "Redueix el temps de reacció davant d'una deriva del procés en comparació amb el mostreig diferit al laboratori de qualitat.",
      "Elimina la necessitat de disposar d'instruments calibrats, plans de control ni criteris d'acceptació/rebuig documentats.",
      "Afavorirà la prevenció de defectes i la responsabilitat compartida per la qualitat."
    ],
    "correctIndex": 2,
    "explanation": "L'autocontrol exigeix més rigor metrològic i procedimental (instruments calibrats, instruccions clares, traçabilitat), mai la seva absència."
  },
  {
    "id": "m1_q082",
    "subtopic": "T2 · Gestió per processos vs. organigrama",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En comparar l'enfocament funcional (organigrama) amb la gestió per processos (mapa de processos), quina afirmació és FALSA?",
    "options": [
      "L'organigrama representa l'estructura jeràrquica i de dependència vertical, però no mostra com circulen els materials, la informació ni el valor cap al client.",
      "El mapa de processos ordena l'activitat de manera horitzontal, diferenciant processos estratègics, clau (operatius) i de suport.",
      "En la gestió per processos, la metrologia i el manteniment de màquines s'integren com a processos de suport necessaris per garantir la conformitat.",
      "La gestió per processos prohibeix qualsevol responsabilitat departamental i assumeix que els departaments no tenen propietaris."
    ],
    "correctIndex": 3,
    "explanation": "La gestió per processos no elimina la responsabilitat; al contrari, defineix «propietaris de procés» amb indicadors (KPI) i interfícies clares entre àrees."
  },
  {
    "id": "m1_q083",
    "subtopic": "T2 · Control estadístic de processos (SPC)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte als gràfics de control estadístic (LSC, LC, LIC) en la supervisió de la qualitat, quina afirmació és FALSA?",
    "options": [
      "Un procés es considera sota control estadístic quan la variabilitat respon només a causes comunes (aleatòries) i no hi ha punts fora de límits ni patrons anòmals.",
      "L'aparició d'una causa especial (p. ex. trencament d'eina, canvi de lot de material) requereix investigar i corregir la causa arrel.",
      "Que un procés estigui sota control estadístic demostra per si sol que el 100% de les peces compleixen les toleràncies del plànol (Cp i Cpk ≥ 1,33).",
      "Els límits de control (LSC/LIC) es calculen a partir del comportament real del procés, no coincideixen necessàriament amb les toleràncies d'especificació."
    ],
    "correctIndex": 2,
    "explanation": "Estabilitat (control estadístic) i capacitat (complir toleràncies) són conceptes diferents: un procés pot ser estable però estar descentrat o tenir massa dispersió respecte al plànol."
  },
  {
    "id": "m1_q084",
    "subtopic": "T2 · Direcció dels solcs de mecanitzat (ISO 1302)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les següents afirmacions sobre la direcció dels solcs de mecanitzat i la seva influència funcional és FALSA?",
    "options": [
      "La direcció relativa dels solcs respecte al moviment relatiu pot modificar el fregament, el desgast i l'estanqueïtat d'una junta.",
      "En un eix sotmès a fatiga torsional, l'orientació dels solcs superficials és irrellevant perquè la fatiga només depèn del volum interior.",
      "La simbologia ISO 1302 permet indicar explicitament la direcció preferent dels solcs (p. ex. paral·lels, perpendiculars, creuats, concèntrics, radials).",
      "Dos mecanitzats amb el mateix Ra però diferent direcció de solcs poden comportar-se de manera molt diferent en lliscament."
    ],
    "correctIndex": 1,
    "explanation": "La fatiga mecànica s'inicia gairebé sempre a la superfície: tant la rugositat com l'orientació dels solcs (concentradors d'esforços) influeixen fortament en la vida a fatiga."
  },
  {
    "id": "m1_q085",
    "subtopic": "T2 · Escala N i càlcul de Ra",
    "type": "certa",
    "diagramRef": null,
    "stem": "Si un plànol indica una rugositat de classe N7, quin valor de Ra (en micròmetres) li correspon de manera estàndard?",
    "options": [
      "Ra = 0,8 μm",
      "Ra = 1,6 μm",
      "Ra = 3,2 μm",
      "Ra = 6,3 μm"
    ],
    "correctIndex": 1,
    "explanation": "En l'escala normalitzada de classes N: N6 = 0,8 μm, N7 = 1,6 μm, N8 = 3,2 μm, N9 = 6,3 μm."
  },
  {
    "id": "m1_q086",
    "subtopic": "T2 · Diferència entre Ra i Rt",
    "type": "certa",
    "diagramRef": null,
    "stem": "En quina situació és especialment important controlar Rt (o Rz) a més de Ra?",
    "options": [
      "Quan es vol saber només el cost mitjà d'electricitat del taller.",
      "Quan una ratllada profunda aïllada o un pic extrem pot provocar concentració de tensions, fuites en un tancament o rascada d'un coixinet, malgrat que la mitjana Ra sembli acceptable.",
      "Quan la peça no té cap superfície funcional ni cap contacte amb altres elements.",
      "Només en peces fabricades per impressió 3D de polímers."
    ],
    "correctIndex": 1,
    "explanation": "Ra promedia tot el perfil i pot passar per alt defectes locals; Rt captura l'amplitud total pic-vall i alerta de ratllades o solcs anòmals."
  },
  {
    "id": "m1_q087",
    "subtopic": "T2 · Rodonesa vs. cilindricitat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina diferència conceptual és CERTA entre la tolerància de rodonesa (○) i la de cilindricitat (⌭)?",
    "options": [
      "La rodonesa exigeix sempre un datum axial, mentre que la cilindricitat mai no té cap significat geomètric.",
      "La rodonesa controla una secció transversal circular aïllada (2D), mentre que la cilindricitat controla conjuntament rodonesa, rectitud de generatrius i conicitat en tota la superfície cilíndrica (3D).",
      "La cilindricitat és una tolerància de posició i la rodonesa és una tolerància d'oscil·lació.",
      "Són idèntiques i només es diferencien pel tipus de calibre utilitzat."
    ],
    "correctIndex": 1,
    "explanation": "La rodonesa s'avalua secció a secció (2D); la cilindricitat defineix dues superfícies cilíndriques coaxials (3D) que han d'englobar tota la superfície real."
  },
  {
    "id": "m1_q088",
    "subtopic": "T2 · Oscil·lació circular vs. total",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina afirmació és CERTA sobre la verificació d'una oscil·lació circular (↗) en un eix?",
    "options": [
      "Es mesura amb un rellotge comparador en una secció mentre la peça gira 360° al voltant de l'eix de referència (datum), integrant excentricitat i error de rodonesa d'aquella secció.",
      "No requereix cap referència de gir ni cap instrument de contacte.",
      "Només es pot verificar mitjançant un calibre tampó Passa / No Passa.",
      "És sempre independent de l'alineació del suport de la peça."
    ],
    "correctIndex": 0,
    "explanation": "L'oscil·lació circular és el salt màxim de l'agulla del comparador en una volta completa sobre l'eix datum; l'oscil·lació total desplaça a més el comparador axialment per cobrir tota la superfície."
  },
  {
    "id": "m1_q089",
    "subtopic": "T2 · Sistema de referència 3-2-1 (datums)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per què el quadre de control de toleràncies geomètriques especifica sovint datums en ordre alfabètic (A, B, C)?",
    "options": [
      "Perquè l'ordre indica la seqüència de contacte per restringir els graus de llibertat de la peça (primari, secundari, terciari) durant la verificació i la fixació.",
      "Perquè la lletra A indica sempre una cota en mil·límetres i la B en polzades.",
      "Perquè només es pot fer servir un datum si la peça és simètrica de revolució.",
      "Perquè l'ordre és purament estètic i intercanviable sense canviar la zona de tolerància."
    ],
    "correctIndex": 0,
    "explanation": "Canviar l'ordre A/B/C canvia quina superfície mana en l'orientació i el posicionament, i per tant pot canviar si una peça es declara conforme o no."
  },
  {
    "id": "m1_q090",
    "subtopic": "T2 · Simbologia ISO 1302 — Sobregruix i processos",
    "type": "certa",
    "diagramRef": null,
    "stem": "En la simbologia completa d'acabat superficial (ISO 1302), quin significat té la cota numèrica col·locada a l'esquerra del símbol (posició e)?",
    "options": [
      "Indica el sobregruix de mecanitzat (material addicional a eliminar per arribar a la cota final).",
      "Indica la temperatura màxima d'operació de la peça.",
      "Indica el nombre de peces del lot d'inspecció.",
      "Indica l'angle de despreniment de l'eina de tall."
    ],
    "correctIndex": 0,
    "explanation": "A la posició e (esquerra del vèrtex) s'especifica el sobregruix de mecanitzat en mm, mentre que a la dreta superior (b) s'hi pot indicar el procés o tractament."
  },
  {
    "id": "m1_q091",
    "subtopic": "T2 · Cost de la qualitat i prevenció",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina afirmació és CERTA dins la gestió moderna de la qualitat en sistemes de fabricació?",
    "options": [
      "El cost de no qualitat (rebuigs, reprocessaments, devolucions i pèrdua de client) pot superar àmpliament el cost de prevenir i controlar el procés.",
      "La inspecció final del 100% del lot és sempre més eficaç i barata que estabilitzar i centrar el procés.",
      "Els processos clau d'un mapa de processos no necessiten criteris de sortida definits.",
      "La millora contínua només aplica a l'oficina tècnica i no al taller."
    ],
    "correctIndex": 0,
    "explanation": "Detectar un defecte al final o en el client multiplica el cost per rebuig, desmuntatge i reputació; l'autocontrol i l'SPC redueixen el cost total."
  },
  {
    "id": "m1_q092",
    "subtopic": "T2 · Selecció de tolerància geomètrica funcional",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin criteri és CERTA a l'hora d'assignar toleràncies geomètriques en un plànol?",
    "options": [
      "S'han d'acotar sempre amb la màxima precisió possible (valors mínims) a totes les cares per si de cas.",
      "S'han d'acotar únicament les característiques geomètriques que tenen funció en el muntatge o l'operació, amb valors coherents amb el procés i la tolerància dimensional.",
      "Les toleràncies d'orientació no necessiten mai una referència (datum).",
      "La planitud d'una cara pot ser superior a la tolerància dimensional del gruix de la peça sense cap restricció."
    ],
    "correctIndex": 1,
    "explanation": "Sobreespecificar toleràncies geomètriques encareix la fabricació i la metrologia (més amarraments, més temps en CMM, més rebuigs) sense aportar valor."
  },
  {
    "id": "m1_q093",
    "subtopic": "T2 · Toleràncies geomètriques — Tipus sense datum",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents toleràncies geomètriques NO requereixen datum (són de forma pura)?\n(I) Rectitud\n(II) Planitud\n(III) Perpendicularitat\n(IV) Cilindricitat",
    "options": [
      "Només 1 tolerància.",
      "Només 2 toleràncies.",
      "Només 3 toleràncies.",
      "Totes 4 toleràncies."
    ],
    "correctIndex": 2,
    "explanation": "Rectitud (I), planitud (II) i cilindricitat (IV) són toleràncies de forma (sense datum) → 3 toleràncies. La perpendicularitat (III) és d'orientació i requereix datum."
  },
  {
    "id": "m1_q094",
    "subtopic": "T2 · Rugositat i classes N",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre rugositat i classes N són CERTES?\n(I) N8 correspon aproximadament a Ra = 3,2 μm.\n(II) N6 és més rugosa que N9.\n(III) Rt és més sensible a ratllades aïllades que Ra.\n(IV) El cercle dins del símbol de rugositat prohibeix l'arrencament de material.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (III) i (IV) → 3 afirmacions. La (II) és falsa perquè N6 (0,8 μm) és molt més llisa que N9 (6,3 μm)."
  },
  {
    "id": "m1_q095",
    "subtopic": "T2 · Autocontrol i gestió per processos",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre autocontrol i mapa de processos són CERTES?\n(I) El mapa de processos ajuda a visualitzar el flux horitzontal de valor cap al client.\n(II) Els processos de suport inclouen activitats com la metrologia o el manteniment.\n(III) L'autocontrol trasllada la verificació inicial a l'operari del lloc de treball.\n(IV) Un organigrama vertical substitueix completament la necessitat d'identificar processos clau.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (III) → 3 afirmacions. La (IV) és falsa perquè l'organigrama no explicita els processos clau ni les seves entrades/sortides."
  },
  {
    "id": "m1_q096",
    "subtopic": "T2 · Toleràncies geomètriques — Famílies",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents característiques pertanyen a la família de POSICIÓ o OSCIL·LACIÓ?\n(I) Posició (⌖)\n(II) Concentricitat / coaxialitat (◎)\n(III) Oscil·lació circular (↗)\n(IV) Planitud (▱)",
    "options": [
      "Només 1 característica.",
      "Només 2 característiques.",
      "Només 3 característiques.",
      "Totes 4 característiques."
    ],
    "correctIndex": 2,
    "explanation": "Posició (I), concentricitat/coaxialitat (II) i oscil·lació circular (III) → 3 característiques. La planitud (IV) és de forma."
  },
  {
    "id": "m1_q097",
    "subtopic": "T2 · Diagrama Rugositat — Classes N i Ra (m1_d4)",
    "type": "visual",
    "diagramRef": "m1_d4",
    "stem": "Observa el panell superior dret del diagrama m1_d4 («Escala de Classes N»). Si una superfície passa de N6 a N8, quin canvi aproximat experimenta Ra i quin és l'efecte en cost i llisor?",
    "options": [
      "Ra es multiplica per 4 (de 0,8 a 3,2 μm); la superfície és més rugosa i el cost de mecanitzat disminueix.",
      "Ra es divideix per 4; la superfície és més llisa i el cost augmenta.",
      "Ra es duplica (×2); la superfície és més llisa.",
      "Ra no canvia perquè N6 i N8 pertanyen al mateix grup de rectificat."
    ],
    "correctIndex": 0,
    "explanation": "A m1_d4, cada pas de classe N duplica Ra (×2): dos passos (N6 → N8) multipliquen Ra per 4 (0,8 → 1,6 → 3,2 μm), fent la superfície més rugosa i més barata de mecanitzar."
  },
  {
    "id": "m1_q098",
    "subtopic": "T2 · Diagrama Rugositat — Símbols ISO 1302 (m1_d4)",
    "type": "visual",
    "diagramRef": "m1_d4",
    "stem": "Observa el panell inferior dret del diagrama m1_d4 («Simbologia en Plànols»). Quina diferència visual i normativa hi ha entre el símbol amb barra horitzontal («Arrencament obligatori») i el símbol amb cercle («PROHIBIT arrencament»)?",
    "options": [
      "El primer exigeix arrencament de material; el segon prohibeix l'arrencament de material (per exemple, superfícies brutes de fosa o forja).",
      "El primer prohibeix l'arrencament; el segon obliga a rectificar en cilíndric.",
      "Tots dos signifiquen el mateix i només es diferencien en la longitud bàsica c.",
      "El cercle indica que cal fer un tractament tèrmic de tremp."
    ],
    "correctIndex": 0,
    "explanation": "A m1_d4, el triangle amb barra horitzontal indica arrencament obligatori, mentre que el cercle interior indica expressament que està prohibit l'arrencament de material."
  },
  {
    "id": "m1_q099",
    "subtopic": "T2 · Diagrama GD&T — Quadre de control i datums (m1_d5)",
    "type": "visual",
    "diagramRef": "m1_d5",
    "stem": "Observa la part inferior del diagrama m1_d5 («Anatomia del Quadre de Control de Tolerància»). Què indica la presència del símbol Ø davant de 0,05 en el quadre de perpendicularitat ⊥ | Ø 0,05 Ⓜ | A | B?",
    "options": [
      "Que la zona de tolerància de perpendicularitat és cilíndrica (de diàmetre 0,05 mm), no pas un interval pla entre dos plans paral·lels.",
      "Que la peça s'ha de mesurar exclusivament amb un peu de rei.",
      "Que el datum A s'ignora i només compta el datum B.",
      "Que la rugositat Ra ha de ser exactament de 0,05 mm."
    ],
    "correctIndex": 0,
    "explanation": "Tal com assenyala m1_d5, el símbol Ø davant del valor de tolerància defineix una zona cilíndrica (habitualment per a eixos o forats), i Ⓜ indica requisit de màxim material."
  },
  {
    "id": "m1_q100",
    "subtopic": "T2 · Diagrama Gestió per processos i SPC (m1_d6)",
    "type": "visual",
    "diagramRef": "m1_d6",
    "stem": "Observa els dos panells drets del diagrama m1_d6 («Organigrama vs. Mapa de Processos» i «Procés Sota Control Estadístic»). Quina conclusió es desprèn del gràfic de control amb punts verds entre LIC i LSC?",
    "options": [
      "El procés està sota control estadístic (estable, només causes comunes), tot i que cal verificar igualment si els límits LSC/LIC cauen dins de les toleràncies del plànol.",
      "El procés està fora de control perquè hi ha variacions al voltant de LC.",
      "No cal aplicar autocontrol perquè el gràfic de control elimina tota la dispersió.",
      "L'organigrama vertical ja garanteix que els punts no superin mai LSC."
    ],
    "correctIndex": 0,
    "explanation": "A m1_d6, els punts dins de LIC–LSC sense tendències anòmales indiquen estabilitat (sota control), però la capacitat respecte al client depèn de la comparació amb les toleràncies."
  }
]);
