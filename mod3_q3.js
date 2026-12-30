window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod3"] = (window.SF_EXTRA_QUESTIONS["mod3"] || []).concat(
[
  {
    "id": "m3_q051",
    "subtopic": "Geometria de la broca helicoïdal",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la geometria d'una broca helicoïdal estàndard és FALSA:",
    "options": [
      "Disposa de dues arestes principals de tall simètriques unides al centre per un fil de tall transversal (fil central).",
      "Les faixes o guies laterals cilíndriques que recorren l'hèlix realitzen la major part de l'arrencament de material a la paret del forat.",
      "L'angle de punta habitual (ψ) per foradar acers convencionals és d'aproximadament 118°–120°.",
      "La velocitat de tall no és constant al llarg de l'aresta: val zero a l'eix central i assoleix el màxim a la perifèria (diàmetre D)."
    ],
    "correctIndex": 1,
    "explanation": "És falsa: les faixes o guies laterals de la broca helicoïdal NO tallen material; la seva funció és exclusivament guiar i centrar la broca dins el forat mentre redueixen el fregament."
  },
  {
    "id": "m3_q052",
    "subtopic": "Foradament: característiques i paràmetres",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el procés de foradament amb broca helicoïdal és FALSA:",
    "options": [
      "La secció transversal de la broca és relativament feble, fet que li confereix poca rigidesa i una qualitat dimensional típica IT9–IT11.",
      "La velocitat de tall recomanada en foradament sol ser aproximadament el 80% de la recomanada per al tornejament del mateix material.",
      "A causa del fil central transversal, la broca s'autocentra perfectament sobre superfícies inclinades sense necessitat de puntejat ni casquet guia.",
      "En forats profunds cal extreure periòdicament la broca (cicle de picoteig) o usar refrigeració interna per evacuar la ferritja i refredar les arestes."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: precisament el fil central transversal (on v_c = 0) provoca empenta axial elevada i tendència a desviar-se en entrar; per centrar amb precisió cal un puntejat previ (broca de centrar) o un casquet guia."
  },
  {
    "id": "m3_q053",
    "subtopic": "Foradament: forces, potència i temps",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre el càlcul de temps i potència en foradament en massís és FALSA:",
    "options": [
      "En un forat passant d'una xapa de gruix e, la longitud de tall efectiva ha d'incloure l'altura del con de punta h1 = D / (2 · tan(ψ/2)).",
      "El temps de tall es calcula com t_c = L_total / (a_v · n), on a_v és l'avanç per volta de la broca.",
      "La potència de tall es calcula amb P_c = (k · σ_t · a_v · D · v_c) / (60 · 1000), sense cap factor 1/4 perquè tota l'aresta talla a velocitat v_c.",
      "L'avanç per volta orientatiu per a una broca helicoïdal en acer es pot estimar com a_v ≈ D / 100 (mm/volta)."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: en foradament en massís apareix el factor 1/4 a la potència de tall: P_c = (k · σ_t · a_v · D · v_c) / (4 · 60 · 1000), perquè la profunditat radial és p = D/2 (factor 1/2) i la velocitat mitjana de tall al llarg del radi és v_c/2 (un altre factor 1/2)."
  },
  {
    "id": "m3_q054",
    "subtopic": "Broca mandril",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la broca mandril (eina d'eixamplament) és FALSA:",
    "options": [
      "Disposa de 3 o més arestes de tall i una secció recta més robusta i rígida que la d'una broca helicoïdal.",
      "Està dissenyada per foradar directament en material massís sense necessitat d'un forat previ.",
      "Permet millorar la precisió dimensional i la rectitud d'un forat prèviament fet amb broca helicoïdal (qualitat típica IT8–IT9).",
      "Sovint s'utilitza com a operació intermèdia entre el foradament en massís i l'escariat d'acabat."
    ],
    "correctIndex": 1,
    "explanation": "És falsa: la broca mandril té la punta truncada (sense fil de tall al centre), per la qual cosa NO pot foradar en massís; només serveix per eixamplar i corregir un forat previ."
  },
  {
    "id": "m3_q055",
    "subtopic": "Escariador (Reamer)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre l'escariat i l'escariador és FALSA:",
    "options": [
      "L'escariador posseeix múltiples arestes de tall (habitualment entre 6 i 12) amb hèlix plana o ranures rectes.",
      "Arrenca una sobrethickness molt petita (poques dècimes de mil·límetre) per obtenir qualitats dimensionals precises (IT6–IT7) i bon acabat superficial.",
      "És l'eina ideal per corregir desviacions importants de posició (centrat) d'un forat previ mal ubicat.",
      "En retirar l'escariador del forat, cal mantenir-lo girant en el mateix sentit de tall i no invertir el gir per evitar ratllar la superfície acabada."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: l'escariador segueix l'eix del forat existent; millora el diàmetre, la rodonesa i la rugositat (IT6–IT7), però NO pot corregir errors de posició de l'eix del forat."
  },
  {
    "id": "m3_q056",
    "subtopic": "Tipus de trepants (màquines de foradar)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els tipus de trepants (màquines de foradament) és FALSA:",
    "options": [
      "El trepant sensitiu (de sobretaula) empra avanç manual per palanca i s'utilitza per a forats de petit diàmetre.",
      "El trepant de columna disposa d'una taula regulable en altura sobre la columna i pot incorporar avanç automàtic.",
      "El trepant radial permet posicionar el capçal sobre diferents punts d'una peça gran i pesada sense haver de moure la peça.",
      "El trepant radial és exclusiu per a peces molt petites i lleugeres que l'operari subjecta directament amb la mà."
    ],
    "correctIndex": 3,
    "explanation": "És falsa: el trepant radial està pensat precisament per a peces GRANS I PESADES que no es poden desplaçar fàcilment sobre una taula; és el braç giratori i el carro portacapçal qui es mouen fins a cada forat."
  },
  {
    "id": "m3_q057",
    "subtopic": "Geometria de la broca helicoïdal",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre la influència dels angles de la broca helicoïdal és FALSA:",
    "options": [
      "Per a materials tous i dúctils (com alumini o plàstics) solen utilitzar-se angles de punta ψ més petits i angles d'hèlix més grans per facilitar l'evacuació de ferritja.",
      "Per a materials durs i resistents (com acers aliats o inoxidables) s'empren angles de punta ψ més grans (p. ex. 130°–140°) per reforçar les arestes.",
      "L'angle de despreniment γ d'una broca helicoïdal és estrictament constant des del centre fins a la perifèria.",
      "Un esmolat asimètric de les dues arestes principals provoca que el forat surti sobredimensionat i amb esforços desiguals."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: en una broca helicoïdal, l'angle de despreniment γ varia al llarg del radi: és màxim a la perifèria (igual a l'angle d'hèlix) i disminueix progressivament cap al centre (fins a arribar a ser negatiu al fil central)."
  },
  {
    "id": "m3_q058",
    "subtopic": "Tipus de trepants (màquines de foradar)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre els trepants multibroca i de capçals múltiples és FALSA:",
    "options": [
      "Un trepant multibroca (o de fusos múltiples) permet mecanitzar simultàniament diversos forats en una mateixa peça, reduint el temps de cicle en grans sèries.",
      "Els trepants en línia (de diversos capçals independents sobre una bancada comuna) faciliten encadenar operacions seqüencials com foradar, mandrinar i escariar.",
      "Els trepants multibroca són la millor opció econòmica per a peces unitàries o prototips que canvien constantment de disseny.",
      "En producció en sèrie, l'ús de plantilles de foradament amb casquets guia evita el traçat manual i assegura la repetibilitat de posició."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: els trepants multibroca tenen temps i costos de preparació elevats, per la qual cosa només són rendibles en grans sèries; per a peces unitàries o lots petits s'empra un trepant convencional o un centre CNC."
  },
  {
    "id": "m3_q059",
    "subtopic": "Operacions derivades del foradament",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Assenyaleu quina de les següents afirmacions sobre operacions associades al foradament és FALSA:",
    "options": [
      "L'avellanat (countersinking) crea un allotjament cònic a l'entrada d'un forat per encastar cargols de cap cònic o matar arestes.",
      "El rebaixat cilíndric (counterboring) mecanitza un esglaó cilíndric coaxial per allotjar cargols de cap cilíndric (tipus Allen).",
      "El roscat amb mascle en un trepant no requereix mai invertir el sentit de gir del capçal per retirar el mascle del forat.",
      "La broca de centrar (puntejat) crea un petit con guia inicial que impedeix que la broca helicoïdal flexi i es desviï en començar."
    ],
    "correctIndex": 2,
    "explanation": "És falsa: en roscar un forat amb mascle, un cop assolida la profunditat, cal INVERTIR el sentit de gir del capçal (o usar un portamascles inversor) per desenroscar i retirar el mascle sense destrossar la rosca."
  },
  {
    "id": "m3_q060",
    "subtopic": "Foradament: forces, potència i temps",
    "type": "certa",
    "diagramRef": null,
    "stem": "S'ha de fer un forat passant de D = 20 mm en una placa d'acer de gruix e = 25 mm amb una broca helicoïdal d'angle de punta ψ = 120°. Quina longitud total de tall L_total ha de recórrer la punta de la broca per travessar completament la placa?",
    "options": [
      "L_total ≈ 25,00 mm",
      "L_total ≈ 30,77 mm",
      "L_total ≈ 35,00 mm",
      "L_total ≈ 45,00 mm"
    ],
    "correctIndex": 1,
    "explanation": "L'altura del con de punta és h1 = D / (2 · tan(ψ/2)) = 20 / (2 · tan 60°) = 20 / (2 · 1,732) ≈ 5,77 mm. Per tant, L_total = e + h1 = 25 + 5,77 = 30,77 mm (Exercici 3.4.3 d'ETSEIB)."
  },
  {
    "id": "m3_q061",
    "subtopic": "Foradament: forces, potència i temps",
    "type": "certa",
    "diagramRef": null,
    "stem": "Seguint l'Exercici 3.4.3 d'ETSEIB: per realitzar el forat passant de L_total = 30,77 mm amb un avanç a_v = 0,2 mm/volta en un temps de tall t_c = 15 s (0,25 min), quina velocitat de gir n es necessita?",
    "options": [
      "n ≈ 615 rpm",
      "n ≈ 308 rpm",
      "n ≈ 1231 rpm",
      "n ≈ 154 rpm"
    ],
    "correctIndex": 0,
    "explanation": "Com que t_c = L_total / (a_v · n), aïllem n = L_total / (a_v · t_c) = 30,77 / (0,2 · 0,25) = 30,77 / 0,05 ≈ 615,4 rpm."
  },
  {
    "id": "m3_q062",
    "subtopic": "Foradament: forces, potència i temps",
    "type": "certa",
    "diagramRef": null,
    "stem": "Es forada en massís un forat de D = 20 mm en un acer de σ_t = 600 N/mm² (k = 3) amb a_v = 0,2 mm/volta i v_c = 37,7 m/min en un trepant de rendiment η = 0,8. Quina potència de motor P_m requereix l'operació?",
    "options": [
      "P_m ≈ 1,41 kW",
      "P_m ≈ 5,65 kW",
      "P_m ≈ 2,83 kW",
      "P_m ≈ 0,71 kW"
    ],
    "correctIndex": 0,
    "explanation": "Aplicant la fórmula ETSEIB de foradament en massís: P_m = (k · σ_t · a_v · D · v_c) / (η · 4 · 60 · 1000) = (3 · 600 · 0,2 · 20 · 37,7) / (0,8 · 240.000) = 271.440 / 192.000 ≈ 1,41 kW."
  },
  {
    "id": "m3_q063",
    "subtopic": "Seqüència d'eines de foradament",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina és la seqüència d'operacions i eines més adequada per obtenir un forat precís de Ø 30H7 en una peça massissa d'acer en un trepant?",
    "options": [
      "1r Puntejat → 2n Broca helicoïdal (p. ex. Ø 27) → 3r Broca mandril (p. ex. Ø 29,7) → 4t Escariador (Ø 30H7).",
      "1r Escariador Ø 30H7 directament en massís → 2n Broca helicoïdal Ø 30.",
      "1r Broca mandril Ø 30 en massís → 2n Puntejat final.",
      "1r Broca helicoïdal Ø 30H7 en una sola passada, ja que garanteix qualitat IT6."
    ],
    "correctIndex": 0,
    "explanation": "Per assolir qualitat H7 (IT7) des de massís cal: centrar (puntejat), desbastar el gruix del forat amb broca helicoïdal, millorar geometria/rectitud amb broca mandril deixant unes dècimes i acabar amb escariador."
  },
  {
    "id": "m3_q064",
    "subtopic": "Broca mandril",
    "type": "certa",
    "diagramRef": null,
    "stem": "Per obtenir un forat de diàmetre 30H8 en una peça massissa (com al Problema 3.4.2 d'ETSEIB), quina combinació de dues eines proposa el procediment estàndard?",
    "options": [
      "1r Broca helicoïdal Ø 27 mm i 2n Broca mandril Ø 30H8 mm.",
      "1r Broca mandril Ø 27 mm i 2n Broca helicoïdal Ø 30H8 mm.",
      "1r Escariador Ø 27 mm i 2n Broca helicoïdal Ø 30 mm.",
      "Només una broca helicoïdal Ø 30 mm sense operació posterior."
    ],
    "correctIndex": 0,
    "explanation": "Com que la tolerància demanada és H8 (IT8), la broca helicoïdal (IT9–IT11) no arriba sola, però sí que s'hi arriba fent un forat previ amb broca helicoïdal (Ø 27 mm) i acabant amb broca mandril Ø 30H8 mm."
  },
  {
    "id": "m3_q065",
    "subtopic": "Geometria de la broca helicoïdal",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quina és la funció principal de les dues ranures helicoïdals (canals) que recorren el cos d'una broca helicoïdal?",
    "options": [
      "Permetre l'evacuació de la ferritja cap a l'exterior, facilitar l'arribada del fluid de tall a la punta i definir l'angle de despreniment a la perifèria.",
      "Augmentar la rigidesa a torsió de la broca fent que la secció sigui més massissa que una barra plena.",
      "Tallar radialment la paret cilíndrica del forat per assolir una qualitat IT6.",
      "Eliminar completament el fil de tall central perquè la velocitat al centre sigui igual a v_c."
    ],
    "correctIndex": 0,
    "explanation": "Les ranures helicoïdals actuen com a cargol d'Arquimedes per extreure la ferritja, deixen passar el refrigerant cap a les arestes i determinen l'angle de despreniment a la perifèria."
  },
  {
    "id": "m3_q066",
    "subtopic": "Tipus de trepants (màquines de foradar)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin tipus de trepant és el més adequat per mecanitzar una dotzena de forats de Ø 25 mm distribuïts sobre una bancada de fosa de 600 kg de pes?",
    "options": [
      "Trepant radial, ja que permet orientar el braç i desplaçar el capçal sobre cada forat sense moure la peça pesada.",
      "Trepant sensitiu de sobretaula amb avanç manual.",
      "Trepant portàtil manual sense suport.",
      "Escariador manual accionat amb giramascles."
    ],
    "correctIndex": 0,
    "explanation": "El trepant radial disposa d'una base pesada on es fixa la peça gran i d'un braç giratori amb carro mòbil que posiciona la broca en coordenades polars sobre qualsevol punt de la peça."
  },
  {
    "id": "m3_q067",
    "subtopic": "Foradament: característiques i paràmetres",
    "type": "certa",
    "diagramRef": null,
    "stem": "En una operació de foradament amb broca helicoïdal sobre acer, si la velocitat de tall recomanada en tornejament és de 25 m/min i el diàmetre de la broca és D = 16 mm, quins valors orientatius de v_c i a_v recomanen els criteris pràctics del tema?",
    "options": [
      "v_c ≈ 20 m/min (80% del torneig) i a_v ≈ 0,16 mm/volta (D/100).",
      "v_c ≈ 50 m/min (200% del torneig) i a_v ≈ 1,6 mm/volta (D/10).",
      "v_c ≈ 5 m/min (20% del torneig) i a_v ≈ 0,016 mm/volta (D/1000).",
      "v_c ≈ 25 m/min (100% del torneig) i a_v ≈ 0,80 mm/volta (D/20)."
    ],
    "correctIndex": 0,
    "explanation": "Els criteris pràctics en foradament estableixen v_c ≈ 0,80 · v_c(torneig) = 20 m/min (per la pitjor refrigeració i evacuació de ferritja) i a_v ≈ D/100 = 16/100 = 0,16 mm/volta."
  },
  {
    "id": "m3_q068",
    "subtopic": "Geometria de la broca helicoïdal",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre la BROCA HELICOÏDAL són CERTES?\nI. Té 2 arestes de tall principals.\nII. Les seves guies laterals NO tallen material.\nIII. Al fil central transversal la velocitat de tall és nul·la (v_c = 0).\nIV. Proporciona una qualitat dimensional típica IT6–IT7 en una sola passada.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 afirmacions). La IV és falsa: la broca helicoïdal dóna qualitat IT9–IT11 (per a IT6–IT7 cal escariador)."
  },
  {
    "id": "m3_q069",
    "subtopic": "Seqüència d'eines de foradament",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions comparant BROCA HELICOÏDAL, BROCA MANDRIL i ESCARIADOR són CERTES?\nI. Només la broca helicoïdal pot foradar directament en massís.\nII. La broca mandril té 3 o més arestes i és més rígida que la broca helicoïdal.\nIII. L'escariador té múltiples arestes (6–12) i assoleix qualitats IT6–IT7.\nIV. La broca mandril pot corregir errors lleus de rectitud/eix d'un forat previ.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 3,
    "explanation": "Totes 4 afirmacions són certes i resumeixen la progressió de rigidesa, nombre d'arestes i qualitat IT de les tres eines."
  },
  {
    "id": "m3_q070",
    "subtopic": "Foradament: forces, potència i temps",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents expressions per al FORADAMENT EN MASSÍS són CORRECTES?\nI. v_c = (π · D · n) / 1000\nII. h1 = D / (2 · tan(ψ/2)) (altura del con de punta)\nIII. P_c = (k · σ_t · a_v · D · v_c) / (4 · 60 · 1000) [kW]\nIV. t_c = L_total / (a_v · n)",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 3,
    "explanation": "Totes 4 expressions són exactament les fórmules oficials de foradament utilitzades als problemes d'ETSEIB."
  },
  {
    "id": "m3_q071",
    "subtopic": "Tipus de trepants (màquines de foradar)",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre MÀQUINES DE FORADAMENT són CERTES?\nI. El trepant sensitiu té avanç manual i s'empra per a diàmetres petits.\nII. El trepant radial és adequat per a peces grans i pesades.\nIII. Els trepants multibroca són rendibles per a producció en sèrie.\nIV. En un trepant convencional, la peça gira a alta velocitat mentre la broca roman fixa sense girar.",
    "options": [
      "Només 1",
      "2",
      "3",
      "Totes 4"
    ],
    "correctIndex": 2,
    "explanation": "Són certes I, II i III (3 afirmacions). La IV és falsa: en un trepant, és l'EINA (broca) qui té tant el moviment de rotació (tall) com el d'avanç axial, mentre la peça roman fixa (al revés que al torn)."
  },
  {
    "id": "m3_q072",
    "subtopic": "Geometria de la broca helicoïdal",
    "type": "visual",
    "diagramRef": "m3_d3",
    "stem": "Observant la columna 1 del diagrama m3_d3 (Broca helicoïdal), quines dues anotacions crítiques assenyalen els punts febles geomètrics d'aquesta eina?",
    "options": [
      "Guies laterals (NO tallen) i Fil central (v_c = 0), juntament amb una secció feble poc rígida.",
      "Punta truncada (forat previ) i 6–12 arestes de tall.",
      "Hèlix plana i qualitat dimensional IT6–IT7.",
      "NO pot foradar en massís i només arrenca dècimes de mm."
    ],
    "correctIndex": 0,
    "explanation": "A la columna 1 de m3_d3 es destaquen les guies laterals (NO tallen), el fil central (v_c = 0), ψ ≈ 120° (acer), 2 arestes i secció feble (poc rígida, IT9–IT11)."
  },
  {
    "id": "m3_q073",
    "subtopic": "Broca mandril",
    "type": "visual",
    "diagramRef": "m3_d3",
    "stem": "Observant la columna 2 del diagrama m3_d3 (Broca mandril), per què la seva punta apareix dibuixada truncada i amb l'avís en vermell 'NO pot foradar en massís'?",
    "options": [
      "Perquè no té arestes de tall fins al centre i necessita un forat previ per poder eixamplar-lo i corregir errors d'eix/rectitud.",
      "Perquè les seves 2 arestes estan dissenyades només per fer puntejats superficials.",
      "Perquè gira en sentit contrari a la broca helicoïdal i només polit superfícies.",
      "Perquè té menys rigidesa que una broca helicoïdal i es trencaria en entrar."
    ],
    "correctIndex": 0,
    "explanation": "Com mostra la columna 2 de m3_d3, la broca mandril té punta truncada, 3 o més arestes i secció més rígida (IT8–IT9): serveix per eixamplar un forat previ i corregir-ne la rectitud, però no pot foradar en massís."
  },
  {
    "id": "m3_q074",
    "subtopic": "Escariador (Reamer)",
    "type": "visual",
    "diagramRef": "m3_d3",
    "stem": "Observant la columna 3 del diagrama m3_d3 (Escariador), quina qualitat dimensional i quina limitació en vermell caracteritzen aquesta eina?",
    "options": [
      "Qualitat IT6–IT7 (6–12 arestes, arrenca dècimes de mm) i limitació: NO corregeix errors de posició.",
      "Qualitat IT9–IT11 (2 arestes) i limitació: poc rígida.",
      "Qualitat IT8–IT9 (3 arestes) i limitació: només per a materials no ferrosos.",
      "Qualitat IT4–IT5 (sense arestes) i limitació: treballa per abrasió."
    ],
    "correctIndex": 0,
    "explanation": "La columna 3 de m3_d3 indica clarament: 6–12 arestes, hèlix plana/múltiples fils, qualitat IT6–IT7, arrenca dècimes de mm i en vermell 'NO corregeix errors de posició'."
  },
  {
    "id": "m3_q075",
    "subtopic": "Seqüència d'eines de foradament",
    "type": "visual",
    "diagramRef": "m3_d3",
    "stem": "Seguint l'esquema comparatiu de les 3 columnes del diagrama m3_d3 d'esquerra a dreta, com evolucionen el nombre d'arestes, la rigidesa i la qualitat IT?",
    "options": [
      "Augmenta el nombre d'arestes (2 → ≥3 → 6–12), augmenta la rigidesa i millora la precisió (IT9–11 → IT8–9 → IT6–7).",
      "Disminueix el nombre d'arestes i empitjora la qualitat IT de l'esquerra cap a la dreta.",
      "Augmenta la velocitat d'arrencament de ferritja fins al màxim a l'escariador.",
      "Es manté constant la qualitat IT9 en les tres eines i només canvia la longitud del mànec."
    ],
    "correctIndex": 0,
    "explanation": "El diagrama m3_d3 mostra la progressió clàssica Broca helicoïdal → Broca mandril → Escariador: més arestes (2 → ≥3 → 6–12), més rigidesa, menys material arrencat i millor tolerància (IT9–11 → IT8–9 → IT6–7)."
  }
]
);
