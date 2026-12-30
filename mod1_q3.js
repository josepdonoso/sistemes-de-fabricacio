window.SF_EXTRA_QUESTIONS = window.SF_EXTRA_QUESTIONS || {};
window.SF_EXTRA_QUESTIONS["mod1"] = (window.SF_EXTRA_QUESTIONS["mod1"] || []).concat([
  {
    "id": "m1_q051",
    "subtopic": "T2 · Calibres P/NP (concepte i aplicació)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb la verificació mitjançant calibres Passa / No Passa (P/NP), quina afirmació és FALSA?",
    "options": [
      "Proporcionen una verificació qualitativa i objectiva (peça bona / peça dolenta) sense donar una lectura numèrica de la cota.",
      "Són especialment ràpids i econòmics en produccions en sèrie, ja que requereixen menys temps i menys qualificació que la mesura directa.",
      "Permeten fer el seguiment estadístic de la deriva dimensional d'una màquina (gràfics de control per variables) abans que es produeixin peces fora de tolerància.",
      "El seu cost inicial només s'amortitza per a lots mitjans o grans, ja que cada calibre serveix únicament per a una dimensió i tolerància concreta."
    ],
    "correctIndex": 2,
    "explanation": "Els calibres P/NP no donen el valor numèric de la dimensió (només OK/NG), per la qual cosa NO permeten detectar tendències ni fer gràfics de control per variables per anticipar el desgast de l'eina."
  },
  {
    "id": "m1_q052",
    "subtopic": "T2 · Calibres P/NP — Desgast i zones de fabricació",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a les toleràncies de fabricació i el desgast dels calibres Passa / No Passa (P/NP), quina afirmació és FALSA?",
    "options": [
      "El costat PASSA comprova sempre el límit de màxim material de la peça (Dmín en un forat, dmàx en un eix).",
      "El costat NO PASSA no incorpora marge de desgast perquè en les peces correctes no ha d'entrar i, per tant, pràcticament no frega.",
      "En un calibre tampó per verificar forats, el desgast fa que el diàmetre del costat PASSA augmenti progressivament amb l'ús.",
      "Les zones de tolerància de fabricació del calibre se situen cap a l'interior de la tolerància de la peça per evitar acceptar peces fora de tolerància."
    ],
    "correctIndex": 2,
    "explanation": "El desgast sempre elimina material per fregament: en un tampó (que és un cilindre exterior), el diàmetre del costat PASSA DISMINUEIX amb l'ús (no augmenta). En una ferradura per a eixos és on l'obertura augmenta."
  },
  {
    "id": "m1_q053",
    "subtopic": "T2 · Principi de Taylor en calibres P/NP",
    "type": "falsa",
    "diagramRef": null,
    "stem": "D'acord amb el Principi de Taylor aplicat al disseny de calibres Passa / No Passa, quina afirmació és FALSA?",
    "options": [
      "El costat PASSA ha de tenir forma cilíndrica completa i longitud suficient per verificar simultàniament la dimensió de màxim material i els errors de forma (rectitud, rodonesa).",
      "El costat NO PASSA ha de tenir contacte puntual o curt per verificar únicament la dimensió local de mínim material sense quedar blocat per errors de forma.",
      "Tant el costat PASSA com el costat NO PASSA han de tenir exactament la mateixa longitud cilíndrica per garantir una comprovació simètrica.",
      "En un calibre tampó cilíndric normalitzat, el costat PASSA és visiblement més llarg que el costat NO PASSA."
    ],
    "correctIndex": 2,
    "explanation": "Segons el Principi de Taylor, el costat PASSA ha de ser llarg (comprova envolupant de màxim material i forma) i el costat NO PASSA ha de ser curt o de contacte puntual (comprova cota local de mínim material)."
  },
  {
    "id": "m1_q054",
    "subtopic": "T2 · Fabricació per famílies (muntatge selectiu)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre la fabricació per famílies (classificació o muntatge selectiu) per obtenir ajustos molt precisos, quina afirmació és FALSA?",
    "options": [
      "Consisteix a fabricar forats i eixos amb toleràncies més amples (i més econòmiques), mesurar-los, classificar-los en grups o famílies i aparellar cada grup de forats amb el seu grup equivalent d'eixos.",
      "Permet aconseguir jocs o serratges molt estrets sense haver d'assumir el cost exponencial de mecanitzar totes les peces en qualitats IT3–IT4.",
      "Manté la intercanviabilitat total i universal de qualsevol peça de recanvi amb qualsevol altra del lot sense haver de respectar la classe o família.",
      "És una estratègia clàssica en fabricació de rodaments de boles, pistons/cilindres i injectors dièsel."
    ],
    "correctIndex": 2,
    "explanation": "El principal inconvenient del muntatge selectiu (per famílies) és que es PERD la intercanviabilitat universal: una peça de recanvi només es pot muntar amb una parella de la seva mateixa família (o requereix gestió de classes)."
  },
  {
    "id": "m1_q055",
    "subtopic": "T2 + P1 · Temperatura de referència (20 °C) i dilatació",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte a la temperatura de referència en metrologia dimensional (ISO 1) i els errors per dilatació tèrmica, quina afirmació és FALSA?",
    "options": [
      "La temperatura de referència normalitzada internacionalment per a totes les cotes i instruments de mesura dimensional és de 20 °C.",
      "Si una peça d'acer i un micròmetre d'acer (amb igual coeficient de dilatació α) es troben tots dos en equilibri tèrmic a 28 °C, l'error diferencial de mesura és pràcticament nul.",
      "Si es mesura una peça d'alumini (α ≈ 23·10⁻⁶ °C⁻¹) amb un peu de rei d'acer (α ≈ 11,5·10⁻⁶ °C⁻¹) a 30 °C, la lectura obtinguda serà més petita que la dimensió real de la peça a 20 °C.",
      "En mesures d'alta precisió cal deixar estabilitzar tèrmicament peça i instrument a la sala de metrologia i evitar escalfar l'instrument amb el contacte prolongat de les mans."
    ],
    "correctIndex": 2,
    "explanation": "A 30 °C (T > 20 °C), com que α_alumini > α_acer, la peça d'alumini s'ha dilatat MÉS que el peu de rei d'acer; per tant, la lectura obtinguda serà MÉS GRAN (error positiu), no pas més petita."
  },
  {
    "id": "m1_q056",
    "subtopic": "P1 · Peu de rei (Vernier) — Característiques i ús",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En relació amb el peu de rei (calibre de corredissa amb nònius o vernier), quina afirmació és FALSA?",
    "options": [
      "Permet mesurar dimensions exteriors, interiors, profunditats i esglaons amb un únic instrument.",
      "L'apreciació (resolució) d'un nònius es calcula com el quocient entre la divisió mínima del regle principal (normalment 1 mm) i el nombre de divisions del nònius.",
      "Un peu de rei amb nònius de 20 divisions té una apreciació de 0,02 mm.",
      "Com que no compleix el principi d'Abbe (l'escala està desplaçada respecte a l'eix de mesura), una força excessiva sobre el cursor pot introduir errors de basculament."
    ],
    "correctIndex": 2,
    "explanation": "L'apreciació és 1 mm / 20 divisions = 0,05 mm (no 0,02 mm). Per tenir una apreciació de 0,02 mm cal un nònius de 50 divisions (1 / 50 = 0,02 mm)."
  },
  {
    "id": "m1_q057",
    "subtopic": "P1 · Micròmetre d'exteriors (Palmer)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Sobre el funcionament i ús correcte del micròmetre d'exteriors (Palmer), quina afirmació és FALSA?",
    "options": [
      "El seu principi de mesura es basa en un cargol micromètric de pas precís (habitualment 0,5 mm per volta) amb un tambor de 50 divisions, donant una apreciació de 0,01 mm.",
      "El límit d'esforç o trinquet (embragatge) serveix per garantir una força de mesura constant i repetible, independent de l'operari.",
      "El camp de mesura d'un micròmetre estàndard sol ser de 25 mm (ex. 0–25 mm, 25–50 mm), molt més reduït que el d'un peu de rei.",
      "Per assegurar un contacte ferm amb la peça, s'ha de girar directament el tambor graduat amb força fins que ja no avanci, ignorant el trinquet."
    ],
    "correctIndex": 3,
    "explanation": "Girar el tambor directament amb força deforma l'arc del micròmetre i la peça, introduint un error sistemàtic greu i danyant el cargol. Sempre s'ha d'aproximar i tancar el contacte utilitzant el trinquet."
  },
  {
    "id": "m1_q058",
    "subtopic": "P1 · Rellotge comparador i blocs patró",
    "type": "falsa",
    "diagramRef": null,
    "stem": "Respecte al rellotge comparador i als blocs patró longitudinals (galgues Johansson), quina afirmació és FALSA?",
    "options": [
      "El rellotge comparador és un instrument de mesura indirecta o per comparació que indica desviacions respecte a una referència (posada a zero amb blocs patró).",
      "Els blocs patró s'adhereixen entre si per adherència molecular (efecte de succió/adherència en pla) mitjançant un moviment combinat de pressió i lliscament després de netejar-los.",
      "El rellotge comparador serveix habitualment per verificar errors geomètrics com planitud, paral·lelisme i oscil·lació circular (salt).",
      "Per muntar una pila de blocs patró d'una cota concreta, s'ha d'escollir sempre el màxim nombre possible de blocs prims per augmentar la precisió."
    ],
    "correctIndex": 3,
    "explanation": "Per minimitzar l'error acumulat i les interfícies d'adherència, una combinació de blocs patró s'ha de construir sempre amb el MÍNIM nombre possible de blocs (començant per eliminar les xifres decimals menys significatives)."
  },
  {
    "id": "m1_q059",
    "subtopic": "T2 + P1 · Conceptes metrològics (precisió, exactitud, incertesa)",
    "type": "falsa",
    "diagramRef": null,
    "stem": "En metrologia dimensional, quina afirmació sobre exactitud, repetibilitat, resolució i calibratge és FALSA?",
    "options": [
      "La resolució o apreciació és la variació mínima de la magnitud que l'instrument és capaç de discriminar o mostrar.",
      "Un instrument pot tenir una repetibilitat excel·lent (mesures molt agrupades) però una exactitud dolenta si presenta un error sistemàtic de zero no corregit.",
      "Com a regla pràctica industrial, la resolució o incertesa de l'instrument hauria de ser almenys entre 5 i 10 vegades més petita que la tolerància de la peça a verificar.",
      "Un instrument amb pantalla digital de resolució 0,001 mm té garantida automàticament una exactitud i incertesa de ±0,001 mm sense necessitat de calibratge."
    ],
    "correctIndex": 3,
    "explanation": "La resolució (xifres a la pantalla) NO garanteix l'exactitud ni substitueix el calibratge: un instrument digital pot mostrar mil·lèsimes i tenir un error sistemàtic de diverses centèsimes si està descalibrat o desgastat."
  },
  {
    "id": "m1_q060",
    "subtopic": "T2 · Calibres P/NP — Condició de peça correcta",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quan s'inspecciona un lot de forats amb un calibre tampó P/NP (sense forçar-lo), quina combinació de resultats indica que un forat està DINS de tolerància?",
    "options": [
      "El costat PASSA entra suaument i el costat NO PASSA NO entra.",
      "Tant el costat PASSA com el costat NO PASSA entren suaument.",
      "El costat PASSA NO entra i el costat NO PASSA entra suaument.",
      "Cap dels dos costats (ni PASSA ni NO PASSA) no entra al forat."
    ],
    "correctIndex": 0,
    "explanation": "Un forat és bo si D ≥ Dmín (el tampó P entra) i D ≤ Dmàx (el tampó NP no entra). Si no entra el P, el forat és massa petit (recuperable); si entra el NP, el forat és massa gran (rebuig)."
  },
  {
    "id": "m1_q061",
    "subtopic": "T2 · Càlcul de dilatació diferencial (20 °C)",
    "type": "certa",
    "diagramRef": null,
    "stem": "Es mesura una barra d'alumini (α_Al = 23·10⁻⁶ °C⁻¹) de longitud nominal L0 = 200 mm a una temperatura ambient de 30 °C utilitzant un regle/calibre d'acer (α_acer = 11,5·10⁻⁶ °C⁻¹) calibrat a 20 °C. Quin error diferencial ΔL_error s'introdueix a la lectura?",
    "options": [
      "ΔL_error = +23 μm (es llegeix 0,023 mm de més).",
      "ΔL_error = −23 μm (es llegeix 0,023 mm de menys).",
      "ΔL_error = +46 μm (es llegeix 0,046 mm de més).",
      "ΔL_error = 0 μm perquè peça i instrument estan a la mateixa temperatura."
    ],
    "correctIndex": 0,
    "explanation": "ΔL_error = L0 · (α_Al − α_acer) · (T − 20) = 200 mm · (23 − 11,5)·10⁻⁶ °C⁻¹ · (30 − 20) °C = 200 · 11,5·10⁻⁶ · 10 = 0,023 mm = +23 μm. La lectura és 23 μm superior a la cota real a 20 °C."
  },
  {
    "id": "m1_q062",
    "subtopic": "T2 · Fabricació per famílies — Exemple numèric",
    "type": "certa",
    "diagramRef": null,
    "stem": "Es vol obtenir un ajust amb una tolerància d'ajust màxima de 20 μm. Si es fabriquen forats amb T = 50 μm i eixos amb t = 50 μm, en quantes famílies (classes) iguals cal classificar tant els forats com els eixos per garantir Tajust ≤ 20 μm en el muntatge selectiu?",
    "options": [
      "En 2 famílies (Tajust per família = 50 μm).",
      "En 3 famílies (Tajust per família = 33,3 μm).",
      "En 5 famílies (cada classe té 10 μm de forat + 10 μm d'eix = 20 μm).",
      "En 10 famílies (Tajust per família = 20 μm)."
    ],
    "correctIndex": 2,
    "explanation": "En dividir T i t en n famílies iguals, la tolerància d'ajust per família passa a ser (T + t) / n. Per tant, (50 + 50) / n ≤ 20 → n ≥ 100 / 20 = 5 famílies."
  },
  {
    "id": "m1_q063",
    "subtopic": "P1 · Lectura del micròmetre (pas 0,5 mm)",
    "type": "certa",
    "diagramRef": null,
    "stem": "En un micròmetre d'exteriors de 0–25 mm (apreciació 0,01 mm, pas 0,5 mm), al cilindre fix es veu la marca dels 14 mm i també la marca inferior del mig mil·límetre posterior (14,5 mm), mentre que la línia de referència coincideix amb la divisió 28 del tambor. Quina és la lectura correcta?",
    "options": [
      "14,28 mm",
      "14,78 mm",
      "14,528 mm",
      "15,28 mm"
    ],
    "correctIndex": 1,
    "explanation": "Lectura = escala fixa (14,50 mm) + tambor (28 × 0,01 mm = 0,28 mm) = 14,78 mm. Un error clàssic d'examen i pràctiques (P1) és oblidar sumar els 0,50 mm de la marca inferior."
  },
  {
    "id": "m1_q064",
    "subtopic": "P1 · Selecció d'instruments de mesura",
    "type": "certa",
    "diagramRef": null,
    "stem": "S'ha de verificar el diàmetre d'un eix acotat com Ø25 ± 0,015 mm (tolerància total = 0,030 mm) en un lot petit de 5 peces. Quin instrument del laboratori de metrologia bàsica (P1) és el més adequat?",
    "options": [
      "Un peu de rei amb nònius d'apreciació 0,05 mm.",
      "Un micròmetre d'exteriors d'apreciació 0,001 mm (o comparador amb blocs patró), ja que la regla 1:10 exigeix resolució ≤ 0,003 mm.",
      "Un calibre ferradura P/NP fabricat expressament per a les 5 peces.",
      "Un regle graduat mil·limetrat d'acer."
    ],
    "correctIndex": 1,
    "explanation": "Amb T = 0,030 mm, la regla metrològica recomana una resolució de T/10 = 0,003 mm (micròmetre mil·lesimal o comparador amb blocs patró). Un peu de rei de 0,05 mm té una apreciació més gran que tota la tolerància, i un calibre P/NP no s'amortitza per a 5 peces."
  },
  {
    "id": "m1_q065",
    "subtopic": "P1 · Alexòmetre i micròmetre d'interiors",
    "type": "certa",
    "diagramRef": null,
    "stem": "Quin instrument del laboratori de metrologia s'utilitza específicament per verificar per comparació el diàmetre interior, l'ovalització i la conicitat d'un cilindre o forat profund?",
    "options": [
      "L'alexòmetre (comparador d'interiors autocentrant amb capçal de contacte i rellotge comparador).",
      "El goniòmetre universal.",
      "El micròmetre de profunditats.",
      "El marbre de traçat amb gramil d'alçades."
    ],
    "correctIndex": 0,
    "explanation": "L'alexòmetre es posa a zero amb un anell patró o micròmetre d'exteriors i permet explorar un forat a diferents profunditats i angles per detectar ràpidament ovalització i conicitat."
  },
  {
    "id": "m1_q066",
    "subtopic": "P1 · Goniòmetre i regla de sinus",
    "type": "certa",
    "diagramRef": null,
    "stem": "En la mesura d'angles de precisió mitjançant una regla de sinus de longitud entre cilindres L = 100 mm recolzada sobre un marbre de referència, com es determina l'angle α?",
    "options": [
      "Mitjançant la relació sin(α) = h / L, on h és l'alçada de la pila de blocs patró col·locada sota un dels cilindres.",
      "Mitjançant la relació tan(α) = h / L, llegint directament un nònius angular.",
      "Mitjançant la relació cos(α) = h / L, sense necessitat de blocs patró.",
      "La regla de sinus només permet mesurar angles superiors a 60°."
    ],
    "correctIndex": 0,
    "explanation": "La regla de sinus forma un triangle rectangle on la hipotenusa és la distància exacta L entre centres dels dos cilindres i el catet oposat és l'alçada h dels blocs patró: sin(α) = h / L (s'usa preferentment per a α ≤ 45°)."
  },
  {
    "id": "m1_q067",
    "subtopic": "T2 · Rebuig vs. peça recuperable en calibres P/NP",
    "type": "certa",
    "diagramRef": null,
    "stem": "En verificar un eix tornejat amb un calibre ferradura P/NP, observem que el costat PASSA NO entra sobre l'eix (i evidentment el NO PASSA tampoc no entra). Quin és el diagnòstic correcte?",
    "options": [
      "L'eix és massa petit (d < dmín) i és rebuig definitiu.",
      "L'eix és massa gran (d > dmàx) i és recuperable mitjançant una nova passada de tornejament o rectificat.",
      "L'eix està dins de tolerància perquè el costat NO PASSA no ha entrat.",
      "El calibre ferradura està trencat perquè el costat PASSA sempre ha d'entrar en qualsevol peça."
    ],
    "correctIndex": 1,
    "explanation": "Si la ferradura PASSA (calibrada a dmàx) no entra sobre l'eix, significa que l'eix té un diàmetre superior a dmàx (excés de material), per la qual cosa es pot recuperar mecanitzant-lo una mica més."
  },
  {
    "id": "m1_q068",
    "subtopic": "T2 · Calibres P/NP (síntesi d'examen)",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre els calibres Passa / No Passa són CERTES?\n(I) El costat PASSA verifica el límit de màxim material tant en forats com en eixos.\n(II) El costat NO PASSA porta una zona de desgast més gran que el costat PASSA.\n(III) Els calibres P/NP poden rebutjar ocasionalment una peça molt propera al límit però tècnicament bona, a canvi de no acceptar peces dolentes.\n(IV) Un tampó P/NP per a Ø30 H7 també serveix per verificar forats de Ø30 H8.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 1,
    "explanation": "Només (I) i (III) són certes → 2 afirmacions. La (II) és falsa (el NP no té marge de desgast) i la (IV) és falsa (H8 té un Dmàx diferent de H7, per tant necessita un costat NP diferent)."
  },
  {
    "id": "m1_q069",
    "subtopic": "T2 + P1 · Temperatura 20 °C i dilatació",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre l'efecte de la temperatura en metrologia són CERTES?\n(I) La temperatura de referència ISO és 20 °C.\n(II) Si T = 20 °C exactes, l'error per dilatació tèrmica és nul encara que la peça sigui d'alumini i el calibre d'acer.\n(III) A 25 °C, mesurar una peça d'acer amb un bloc patró d'acer (tots dos a 25 °C) introdueix un error diferencial nul.\n(IV) L'error absolut de dilatació és independent de la longitud nominal L0 de la peça.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (III) → 3 afirmacions. La (IV) és falsa perquè ΔL_error = L0·(α_p − α_i)·(T − 20) és directament proporcional a la longitud L0."
  },
  {
    "id": "m1_q070",
    "subtopic": "P1 · Instruments de mesura (Peu de rei, micròmetre, comparador)",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre instruments de mesura dimensional (P1) són CERTES?\n(I) El micròmetre compleix el principi d'Abbe (l'eix de mesura coincideix amb l'eix del cargol graduat).\n(II) El peu de rei no compleix el principi d'Abbe.\n(III) El rellotge comparador és un instrument de mesura absoluta directa que no necessita posada a zero.\n(IV) Una màquina de mesurar per coordenades (MMC / CMM) permet verificar simultàniament cotes dimensionals i toleràncies geomètriques en 3D.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (IV) → 3 afirmacions. La (III) és falsa perquè el rellotge comparador és un instrument de mesura indirecta (per comparació) que exigeix posada a zero amb un patró."
  },
  {
    "id": "m1_q071",
    "subtopic": "T2 · Fabricació per famílies i verificació",
    "type": "quantes",
    "diagramRef": null,
    "stem": "Quantes de les següents afirmacions sobre la fabricació per famílies (muntatge selectiu) són CERTES?\n(I) Permet fabricar peces amb toleràncies més amples i abaratir el mecanitzat.\n(II) Requereix mesurar quantitativament les peces al 100% per classificar-les en grups (no n'hi ha prou amb un únic calibre P/NP).\n(III) Pot deixar peces sobrants sense parella si les distribucions de forats i eixos no estan ben centrades.\n(IV) Augmenta la intercanviabilitat universal de recanvis al mercat.",
    "options": [
      "Només 1 afirmació és certa.",
      "Només 2 afirmacions són certes.",
      "Només 3 afirmacions són certes.",
      "Totes 4 afirmacions són certes."
    ],
    "correctIndex": 2,
    "explanation": "Són certes (I), (II) i (III) → 3 afirmacions. La (IV) és falsa perquè el muntatge selectiu redueix la intercanviabilitat universal (cada peça només casa amb la seva família)."
  },
  {
    "id": "m1_q072",
    "subtopic": "T2 + P1 · Diagrama Calibres P/NP — Tampó vs. Ferradura (m1_d3)",
    "type": "visual",
    "diagramRef": "m1_d3",
    "stem": "Observa les fletxes vermelles de desgast del diagrama m1_d3. Per què la fletxa de desgast del tampó PASSA (forat) apunta cap avall, mentre que la de la ferradura PASSA (eix) apunta cap amunt?",
    "options": [
      "Perquè el tampó es fa més petit en desgastar-se (s'acosta i supera Dmín cap avall), mentre que la ferradura s'eixampla en desgastar-se (s'acosta i supera dmàx cap amunt).",
      "Perquè en els forats la tolerància és sempre negativa i en els eixos sempre positiva.",
      "Perquè la ferradura comprova el mínim material i el tampó comprova el màxim material.",
      "Per un conveni purament gràfic: en realitat tots dos calibres augmenten de mida en desgastar-se."
    ],
    "correctIndex": 0,
    "explanation": "Com mostra m1_d3, el fregament sempre arrenca material del calibre: el tampó (cilindre) perd diàmetre (baixa cap a Dmín i el límit y), mentre que la ferradura (boca exterior) s'obre més (puja cap a dmàx)."
  },
  {
    "id": "m1_q073",
    "subtopic": "T2 + P1 · Diagrama Calibres P/NP — Zona de fabricació (m1_d3)",
    "type": "visual",
    "diagramRef": "m1_d3",
    "stem": "Observa a m1_d3 la ubicació dels rectangles verds («Tampó P fabric.» i «Ferradura P fabric.») respecte a la zona de tolerància T de la peça. Quina conseqüència pràctica té situar-los desplaçats (cotes z i z1) cap a l'interior de la tolerància de la peça?",
    "options": [
      "Augmenta la vida útil del calibre P abans d'arribar al límit de desgast, a costa de rebutjar un petit percentatge de peces bones properes al límit de màxim material.",
      "Permet acceptar peces fora de tolerància des del primer dia per reduir el rebuig.",
      "Elimina completament la necessitat de comprovar el costat NO PASSA.",
      "Redueix el cost de fabricació del calibre perquè li atorga una tolerància més ampla que la de la peça."
    ],
    "correctIndex": 0,
    "explanation": "A m1_d3 es veu com el desplaçament z (o z1) dins de T proporciona recorregut de desgast al calibre P (zona vermella) i protegeix contra l'acceptació de peces dolentes, sacrificant una petita franja de peces bones."
  },
  {
    "id": "m1_q074",
    "subtopic": "T2 + P1 · Diagrama Temperatura i Dilatació (m1_d6)",
    "type": "visual",
    "diagramRef": "m1_d6",
    "stem": "Observa el panell esquerre del diagrama m1_d6 («Escenari B: A 30 °C»). Què representa la franja marcada com «Error (+)» entre l'extrem de l'instrument d'acer i l'extrem de la peça d'alumini?",
    "options": [
      "La dilatació total absoluta de l'alumini respecte a 0 °C.",
      "La dilatació diferencial L0·(α_Al − α_acer)·(30 − 20): com que l'alumini creix més que l'instrument d'acer, la lectura marca una dimensió superior a la real a 20 °C.",
      "La contracció de l'instrument d'acer en escalfar-se a 30 °C.",
      "L'error aleatori causat per la rugositat superficial de la peça."
    ],
    "correctIndex": 1,
    "explanation": "Al panell esquerre de m1_d6, tant l'alumini com l'acer es dilaten a 30 °C, però la diferència entre tots dos allargaments (ΔL_p − ΔL_i) és l'error sistemàtic positiu que apareix a la lectura."
  },
  {
    "id": "m1_q075",
    "subtopic": "T2 + P1 · Diagrama Temperatura i Dilatació (m1_d6)",
    "type": "visual",
    "diagramRef": "m1_d6",
    "stem": "A partir de la fórmula i les regles del panell esquerre del diagrama m1_d6, en quin dels següents casos la lectura d'un instrument d'acer sobre una peça d'alumini serà MÉS PETITA que la dimensió real de la peça a 20 °C?",
    "options": [
      "Quan la sala de mesura és a 30 °C (T > 20 °C).",
      "Quan la sala de mesura és a 20 °C exactes.",
      "Quan la sala de mesura és a 10 °C (T < 20 °C), perquè l'alumini es contreu més que l'acer.",
      "Mai no pot ser més petita perquè el coeficient α de l'alumini sempre és positiu."
    ],
    "correctIndex": 2,
    "explanation": "Segons la fórmula de m1_d6, ΔL_error = L0·(α_Al − α_acer)·(T − 20). Si T = 10 °C, (T − 20) = −10 °C < 0 i (α_Al − α_acer) > 0, de manera que ΔL_error < 0: l'alumini s'ha encongit més que l'acer i la lectura resulta inferior a L0."
  }
]);
