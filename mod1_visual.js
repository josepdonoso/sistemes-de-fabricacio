window.SF_MODULES = window.SF_MODULES || [];
window.SF_MODULES.push({
  id: "mod1",
  title: "T1–T2: Introducció, Metrologia i Qualitat",
  topics: "T1, T2, P1",
  diagrams: [
    {
      id: "m1_d1",
      title: "Norma DIN 8580 (Cohesió) i Relació Lot vs. Varietat",
      subtitle: "Classificació física dels processos de fabricació segons la cohesió del material i selecció de l'arquitectura productiva",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <defs>
    <marker id='arr-dark' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/>
    </marker>
    <marker id='arr-blue' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/>
    </marker>
  </defs>

  <!-- Títol general -->
  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T1: NORMA DIN 8580 (COHESIÓ) vs. ARQUITECTURA PRODUCTIVA (LOT / VARIETAT)</text>

  <!-- PANELL ESQUERRE: DIN 8580 -->
  <rect x='14' y='48' width='380' height='358' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='204' y='70' text-anchor='middle' fill='#0f172a' font-size='13' font-weight='700'>Classificació DIN 8580 (Estat de Cohesió)</text>

  <!-- Bloc 1: Crear cohesió -->
  <rect x='28' y='84' width='352' height='68' rx='6' fill='#eff6ff' stroke='#3b82f6' stroke-width='1.5'/>
  <rect x='36' y='92' width='124' height='24' rx='4' fill='#2563eb'/>
  <text x='98' y='108' text-anchor='middle' fill='#ffffff' font-size='11' font-weight='700' class='occlude-label'>CREAR COHESIÓ</text>
  <text x='170' y='108' fill='#1e3a8a' font-size='11' font-weight='600'>Formació primària (Urformen)</text>
  <text x='36' y='132' fill='#334155' font-size='10.5'>Partint d'estat líquid, pastós o pols → forma sòlida</text>
  <text x='36' y='146' fill='#1d4ed8' font-size='10.5' font-weight='600' class='occlude-label'>Ex: Fosa, Sinterització, Injecció plàstics, Additiva</text>

  <!-- Bloc 2: Mantenir cohesió -->
  <rect x='28' y='162' width='352' height='68' rx='6' fill='#f0fdf4' stroke='#22c55e' stroke-width='1.5'/>
  <rect x='36' y='170' width='124' height='24' rx='4' fill='#16a34a'/>
  <text x='98' y='186' text-anchor='middle' fill='#ffffff' font-size='11' font-weight='700' class='occlude-label'>MANTENIR COHESIÓ</text>
  <text x='170' y='186' fill='#14532d' font-size='11' font-weight='600'>Deformació plàstica (Umformen)</text>
  <text x='36' y='210' fill='#334155' font-size='10.5'>Volum i massa constants sense arrencar material</text>
  <text x='36' y='224' fill='#15803d' font-size='10.5' font-weight='600' class='occlude-label'>Ex: Forja, Laminació, Extrusió, Embotició, Plegat</text>

  <!-- Bloc 3: Reduir cohesió -->
  <rect x='28' y='240' width='352' height='68' rx='6' fill='#fef2f2' stroke='#ef4444' stroke-width='1.5'/>
  <rect x='36' y='248' width='124' height='24' rx='4' fill='#dc2626'/>
  <text x='98' y='264' text-anchor='middle' fill='#ffffff' font-size='11' font-weight='700' class='occlude-label'>REDUIR COHESIÓ</text>
  <text x='170' y='264' fill='#7f1d1d' font-size='11' font-weight='600'>Separació / Tall (Trennen)</text>
  <text x='36' y='288' fill='#334155' font-size='10.5'>Eliminació local de material (ferritja o cisallament)</text>
  <text x='36' y='302' fill='#b91c1c' font-size='10.5' font-weight='600' class='occlude-label'>Ex: Tornejament, Fresat, Rectificat, Punxonat, EDM</text>

  <!-- Bloc 4: Augmentar cohesió -->
  <rect x='28' y='318' width='352' height='74' rx='6' fill='#fff7ed' stroke='#f97316' stroke-width='1.5'/>
  <rect x='36' y='326' width='124' height='24' rx='4' fill='#ea580c'/>
  <text x='98' y='342' text-anchor='middle' fill='#ffffff' font-size='11' font-weight='700' class='occlude-label'>AUGMENTAR COHESIÓ</text>
  <text x='170' y='342' fill='#7c2d12' font-size='11' font-weight='600'>Unió i Recobriment (Fügen / Beschichten)</text>
  <text x='36' y='364' fill='#334155' font-size='10.5'>Unió de peces o aportació de capa superficial</text>
  <text x='36' y='378' fill='#c2410c' font-size='10.5' font-weight='600' class='occlude-label'>Ex: Soldadura, Adhesius, Reblons, Galvanoplàstia</text>

  <!-- PANELL DRET: LOT VS VARIETAT -->
  <rect x='408' y='48' width='378' height='358' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='597' y='70' text-anchor='middle' fill='#0f172a' font-size='13' font-weight='700'>Mida de Lot vs. Varietat de Peces</text>

  <!-- Eixos del gràfic -->
  <line x1='456' y1='346' x2='766' y2='346' stroke='#1e293b' stroke-width='2' marker-end='url(#arr-dark)'/>
  <line x1='456' y1='346' x2='456' y2='92' stroke='#1e293b' stroke-width='2' marker-end='url(#arr-dark)'/>

  <!-- Etiquetes d'eixos -->
  <text x='612' y='372' text-anchor='middle' fill='#0f172a' font-size='11.5' font-weight='700' class='occlude-label'>MIDA DE LOT / VOLUM (Productivitat →)</text>
  <text x='432' y='218' text-anchor='middle' fill='#0f172a' font-size='11.5' font-weight='700' transform='rotate(-90 432 218)' class='occlude-label'>VARIETAT DE PECES (Flexibilitat →)</text>

  <!-- Graella suau -->
  <line x1='456' y1='260' x2='756' y2='260' stroke='#e2e8f0' stroke-dasharray='4,4'/>
  <line x1='456' y1='175' x2='756' y2='175' stroke='#e2e8f0' stroke-dasharray='4,4'/>
  <line x1='556' y1='100' x2='556' y2='346' stroke='#e2e8f0' stroke-dasharray='4,4'/>
  <line x1='656' y1='100' x2='656' y2='346' stroke='#e2e8f0' stroke-dasharray='4,4'/>

  <!-- Corba de compromís -->
  <path d='M 480 120 Q 560 220 735 322' fill='none' stroke='#94a3b8' stroke-width='2' stroke-dasharray='6,4'/>

  <!-- Bombolla 1: Convencionals -->
  <ellipse cx='504' cy='132' rx='42' ry='26' fill='#dbeafe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='504' y='129' text-anchor='middle' fill='#1e3a8a' font-size='10.5' font-weight='700' class='occlude-label'>Màquines</text>
  <text x='504' y='142' text-anchor='middle' fill='#1e3a8a' font-size='10.5' font-weight='700' class='occlude-label'>Convencionals</text>

  <!-- Bombolla 2: CNC -->
  <ellipse cx='562' cy='200' rx='50' ry='26' fill='#dcfce7' stroke='#16a34a' stroke-width='1.8'/>
  <text x='562' y='197' text-anchor='middle' fill='#14532d' font-size='10.5' font-weight='700' class='occlude-label'>Màquines CNC</text>
  <text x='562' y='210' text-anchor='middle' fill='#166534' font-size='9.5'>(Centres mecanitzat)</text>

  <!-- Bombolla 3: Sistemes Flexibles -->
  <ellipse cx='638' cy='256' rx='58' ry='27' fill='#fef3c7' stroke='#d97706' stroke-width='1.8'/>
  <text x='638' y='253' text-anchor='middle' fill='#78350f' font-size='10.5' font-weight='700' class='occlude-label'>Sistemes Flexibles</text>
  <text x='638' y='266' text-anchor='middle' fill='#92400e' font-size='9.5' class='occlude-label'>(FMS / Cèl·lules)</text>

  <!-- Bombolla 4: Línies Transfer / Especials -->
  <ellipse cx='712' cy='316' rx='58' ry='24' fill='#fee2e2' stroke='#dc2626' stroke-width='1.8'/>
  <text x='712' y='313' text-anchor='middle' fill='#7f1d1d' font-size='10.5' font-weight='700' class='occlude-label'>Màq. Especials</text>
  <text x='712' y='326' text-anchor='middle' fill='#991b1b' font-size='9.5' class='occlude-label'>(Línies Transfer)</text>

  <!-- Nota unitat productiva -->
  <rect x='422' y='380' width='350' height='20' rx='4' fill='#e2e8f0'/>
  <text x='597' y='394' text-anchor='middle' fill='#1e293b' font-size='9.5' font-weight='600' class='occlude-label'>Unitat productiva: Màquina (NF/NI) · Eina (F/I) · Utillatge (NF/I)</text>
</svg>`,
      keyPoints: [
        "La norma DIN 8580 agrupa els processos de fabricació segons com alteren la cohesió del material: crear-la (fosa, sinterització, additiva), mantenir-la (deformació plàstica), reduir-la (arrencament de ferritja, tall) o augmentar-la (unió, recobriments).",
        "Hi ha un compromís directe entre flexibilitat (varietat de peces) i productivitat (mida del lot): les màquines convencionals maximitzen la flexibilitat en lots unitaris, mentre que les línies transfer maximitzen la productivitat en grans sèries amb flexibilitat gairebé nul·la.",
        "Una unitat productiva consta de màquina (no fungible, no intercanviable), eina (fungible i intercanviable) i utillatge (no fungible i intercanviable); econòmicament cal que Valor Afegit = Valor Producte − Valor Materials > 0 i Marge = Valor Afegit − Cost > 0."
      ],
      examTraps: [
        {
          trap: "Classificar la fosa o la sinterització com a processos d'«augmentar cohesió».",
          reality: "Fosa, sinterització i injecció de plàstics pertanyen a «crear cohesió» (formació primària a partir d'estat sense forma pròpia). «Augmentar cohesió» és unir peces ja existents (soldadura, adhesius) o recobrir-les."
        },
        {
          trap: "Afirmar que el punxonat o cisallament de xapa manté la cohesió perquè es fa en premses.",
          reality: "El punxonat i el tall separen material superant la tensió de cisallament: pertanyen a «reduir cohesió» (separació), a diferència del plegat o l'embotició que sí que mantenen la cohesió."
        },
        {
          trap: "Confondre utillatge amb eina dient que l'utillatge és fungible.",
          reality: "L'eina és fungible i intercanviable (es desgasta i es reposa sovint), mentre que l'utillatge (mordasses, plantilles, utillatges de fixació) és NO fungible i intercanviable."
        }
      ]
    },
    {
      id: "m1_d2",
      title: "Sistema ISO 286: Línia Zero, Forat/Eix Base i Ajustos",
      subtitle: "Notació normalitzada de toleràncies dimensionals (majúscules = forats, minúscules = eixos) i càlcul dels tres tipus d'ajust",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <defs>
    <marker id='arr-k' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#0f172a'/>
    </marker>
    <marker id='arr-b' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/>
    </marker>
    <marker id='arr-o' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#ea580c'/>
    </marker>
  </defs>

  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T2: SISTEMA ISO 286 — DIFERÈNCIES, SISTEMES BASE I TIPUS D'AJUST</text>

  <!-- ESQUERRA: Definició de toleràncies i diferències -->
  <rect x='14' y='48' width='354' height='206' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='191' y='68' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Línia de Referència (LR) i Diferències</text>

  <!-- Línia de referència (zero) -->
  <line x1='30' y1='164' x2='354' y2='164' stroke='#0f172a' stroke-width='2' stroke-dasharray='6,3'/>
  <text x='36' y='158' fill='#0f172a' font-size='10.5' font-weight='700' class='occlude-label'>LR (0 = DN)</text>

  <!-- Forat (blau) -->
  <rect x='110' y='96' width='64' height='46' fill='#bfdbfe' stroke='#2563eb' stroke-width='2'/>
  <text x='142' y='123' text-anchor='middle' fill='#1e3a8a' font-size='11.5' font-weight='700' class='occlude-label'>FORAT (F7)</text>
  <!-- Cotes Ds i Di -->
  <line x1='102' y1='164' x2='102' y2='96' stroke='#2563eb' stroke-width='1.3' marker-end='url(#arr-b)'/>
  <text x='87' y='122' text-anchor='end' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Ds (+)</text>
  <line x1='182' y1='164' x2='182' y2='142' stroke='#2563eb' stroke-width='1.3' marker-end='url(#arr-b)'/>
  <text x='188' y='156' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Di (+)</text>
  <text x='142' y='88' text-anchor='middle' fill='#1e40af' font-size='10' font-weight='600'>T = Ds − Di</text>

  <!-- Eix (taronja) -->
  <rect x='236' y='184' width='64' height='44' fill='#fed7aa' stroke='#ea580c' stroke-width='2'/>
  <text x='268' y='210' text-anchor='middle' fill='#7c2d12' font-size='11.5' font-weight='700' class='occlude-label'>EIX (g6)</text>
  <!-- Cotes ds i di -->
  <line x1='228' y1='164' x2='228' y2='184' stroke='#ea580c' stroke-width='1.3' marker-end='url(#arr-o)'/>
  <text x='222' y='180' text-anchor='end' fill='#c2410c' font-size='10.5' font-weight='700' class='occlude-label'>ds (−)</text>
  <line x1='308' y1='164' x2='308' y2='228' stroke='#ea580c' stroke-width='1.3' marker-end='url(#arr-o)'/>
  <text x='314' y='204' fill='#c2410c' font-size='10.5' font-weight='700' class='occlude-label'>di (−)</text>
  <text x='268' y='243' text-anchor='middle' fill='#9a3412' font-size='10' font-weight='600'>t = ds − di</text>

  <!-- ESQUERRA INFERIOR: Forat Base vs Eix Base -->
  <rect x='14' y='264' width='354' height='142' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='191' y='284' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Sistema Forat Base (H) vs. Eix Base (h)</text>

  <!-- Forat Base -->
  <line x1='28' y1='346' x2='180' y2='346' stroke='#0f172a' stroke-width='1.8' stroke-dasharray='5,3'/>
  <rect x='46' y='306' width='44' height='40' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='68' y='330' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700' class='occlude-label'>H</text>
  <rect x='100' y='354' width='22' height='26' fill='#fed7aa' stroke='#ea580c' stroke-width='1.3'/>
  <text x='111' y='371' text-anchor='middle' fill='#7c2d12' font-size='9.5'>g</text>
  <rect x='128' y='334' width='22' height='26' fill='#fed7aa' stroke='#ea580c' stroke-width='1.3'/>
  <text x='139' y='351' text-anchor='middle' fill='#7c2d12' font-size='9.5'>k</text>
  <rect x='154' y='302' width='20' height='26' fill='#fed7aa' stroke='#ea580c' stroke-width='1.3'/>
  <text x='164' y='319' text-anchor='middle' fill='#7c2d12' font-size='9.5'>p</text>
  <text x='104' y='396' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Forat Base: Di = 0 (més usat)</text>

  <!-- Separador vertical -->
  <line x1='191' y1='294' x2='191' y2='398' stroke='#cbd5e1' stroke-width='1.2'/>

  <!-- Eix Base -->
  <line x1='202' y1='346' x2='356' y2='346' stroke='#0f172a' stroke-width='1.8' stroke-dasharray='5,3'/>
  <rect x='214' y='346' width='44' height='36' fill='#fed7aa' stroke='#ea580c' stroke-width='1.8'/>
  <text x='236' y='368' text-anchor='middle' fill='#7c2d12' font-size='11' font-weight='700' class='occlude-label'>h</text>
  <rect x='268' y='306' width='22' height='26' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.3'/>
  <text x='279' y='323' text-anchor='middle' fill='#1e3a8a' font-size='9.5'>G</text>
  <rect x='296' y='330' width='22' height='26' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.3'/>
  <text x='307' y='347' text-anchor='middle' fill='#1e3a8a' font-size='9.5'>K</text>
  <rect x='324' y='358' width='22' height='26' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.3'/>
  <text x='335' y='375' text-anchor='middle' fill='#1e3a8a' font-size='9.5'>P</text>
  <text x='279' y='396' text-anchor='middle' fill='#c2410c' font-size='10.5' font-weight='700' class='occlude-label'>Eix Base: ds = 0 (barres calib.)</text>

  <!-- DRETA: Els 3 tipus d'ajust -->
  <rect x='382' y='48' width='404' height='358' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='584' y='68' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Els 3 Tipus d'Ajust (Exemple en Forat Base H7)</text>

  <!-- Línia de referència comuna -->
  <line x1='398' y1='228' x2='770' y2='228' stroke='#0f172a' stroke-width='2' stroke-dasharray='6,3'/>
  <text x='768' y='222' text-anchor='end' fill='#0f172a' font-size='10' font-weight='700'>LR (0)</text>

  <!-- 1. AJUST AMB JOC -->
  <rect x='402' y='82' width='114' height='24' rx='4' fill='#dcfce7' stroke='#16a34a'/>
  <text x='459' y='98' text-anchor='middle' fill='#14532d' font-size='11' font-weight='700' class='occlude-label'>1. AJUST AMB JOC</text>
  <rect x='416' y='168' width='36' height='60' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='434' y='202' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700'>H7</text>
  <rect x='458' y='248' width='36' height='46' fill='#fed7aa' stroke='#ea580c' stroke-width='1.8'/>
  <text x='476' y='275' text-anchor='middle' fill='#7c2d12' font-size='11' font-weight='700'>g6</text>
  <!-- Cotes Jmin i Jmax -->
  <line x1='504' y1='228' x2='504' y2='248' stroke='#16a34a' stroke-width='1.8'/>
  <text x='508' y='242' fill='#15803d' font-size='9.5' font-weight='700' class='occlude-label'>Jmín≥0</text>
  <line x1='408' y1='168' x2='408' y2='294' stroke='#16a34a' stroke-width='1.3' stroke-dasharray='3,2'/>
  <text x='459' y='320' text-anchor='middle' fill='#15803d' font-size='10' font-weight='600'>Forat sempre &gt; Eix</text>
  <text x='459' y='336' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Jmàx = Dmàx − dmín</text>
  <text x='459' y='350' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Jmín = Dmín − dmàx</text>

  <!-- 2. AJUST INDETERMINAT -->
  <rect x='528' y='82' width='114' height='24' rx='4' fill='#fef3c7' stroke='#d97706'/>
  <text x='585' y='98' text-anchor='middle' fill='#78350f' font-size='11' font-weight='700' class='occlude-label'>2. INDETERMINAT</text>
  <rect x='542' y='168' width='36' height='60' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='560' y='202' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700'>H7</text>
  <rect x='584' y='198' width='36' height='46' fill='#fed7aa' stroke='#ea580c' stroke-width='1.8'/>
  <text x='602' y='225' text-anchor='middle' fill='#7c2d12' font-size='11' font-weight='700'>js6/k6</text>
  <text x='585' y='320' text-anchor='middle' fill='#b45309' font-size='10' font-weight='600'>Zones superposades</text>
  <text x='585' y='336' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Jmàx = Dmàx − dmín &gt; 0</text>
  <text x='585' y='350' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Amàx = dmàx − Dmín &gt; 0</text>

  <!-- 3. AJUST AMB SERRATGE -->
  <rect x='654' y='82' width='120' height='24' rx='4' fill='#fee2e2' stroke='#dc2626'/>
  <text x='714' y='98' text-anchor='middle' fill='#7f1d1d' font-size='11' font-weight='700' class='occlude-label'>3. AMB SERRATGE</text>
  <rect x='668' y='168' width='36' height='60' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='686' y='202' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700'>H7</text>
  <rect x='710' y='112' width='36' height='44' fill='#fed7aa' stroke='#ea580c' stroke-width='1.8'/>
  <text x='728' y='138' text-anchor='middle' fill='#7c2d12' font-size='11' font-weight='700'>p6</text>
  <line x1='756' y1='156' x2='756' y2='168' stroke='#dc2626' stroke-width='1.8'/>
  <text x='752' y='165' text-anchor='end' fill='#b91c1c' font-size='9' font-weight='700'></text>
  <text x='714' y='320' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='600'>Eix sempre &gt; Forat</text>
  <text x='714' y='336' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Amàx = dmàx − Dmín</text>
  <text x='714' y='350' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Amín = dmín − Dmàx &gt; 0</text>

  <!-- Fòrmula unitat de tolerància -->
  <rect x='396' y='370' width='376' height='26' rx='5' fill='#e2e8f0'/>
  <text x='584' y='387' text-anchor='middle' fill='#0f172a' font-size='10.5' font-weight='700' class='occlude-label'>Qualitat IT01..IT18 (petit = més precís) · i = 0,45·∛D + 0,001·D (μm)</text>
</svg>`,
      keyPoints: [
        "En ISO 286, les lletres MAJÚSCULES designen sempre forats (H té Di = 0) i les minúscules designen eixos (h té ds = 0); el número IT indica la qualitat (com més petit, més estreta i costosa és la tolerància).",
        "El sistema de forat base (H) és el més estès industrialment perquè obtenir un forat precís exigeix eines de mida fixa (broques, escariadors) i calibres costosos, mentre que tornejant o rectificant un eix és molt més fàcil variar-ne el diàmetre.",
        "La tolerància d'un ajust és sempre la suma de les toleràncies del forat i de l'eix: Tajust = T + t = Jmàx − Jmín (o Amàx − Amín, o Jmàx + Amàx en ajustos indeterminats)."
      ],
      examTraps: [
        {
          trap: "Pensar que un grau IT més alt (ex. IT11) és més precís que un IT baix (ex. IT6).",
          reality: "És just al revés: com més petit és el número IT, més estreta és la zona de tolerància i més gran la precisió (i el cost de fabricació)."
        },
        {
          trap: "Creure que la posició de tolerància H (forat base) té Ds = 0.",
          reality: "En un forat H, la diferència INFERIOR és zero (Di = 0) i tota la tolerància queda per sobre de la línia de referència (+). Qui té diferència superior zero (ds = 0) és l'eix h."
        },
        {
          trap: "Afirmar que un ajust H7/h6 pot presentar serratge (apretament).",
          reality: "En H7/h6, el forat té Di = 0 i l'eix té ds = 0, de manera que Jmín = 0 i Jmàx > 0: és un ajust lliscant amb joc (mai té serratge)."
        }
      ]
    },
    {
      id: "m1_d3",
      title: "Calibres Passa / No Passa (P/NP): Toleràncies i Desgast",
      subtitle: "Verificació objectiva qualitativa (OK/NG): posició de les zones de fabricació del calibre, zona de desgast i principi de Taylor",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <defs>
    <marker id='arr-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/>
    </marker>
    <marker id='arr-b2' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/>
    </marker>
  </defs>

  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T2 + P1: CALIBRES PASSA / NO PASSA (P/NP) — TOLERÀNCIES I DESGAST</text>

  <!-- ESQUERRA: CALIBRE TAMPÓ PER A FORAT -->
  <rect x='14' y='48' width='380' height='272' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='204' y='68' text-anchor='middle' fill='#1e3a8a' font-size='13' font-weight='700'>FORAT → Calibre Tampó (P / NP)</text>

  <!-- Línies Dmàx i Dmín del forat -->
  <line x1='40' y1='116' x2='374' y2='116' stroke='#2563eb' stroke-width='2'/>
  <text x='44' y='110' fill='#1d4ed8' font-size='11' font-weight='700' class='occlude-label'>Dmàx (Mínim material)</text>

  <line x1='40' y1='256' x2='374' y2='256' stroke='#2563eb' stroke-width='2'/>
  <text x='44' y='272' fill='#1d4ed8' font-size='11' font-weight='700' class='occlude-label'>Dmín (Màxim material)</text>

  <!-- Zona de tolerància de la peça (Forat) -->
  <rect x='54' y='116' width='52' height='140' fill='#dbeafe' stroke='#2563eb' stroke-width='1.5'/>
  <text x='80' y='190' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700'>T peça</text>

  <!-- Calibre NO PASSA (Forat) -->
  <rect x='146' y='108' width='76' height='16' fill='#fef3c7' stroke='#d97706' stroke-width='1.8'/>
  <text x='184' y='101' text-anchor='middle' fill='#92400e' font-size='10.5' font-weight='700' class='occlude-label'>Tampó NP (H)</text>
  <text x='184' y='138' text-anchor='middle' fill='#78350f' font-size='9.5'>Sense desgast</text>
  <text x='184' y='150' text-anchor='middle' fill='#78350f' font-size='9.5'>(no ha d'entrar)</text>

  <!-- Calibre PASSA (Forat) -->
  <rect x='254' y='210' width='84' height='18' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.8'/>
  <text x='296' y='204' text-anchor='middle' fill='#14532d' font-size='10.5' font-weight='700' class='occlude-label'>Tampó P (fabric.)</text>

  <!-- Zona de desgast (cap avall en tampó!) -->
  <rect x='254' y='228' width='84' height='36' fill='#fecaca' stroke='#dc2626' stroke-width='1.5' stroke-dasharray='4,2'/>
  <line x1='296' y1='228' x2='296' y2='261' stroke='#dc2626' stroke-width='1.8' marker-end='url(#arr-r)'/>
  <text x='296' y='278' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>Desgast tampó P ↓</text>
  <text x='296' y='292' text-anchor='middle' fill='#7f1d1d' font-size='9.5'>(es fa més petit: límit y)</text>

  <!-- Cota z -->
  <text x='345' y='244' fill='#0f172a' font-size='10' font-weight='700' class='occlude-label'>z</text>

  <!-- DRETA: CALIBRE FERRADURA PER A EIX -->
  <rect x='406' y='48' width='380' height='272' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='596' y='68' text-anchor='middle' fill='#9a3412' font-size='13' font-weight='700'>EIX → Calibre Ferradura / Anell (P / NP)</text>

  <!-- Línies dmàx i dmín de l'eix -->
  <line x1='432' y1='116' x2='766' y2='116' stroke='#ea580c' stroke-width='2'/>
  <text x='436' y='110' fill='#c2410c' font-size='11' font-weight='700' class='occlude-label'>dmàx (Màxim material)</text>

  <line x1='432' y1='256' x2='766' y2='256' stroke='#ea580c' stroke-width='2'/>
  <text x='436' y='272' fill='#c2410c' font-size='11' font-weight='700' class='occlude-label'>dmín (Mínim material)</text>

  <!-- Zona de tolerància de la peça (Eix) -->
  <rect x='446' y='116' width='52' height='140' fill='#fed7aa' stroke='#ea580c' stroke-width='1.5'/>
  <text x='472' y='190' text-anchor='middle' fill='#7c2d12' font-size='11' font-weight='700'>t peça</text>

  <!-- Calibre PASSA (Eix) -->
  <rect x='542' y='144' width='88' height='18' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.8'/>
  <text x='586' y='175' text-anchor='middle' fill='#14532d' font-size='10.5' font-weight='700' class='occlude-label'>Ferradura P (fabric.)</text>

  <!-- Zona de desgast (cap amunt en ferradura!) -->
  <rect x='542' y='108' width='88' height='36' fill='#fecaca' stroke='#dc2626' stroke-width='1.5' stroke-dasharray='4,2'/>
  <line x1='586' y1='144' x2='586' y2='111' stroke='#dc2626' stroke-width='1.8' marker-end='url(#arr-r)'/>
  <text x='586' y='98' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>Desgast ferradura P ↑</text>
  <text x='636' y='130' fill='#0f172a' font-size='10' font-weight='700' class='occlude-label'>z1</text>

  <!-- Calibre NO PASSA (Eix) -->
  <rect x='662' y='248' width='84' height='16' fill='#fef3c7' stroke='#d97706' stroke-width='1.8'/>
  <text x='704' y='240' text-anchor='middle' fill='#92400e' font-size='10.5' font-weight='700' class='occlude-label'>Ferradura NP (H1)</text>
  <text x='704' y='278' text-anchor='middle' fill='#78350f' font-size='9.5'>Sense desgast</text>

  <!-- BANDA INFERIOR: Principi de Taylor i Criteri de Rebuig -->
  <rect x='14' y='332' width='772' height='74' rx='8' fill='#eff6ff' stroke='#3b82f6' stroke-width='1.5'/>
  <text x='30' y='354' fill='#1e3a8a' font-size='12' font-weight='700'>Principi de Taylor i Criteri de Verificació:</text>
  <text x='30' y='374' fill='#1e293b' font-size='11' class='occlude-label'>• Costat PASSA (P): comprova límit de MÀXIM material + forma completa (longitud llarga / cilíndrica).</text>
  <text x='30' y='392' fill='#1e293b' font-size='11' class='occlude-label'>• Costat NO PASSA (NP): comprova límit de MÍNIM material puntualment (curt) · Zona de fabricació dins T → pot rebutjar peces bones, no acceptar dolentes.</text>
</svg>`,
      keyPoints: [
        "El calibre P/NP fa una verificació objectiva i qualitativa (OK/NG): no dóna un valor numèric, però és ràpid, econòmic per a grans sèries i elimina errors de lectura de l'operari.",
        "El costat PASSA sempre comprova el límit de màxim material (Dmín en forats, dmàx en eixos) i incorpora marge de desgast dins la tolerància de la peça perquè frega contínuament contra peces bones; el costat NO PASSA comprova el mínim material i no porta marge de desgast.",
        "Segons el Principi de Taylor, el costat PASSA ha de verificar simultàniament dimensió i forma (contacte llarg), mentre que el NO PASSA ha de verificar només la dimensió local (contacte curt/puntual)."
      ],
      examTraps: [
        {
          trap: "Pensar que en un forat el calibre tampó PASSA es desgasta augmentant de diàmetre.",
          reality: "El fregament sempre treu material del calibre: el tampó P (eix) es fa més PETIT (baixa cap a Dmín i per sota), mentre que la ferradura P (forat) es fa més GRAN (puja cap a dmàx i per sobre)."
        },
        {
          trap: "Afirmar que els calibres P/NP permeten detectar la deriva d'una màquina abans de fer peces dolentes.",
          reality: "Fals: com que només donen un resultat binari (OK/NG) i no mesuren la cota numèrica, no serveixen per al control estadístic de processos ni per detectar tendències de desgast de l'eina abans que surti una peça dolenta."
        },
        {
          trap: "Creure que les zones de tolerància de fabricació del calibre se situen fora de la tolerància de la peça.",
          reality: "Se situen a l'INTERIOR de la tolerància de la peça (a costa de sacrificar un petit % de peces bones) per garantir que no s'acceptin peces fora de tolerància."
        }
      ]
    },
    {
      id: "m1_d4",
      title: "Acabat Superficial: Rugositat (Ra, Rt), Classes N i Símbols",
      subtitle: "Descomposició del perfil real, càlcul de Ra i Rt, escala geomètrica de classes N i lectura de símbols en plànols (ISO 1302)",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T2: ACABAT SUPERFICIAL — RUGOSITAT (Ra, Rt), CLASSES N I SÍMBOLS ISO 1302</text>

  <!-- SUPERIOR ESQUERRE: Perfil Real = Forma + Ondulació + Rugositat -->
  <rect x='14' y='48' width='380' height='152' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='204' y='68' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Descomposició del Perfil Superficial</text>

  <!-- Perfil real -->
  <path d='M 32 108 Q 110 82 195 104 T 368 96' fill='none' stroke='#94a3b8' stroke-width='1.5' stroke-dasharray='5,3'/>
  <path d='M 32 108 L 42 98 L 52 112 L 62 92 L 74 106 L 86 86 L 98 102 L 112 84 L 124 98 L 138 88 L 152 106 L 166 94 L 180 112 L 194 98 L 208 116 L 222 102 L 236 118 L 250 100 L 264 114 L 278 96 L 292 108 L 306 90 L 320 104 L 334 88 L 348 102 L 368 94' fill='none' stroke='#2563eb' stroke-width='2'/>
  <text x='36' y='84' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Perfil real (Macro + Micro)</text>

  <!-- Caixa explicativa -->
  <rect x='28' y='132' width='108' height='54' rx='5' fill='#e2e8f0'/>
  <text x='82' y='150' text-anchor='middle' fill='#0f172a' font-size='10.5' font-weight='700' class='occlude-label'>Error de forma</text>
  <text x='82' y='165' text-anchor='middle' fill='#475569' font-size='9.5'>Macrogeometria</text>
  <text x='82' y='178' text-anchor='middle' fill='#475569' font-size='9'>(guies, deformació)</text>

  <text x='145' y='162' text-anchor='middle' fill='#0f172a' font-size='14' font-weight='700'>+</text>

  <rect x='154' y='132' width='104' height='54' rx='5' fill='#fef3c7'/>
  <text x='206' y='150' text-anchor='middle' fill='#92400e' font-size='10.5' font-weight='700' class='occlude-label'>Ondulació</text>
  <text x='206' y='165' text-anchor='middle' fill='#78350f' font-size='9.5'>Microgeometria</text>
  <text x='206' y='178' text-anchor='middle' fill='#78350f' font-size='9'>(vibracions màq.)</text>

  <text x='267' y='162' text-anchor='middle' fill='#0f172a' font-size='14' font-weight='700'>+</text>

  <rect x='276' y='132' width='104' height='54' rx='5' fill='#dbeafe'/>
  <text x='328' y='150' text-anchor='middle' fill='#1e3a8a' font-size='10.5' font-weight='700' class='occlude-label'>Rugositat</text>
  <text x='328' y='165' text-anchor='middle' fill='#1e40af' font-size='9.5'>Microgeometria</text>
  <text x='328' y='178' text-anchor='middle' fill='#1e40af' font-size='9'>(solcs eina / procés)</text>

  <!-- INFERIOR ESQUERRE: Definició de Ra i Rt -->
  <rect x='14' y='210' width='380' height='196' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='204' y='230' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Paràmetres de Rugositat: Ra vs. Rt</text>

  <!-- Línia mitjana -->
  <line x1='38' y1='294' x2='330' y2='294' stroke='#0f172a' stroke-width='1.6' stroke-dasharray='5,3'/>
  <text x='336' y='298' fill='#0f172a' font-size='10' font-weight='700' class='occlude-label'>Línia mitjana</text>

  <!-- Banda Ra -->
  <rect x='38' y='278' width='292' height='16' fill='#bbf7d0' opacity='0.55'/>
  <rect x='38' y='294' width='292' height='16' fill='#bbf7d0' opacity='0.55'/>

  <!-- Perfil de rugositat -->
  <path d='M 38 294 L 58 262 L 82 322 L 106 270 L 130 318 L 154 252 L 178 332 L 204 268 L 228 316 L 254 266 L 280 320 L 306 274 L 330 294' fill='none' stroke='#2563eb' stroke-width='2.2'/>

  <!-- Cota Rt (pic màxim a vall mínima) -->
  <line x1='154' y1='252' x2='366' y2='252' stroke='#dc2626' stroke-width='1.2' stroke-dasharray='3,2'/>
  <line x1='178' y1='332' x2='366' y2='332' stroke='#dc2626' stroke-width='1.2' stroke-dasharray='3,2'/>
  <line x1='356' y1='252' x2='356' y2='332' stroke='#dc2626' stroke-width='2'/>
  <text x='362' y='276' fill='#b91c1c' font-size='11' font-weight='700' class='occlude-label'>Rt</text>

  <!-- Cota Ra -->
  <text x='46' y='274' fill='#15803d' font-size='10.5' font-weight='700' class='occlude-label'>Ra (àrea mitjana)</text>

  <!-- Fórmules -->
  <rect x='28' y='344' width='352' height='50' rx='5' fill='#e2e8f0'/>
  <text x='204' y='363' text-anchor='middle' fill='#0f172a' font-size='11' font-weight='700' class='occlude-label'>Ra = (1/L) · ∫ |y(x)| dx  (mitjana aritmètica en μm)</text>
  <text x='204' y='382' text-anchor='middle' fill='#b91c1c' font-size='10.5' font-weight='600' class='occlude-label'>Rt = pic màxim − vall mínima (molt sensible a ratllades aïllades)</text>

  <!-- SUPERIOR DRET: Escala de Classes N -->
  <rect x='406' y='48' width='380' height='152' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='596' y='68' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Escala de Classes N (Cada pas duplica Ra ×2)</text>

  <!-- Taula visual N4 a N9 -->
  <rect x='420' y='82' width='56' height='66' rx='4' fill='#dcfce7' stroke='#16a34a'/>
  <text x='448' y='102' text-anchor='middle' fill='#14532d' font-size='12' font-weight='700' class='occlude-label'>N4</text>
  <text x='448' y='120' text-anchor='middle' fill='#166534' font-size='10.5' font-weight='600' class='occlude-label'>0,2 μm</text>
  <text x='448' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Brunyat</text>

  <rect x='480' y='82' width='56' height='66' rx='4' fill='#dcfce7' stroke='#22c55e'/>
  <text x='508' y='102' text-anchor='middle' fill='#14532d' font-size='12' font-weight='700' class='occlude-label'>N5</text>
  <text x='508' y='120' text-anchor='middle' fill='#166534' font-size='10.5' font-weight='600' class='occlude-label'>0,4 μm</text>
  <text x='508' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Rectif. fi</text>

  <rect x='540' y='82' width='56' height='66' rx='4' fill='#dbeafe' stroke='#3b82f6'/>
  <text x='568' y='102' text-anchor='middle' fill='#1e3a8a' font-size='12' font-weight='700' class='occlude-label'>N6</text>
  <text x='568' y='120' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='600' class='occlude-label'>0,8 μm</text>
  <text x='568' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Rectificat</text>

  <rect x='600' y='82' width='56' height='66' rx='4' fill='#dbeafe' stroke='#2563eb'/>
  <text x='628' y='102' text-anchor='middle' fill='#1e3a8a' font-size='12' font-weight='700' class='occlude-label'>N7</text>
  <text x='628' y='120' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='600' class='occlude-label'>1,6 μm</text>
  <text x='628' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Torn/Fresa</text>

  <rect x='660' y='82' width='56' height='66' rx='4' fill='#fef3c7' stroke='#d97706'/>
  <text x='688' y='102' text-anchor='middle' fill='#78350f' font-size='12' font-weight='700' class='occlude-label'>N8</text>
  <text x='688' y='120' text-anchor='middle' fill='#92400e' font-size='10.5' font-weight='600' class='occlude-label'>3,2 μm</text>
  <text x='688' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Mecanitzat</text>

  <rect x='720' y='82' width='56' height='66' rx='4' fill='#fee2e2' stroke='#dc2626'/>
  <text x='748' y='102' text-anchor='middle' fill='#7f1d1d' font-size='12' font-weight='700' class='occlude-label'>N9</text>
  <text x='748' y='120' text-anchor='middle' fill='#b91c1c' font-size='10.5' font-weight='600' class='occlude-label'>6,3 μm</text>
  <text x='748' y='138' text-anchor='middle' fill='#334155' font-size='8.5'>Desbast</text>

  <text x='596' y='172' text-anchor='middle' fill='#334155' font-size='10.5' font-weight='600'>← Més llis (més car)       |       Més rugós (més barat) →</text>
  <text x='596' y='188' text-anchor='middle' fill='#64748b' font-size='9.5'>N1 = 0,025 μm · N12 = 50 μm (regla mnemotècnica: N7 = 1,6 μm)</text>

  <!-- INFERIOR DRET: Simbologia normalitzada -->
  <rect x='406' y='210' width='380' height='196' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='596' y='230' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Simbologia en Plànols (ISO 1302)</text>

  <!-- 3 símbols bàsics -->
  <!-- Bàsic -->
  <polyline points='430,272 444,296 468,252' fill='none' stroke='#0f172a' stroke-width='2.2'/>
  <text x='449' y='314' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700' class='occlude-label'>Qualsevol</text>
  <text x='449' y='326' text-anchor='middle' fill='#475569' font-size='9.5'>procés</text>

  <!-- Amb arrencament -->
  <polyline points='512,272 526,296 550,252' fill='none' stroke='#2563eb' stroke-width='2.2'/>
  <line x1='512' y1='272' x2='539' y2='272' stroke='#2563eb' stroke-width='2.2'/>
  <text x='531' y='314' text-anchor='middle' fill='#1d4ed8' font-size='10' font-weight='700' class='occlude-label'>Arrencament</text>
  <text x='531' y='326' text-anchor='middle' fill='#1e40af' font-size='9.5'>obligatori</text>

  <!-- Sense arrencament -->
  <polyline points='594,272 608,296 632,252' fill='none' stroke='#dc2626' stroke-width='2.2'/>
  <circle cx='608' cy='276' r='7' fill='none' stroke='#dc2626' stroke-width='2'/>
  <text x='613' y='314' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>PROHIBIT</text>
  <text x='613' y='326' text-anchor='middle' fill='#991b1b' font-size='9.5'>arrencament</text>

  <!-- Símbol complet amb posicions a, b, c, d, e -->
  <polyline points='680,282 696,310 724,256 774,256' fill='none' stroke='#0f172a' stroke-width='2.2'/>
  <line x1='680' y1='282' x2='710' y2='282' stroke='#0f172a' stroke-width='2.2'/>
  <text x='698' y='274' text-anchor='middle' fill='#2563eb' font-size='12' font-weight='700' class='occlude-label'>a</text>
  <text x='748' y='250' text-anchor='middle' fill='#16a34a' font-size='12' font-weight='700' class='occlude-label'>b</text>
  <text x='748' y='274' text-anchor='middle' fill='#d97706' font-size='12' font-weight='700' class='occlude-label'>c</text>
  <text x='714' y='308' fill='#7c3aed' font-size='12' font-weight='700' class='occlude-label'>d</text>
  <text x='668' y='308' fill='#dc2626' font-size='12' font-weight='700' class='occlude-label'>e</text>

  <!-- Llegenda a, b, c, d, e -->
  <rect x='420' y='342' width='354' height='54' rx='5' fill='#e2e8f0'/>
  <text x='430' y='358' fill='#0f172a' font-size='9.8' font-weight='600' class='occlude-label'>a: Valor Ra / classe N   ·   b: Procés / tractament   ·   c: Longitud bàsica</text>
  <text x='430' y='374' fill='#0f172a' font-size='9.8' font-weight='600' class='occlude-label'>d: Direcció solcs (=, ⊥, X, M, C, R)   ·   e: Sobregruix de mecanitzat</text>
  <text x='430' y='390' fill='#475569' font-size='9'>Nota: la tolerància dimensional sempre ha de ser molt més gran que la rugositat.</text>
</svg>`,
      keyPoints: [
        "La rugositat (microgeometria deguda als solcs de l'eina o procés) se superposa a l'ondulació (vibracions) i a l'error de forma (macrogeometria); Ra n'és la mitjana aritmètica absoluta respecte a la línia mitjana i Rt l'alçada total pic-vall.",
        "Les classes N segueixen una progressió geomètrica de raó 2: pujar 1 classe N duplica Ra (ex. N6 = 0,8 μm, N7 = 1,6 μm, N8 = 3,2 μm). Com més baix és el número N, més llisa i cara és la superfície.",
        "En simbologia ISO 1302, el triangle tancat exigeix arrencament de material, el cercle prohibeix l'arrencament de material (estat brut de fosa/forja/laminació), i el símbol obert permet qualsevol procés."
      ],
      examTraps: [
        {
          trap: "Creure que dues superfícies amb el mateix valor de Ra tenen necessàriament el mateix comportament tribològic o la mateixa Rt.",
          reality: "Fals: Ra és un valor mitjà i no distingeix la forma dels pics ni les valls (ex. pics aguts vs. altiplans del brunyat), ni detecta una ratllada profunda aïllada que sí que dispara Rt."
        },
        {
          trap: "Confondre el símbol amb cercle interior dient que significa «rectificat obligatori» o «superfície polida».",
          reality: "El cercle dins el símbol de rugositat significa exactament «PROHIBIT l'arrencament de material» (la superfície s'ha d'obtenir sense arrencar ferritja)."
        },
        {
          trap: "Pensar que es pot especificar una tolerància dimensional IT5 juntament amb una rugositat N10 (12,5 μm).",
          reality: "Incoherent físicament: la rugositat (sobretot Rt) ha de ser una fracció petita de la tolerància dimensional, altrament els pics de rugositat ja superen tota la banda de tolerància."
        }
      ]
    },
    {
      id: "m1_d5",
      title: "Toleràncies Geomètriques (GD&T) i Datums",
      subtitle: "Les 4 famílies normalitzades (forma, orientació, posició, oscil·lació), necessitat de referència (datum) i lectura del quadre de control",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T2: TOLERÀNCIES GEOMÈTRIQUES (ISO 1101) I REFERÈNCIES (DATUMS)</text>

  <!-- 4 FAMÍLIES EN TARGETES -->
  <!-- 1. FORMA -->
  <rect x='14' y='48' width='184' height='196' rx='8' fill='#eff6ff' stroke='#2563eb' stroke-width='1.6'/>
  <rect x='14' y='48' width='184' height='28' rx='8' fill='#2563eb'/>
  <text x='106' y='66' text-anchor='middle' fill='#ffffff' font-size='12' font-weight='700' class='occlude-label'>1. FORMA</text>
  <rect x='30' y='84' width='152' height='20' rx='4' fill='#dbeafe'/>
  <text x='106' y='98' text-anchor='middle' fill='#1e3a8a' font-size='10' font-weight='700' class='occlude-label'>SENSE DATUM (element sol)</text>
  <text x='28' y='126' fill='#0f172a' font-size='13' font-weight='700'>—</text><text x='56' y='126' fill='#1e293b' font-size='11' class='occlude-label'>Rectitud</text>
  <text x='28' y='152' fill='#0f172a' font-size='14' font-weight='700'>▱</text><text x='56' y='152' fill='#1e293b' font-size='11' class='occlude-label'>Planitud</text>
  <text x='28' y='178' fill='#0f172a' font-size='14' font-weight='700'>○</text><text x='56' y='178' fill='#1e293b' font-size='11' class='occlude-label'>Rodonesa (2D)</text>
  <text x='28' y='204' fill='#0f172a' font-size='14' font-weight='700'>⌭</text><text x='56' y='204' fill='#1e293b' font-size='11' class='occlude-label'>Cilindricitat (3D)</text>
  <text x='28' y='230' fill='#475569' font-size='9.5'>Perfil línia (⌒) / sup. (⌓)</text>

  <!-- 2. ORIENTACIÓ -->
  <rect x='210' y='48' width='184' height='196' rx='8' fill='#f0fdf4' stroke='#16a34a' stroke-width='1.6'/>
  <rect x='210' y='48' width='184' height='28' rx='8' fill='#16a34a'/>
  <text x='302' y='66' text-anchor='middle' fill='#ffffff' font-size='12' font-weight='700' class='occlude-label'>2. ORIENTACIÓ</text>
  <rect x='226' y='84' width='152' height='20' rx='4' fill='#dcfce7'/>
  <text x='302' y='98' text-anchor='middle' fill='#14532d' font-size='10' font-weight='700' class='occlude-label'>SEMPRE AMB DATUM</text>
  <text x='226' y='132' fill='#0f172a' font-size='13' font-weight='700'>//</text><text x='254' y='132' fill='#1e293b' font-size='11' class='occlude-label'>Paral·lelisme</text>
  <text x='226' y='166' fill='#0f172a' font-size='14' font-weight='700'>⊥</text><text x='254' y='166' fill='#1e293b' font-size='11' class='occlude-label'>Perpendicularitat</text>
  <text x='226' y='200' fill='#0f172a' font-size='14' font-weight='700'>∠</text><text x='254' y='200' fill='#1e293b' font-size='11' class='occlude-label'>Inclinació / Angularitat</text>
  <text x='224' y='230' fill='#15803d' font-size='9.5'>Controla també la forma!</text>

  <!-- 3. POSICIÓ / SITUACIÓ -->
  <rect x='406' y='48' width='184' height='196' rx='8' fill='#fff7ed' stroke='#ea580c' stroke-width='1.6'/>
  <rect x='406' y='48' width='184' height='28' rx='8' fill='#ea580c'/>
  <text x='498' y='66' text-anchor='middle' fill='#ffffff' font-size='12' font-weight='700' class='occlude-label'>3. POSICIÓ</text>
  <rect x='422' y='84' width='152' height='20' rx='4' fill='#ffedd5'/>
  <text x='498' y='98' text-anchor='middle' fill='#7c2d12' font-size='10' font-weight='700' class='occlude-label'>SEMPRE AMB DATUM</text>
  <text x='422' y='132' fill='#0f172a' font-size='14' font-weight='700'>⌖</text><text x='450' y='132' fill='#1e293b' font-size='11' class='occlude-label'>Posició (cotes exactes)</text>
  <text x='422' y='166' fill='#0f172a' font-size='14' font-weight='700'>◎</text><text x='450' y='166' fill='#1e293b' font-size='11' class='occlude-label'>Concentricitat / Coaxial.</text>
  <text x='422' y='200' fill='#0f172a' font-size='14' font-weight='700'>⌯</text><text x='450' y='200' fill='#1e293b' font-size='11' class='occlude-label'>Simetria</text>
  <text x='420' y='230' fill='#c2410c' font-size='9.5'>Situa eixos o plans mitjans</text>

  <!-- 4. OSCIL·LACIÓ / SALT -->
  <rect x='602' y='48' width='184' height='196' rx='8' fill='#fef2f2' stroke='#dc2626' stroke-width='1.6'/>
  <rect x='602' y='48' width='184' height='28' rx='8' fill='#dc2626'/>
  <text x='694' y='66' text-anchor='middle' fill='#ffffff' font-size='12' font-weight='700' class='occlude-label'>4. OSCIL·LACIÓ</text>
  <rect x='618' y='84' width='152' height='20' rx='4' fill='#fee2e2'/>
  <text x='694' y='98' text-anchor='middle' fill='#7f1d1d' font-size='10' font-weight='700' class='occlude-label'>DATUM = EIX DE GIR</text>
  <text x='618' y='138' fill='#0f172a' font-size='14' font-weight='700'>↗</text><text x='646' y='138' fill='#1e293b' font-size='11' class='occlude-label'>Oscil·lació circular</text>
  <text x='646' y='152' fill='#64748b' font-size='9.5'>(en 1 secció en girar 360°)</text>
  <text x='618' y='188' fill='#0f172a' font-size='14' font-weight='700'>↗↗</text><text x='646' y='188' fill='#1e293b' font-size='11' class='occlude-label'>Oscil·lació total</text>
  <text x='646' y='202' fill='#64748b' font-size='9.5'>(tota la superfície alhora)</text>
  <text x='616' y='230' fill='#b91c1c' font-size='9.5'>Mesurada amb comparador!</text>

  <!-- PART INFERIOR: ANATOMIA DEL QUADRE DE CONTROL I DATUM -->
  <rect x='14' y='256' width='772' height='150' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='276' text-anchor='middle' fill='#0f172a' font-size='12.5' font-weight='700'>Anatomia del Quadre de Control de Tolerància i Símbol de Datum</text>

  <!-- Quadre de control -->
  <rect x='110' y='296' width='48' height='36' fill='#ffffff' stroke='#0f172a' stroke-width='2'/>
  <text x='134' y='320' text-anchor='middle' fill='#16a34a' font-size='20' font-weight='700'>⊥</text>

  <rect x='158' y='296' width='104' height='36' fill='#ffffff' stroke='#0f172a' stroke-width='2'/>
  <text x='210' y='320' text-anchor='middle' fill='#2563eb' font-size='16' font-weight='700'>Ø 0,05 Ⓜ</text>

  <rect x='262' y='296' width='42' height='36' fill='#ffffff' stroke='#0f172a' stroke-width='2'/>
  <text x='283' y='320' text-anchor='middle' fill='#dc2626' font-size='16' font-weight='700'>A</text>

  <rect x='304' y='296' width='42' height='36' fill='#ffffff' stroke='#0f172a' stroke-width='2'/>
  <text x='325' y='320' text-anchor='middle' fill='#ea580c' font-size='16' font-weight='700'>B</text>

  <!-- Fletxes explicatives -->
  <line x1='134' y1='332' x2='134' y2='356' stroke='#16a34a' stroke-width='1.5'/>
  <text x='134' y='370' text-anchor='middle' fill='#15803d' font-size='10' font-weight='700' class='occlude-label'>Símbol geomètric</text>

  <line x1='210' y1='332' x2='210' y2='356' stroke='#2563eb' stroke-width='1.5'/>
  <text x='210' y='370' text-anchor='middle' fill='#1d4ed8' font-size='10' font-weight='700' class='occlude-label'>Zona cilíndrica (Ø)</text>
  <text x='210' y='384' text-anchor='middle' fill='#1d4ed8' font-size='9.5' class='occlude-label'>valor mm + màx. material Ⓜ</text>

  <line x1='283' y1='332' x2='283' y2='356' stroke='#dc2626' stroke-width='1.5'/>
  <text x='283' y='370' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>Datum 1r</text>

  <line x1='325' y1='332' x2='325' y2='356' stroke='#ea580c' stroke-width='1.5'/>
  <text x='325' y='370' text-anchor='middle' fill='#c2410c' font-size='10' font-weight='700' class='occlude-label'>Datum 2n</text>

  <!-- Dibuix del Datum sobre una peça -->
  <rect x='460' y='306' width='120' height='58' fill='#e2e8f0' stroke='#334155' stroke-width='1.8'/>
  <line x1='445' y1='364' x2='615' y2='364' stroke='#0f172a' stroke-width='2'/>
  <!-- Triangle negre del datum -->
  <polygon points='592,364 584,376 600,376' fill='#0f172a'/>
  <line x1='592' y1='376' x2='592' y2='384' stroke='#0f172a' stroke-width='1.8'/>
  <rect x='578' y='384' width='28' height='18' fill='#ffffff' stroke='#0f172a' stroke-width='1.6'/>
  <text x='592' y='397' text-anchor='middle' fill='#dc2626' font-size='11' font-weight='700'>A</text>

  <!-- Text explicatiu dret -->
  <text x='628' y='318' fill='#0f172a' font-size='10.5' font-weight='700' class='occlude-label'>Ordre dels Datums importa!</text>
  <text x='628' y='336' fill='#334155' font-size='10'>A = pla primari (3 punts)</text>
  <text x='628' y='352' fill='#334155' font-size='10'>B = secundari (2 punts)</text>
  <text x='628' y='368' fill='#334155' font-size='10'>C = terciari (1 punt)</text>
  <text x='628' y='388' fill='#1d4ed8' font-size='9.5' font-weight='600'>Fixa els 6 graus de llibertat.</text>
</svg>`,
      keyPoints: [
        "Les toleràncies de FORMA (rectitud, planitud, rodonesa, cilindricitat) mai porten datum perquè avaluen un element respecte a la seva pròpia geometria ideal; les d'ORIENTACIÓ, POSICIÓ i OSCIL·LACIÓ sempre requereixen almenys un datum.",
        "La rodonesa avalua una única secció transversal (2D), mentre que la cilindricitat controla simultàniament rodonesa, rectitud de generatrius i conicitat en tota la superfície (3D).",
        "L'ordre de les lletres de datum (A, B, C) en el quadre de control defineix la seqüència de suport de la peça (sistema 3-2-1 per eliminar els 6 graus de llibertat) i canvia el resultat de la verificació."
      ],
      examTraps: [
        {
          trap: "Acceptar com a vàlida una tolerància de planitud o cilindricitat que inclogui un datum A al quadre de control.",
          reality: "És incorrecte segons ISO 1101: les toleràncies de forma pura (rectitud, planitud, rodonesa, cilindricitat) NO tenen referència (datum)."
        },
        {
          trap: "Creure que si una peça compleix la tolerància dimensional (±0,05 mm), automàticament té garantida la planitud o la perpendicularitat.",
          reality: "Fals: un eix pot tenir el mateix diàmetre a totes les seccions i estar corbat (error de rectitud) o tenir un perfil lobulat de gruix constant (error de rodonesa)."
        },
        {
          trap: "Confondre oscil·lació circular (↗) amb concentricitat (◎).",
          reality: "L'oscil·lació circular mesura la variació total d'un comparador en girar la peça 360° sobre l'eix datum (combina excentricitat + error de rodonesa), i és molt més fàcil de verificar al taller que la concentricitat pura."
        }
      ]
    },
    {
      id: "m1_d6",
      title: "Temperatura (20 °C), Dilatació i Gestió per Processos",
      subtitle: "Error de mesura per dilatació tèrmica diferencial peça-instrument i contrast entre organigrama funcional i mapa de processos",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' style='background:#ffffff;font-family:system-ui,-apple-system,sans-serif;'>
  <defs>
    <marker id='arr-g' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#16a34a'/>
    </marker>
    <marker id='arr-s' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#475569'/>
    </marker>
  </defs>

  <rect x='0' y='0' width='800' height='36' fill='#0f172a'/>
  <text x='400' y='23' text-anchor='middle' fill='#ffffff' font-size='14' font-weight='700'>T2 + P1: TEMPERATURA 20 °C / DILATACIÓ · ORGANIGRAMA vs. MAPA DE PROCESSOS</text>

  <!-- ESQUERRA: TEMPERATURA I DILATACIÓ -->
  <rect x='14' y='48' width='380' height='358' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='204' y='68' text-anchor='middle' fill='#0f172a' font-size='13' font-weight='700'>Temperatura de Referència i Dilatació Tèrmica</text>

  <!-- Destacat 20 °C -->
  <rect x='30' y='80' width='348' height='34' rx='6' fill='#dbeafe' stroke='#2563eb' stroke-width='1.5'/>
  <text x='204' y='101' text-anchor='middle' fill='#1e3a8a' font-size='12' font-weight='700' class='occlude-label'>Temperatura normalitzada (ISO 1): T0 = 20 °C</text>

  <!-- Escenari A: 20 °C -->
  <text x='32' y='136' fill='#0f172a' font-size='11' font-weight='700'>A 20 °C (Equilibri tèrmic):</text>
  <rect x='32' y='144' width='220' height='22' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <text x='142' y='159' text-anchor='middle' fill='#0f172a' font-size='10.5' font-weight='600'>Peça Alumini (L0)</text>
  <rect x='32' y='170' width='220' height='18' fill='#fed7aa' stroke='#ea580c' stroke-width='1.5'/>
  <text x='142' y='183' text-anchor='middle' fill='#7c2d12' font-size='10' font-weight='600'>Instrument Acer (L0)</text>
  <line x1='252' y1='140' x2='252' y2='194' stroke='#16a34a' stroke-width='1.8' stroke-dasharray='3,2'/>
  <text x='262' y='170' fill='#15803d' font-size='10.5' font-weight='700'>Error = 0</text>

  <!-- Escenari B: 30 °C -->
  <text x='32' y='214' fill='#b91c1c' font-size='11' font-weight='700'>A 30 °C (ΔT = +10 °C): α_Al &gt; α_Acer</text>
  <!-- Peça Al dilatada -->
  <rect x='32' y='222' width='220' height='22' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <rect x='252' y='222' width='48' height='22' fill='#fca5a5' stroke='#dc2626' stroke-width='1.5'/>
  <text x='142' y='237' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='600'>Alumini (α ≈ 23·10⁻⁶ °C⁻¹)</text>
  <text x='276' y='237' text-anchor='middle' fill='#7f1d1d' font-size='9.5' font-weight='700'>+ΔL_p</text>

  <!-- Instrument Acer dilatat -->
  <rect x='32' y='248' width='220' height='18' fill='#fed7aa' stroke='#ea580c' stroke-width='1.5'/>
  <rect x='252' y='248' width='24' height='18' fill='#fdba74' stroke='#ea580c' stroke-width='1.5'/>
  <text x='142' y='261' text-anchor='middle' fill='#7c2d12' font-size='10' font-weight='600'>Acer (α ≈ 11,5·10⁻⁶ °C⁻¹)</text>

  <!-- Error diferencial -->
  <line x1='276' y1='218' x2='276' y2='280' stroke='#dc2626' stroke-width='1.5' stroke-dasharray='3,2'/>
  <line x1='300' y1='218' x2='300' y2='280' stroke='#dc2626' stroke-width='1.5' stroke-dasharray='3,2'/>
  <text x='308' y='262' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>Error (+)</text>

  <!-- Fòrmula i regla d'or -->
  <rect x='28' y='288' width='352' height='104' rx='6' fill='#fef2f2' stroke='#ef4444' stroke-width='1.3'/>
  <text x='204' y='308' text-anchor='middle' fill='#7f1d1d' font-size='11.5' font-weight='700' class='occlude-label'>ΔL_error = L0 · (α_peça − α_inst) · (T − 20)</text>
  <text x='40' y='330' fill='#1e293b' font-size='10.2'>• Si α_peça = α_inst i mateixa T → error diferencial = 0.</text>
  <text x='40' y='348' fill='#1e293b' font-size='10.2' class='occlude-label'>• Si T &gt; 20 °C i α_peça &gt; α_inst → lectura MÉS GRAN que la real.</text>
  <text x='40' y='366' fill='#1e293b' font-size='10.2'>• Per mesurar amb precisió cal estabilització tèrmica prèvia</text>
  <text x='40' y='381' fill='#1e293b' font-size='10.2'>  (evitar escalfar el micròmetre amb les mans!).</text>

  <!-- DRETA: ORGANIGRAMA vs MAPA DE PROCESSOS + PROCÉS SOTA CONTROL -->
  <rect x='406' y='48' width='380' height='216' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='596' y='68' text-anchor='middle' fill='#0f172a' font-size='13' font-weight='700'>Organigrama vs. Mapa de Processos</text>

  <!-- Mini organigrama (vertical) -->
  <text x='480' y='88' text-anchor='middle' fill='#475569' font-size='10.5' font-weight='700' class='occlude-label'>Organigrama (Vertical)</text>
  <rect x='452' y='96' width='56' height='20' rx='3' fill='#cbd5e1' stroke='#475569'/>
  <text x='480' y='110' text-anchor='middle' fill='#0f172a' font-size='9'>Direcció</text>
  <line x1='480' y1='116' x2='480' y2='130' stroke='#475569' stroke-width='1.3'/>
  <line x1='432' y1='130' x2='528' y2='130' stroke='#475569' stroke-width='1.3'/>
  <line x1='432' y1='130' x2='432' y2='142' stroke='#475569' stroke-width='1.3'/>
  <line x1='480' y1='130' x2='480' y2='142' stroke='#475569' stroke-width='1.3'/>
  <line x1='528' y1='130' x2='528' y2='142' stroke='#475569' stroke-width='1.3'/>
  <rect x='414' y='142' width='36' height='46' rx='3' fill='#e2e8f0' stroke='#64748b'/>
  <text x='432' y='168' text-anchor='middle' fill='#334155' font-size='8'>Comp.</text>
  <rect x='462' y='142' width='36' height='46' rx='3' fill='#e2e8f0' stroke='#64748b'/>
  <text x='480' y='168' text-anchor='middle' fill='#334155' font-size='8'>Prod.</text>
  <rect x='510' y='142' width='36' height='46' rx='3' fill='#e2e8f0' stroke='#64748b'/>
  <text x='528' y='168' text-anchor='middle' fill='#334155' font-size='8'>Qual.</text>
  <text x='480' y='208' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='600' class='occlude-label'>Silos sense visió client</text>

  <line x1='556' y1='80' x2='556' y2='252' stroke='#cbd5e1' stroke-width='1.2'/>

  <!-- Mapa de processos (horitzontal) -->
  <text x='672' y='88' text-anchor='middle' fill='#15803d' font-size='10.5' font-weight='700' class='occlude-label'>Mapa de Processos (Horitz.)</text>
  <!-- Estratègics -->
  <rect x='598' y='96' width='146' height='24' rx='4' fill='#dbeafe' stroke='#2563eb'/>
  <text x='671' y='112' text-anchor='middle' fill='#1e3a8a' font-size='9.5' font-weight='700' class='occlude-label'>Processos Estratègics</text>
  <!-- Clau -->
  <rect x='566' y='132' width='30' height='44' rx='3' fill='#0f172a'/>
  <text x='581' y='157' text-anchor='middle' fill='#ffffff' font-size='8.5' font-weight='700' transform='rotate(-90 581 157)'>CLIENT</text>
  <rect x='606' y='136' width='130' height='36' rx='4' fill='#dcfce7' stroke='#16a34a' stroke-width='1.8'/>
  <text x='671' y='158' text-anchor='middle' fill='#14532d' font-size='10' font-weight='700' class='occlude-label'>Processos Clau →</text>
  <rect x='746' y='132' width='30' height='44' rx='3' fill='#16a34a'/>
  <text x='761' y='157' text-anchor='middle' fill='#ffffff' font-size='8.5' font-weight='700' transform='rotate(-90 761 157)'>CLIENT</text>
  <!-- Suport -->
  <rect x='598' y='184' width='146' height='24' rx='4' fill='#fef3c7' stroke='#d97706'/>
  <text x='671' y='200' text-anchor='middle' fill='#78350f' font-size='9.5' font-weight='700' class='occlude-label'>Processos de Suport</text>
  <text x='671' y='228' text-anchor='middle' fill='#15803d' font-size='9.5' font-weight='600' class='occlude-label'>Flux orientat al valor i al client</text>
  <text x='671' y='244' text-anchor='middle' fill='#475569' font-size='9'>(Suport: Metrologia, Manteniment, RRHH)</text>

  <!-- INFERIOR DRET: PROCÉS SOTA CONTROL -->
  <rect x='406' y='274' width='380' height='132' rx='8' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='596' y='294' text-anchor='middle' fill='#0f172a' font-size='12' font-weight='700'>Procés Sota Control Estadístic vs. Autocontrol</text>

  <!-- Gràfic de control -->
  <line x1='426' y1='314' x2='630' y2='314' stroke='#dc2626' stroke-width='1.4' stroke-dasharray='4,3'/>
  <text x='636' y='318' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>LSC</text>
  <line x1='426' y1='344' x2='630' y2='344' stroke='#2563eb' stroke-width='1.4'/>
  <text x='636' y='348' fill='#1d4ed8' font-size='9.5' font-weight='700'>LC</text>
  <line x1='426' y1='374' x2='630' y2='374' stroke='#dc2626' stroke-width='1.4' stroke-dasharray='4,3'/>
  <text x='636' y='378' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>LIC</text>

  <!-- Punts aleatoris dins límits -->
  <polyline points='436,348 462,334 488,354 514,328 540,350 566,338 592,358 618,340' fill='none' stroke='#16a34a' stroke-width='2'/>
  <circle cx='436' cy='348' r='3' fill='#16a34a'/><circle cx='462' cy='334' r='3' fill='#16a34a'/>
  <circle cx='488' cy='354' r='3' fill='#16a34a'/><circle cx='514' cy='328' r='3' fill='#16a34a'/>
  <circle cx='540' cy='350' r='3' fill='#16a34a'/><circle cx='566' cy='338' r='3' fill='#16a34a'/>
  <circle cx='592' cy='358' r='3' fill='#16a34a'/><circle cx='618' cy='340' r='3' fill='#16a34a'/>

  <!-- Textos clau -->
  <text x='668' y='324' fill='#0f172a' font-size='9.8' font-weight='700' class='occlude-label'>Sota control:</text>
  <text x='668' y='338' fill='#334155' font-size='9.2'>només causes</text>
  <text x='668' y='350' fill='#334155' font-size='9.2'>comunes (estable).</text>
  <text x='668' y='368' fill='#1d4ed8' font-size='9.8' font-weight='700' class='occlude-label'>Autocontrol:</text>
  <text x='668' y='382' fill='#334155' font-size='9.2'>l'operari verifica</text>
  <text x='668' y='394' fill='#334155' font-size='9.2'>la pròpia peça.</text>
</svg>`,
      keyPoints: [
        "La temperatura de referència universal en metrologia dimensional és 20 °C (ISO 1); quan peça i instrument tenen coeficients de dilatació diferents i es mesura fora de 20 °C, apareix un error sistemàtic ΔL = L0·(α_peça − α_inst)·(T − 20).",
        "L'organigrama mostra l'estructura jeràrquica vertical (qui mana a qui), però amaga el flux de treball; el mapa de processos mostra la visió horitzontal orientada al client (processos estratègics, clau i de suport).",
        "Un procés està «sota control estadístic» quan només actuen causes comunes (aleatòries) i és predictible en el temps; l'autocontrol implica que el mateix operari verifica les peces que fabrica per detectar defectes a l'origen."
      ],
      examTraps: [
        {
          trap: "Afirmar que mesurar una peça d'acer amb un micròmetre d'acer a 28 °C (tots dos a 28 °C) produeix un gran error de mesura.",
          reality: "Si peça i instrument tenen el mateix coeficient de dilatació α i estan exactament a la mateixa temperatura, tots dos es dilaten igual i l'error diferencial és nul (tot i que la peça realment és més llarga que a 20 °C)."
        },
        {
          trap: "Confondre «procés sota control estadístic» amb «procés capaç (que compleix toleràncies)».",
          reality: "Un procés pot estar perfectament sota control (estable, sense causes especials) però estar descentrat o tenir massa dispersió i fabricar peces fora de tolerància (no ser capaç)."
        },
        {
          trap: "Pensar que la qualitat només depèn del departament de Control de Qualitat al final de la línia.",
          reality: "La qualitat es fabrica, no s'inspecciona al final: la gestió moderna per processos promou l'autocontrol a peu de màquina i la prevenció en lloc de la detecció tardana."
        }
      ]
    }
  ],
  questions: []
});
