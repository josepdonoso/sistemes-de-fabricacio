window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod5"] = (window.SF_EXTRA_QUESTIONS["mod5"] || []).concat(
[
  {
    "id": "m5_q076",
    "subtopic": "T8 + P5 · Classificació FA",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyala l'afirmació FALSA sobre la classificació de les tecnologies de fabricació additiva (T8 / ISO/ASTM 52900):",
    "options": [
      "Les tecnologies basades en fluids inclouen la fotopolimerització en cuba (SLA/DLP) i l'extrusió de material (FFF).",
      "La fusió en llit de pols (PBF) engloba tant processos polimèrics (SLS) com metàl·lics (SLM/DMLS).",
      "El Binder Jetting diposita un aglutinant líquid sobre un llit de pols i requereix postprocés tèrmic en metalls.",
      "L'extrusió de material (FFF/FDM) parteix habitualment d'un filament termoplàstic sòlid."
    ],
    "correctIndex": 0,
    "explanation": "L'extrusió de material (FFF/FDM) es classifica com a tecnologia basada en sòlids (filament termoplàstic), no en fluids; els processos basats en fluids són les resines fotopolímeres (SLA/DLP) o el material jetting."
  },
  {
    "id": "m5_q077",
    "subtopic": "T8 + P5 · FFF / FDM",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les afirmacions següents sobre la fabricació per fil fos (FFF/FDM) és FALSA?",
    "options": [
      "Presenta una marcada anisotropia mecànica, sent habitualment la resistència en l'eix Z inferior a la del pla XY.",
      "L'efecte escalonat (stair-stepping) en superfícies inclinades o corbes disminueix en reduir l'alçada de capa.",
      "Permet fabricar peces metàl·liques denses sense cap etapa de desaglutinat ni sinterització al forn.",
      "Els voladissos pronunciats (habitualment per sobre de ~45° respecte a la vertical) requereixen estructures de suport."
    ],
    "correctIndex": 2,
    "explanation": "El FFF estàndard treballa amb termoplàstics; per obtenir peces metàl·liques calen filaments carregats de pols metàl·lica (amb desaglutinat i sinterització) o bé fusió en llit de pols (SLM/DMLS)."
  },
  {
    "id": "m5_q078",
    "subtopic": "T8 + P5 · SLA / DLP",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a l'estereolitografia (SLA) i el processament digital de llum (DLP), quina afirmació és FALSA?",
    "options": [
      "Utilitzen resines fotopolímeres líquides (termoestables) que polimeritzen sota radiació UV o lumínica.",
      "El postprocés habitual inclou el rentat amb dissolvent (ex. alcohol isopropílic) i el postcurat UV.",
      "Les peces obtingudes en SLA es poden fondre i reciclar fàcilment per fusió tèrmica com si fossin PLA.",
      "La seva porositat interna és molt baixa i la resolució superficial és superior a la del FFF."
    ],
    "correctIndex": 2,
    "explanation": "Les resines fotopolímeres de SLA són polímers termoestables reticulats; un cop curades no es fonen de manera reversible ni es reciclen per fusió."
  },
  {
    "id": "m5_q079",
    "subtopic": "T8 + P5 · SLS",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyala l'afirmació FALSA sobre la sinterització selectiva per làser (SLS) en polímers:",
    "options": [
      "La pols no sinteritzada del llit actua com a suport natural, evitant estructures de suport addicionals.",
      "Permet fabricar geometries internes complexes i mecanismes encaixats en una sola tirada.",
      "El material més habitual és la poliamida (PA12), amb un acabat superficial més rugós que el SLA.",
      "Requereix obligatòriament suports metàl·lics soldats a la placa base per evitar el vinclament tèrmic."
    ],
    "correctIndex": 3,
    "explanation": "SLS en polímers NO necessita suports soldats a una placa base; el llit de pols preescalfada autosoporta la peça i redueix els gradients tèrmics."
  },
  {
    "id": "m5_q080",
    "subtopic": "T8 + P5 · SLM / DMLS",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les afirmacions següents sobre la fusió selectiva per làser de metalls (SLM/DMLS) és FALSA?",
    "options": [
      "Requereix suports metàl·lics per a voladissos, ancoratge a la placa base i dissipació tèrmica.",
      "Es duu a terme en atmosfera controlada o gas inert (argó o nitrogen) per evitar l'oxidació del bany fos.",
      "No genera tensions tèrmiques residuals, motiu pel qual mai no cal tractament tèrmic d'alleujament.",
      "Aconsegueix densitats molt elevades (properes al 99%), amb propietats mecàniques equiparables a les de forja."
    ],
    "correctIndex": 2,
    "explanation": "Els cicles ràpids de fusió i solidificació en SLM generen altes tensions residuals; cal un tractament tèrmic d'alleujament de tensions abans de separar la peça de la placa base."
  },
  {
    "id": "m5_q081",
    "subtopic": "T8 + P5 · Binder Jetting",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte al Binder Jetting, quina afirmació és FALSA?",
    "options": [
      "Un capçal d'injecció diposita un aglutinant líquid de manera selectiva sobre capes de pols.",
      "La peça en verd (just sortir de la impressora) és ja completament densa i no pateix cap contracció posterior.",
      "No requereix estructures de suport gràcies a la pols envoltant del llit.",
      "En metalls, exigeix etapes posteriors de desaglutinat i sinterització al forn."
    ],
    "correctIndex": 1,
    "explanation": "La peça en verd de Binder Jetting és porosa i fràgil; en sinteritzar-la al forn experimenta una contracció significativa (sovint del 15–20%) que cal preveure en el disseny CAD."
  },
  {
    "id": "m5_q082",
    "subtopic": "T8 + P5 · Suports i Orientació",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyala l'afirmació FALSA sobre la selecció d'orientació i suports en fabricació additiva:",
    "options": [
      "Orientar la peça per minimitzar el volum de suports pot reduir el temps d'impressió i el cost de postprocés.",
      "Les superfícies en contacte amb suports solen presentar pitjor acabat superficial i marques residuals.",
      "L'orientació de la peça no afecta en absolut la resistència mecànica ni la precisió dimensional en FFF.",
      "En SLM, els suports també ajuden a evacuar la calor del punt de fusió per evitar distorsions."
    ],
    "correctIndex": 2,
    "explanation": "En FFF l'orientació afecta directament l'anisotropia (resistència segons eixos), l'efecte escalonat i la precisió de forats i voladissos."
  },
  {
    "id": "m5_q083",
    "subtopic": "T8 + P5 · Porositat i Densitat",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Quina de les afirmacions següents sobre la porositat en fabricació additiva és FALSA?",
    "options": [
      "En FFF pot aparèixer porositat intercordó per manca de fusió o paràmetres de flux inadequats.",
      "En SLS, la sinterització sense fusió completa pot deixar una porositat residual superior a la del SLM ben calibrat.",
      "El premsat isostàtic en calent (HIP) s'empra per tancar porositat interna residual en peces metàl·liques.",
      "La porositat interna no té cap efecte sobre la vida a fatiga d'un component metàl·lic sotmès a càrregues cícliques."
    ],
    "correctIndex": 3,
    "explanation": "Els porus interns actuen com a concentradors de tensions i són l'origen habitual de l'inici d'esquerdes de fatiga en components metàl·lics."
  },
  {
    "id": "m5_q084",
    "subtopic": "T8 + P5 · Flux de Treball (P5)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre el flux de treball en impressió 3D (P5), quina afirmació és FALSA?",
    "options": [
      "El format STL aproxima la superfície CAD mitjançant una malla de triangles.",
      "El laminat (slicing) genera les trajectòries i paràmetres de capa (G-code).",
      "Augmentar l'altura de capa (layer height) sempre augmenta el temps total d'impressió d'una peça.",
      "El farciment (infill) permet equilibrar pes, rigidesa i temps d'impressió en peces en FFF."
    ],
    "correctIndex": 2,
    "explanation": "Augmentar l'altura de capa redueix el nombre de capes i, per tant, redueix el temps total d'impressió (a costa d'incrementar l'efecte escalonat)."
  },
  {
    "id": "m5_q085",
    "subtopic": "T8 + P5 · FFF / FDM",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina de les afirmacions següents sobre la densitat de farciment (infill) i la geometria en FFF és CERTA?",
    "options": [
      "Els patrons de farciment (giroide, rejilla, bresca) permeten estalviar material mantenint una rigidesa estructural elevada.",
      "Les parets exteriors (perímetres) no tenen cap influència en la resistència a flexió de la peça.",
      "Un farciment del 0% garanteix una resistència a compressió superior a la d'una peça massissa.",
      "El diàmetre del broquet no limita el gruix mínim de paret imprimible."
    ],
    "correctIndex": 0,
    "explanation": "Els patrons estructurals d'infill optimitzen la relació rigidesa/pes i redueixen el consum de filament i el temps d'impressió."
  },
  {
    "id": "m5_q086",
    "subtopic": "T8 + P5 · SLA / DLP",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin avantatge diferencial presenta DLP respecte a SLA laser convencional en fotopolimerització en cuba?",
    "options": [
      "Projecta una capa completa de forma simultània amb un projector, reduint el temps d'exposició per capa en àrees grans.",
      "Utilitza filferro d'acer inoxidable fos en lloc de resina líquida.",
      "No requereix cap etapa de postcurat ni rentat de resina no polimeritzada.",
      "Només pot imprimir materials ceràmics refractaris sense polímer."
    ],
    "correctIndex": 0,
    "explanation": "En DLP la insolació de cada capa és pràcticament simultània (imatge 2D), mentre que en SLA làser un punt recorre tot el perímetre i l'interior de la secció."
  },
  {
    "id": "m5_q087",
    "subtopic": "T8 + P5 · SLS",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per què el SLS és especialment adequat per a sèries curtes de peces funcionals complexes en poliamida (PA12)?",
    "options": [
      "Perquè combina absència de suports, bona tenacitat i possibilitat d'empaquetar moltes peces en el volum de construcció.",
      "Perquè ofereix transparència òptica superior al vidre sense polit.",
      "Perquè no requereix control tèrmic del llit de pols.",
      "Perquè permet imprimir aliatges de tungstè a temperatura ambient."
    ],
    "correctIndex": 0,
    "explanation": "L'autosuport de la pols permet anidar (nesting) peces en 3D dins del llit, maximitzant l'aprofitament de màquina en sèries curtes i mitjanes."
  },
  {
    "id": "m5_q088",
    "subtopic": "T8 + P5 · SLM / DMLS",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina operació és habitual per separar una peça metàl·lica fabricada per SLM de la placa base?",
    "options": [
      "Electroerosió per fil (EDM) o serrat mecànic, seguida habitualment de tractament tèrmic d'alleujament.",
      "Dissolució en aigua tèbia durant 10 minuts.",
      "Fregament manual amb un raspall de fibres naturals.",
      "Refredament en nitrogen líquid fins a trencar el suport per impacte."
    ],
    "correctIndex": 0,
    "explanation": "Els suports metàl·lics queden units metal·lúrgicament a la placa base; cal tallar-los amb precisió (sovint per EDM) per no danyar la peça."
  },
  {
    "id": "m5_q089",
    "subtopic": "T8 + P5 · Binder Jetting",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina és una aplicació clàssica i molt competitiva del Binder Jetting en la indústria?",
    "options": [
      "La fabricació de motlles i noyos de sorra per a fosa, així com peces metàl·liques en sèries més grans que SLM.",
      "La soldadura per fricció de xapes d'alumini aeronàutic.",
      "El tall per raig d'aigua abrasiu de vidre temperat.",
      "L'embotició profunda de xapa d'acer inoxidable."
    ],
    "correctIndex": 0,
    "explanation": "Binder Jetting destaca per la seva alta velocitat d'impressió en llit de pols, tant per a motlles/noys de fosa com per a components metàl·lics sinteritzats."
  },
  {
    "id": "m5_q090",
    "subtopic": "T8 + P5 · Porositat i Postprocés",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin defecte pot aparèixer en SLM si la densitat d'energia del làser és insuficient?",
    "options": [
      "Falta de fusió (lack of fusion) entre capes o cordons, amb cavitats irregulars i pèrdua de resistència mecànica.",
      "Recristal·lització completa amb desaparició de qualsevol tensió residual.",
      "Transformació automàtica del metall en un polímer termoplàstic.",
      "Augment de la conductivitat elèctrica per sobre de la plata pura."
    ],
    "correctIndex": 0,
    "explanation": "Una energia insuficient (o velocitat d'escombrat excessiva) impedeix fondre correctament la capa inferior, generant porus per manca de fusió."
  },
  {
    "id": "m5_q091",
    "subtopic": "T8 + P5 · Toleràncies i Acabat",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per què les superfícies funcionals (ajustos, seients de coixinets, rosces) en peces d'impressió additiva solen requerir mecanització posterior?",
    "options": [
      "Perquè l'acabat superficial, la rugositat i les toleràncies dimensionals de l'FA solen ser inferiors als del mecanitzat.",
      "Perquè la fabricació additiva no pot generar cap geometria corba.",
      "Perquè el mecanitzat redueix el pes de la peça sense alterar-ne les dimensions.",
      "Perquè les peces additives no es poden subjectar mai en un torn ni en un centre de mecanitzat."
    ],
    "correctIndex": 0,
    "explanation": "És habitual aplicar estratègies híbrides (near-net-shape): imprimir la geometria complexa i mecanitzar només les zones funcionals crítiques."
  },
  {
    "id": "m5_q092",
    "subtopic": "T8 + P5 · Efecte Escalonat",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una peça impresa en capes, quin efecte geomètric es produeix en una rampa inclinada respecte al pla horitzontal?",
    "options": [
      "L'efecte escalonat (stair-stepping), proporcional a l'altura de capa i dependent de l'angle d'inclinació.",
      "La desaparició de la rugositat en tots els eixos.",
      "Un augment de la densitat del material per sobre del límit teòric.",
      "La reducció de la contracció tèrmica a zero."
    ],
    "correctIndex": 0,
    "explanation": "La discretització en capes planes crea esglaons visibles a les superfícies inclinades; es mitiga amb capes més fines o postprocés."
  },
  {
    "id": "m5_q093",
    "subtopic": "T8 + P5 · Suports",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les tecnologies següents requereixen HABITUALMENT suports en la majoria de geometries (incloent voladissos o ancoratge)?\n1. FFF / FDM\n2. SLA / DLP\n3. SLS (polímers)\n4. SLM / DMLS (metalls)",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "FFF, SLA/DLP i SLM/DMLS (3 en total) requereixen habitualment suports; SLS en polímers s'autosuporta amb el llit de pols."
  },
  {
    "id": "m5_q094",
    "subtopic": "T8 + P5 · Postprocés",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre postprocés en FA són CERTES?\n1. SLA requereix rentat i postcurat UV.\n2. SLM pot requerir alleujament de tensions tèrmiques.\n3. Binder Jetting metàl·lic pot requerir desaglutinat i sinterització.\n4. Cap tecnologia additiva no necessita mai cap postprocés.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Les afirmacions 1, 2 i 3 són certes (3 en total); la 4 és falsa perquè gairebé totes les peces funcionals requereixen algun postprocés."
  },
  {
    "id": "m5_q095",
    "subtopic": "T8 + P5 · Porositat",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les afirmacions següents sobre porositat i densitat en FA són CERTES?\n1. La porositat interna pot reduir la resistència a fatiga.\n2. El SLM pot assolir densitats properes al 99%.\n3. Les peces en verd de Binder Jetting solen tenir porositat elevada.\n4. El SLA té habitualment més porositat interna oberta que el Binder Jetting en verd.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Les 1, 2 i 3 són certes (3 en total). La 4 és falsa perquè el SLA fotopolimeritza una resina contínua amb porositat molt baixa."
  },
  {
    "id": "m5_q096",
    "subtopic": "T8 + P5 · Paràmetres P5",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les variables següents pertanyen a la configuració de laminat (slicing) en FFF?\n1. Altura de capa\n2. Percentatge i patró de farciment (infill)\n3. Orientació de la peça\n4. Temperatura de recristal·lització d'un acer de forja en calent",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Les variables 1, 2 i 3 són paràmetres de laminat/impressió en FFF (3 en total); la 4 correspon a metal·lúrgia de deformació plàstica (T6)."
  },
  {
    "id": "m5_q097",
    "subtopic": "T8 + P5 · Suports en Llit de Pols",
    "type": "visual",
    "diagramRef": "m5_d6",
    "stem": "Observa el diagrama m5_d6. Quines dues tecnologies de llit de pols indiquen explícitament «NO (pols autosoport.)» pel que fa als suports?",
    "options": [
      "SLS (polímers) i Binder Jetting.",
      "SLA/DLP i SLM/DMLS.",
      "FFF/FDM i SLM/DMLS.",
      "SLA/DLP i Binder Jetting."
    ],
    "correctIndex": 0,
    "explanation": "Al diagrama m5_d6, SLS i Binder Jetting marquen NO en suports (pols autosoportant), mentre que FFF, SLA/DLP i SLM/DMLS marquen SÍ."
  },
  {
    "id": "m5_q098",
    "subtopic": "T8 + P5 · SLM vs. SLS",
    "type": "visual",
    "diagramRef": "m5_d6",
    "stem": "Segons la columna SLM / DMLS del diagrama m5_d6, per què calen suports metàl·lics tot i tractar-se d'un llit de pols?",
    "options": [
      "Per les tensions tèrmiques i la dissipació de calor durant la fusió del metall.",
      "Perquè la resina UV no pot solidificar sense suports.",
      "Perquè el filament termoplàstic es trenca en caure.",
      "Per evitar la sinterització al forn."
    ],
    "correctIndex": 0,
    "explanation": "El diagrama m5_d6 destaca que en SLM/DMLS els suports són necessaris per gestionar tensions i calor (ancoratge i evacuació tèrmica)."
  },
  {
    "id": "m5_q099",
    "subtopic": "T8 + P5 · Binder Jetting",
    "type": "visual",
    "diagramRef": "m5_d6",
    "stem": "A la columna Binder Jetting del diagrama m5_d6, quin postprocés clau s'indica per densificar la peça després de la impressió?",
    "options": [
      "Desaglutinat i sinterització al forn (amb contracció).",
      "Només refredament a l'aire sense forn.",
      "Extrusió directa en calent amb mandril.",
      "Plegat en V amb recuperació elàstica."
    ],
    "correctIndex": 0,
    "explanation": "Al diagrama m5_d6, Binder Jetting assenyala el desaglutinat i la sinterització al forn com a postprocés clau per reduir la porositat en verd."
  },
  {
    "id": "m5_q100",
    "subtopic": "T8 + P5 · SLA / DLP",
    "type": "visual",
    "diagramRef": "m5_d6",
    "stem": "Segons la columna SLA / DLP del diagrama m5_d6, quin és el postprocés típic i el comportament de porositat?",
    "options": [
      "Rentat IPA + postcurat UV, amb porositat molt baixa i màxima resolució.",
      "Alta anisotropia en Z amb cordons visibles i sense postcurat.",
      "Pols autosoportant amb sinterització a 1.200 °C.",
      "Rebava perimetral i desbarbat en premsa."
    ],
    "correctIndex": 0,
    "explanation": "A m5_d6, SLA/DLP combina molt baixa porositat i alta resolució amb rentat en IPA i postcurat UV."
  }
]
);
