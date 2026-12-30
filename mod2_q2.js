window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod2"] = (window.SF_EXTRA_QUESTIONS["mod2"] || []).concat([
  {
    "id": "m2_q026",
    "subtopic": "Paràmetres de tall (vc, a, p)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En una operació de cilindrat al torn, quina de les afirmacions següents sobre els paràmetres de tall és FALSA?",
    "options": [
      "La velocitat de tall es calcula com vc = (π · D · n) / 1000 [m/min], amb D en mm i n en rpm.",
      "La secció nominal de la ferritja arrencada és S = a · p [mm²], on a és l'avanç per volta i p la profunditat de passada.",
      "La velocitat d'avanç lineal de l'eina es calcula com va = a · n [mm/min].",
      "La profunditat de passada p en cilindrat exterior és igual a la diferència total de diàmetres (D₀ - Df)."
    ],
    "correctIndex": 3,
    "explanation": "En cilindrat, la profunditat de passada es mesura radialment: p = (D₀ - Df) / 2. Una passada de profunditat p redueix el diàmetre de la peça en 2p."
  },
  {
    "id": "m2_q027",
    "subtopic": "Rugositat teòrica al torn",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a la rugositat superficial teòrica obtinguda en tornejament (Rmax ≈ a² / (8·rε)), quina afirmació és FALSA?",
    "options": [
      "Si es redueix a la meitat l'avanç per volta (a), la rugositat teòrica es redueix a una quarta part.",
      "Augmentar el radi de punta de la plaqueta (rε) redueix la rugositat teòrica, tot i que un radi excessiu pot induir vibracions.",
      "La profunditat de passada (p) és el paràmetre principal que apareix a la fórmula de la rugositat teòrica Rmax.",
      "A la pràctica, la rugositat real sol ser superior a la teòrica a causa del tall recregut, vibracions i desgast de l'eina."
    ],
    "correctIndex": 2,
    "explanation": "La fórmula de la rugositat teòrica al torn només depèn de l'avanç (a) i del radi de punta (rε): Rmax ≈ a²/(8·rε) i Ra ≈ a²/(32·rε). La profunditat de passada p no hi intervé teòricament."
  },
  {
    "id": "m2_q028",
    "subtopic": "Tipus de ferritja (viruta)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre els tipus de ferritja generats en el mecanitzat per arrencament, indiqueu l'afirmació FALSA:",
    "options": [
      "La ferritja contínua és característica de materials dúctils mecanitzats a velocitats de tall relativament elevades i amb angle γ positiu.",
      "La ferritja discontínua o fragmentada apareix habitualment en materials fràgils com la fosa gris i facilita l'evacuació.",
      "La ferritja amb tall recregut (BUE) millora sempre l'acabat superficial i redueix la rugositat Ra de la peça.",
      "La ferritja contínua sense controlar pot enrotllar-se a la peça o a l'eina, ratllar la superfície i suposar un perill per a l'operari."
    ],
    "correctIndex": 2,
    "explanation": "El tall recregut (BUE, adhesió de partícules del material a l'aresta) és inestable: es desprèn periòdicament, s'incrusta a la superfície mecanitzada i empitjora notablement la rugositat i les toleràncies."
  },
  {
    "id": "m2_q029",
    "subtopic": "Trencavirutes",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte als trencavirutes en plaquetes de tornejament, quina de les afirmacions següents és FALSA?",
    "options": [
      "Consisteixen en un esglaó, ranura o geometria conformada a la cara de despreniment per forçar la curvatura i fractura de la ferritja.",
      "Són especialment necessaris quan es mecanitzen materials dúctils que generen ferritja llarga i contínua.",
      "El seu disseny es col·loca a la cara d'incidència de l'eina per polir la superfície ja mecanitzada.",
      "Permeten evacuar la ferritja en trossos curts, millorant la seguretat i el funcionament automàtic en torns CNC."
    ],
    "correctIndex": 2,
    "explanation": "El trencavirutes se situa sempre a la cara de DESPRENIMENT (per on llisca la ferritja), mai a la cara d'incidència."
  },
  {
    "id": "m2_q030",
    "subtopic": "Fluids de tall",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb els fluids de tall (taladrines i olis), assenyaleu l'afirmació FALSA:",
    "options": [
      "Les seves funcions principals són refrigerar, lubricar, arrossegar la ferritja i protegir peça i màquina contra la corrosió.",
      "Les emulsions (taladrines amb base aigua) ofereixen millor capacitat de refrigeració i s'utilitzen a altes velocitats de tall.",
      "Els olis purs de tall ofereixen millor capacitat de lubricació i s'utilitzen en operacions de baixa velocitat i alts esforços, com el roscat.",
      "Les emulsions de base aquosa tenen sempre una capacitat lubricant superior a la dels olis purs de tall."
    ],
    "correctIndex": 3,
    "explanation": "L'aigua té una calor específica molt elevada (excel·lent refrigerant), però poca lubricitat. Per això els olis purs lubriquen millor i les emulsions refrigeren millor."
  },
  {
    "id": "m2_q031",
    "subtopic": "Règims de treball i economia",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte als règims de treball (règim econòmic vs. règim de màxima producció) en mecanització, quina afirmació és FALSA?",
    "options": [
      "El règim econòmic determina la velocitat de tall que minimitza el cost total de fabricació per peça.",
      "El règim de màxima producció determina la velocitat de tall que minimitza el temps total per peça (incloent tall, càrrega i canvi d'eina).",
      "La velocitat de tall de màxima producció és sempre inferior a la velocitat de tall del règim econòmic.",
      "Augmentar la velocitat de tall redueix el temps de tall per peça, però redueix la vida de l'eina i augmenta el cost i temps de canvis d'eina."
    ],
    "correctIndex": 2,
    "explanation": "La velocitat de màxima producció (vc,prod) és sempre SUPERIOR a la velocitat econòmica (vc,econ), ja que prioritzar el temps mínim accepta un desgast i cost d'eina més elevats."
  },
  {
    "id": "m2_q032",
    "subtopic": "Vida de l'eina i equació de Taylor",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre la influència dels paràmetres de tall en la temperatura i la vida de l'eina (T), quina afirmació és FALSA?",
    "options": [
      "D'entre els tres paràmetres (vc, a, p), la velocitat de tall (vc) és el que té més influència sobre la temperatura i la vida útil de l'eina.",
      "Segons l'equació de Taylor (vc · Tⁿ = C), un petit augment de la velocitat de tall pot reduir dràsticament la vida T de l'eina.",
      "La profunditat de passada (p) és el paràmetre que provoca l'augment més gran de temperatura a l'aresta, molt per sobre de vc.",
      "Per maximitzar el cabal d'arrencament (MRR) en desbast sense castigar en excés la vida de l'eina, convé prioritzar p i a grans amb una vc moderada."
    ],
    "correctIndex": 2,
    "explanation": "L'ordre d'influència sobre la temperatura i el desgast és sempre vc >> a > p. La profunditat de passada p és el paràmetre que menys redueix la vida de l'eina."
  },
  {
    "id": "m2_q033",
    "subtopic": "Tall recregut (BUE)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les mesures següents és FALSA com a estratègia per evitar o reduir la formació de tall recregut (BUE)?",
    "options": [
      "Augmentar la velocitat de tall (vc) per superar la franja crítica d'adhesió.",
      "Utilitzar un fluid de tall amb bona capacitat lubricant o recobriments de baixa fricció a la plaqueta.",
      "Disminuir al màxim la velocitat de tall i treballar en sec amb un material molt dúctil i una eina desgastada.",
      "Incrementar l'angle de despreniment (γ) i mantenir l'aresta de tall ben esmolada."
    ],
    "correctIndex": 2,
    "explanation": "Treballar a velocitat molt baixa, en sec i amb l'aresta desgastada en un material dúctil és precisament el pitjor escenari i afavoreix al màxim l'adhesió i el tall recregut."
  },
  {
    "id": "m2_q034",
    "subtopic": "Temps de mecanització al torn",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte al càlcul del temps de tall en una passada de cilindrat al torn (tc = L / (a · n)), quina afirmació és FALSA?",
    "options": [
      "La longitud de recorregut L ha d'incloure la longitud a cilindrar més les distàncies d'aproximació i sortida de l'eina.",
      "Duplicar l'avanç per volta (a) mantenint n constant redueix el temps de tall a la meitat.",
      "Si es fan diverses passades idèntiques, el temps de tall total és proporcional al nombre de passades.",
      "El temps de tall tc depèn directament del rendiment mecànic (η) del motor principal del torn."
    ],
    "correctIndex": 3,
    "explanation": "El temps de tall tc = L / (a · n) és una magnitud purament cinemàtica i no depèn del rendiment mecànic η (que només intervé en el càlcul de la potència de motor Pm = Pc / η)."
  },
  {
    "id": "m2_q035",
    "subtopic": "Càlcul cinemàtic (vc i n)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Es vol cilindrar un eix d'acer de diàmetre D = 50 mm amb una velocitat de tall vc = 157 m/min. A quina velocitat de gir aproximada (n) ha de girar el capçal del torn?",
    "options": [
      "n ≈ 100 rpm",
      "n ≈ 500 rpm",
      "n ≈ 1.000 rpm",
      "n ≈ 3.140 rpm"
    ],
    "correctIndex": 2,
    "explanation": "Aïllant n de vc = π·D·n/1000: n = (1000 · vc) / (π · D) = (1000 · 157) / (3,1416 · 50) ≈ 1.000 rpm."
  },
  {
    "id": "m2_q036",
    "subtopic": "Càlcul de rugositat teòrica",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una passada d'acabament al torn s'utilitza una plaqueta amb radi de punta rε = 0,8 mm i un avanç a = 0,16 mm/volta. Quina serà la rugositat teòrica màxima Rmax aproximada?",
    "options": [
      "Rmax ≈ 4 μm",
      "Rmax ≈ 16 μm",
      "Rmax ≈ 32 μm",
      "Rmax ≈ 0,4 μm"
    ],
    "correctIndex": 0,
    "explanation": "Rmax ≈ a² / (8 · rε) = (0,16)² / (8 · 0,8) = 0,0256 / 6,4 = 0,004 mm = 4 μm."
  },
  {
    "id": "m2_q037",
    "subtopic": "Cabal d'arrencament (MRR)",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una operació de desbast al torn amb vc = 200 m/min, a = 0,3 mm/volta i p = 2 mm, quin és el cabal d'arrencament de material (MRR)?",
    "options": [
      "12 cm³/min",
      "120 cm³/min",
      "1.200 cm³/min",
      "60 cm³/min"
    ],
    "correctIndex": 1,
    "explanation": "MRR = p · a · vc (en unitats coherents): 2 mm · 0,3 mm · 200.000 mm/min = 120.000 mm³/min = 120 cm³/min."
  },
  {
    "id": "m2_q038",
    "subtopic": "Règim de treball òptim",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quan una fàbrica té una comanda urgent i la màquina és el coll d'ampolla de la planta, quin règim de velocitat de tall convé seleccionar?",
    "options": [
      "El règim de màxima producció, acceptant un cost unitari lleugerament superior a canvi de minimitzar el temps per peça.",
      "El règim econòmic, ja que sempre produeix més peces per hora que el de màxima producció.",
      "La velocitat mínima del torn per evitar qualsevol desgast de l'eina.",
      "Una velocitat superior a la de màxima producció per reduir encara més el temps total."
    ],
    "correctIndex": 0,
    "explanation": "El règim de màxima producció minimitza el temps total per peça. Superar aquesta velocitat empitjoraria el temps total perquè el temps perdut en canvis d'eina creixeria més ràpid que l'estalvi en temps de tall."
  },
  {
    "id": "m2_q039",
    "subtopic": "Fluids de tall i mecanització en sec",
    "type": "certa",
    "diagramRef": null,
    "stem": "En quina situació és habitual treballar EN SEC (sense fluid de tall) o amb MQL (lubricació mínima) al torn?",
    "options": [
      "En mecanitzar fosa gris (ferritja discontínua) o amb plaquetes ceràmiques sensibles al xoc tèrmic.",
      "En fer roscats interiors profunds en acer inoxidable amb mascle d'acer ràpid.",
      "Quan s'utilitza una eina d'acer al carboni a molt alta velocitat de tall.",
      "Sempre que es vulgui maximitzar la refrigeració en desbast d'aliatges de titani."
    ],
    "correctIndex": 0,
    "explanation": "La fosa gris conté grafit autolubricant i forma pols/ferritja curta (que amb taladrina forma una pasta abrasiva), i les ceràmiques pateixen xoc tèrmic si se'ls aplica refrigerant de forma intermitent."
  },
  {
    "id": "m2_q040",
    "subtopic": "Estratègia desbast vs. acabament",
    "type": "certa",
    "diagramRef": null,
    "stem": "Com s'han de combinar els paràmetres vc, a i p en una passada d'ACABAMENT respecte a una passada de DESBAST?",
    "options": [
      "En acabament: p petita, a petit (per baixa rugositat) i vc més alta; en desbast: p i a grans amb vc més moderada.",
      "En acabament: p i a molt grans amb vc molt baixa; en desbast: p petita i vc màxima.",
      "Es mantenen exactament els mateixos valors de vc, a i p en ambdues fases.",
      "En acabament s'utilitza sempre l'avanç màxim del torn per reduir el temps de contacte."
    ],
    "correctIndex": 0,
    "explanation": "En acabament interessa minimitzar la rugositat (a petit), reduir les forces per evitar flexions (p petita) i evitar el tall recregut (vc alta). En desbast es maximitza MRR amb p i a grans."
  },
  {
    "id": "m2_q041",
    "subtopic": "Càlcul de temps de tall",
    "type": "certa",
    "diagramRef": null,
    "stem": "Cal cilindrar una longitud total (inclosa aproximació) L = 120 mm en una sola passada, amb n = 600 rpm i un avanç a = 0,2 mm/volta. Quin és el temps de tall tc?",
    "options": [
      "0,5 min",
      "1,0 min",
      "2,0 min",
      "10,0 min"
    ],
    "correctIndex": 1,
    "explanation": "La velocitat d'avanç és va = a · n = 0,2 · 600 = 120 mm/min. Per tant, tc = L / va = 120 / 120 = 1,0 min."
  },
  {
    "id": "m2_q042",
    "subtopic": "Control de la ferritja",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin efecte té augmentar l'avanç per volta (a) sobre una ferritja contínua massa llarga i filamentosa que no s'està trencant bé amb el trencavirutes?",
    "options": [
      "Augmenta el gruix de la ferritja, fent-la més rígida i facilitant que xocant amb el trencavirutes es trenqui en trossos curts.",
      "Redueix el gruix de la ferritja i la fa encara més llarga i flexible.",
      "Elimina la necessitat de trencavirutes perquè transforma qualsevol acer en un material fràgil.",
      "No té cap efecte sobre la geometria ni el trencament de la ferritja."
    ],
    "correctIndex": 0,
    "explanation": "Cada geometria de trencavirutes té una finestra òptima d'avanç (a) i profunditat (p). Si l'avanç és massa petit, la ferritja és massa prima i flexible i no es trenca; augmentar-lo la fa més gruixuda i trencadissa."
  },
  {
    "id": "m2_q043",
    "subtopic": "Rugositat i paràmetres al torn",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre la rugositat i els paràmetres al torn són CERTES?\nI. La rugositat teòrica Rmax és proporcional al quadrat de l'avanç (a²).\nII. La rugositat mitjana Ra teòrica es pot aproximar per a² / (32 · rε).\nIII. En cilindrat, si el diàmetre passa de 40 mm a 36 mm en una passada, la profunditat de passada ha estat p = 4 mm.\nIV. Augmentant el radi de punta rε es redueix la rugositat teòrica.",
    "options": [
      "1 afirmació és certa.",
      "2 afirmacions són certes.",
      "3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i IV (3 afirmacions). La III és falsa perquè p = (40 - 36) / 2 = 2 mm (no 4 mm)."
  },
  {
    "id": "m2_q044",
    "subtopic": "Fluids de tall",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre fluids de tall són CERTES?\nI. Les emulsions (taladrines) són principalment refrigerants gràcies al seu alt contingut en aigua.\nII. Els olis purs de tall s'utilitzen sobretot quan prima la lubricació a velocitats baixes.\nIII. Els fluids de tall també ajuden a evacuar la ferritja de la zona de tall i protegir contra la corrosió.\nIV. L'ús de fluids de tall no genera cap cost de gestió ni impacte mediambiental.",
    "options": [
      "1 afirmació és certa.",
      "2 afirmacions són certes.",
      "3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 afirmacions). La IV és falsa: els fluids de tall representen un cost important de manteniment, salut laboral i tractament de residus, motiu pel qual creixen la mecanització en sec i el MQL."
  },
  {
    "id": "m2_q045",
    "subtopic": "Ferritja i trencavirutes",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre la formació de ferritja són CERTES?\nI. La ferritja discontínua és típica de materials fràgils com la fosa.\nII. El tall recregut (BUE) es forma per adhesió de material dúctil a l'aresta de tall.\nIII. El trencavirutes es mecanitza o sinteritza a la cara de despreniment de la plaqueta.\nIV. Una ferritja contínua i llarga és sempre l'ideal en una cèl·lula CNC sense operari.",
    "options": [
      "1 afirmació és certa.",
      "2 afirmacions són certes.",
      "3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 afirmacions). La IV és falsa: en CNC automatitzat la ferritja llarga provoca embussos, trencaments d'eina i aturades de producció; es busca sempre ferritja trencada en coma o espiral curta."
  },
  {
    "id": "m2_q046",
    "subtopic": "Economia i règims de mecanització",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre els règims de mecanització són CERTES?\nI. El règim econòmic busca el mínim cost total per peça.\nII. El règim de màxima producció opera a una velocitat de tall superior a la del règim econòmic.\nIII. La velocitat de tall vc és el paràmetre que més redueix la vida útil de l'eina.\nIV. Si s'augmenta la velocitat de tall infinitament, el temps total per peça tendeix a zero.",
    "options": [
      "1 afirmació és certa.",
      "2 afirmacions són certes.",
      "3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 afirmacions). La IV és falsa perquè a partir d'un punt el desgast de l'eina es dispara i el temps dedicat a canviar eines fa que el temps total per peça torni a créixer."
  },
  {
    "id": "m2_q047",
    "subtopic": "Cinemàtica del tornejament",
    "type": "visual",
    "diagramRef": "m2_d3",
    "stem": "Observant el panell superior esquerre del diagrama (m2_d3), quina relació defineix la secció de ferritja S i la velocitat d'avanç va mostrades a l'esquema?",
    "options": [
      "S = a · p  i  va = a · n",
      "S = vc · n  i  va = p / n",
      "S = π · D · p  i  va = vc · a",
      "S = a / p  i  va = L · n"
    ],
    "correctIndex": 0,
    "explanation": "Al panell de cinemàtica de m2_d3 s'indica explícitament que la secció de la ferritja és S = a · p [mm²] i la velocitat lineal d'avanç és va = a · n."
  },
  {
    "id": "m2_q048",
    "subtopic": "Perfil de rugositat teòrica",
    "type": "visual",
    "diagramRef": "m2_d3",
    "stem": "Segons el panell de rugositat teòrica al torn del diagrama (m2_d3), quina relació hi ha entre la rugositat màxima (Rmax) i la rugositat mitjana aritmètica (Ra) per a un mateix avanç a i radi de punta rε?",
    "options": [
      "Rmax és aproximadament 4 vegades més gran que Ra (Rmax ≈ a²/(8·rε) vs. Ra ≈ a²/(32·rε)).",
      "Ra és aproximadament 4 vegades més gran que Rmax.",
      "Rmax i Ra tenen exactament la mateixa expressió matemàtica.",
      "Rmax creix linealment amb rε mentre que Ra és independent de l'avanç a."
    ],
    "correctIndex": 0,
    "explanation": "Com es mostra al quadre groc de m2_d3, Rmax ≈ a²/(8·rε) i Ra ≈ a²/(32·rε), de manera que Rmax ≈ 4 · Ra."
  },
  {
    "id": "m2_q049",
    "subtopic": "Classificació de la ferritja",
    "type": "visual",
    "diagramRef": "m2_d3",
    "stem": "D'acord amb el bloc inferior esquerre del diagrama (m2_d3), quina combinació de condicions correspon al quadre vermell (Tall Recregut / BUE)?",
    "options": [
      "Material fràgil (fosa), alta vc i ús obligatori de trencavirutes.",
      "Adhesió en material dúctil a baixa vc, la qual cosa empitjora la rugositat Ra.",
      "Material dúctil a alta vc i γ > 0, generant ferritja fàcil d'evacuar.",
      "Qualsevol material mecanitzat amb oli pur de tall a màxima producció."
    ],
    "correctIndex": 1,
    "explanation": "Al bloc inferior esquerre de m2_d3, el quadre de Tall Recregut associa aquest fenomen a l'adhesió (BUE) amb baixa vc en materials dúctils, amb l'efecte directe d'empitjorar Ra."
  },
  {
    "id": "m2_q050",
    "subtopic": "Selecció de fluids de tall",
    "type": "visual",
    "diagramRef": "m2_d3",
    "stem": "Segons el panell inferior dret del diagrama (m2_d3), quin fluid de tall i propietat dominant corresponen a operacions de baixa velocitat de tall com el roscat o el brotxat?",
    "options": [
      "Emulsions (taladrina) de base aigua, on predomina la refrigeració.",
      "Olis purs de tall, on predomina la lubricació.",
      "Aire comprimit sec per maximitzar el règim econòmic.",
      "Emulsions amb 95% d'aigua per reduir el coeficient k."
    ],
    "correctIndex": 1,
    "explanation": "Al panell inferior dret de m2_d3, els Olis Purs de Tall (base oli → + Lubricació) s'associen a baixes vc (roscat, brotxat), mentre que les emulsions (base aigua → + Refrigeració) s'usen a altes vc."
  }
]);
