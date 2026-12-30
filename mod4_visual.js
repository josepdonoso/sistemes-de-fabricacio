window.SF_MODULES = window.SF_MODULES || [];
window.SF_MODULES.push({
  id: "mod4",
  title: "T4–T5: Fosa i Sinterització",
  topics: "T4, T5",
  diagrams: [
    {
      id: "m4_d1",
      title: "Secció d'un motlle de sorra i elements d'alimentació",
      subtitle: "Caixes, pla de partició, abeurador, massarota, respirador, noio i angles de sortida",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <pattern id='sandPat' width='8' height='8' patternUnits='userSpaceOnUse'>
      <rect width='8' height='8' fill='#f3e5c8'/>
      <circle cx='2' cy='2' r='0.9' fill='#b89b6a'/>
      <circle cx='6' cy='5' r='0.8' fill='#c8ad7f'/>
      <circle cx='3' cy='7' r='0.7' fill='#a98b59'/>
    </pattern>
    <pattern id='corePat' width='6' height='6' patternUnits='userSpaceOnUse'>
      <rect width='6' height='6' fill='#d6b485'/>
      <path d='M0,6 L6,0' stroke='#9c7542' stroke-width='0.8'/>
    </pattern>
    <marker id='arrDark' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M0,1 L10,5 L0,9 z' fill='#1e293b'/>
    </marker>
    <marker id='arrRed' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M0,1 L10,5 L0,9 z' fill='#dc2626'/>
    </marker>
  </defs>

  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>SECCIÓ D'UN MOTLLE DE SORRA (FOSA PER GRAVETAT)</text>

  <!-- Caixes (semimotlles) -->
  <rect x='110' y='75' width='500' height='145' fill='url(#sandPat)' stroke='#334155' stroke-width='3'/>
  <rect x='110' y='220' width='500' height='145' fill='url(#sandPat)' stroke='#334155' stroke-width='3'/>

  <!-- Guia / clavilla de centratge -->
  <rect x='98' y='212' width='12' height='16' fill='#64748b' stroke='#1e293b' stroke-width='1.5'/>
  <rect x='610' y='212' width='12' height='16' fill='#64748b' stroke='#1e293b' stroke-width='1.5'/>

  <!-- Pla de partició -->
  <line x1='85' y1='220' x2='635' y2='220' stroke='#dc2626' stroke-width='2' stroke-dasharray='8,5'/>

  <!-- Sistema d'alimentació i cavitat (metall fos) -->
  <!-- Cubeta de colada -->
  <polygon points='165,75 215,75 202,102 178,102' fill='#f97316' stroke='#9a3412' stroke-width='1.5'/>
  <!-- Abeurador / canal de colada (cònic per evitar aspiració d'aire) -->
  <polygon points='178,102 202,102 197,220 183,220' fill='#f97316' stroke='#9a3412' stroke-width='1.5'/>
  <!-- Base amortidora + Canal d'entrada / alimentació -->
  <polygon points='183,220 197,220 197,238 290,238 290,220 197,220' fill='#f97316' stroke='#9a3412' stroke-width='1.5'/>

  <!-- Cavitat de la peça (amb angles de sortida visibles) -->
  <polygon points='290,220 305,155 475,155 490,220 475,305 305,305' fill='#ea580c' stroke='#7c2d12' stroke-width='2'/>

  <!-- Massalota / Massarota (sobre punt calent) -->
  <polygon points='415,75 465,75 455,155 425,155' fill='#fb923c' stroke='#9a3412' stroke-width='1.5'/>
  <!-- Xuclet dins la massarota -->
  <polygon points='428,75 452,75 440,108' fill='#f8fafc' stroke='#9a3412' stroke-width='1.2'/>

  <!-- Respirador (sortida de gasos) -->
  <rect x='330' y='75' width='12' height='80' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/>
  <path d='M336,70 Q332,58 338,48 M341,68 Q345,56 340,46' fill='none' stroke='#64748b' stroke-width='1.5'/>

  <!-- Mascle / Noio amb suports (portades) -->
  <rect x='250' y='204' width='280' height='32' rx='2' fill='url(#corePat)' stroke='#78350f' stroke-width='2'/>
  <!-- Suports del noio destacats -->
  <rect x='250' y='204' width='44' height='32' fill='none' stroke='#2563eb' stroke-width='2' stroke-dasharray='3,2'/>
  <rect x='486' y='204' width='44' height='32' fill='none' stroke='#2563eb' stroke-width='2' stroke-dasharray='3,2'/>

  <!-- Indicació angle de sortida -->
  <line x1='305' y1='155' x2='305' y2='220' stroke='#0f172a' stroke-width='1.2' stroke-dasharray='3,2'/>
  <path d='M305,190 A20,20 0 0,0 296,192' fill='none' stroke='#0f172a' stroke-width='1.5'/>

  <!-- Fletxes i Etiquetes -->
  <!-- Semimotlle superior -->
  <line x1='110' y1='115' x2='82' y2='115' stroke='#1e293b' stroke-width='1.3'/>
  <rect x='10' y='96' width='95' height='36' rx='5' fill='#ffffff' stroke='#cbd5e1'/>
  <text x='57' y='111' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e293b' class='occlude-label'>Caixa superior</text>
  <text x='57' y='125' text-anchor='middle' font-size='9.5' fill='#475569'>(semimotlle)</text>

  <!-- Semimotlle inferior -->
  <line x1='110' y1='310' x2='82' y2='310' stroke='#1e293b' stroke-width='1.3'/>
  <rect x='10' y='291' width='95' height='36' rx='5' fill='#ffffff' stroke='#cbd5e1'/>
  <text x='57' y='306' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e293b' class='occlude-label'>Caixa inferior</text>
  <text x='57' y='320' text-anchor='middle' font-size='9.5' fill='#475569'>(semimotlle)</text>

  <!-- Cubeta + Abeurador -->
  <line x1='190' y1='80' x2='190' y2='58' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='122' y='38' width='136' height='22' rx='5' fill='#fff7ed' stroke='#ea580c'/>
  <text x='190' y='53' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Cubeta i Abeurador</text>

  <!-- Respirador -->
  <rect x='275' y='38' width='112' height='22' rx='5' fill='#f1f5f9' stroke='#475569'/>
  <text x='331' y='53' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155' class='occlude-label'>Respirador (gasos)</text>

  <!-- Massalota -->
  <line x1='458' y1='90' x2='520' y2='52' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='495' y='38' width='155' height='24' rx='5' fill='#fff7ed' stroke='#ea580c'/>
  <text x='572' y='54' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Massalota (compensa xuclet)</text>

  <!-- Pla de partició -->
  <rect x='640' y='204' width='148' height='32' rx='5' fill='#fef2f2' stroke='#dc2626'/>
  <text x='714' y='218' text-anchor='middle' font-size='10.5' font-weight='700' fill='#b91c1c' class='occlude-label'>Pla de partició</text>
  <text x='714' y='230' text-anchor='middle' font-size='9' fill='#7f1d1d'>(extracció del model)</text>

  <!-- Noio / Mascle -->
  <line x1='520' y1='212' x2='640' y2='158' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='640' y='136' width='148' height='42' rx='5' fill='#eff6ff' stroke='#2563eb'/>
  <text x='714' y='152' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1d4ed8' class='occlude-label'>Noio / Mascle</text>
  <text x='714' y='165' text-anchor='middle' font-size='9' fill='#1e40af'>Forats i cavitats internes</text>
  <text x='714' y='175' text-anchor='middle' font-size='8.5' fill='#3b82f6'>(suports / portades en blau)</text>

  <!-- Canal d'entrada -->
  <line x1='240' y1='238' x2='210' y2='384' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='125' y='376' width='170' height='28' rx='5' fill='#fff7ed' stroke='#ea580c'/>
  <text x='210' y='394' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Canal d'entrada / alimentació</text>

  <!-- Angle de sortida -->
  <line x1='300' y1='178' x2='365' y2='384' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='320' y='376' width='185' height='28' rx='5' fill='#f0fdf4' stroke='#16a34a'/>
  <text x='412' y='394' text-anchor='middle' font-size='10.5' font-weight='700' fill='#166534' class='occlude-label'>Angle de sortida (desemmotllament)</text>

  <!-- Cavitat / Peça -->
  <line x1='455' y1='275' x2='640' y2='300' stroke='#1e293b' stroke-width='1.3' marker-start='url(#arrDark)'/>
  <rect x='640' y='282' width='148' height='36' rx='5' fill='#fff7ed' stroke='#c2410c'/>
  <text x='714' y='297' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Cavitat de la peça</text>
  <text x='714' y='311' text-anchor='middle' font-size='9' fill='#7c2d12'>(reprodueix el model)</text>
</svg>`,
      keyPoints: [
        "El motlle de sorra es divideix en semimotlle superior i inferior pel pla de partició per poder extreure el model abans de la colada; les cares verticals del model requereixen angles de sortida per no arrossegar la sorra.",
        "La massalota (o massarota) actua com a dipòsit de metall líquid que solidifica l'últim per compensar la contracció volumètrica i absorbir el xuclet fora de la peça útil.",
        "El noio (mascle) es fabrica a part en una caixa de noios, es col·loca després d'extreure el model recolzat en superfícies de suport (portades) i genera forats o cavitats interiors."
      ],
      examTraps: [
        "Confondre la funció del respirador (evacuar gasos i aire atrapat) amb la de la massalota (aportar metall líquid contra el xuclet), tot i que de vegades un canal d'entrada o massalota oberta pot fer també de respirador.",
        "Creure que el model té exactament les mateixes mides que la peça acabada: el model s'ha de sobredimensionar per compensar la contracció tèrmica del metall i els sobregruixos de mecanització posterior.",
        "Oblidar que el motlle de sorra és un motlle perdut (es destrueix en desemmotllar cada peça), mentre que el model pot ser permanent (fusta, metall, resina) i reutilitzable."
      ]
    },
    {
      id: "m4_d2",
      title: "Corba de solidificació T–t, contracció (xuclet), defectes i disseny",
      subtitle: "Les 3 etapes de contracció, localització de punts calents i regles de disseny de peces foses",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='aBlk' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>
      <path d='M0,1 L10,5 L0,9 z' fill='#0f172a'/>
    </marker>
  </defs>

  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='15.5' font-weight='700' fill='#0f172a'>SOLIDIFICACIÓ (CORBA T–t), XUCLET I REGLES DE DISSENY</text>

  <!-- PANELL ESQUERRE: CORBA T-t -->
  <rect x='18' y='42' width='390' height='235' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='213' y='62' text-anchor='middle' font-size='12.5' font-weight='700' fill='#1e293b'>Corba de refredament i solidificació (metall pur)</text>

  <!-- Eixos -->
  <line x1='62' y1='242' x2='385' y2='242' stroke='#0f172a' stroke-width='2' marker-end='url(#aBlk)'/>
  <line x1='62' y1='242' x2='62' y2='78' stroke='#0f172a' stroke-width='2' marker-end='url(#aBlk)'/>
  <text x='380' y='258' text-anchor='end' font-size='11' font-weight='700' fill='#0f172a'>Temps (t)</text>
  <text x='45' y='88' text-anchor='middle' font-size='11' font-weight='700' fill='#0f172a'>T</text>

  <!-- Corba T-t -->
  <path d='M 68,94 L 96,94 L 145,152 L 265,152 Q 305,195 368,232' fill='none' stroke='#dc2626' stroke-width='3'/>

  <!-- Línies auxiliars -->
  <line x1='62' y1='152' x2='145' y2='152' stroke='#64748b' stroke-width='1.2' stroke-dasharray='4,3'/>
  <text x='56' y='156' text-anchor='end' font-size='11' font-weight='700' fill='#334155'>Tf</text>
  <line x1='145' y1='152' x2='145' y2='242' stroke='#64748b' stroke-width='1.2' stroke-dasharray='4,3'/>
  <line x1='265' y1='152' x2='265' y2='242' stroke='#64748b' stroke-width='1.2' stroke-dasharray='4,3'/>

  <!-- Etiquetes fases 1, 2, 3 -->
  <circle cx='122' cy='124' r='10' fill='#fef3c7' stroke='#d97706' stroke-width='1.5'/>
  <text x='122' y='128' text-anchor='middle' font-size='11' font-weight='700' fill='#92400e'>1</text>
  <text x='140' y='108' font-size='10' font-weight='700' fill='#92400e' class='occlude-label'>1. Contracció líquid</text>
  <text x='140' y='120' font-size='9' fill='#475569'>(T colada → inici solidif.)</text>

  <circle cx='205' cy='140' r='10' fill='#fee2e2' stroke='#dc2626' stroke-width='1.5'/>
  <text x='205' y='144' text-anchor='middle' font-size='11' font-weight='700' fill='#991b1b'>2</text>
  <text x='205' y='126' text-anchor='middle' font-size='10' font-weight='700' fill='#991b1b' class='occlude-label'>2. Contracció solidificació</text>

  <circle cx='312' cy='198' r='10' fill='#dbeafe' stroke='#2563eb' stroke-width='1.5'/>
  <text x='312' y='202' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af'>3</text>
  <text x='315' y='175' text-anchor='middle' font-size='10' font-weight='700' fill='#1e40af' class='occlude-label'>3. Contracció sòlid</text>
  <text x='315' y='186' text-anchor='middle' font-size='9' fill='#475569'>(formació xuclet)</text>

  <!-- Temps local i total -->
  <line x1='147' y1='215' x2='263' y2='215' stroke='#0f172a' stroke-width='1.3' marker-start='url(#aBlk)' marker-end='url(#aBlk)'/>
  <text x='205' y='210' text-anchor='middle' font-size='9.5' font-weight='700' fill='#0f172a' class='occlude-label'>t solidif. local</text>

  <line x1='64' y1='232' x2='263' y2='232' stroke='#2563eb' stroke-width='1.3' marker-start='url(#aBlk)' marker-end='url(#aBlk)'/>
  <text x='163' y='229' text-anchor='middle' font-size='9.5' font-weight='700' fill='#1d4ed8' class='occlude-label'>t solidif. total</text>

  <!-- PANELL DRET: FORMACIÓ DEL XUCLET I PUNTS CALENTS -->
  <rect x='420' y='42' width='362' height='235' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='601' y='62' text-anchor='middle' font-size='12.5' font-weight='700' fill='#1e293b'>Evolució física del xuclet (punt calent)</text>

  <!-- Etapa 1 -->
  <rect x='438' y='82' width='90' height='92' fill='#f1f5f9' stroke='#334155' stroke-width='2'/>
  <rect x='446' y='96' width='74' height='70' fill='#fb923c'/>
  <line x1='446' y1='88' x2='520' y2='88' stroke='#dc2626' stroke-width='1.2' stroke-dasharray='3,2'/>
  <text x='483' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#92400e'>1) Baixa nivell</text>
  <text x='483' y='202' text-anchor='middle' font-size='9' fill='#475569'>(líquid + paret)</text>

  <!-- Etapa 2 -->
  <rect x='556' y='82' width='90' height='92' fill='#f1f5f9' stroke='#334155' stroke-width='2'/>
  <rect x='564' y='98' width='74' height='68' fill='#94a3b8'/>
  <rect x='580' y='108' width='42' height='44' fill='#fb923c'/>
  <text x='601' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#991b1b'>2) Solidificació</text>
  <text x='601' y='202' text-anchor='middle' font-size='9' fill='#475569'>(de fora cap dins)</text>

  <!-- Etapa 3 -->
  <rect x='674' y='82' width='90' height='92' fill='#f1f5f9' stroke='#334155' stroke-width='2'/>
  <rect x='682' y='104' width='74' height='62' fill='#64748b'/>
  <polygon points='703,104 735,104 719,134' fill='#ffffff' stroke='#dc2626' stroke-width='1.8'/>
  <text x='719' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#dc2626' class='occlude-label'>3) Xuclet (rexucle)</text>
  <text x='719' y='202' text-anchor='middle' font-size='9' fill='#475569'>(últim punt en refredar)</text>

  <!-- Nota punt calent -->
  <rect x='436' y='218' width='330' height='46' rx='6' fill='#fef2f2' stroke='#fca5a5'/>
  <text x='601' y='236' text-anchor='middle' font-size='10.5' font-weight='700' fill='#991b1b'>El xuclet es forma sempre al PUNT CALENT</text>
  <text x='601' y='252' text-anchor='middle' font-size='9.5' fill='#7f1d1d'>Objectiu: desplaçar el punt calent cap a la massalota.</text>

  <!-- PANELL INFERIOR: REGLES DE DISSENY I DEFECTES -->
  <rect x='18' y='290' width='764' height='116' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='310' text-anchor='middle' font-size='12' font-weight='700' fill='#0f172a'>REGLES DE DISSENY PER EVITAR DEFECTES (XUCLET, VINCLEMENTS I ESQUERDES)</text>

  <!-- Regla 1: Unió en T / X -> gruixos uniformes -->
  <rect x='32' y='322' width='228' height='72' rx='6' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='146' y='337' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Evitar punts calents (cercle inscrit)</text>
  <!-- Malament -->
  <path d='M55,355 H115 V367 H91 V385 H79 V367 H55 Z' fill='#fca5a5' stroke='#dc2626' stroke-width='1.2'/>
  <circle cx='85' cy='364' r='9' fill='none' stroke='#991b1b' stroke-width='1.5' stroke-dasharray='2,2'/>
  <text x='85' y='351' text-anchor='middle' font-size='9' font-weight='700' fill='#dc2626'>✗</text>
  <!-- Bé -->
  <path d='M155,355 H215 V367 H198 Q191,367 191,374 V385 H179 V374 Q179,367 172,367 H155 Z' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.2'/>
  <text x='185' y='351' text-anchor='middle' font-size='9' font-weight='700' fill='#16a34a'>✓ Gruix uniforme</text>

  <!-- Regla 2: Arrodonir arestes -->
  <rect x='278' y='322' width='236' height='72' rx='6' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='396' y='337' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Arrodonir cantonades vives</text>
  <text x='396' y='356' text-anchor='middle' font-size='9.5' fill='#dc2626'>✗ Angles aguts → esquerdes i tensions</text>
  <text x='396' y='372' text-anchor='middle' font-size='9.5' fill='#16a34a'>✓ Acords suaus → refredament homogeni</text>
  <text x='396' y='386' text-anchor='middle' font-size='9' fill='#475569'>Redueix vinclaments i deformacions</text>

  <!-- Regla 3: Modes de colada -->
  <rect x='532' y='322' width='236' height='72' rx='6' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='650' y='337' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Modes de colada (alimentació)</text>
  <text x='650' y='355' text-anchor='middle' font-size='9.5' fill='#334155'>• Per sobre: senzilla, risc erosió sorra</text>
  <text x='650' y='370' text-anchor='middle' font-size='9.5' fill='#334155'>• Lateral: ompliment equilibrat</text>
  <text x='650' y='385' text-anchor='middle' font-size='9.5' fill='#334155'>• Per sota (sifó): menys turbulència</text>
</svg>`,
      keyPoints: [
        "La contracció té 3 fases: (1) contracció del líquid, (2) contracció per solidificació (canvi d'estat) i (3) contracció tèrmica del sòlid, que dona lloc al xuclet si no hi ha aportació de metall líquid.",
        "Les deformacions i vinclaments provenen de tensions internes generades per diferències de gruix (velocitats de refredament desiguals); es mitiguen dissenyant gruixos uniformes i arrodonint arestes.",
        "La colada per sota (o en sifó) minimitza les turbulències i l'arrossegament de sorra del motlle en comparació amb la colada directa per sobre."
      ],
      examTraps: [
        "Confondre el temps de solidificació local (només el tram isotèrmic de canvi d'estat líquid→sòlid) amb el temps de solidificació total (des de la colada fins a la solidificació completa).",
        "Pensar que la contracció del líquid es compensa sobredimensionant el model: les contraccions (1) i (2) es compensen amb massalotes, mentre que el sobredimensionat del model compensa la contracció tèrmica del sòlid (3).",
        "Dissenyar peces foses per treballar principalment a tracció o flexió: les foses (especialment fosa grisa) funcionen molt millor a compressió i convé evitar concentracions de tensions."
      ]
    },
    {
      id: "m4_d3",
      title: "Matriu comparativa dels processos de fosa",
      subtitle: "Sorra vs. Microfusió (cera perduda) vs. Coquilla gravetat vs. Injecció (cambra calenta/freda) vs. Centrifugat",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='15.5' font-weight='700' fill='#0f172a'>COMPARATIVA DE PROCESSOS DE FOSA (T4)</text>

  <!-- Capçalera taula -->
  <rect x='16' y='40' width='768' height='30' rx='5' fill='#1e293b'/>
  <text x='80' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Procés</text>
  <text x='200' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Motlle i Model</text>
  <text x='338' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Ompliment / Pressió</text>
  <text x='492' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Materials (Tf)</text>
  <text x='676' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Precisió, Sèrie i Clau d'examen</text>

  <!-- Fila 1: Sorra -->
  <rect x='16' y='74' width='768' height='54' rx='4' fill='#ffffff' stroke='#cbd5e1'/>
  <rect x='16' y='74' width='126' height='54' rx='4' fill='#fef3c7' stroke='#cbd5e1'/>
  <text x='79' y='98' text-anchor='middle' font-size='11.5' font-weight='700' fill='#92400e'>Motlle de sorra</text>
  <text x='79' y='113' text-anchor='middle' font-size='9.5' fill='#b45309'>(Més versàtil)</text>
  <text x='200' y='96' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Motlle PERDUT</text>
  <text x='200' y='111' text-anchor='middle' font-size='9.5' fill='#475569'>Model permanent</text>
  <text x='338' y='103' text-anchor='middle' font-size='10' fill='#1e293b'>Gravetat</text>
  <text x='492' y='96' text-anchor='middle' font-size='10' font-weight='700' fill='#166534' class='occlude-label'>Quasi TOTS (alta i baixa Tf)</text>
  <text x='492' y='111' text-anchor='middle' font-size='9.5' fill='#475569'>Acers, foses, Al, Cu...</text>
  <text x='676' y='96' text-anchor='middle' font-size='10' fill='#1e293b'>Baixa precisió; requereix mecanitzat.</text>
  <text x='676' y='111' text-anchor='middle' font-size='9.5' fill='#475569'>Sèries curtes/unitàries; peces grans.</text>

  <!-- Fila 2: Microfusió -->
  <rect x='16' y='132' width='768' height='54' rx='4' fill='#ffffff' stroke='#cbd5e1'/>
  <rect x='16' y='132' width='126' height='54' rx='4' fill='#ede9fe' stroke='#cbd5e1'/>
  <text x='79' y='156' text-anchor='middle' font-size='11.5' font-weight='700' fill='#5b21b6'>Microfusió</text>
  <text x='79' y='171' text-anchor='middle' font-size='9.5' fill='#6d28d9'>(Cera perduda)</text>
  <text x='200' y='154' text-anchor='middle' font-size='10' font-weight='700' fill='#5b21b6' class='occlude-label'>Motlle i model PERDUTS</text>
  <text x='200' y='169' text-anchor='middle' font-size='9.5' fill='#475569'>Closca ceràmica + cera</text>
  <text x='338' y='161' text-anchor='middle' font-size='10' fill='#1e293b'>Gravetat (o buit/centr.)</text>
  <text x='492' y='154' text-anchor='middle' font-size='10' font-weight='700' fill='#166534'>Alta i baixa Tf</text>
  <text x='492' y='169' text-anchor='middle' font-size='9.5' fill='#475569'>Superaliatges, acers, Ti</text>
  <text x='676' y='154' text-anchor='middle' font-size='10' font-weight='700' fill='#5b21b6' class='occlude-label'>Màxima complexitat i gran precisió</text>
  <text x='676' y='169' text-anchor='middle' font-size='9.5' fill='#475569'>Cicle llarg; quasi sense mecanitzat.</text>

  <!-- Fila 3: Coquilla gravetat -->
  <rect x='16' y='190' width='768' height='54' rx='4' fill='#ffffff' stroke='#cbd5e1'/>
  <rect x='16' y='190' width='126' height='54' rx='4' fill='#dbeafe' stroke='#cbd5e1'/>
  <text x='79' y='214' text-anchor='middle' font-size='11.5' font-weight='700' fill='#1e40af'>Coquilla</text>
  <text x='79' y='229' text-anchor='middle' font-size='9.5' fill='#1d4ed8'>(Motlle metàl·lic)</text>
  <text x='200' y='212' text-anchor='middle' font-size='10' font-weight='700' fill='#1e40af' class='occlude-label'>Motlle PERMANENT</text>
  <text x='200' y='227' text-anchor='middle' font-size='9.5' fill='#475569'>Sense model (mec. motlle)</text>
  <text x='338' y='219' text-anchor='middle' font-size='10' fill='#1e293b'>Gravetat</text>
  <text x='492' y='212' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>Tf &lt; Tf del motlle</text>
  <text x='492' y='227' text-anchor='middle' font-size='9.5' fill='#475569'>Al, Mg, Cu, Zn (no acers)</text>
  <text x='676' y='212' text-anchor='middle' font-size='10' fill='#1e293b'>Bona precisió i gra més fi (refred. ràpid).</text>
  <text x='676' y='227' text-anchor='middle' font-size='9.5' fill='#475569'>Sèries mitjanes/llargues; cost motlle alt.</text>

  <!-- Fila 4: Injecció a pressió -->
  <rect x='16' y='248' width='768' height='98' rx='4' fill='#ffffff' stroke='#cbd5e1'/>
  <rect x='16' y='248' width='126' height='98' rx='4' fill='#fee2e2' stroke='#cbd5e1'/>
  <text x='79' y='286' text-anchor='middle' font-size='11.5' font-weight='700' fill='#991b1b'>Fosa injectada</text>
  <text x='79' y='301' text-anchor='middle' font-size='9.5' fill='#b91c1c'>(A pressió)</text>
  <text x='79' y='316' text-anchor='middle' font-size='9' fill='#7f1d1d'>Alta automatització</text>

  <text x='200' y='290' text-anchor='middle' font-size='10' font-weight='700' fill='#991b1b'>Motlle PERMANENT</text>
  <text x='200' y='305' text-anchor='middle' font-size='9.5' fill='#475569'>Matriu fixa + mòbil,</text>
  <text x='200' y='318' text-anchor='middle' font-size='9.5' fill='#475569'>placa i pins ejectors</text>

  <!-- Sub-caixes Cambra Calenta vs Freda -->
  <rect x='272' y='254' width='296' height='40' rx='5' fill='#fff7ed' stroke='#fb923c'/>
  <text x='420' y='270' text-anchor='middle' font-size='10' font-weight='700' fill='#9a3412' class='occlude-label'>Cambra CALENTA: pistó submergit al gresol</text>
  <text x='420' y='285' text-anchor='middle' font-size='9.2' fill='#7c2d12'>Baixa Tf (Zn, Sn, Pb, Mg); pressió moderada; cicle molt ràpid</text>

  <rect x='272' y='300' width='296' height='40' rx='5' fill='#eff6ff' stroke='#60a5fa'/>
  <text x='420' y='316' text-anchor='middle' font-size='10' font-weight='700' fill='#1e40af' class='occlude-label'>Cambra FREDA: dosificació per cada cop</text>
  <text x='420' y='331' text-anchor='middle' font-size='9.2' fill='#1e3a8a'>Alumini (evita corrosió/afinitat amb acer) i Cu; pressió MOLT alta</text>

  <text x='676' y='282' text-anchor='middle' font-size='10' font-weight='700' fill='#991b1b'>Sèries MOLT llargues</text>
  <text x='676' y='298' text-anchor='middle' font-size='9.5' fill='#1e293b'>Parets primes, excel·lent acabat.</text>
  <text x='676' y='313' text-anchor='middle' font-size='9.5' fill='#475569'>Peces petites/mitjanes (NO grans).</text>

  <!-- Fila 5: Centrifugat -->
  <rect x='16' y='350' width='768' height='56' rx='4' fill='#ffffff' stroke='#cbd5e1'/>
  <rect x='16' y='350' width='126' height='56' rx='4' fill='#dcfce7' stroke='#cbd5e1'/>
  <text x='79' y='374' text-anchor='middle' font-size='11.5' font-weight='700' fill='#166534'>Centrifugat</text>
  <text x='79' y='389' text-anchor='middle' font-size='9.5' fill='#15803d'>(Eix horitz./vert.)</text>
  <text x='200' y='374' text-anchor='middle' font-size='10' fill='#1e293b'>Motlle rotatiu</text>
  <text x='200' y='389' text-anchor='middle' font-size='9.5' fill='#475569'>(metàl·lic o revestit)</text>
  <text x='338' y='374' text-anchor='middle' font-size='10' font-weight='700' fill='#166534' class='occlude-label'>Força centrífuga</text>
  <text x='338' y='389' text-anchor='middle' font-size='9.5' fill='#475569'>Tubs, camises, anells</text>
  <text x='492' y='381' text-anchor='middle' font-size='10' fill='#1e293b'>Foses, acers, bronzes, Al</text>
  <text x='676' y='374' text-anchor='middle' font-size='10' font-weight='700' fill='#166534' class='occlude-label'>Impureses cap a l'interior</text>
  <text x='676' y='389' text-anchor='middle' font-size='9.5' fill='#475569'>Poca precisió int.; sobregruix per mecanitzar.</text>
</svg>`,
      keyPoints: [
        "En fosa injectada, l'alumini es treballa en cambra freda (no calenta) perquè té afinitat química amb l'acer del pistó i cal minimitzar el temps de contacte per evitar corrosió.",
        "La microfusió (cera perduda) utilitza model perdut i motlle perdut: ofereix la màxima llibertat geomètrica i molt bona qualitat dimensional (millor que coquilla per gravetat), però té un temps de cicle més llarg.",
        "En fosa per centrifugat, la força centrífuga compacta el metall dens cap a l'exterior i concentra les impureses menys denses a la paret interior, que cal deixar amb sobregruix per eliminar-les per mecanització."
      ],
      examTraps: [
        "Trampa clàssica d'examen: afirmar que «en fosa per gravetat només es fan servir motlles de sorra» — FALS! La coquilla per gravetat i la microfusió també funcionen per gravetat.",
        "Trampa clàssica: dir que la fosa injectada a pressió és ideal per a peces de mida gran o que la fosa en sorra només serveix per a materials de baixa temperatura de fusió — totes dues són FALSES.",
        "Trampa en microfusió: dir que proporciona pitjor qualitat dimensional que la fosa en coquilla per gravetat — FALS! La microfusió aconsegueix millor precisió i normalment evita mecanitzats posteriors."
      ]
    },
    {
      id: "m4_d4",
      title: "Flux seqüencial de la sinterització (pulvimetal·lúrgia)",
      subtitle: "Obtenció de pols, mescla amb additius, compactació, sinteritzat en forn i operacions complementàries",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='aBlue' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
      <path d='M0,1 L10,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
  </defs>

  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='15.5' font-weight='700' fill='#0f172a'>PROCÉS SEQÜENCIAL DE SINTERITZACIÓ (T5)</text>

  <!-- FLUX PRINCIPAL (5 BLOCS) -->
  <!-- 1. Obtenció pols -->
  <rect x='20' y='52' width='134' height='118' rx='8' fill='#eff6ff' stroke='#2563eb' stroke-width='2'/>
  <rect x='20' y='52' width='134' height='26' rx='6' fill='#2563eb'/>
  <text x='87' y='69' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>1. Pols metàl·lica</text>
  <text x='87' y='94' text-anchor='middle' font-size='10' font-weight='700' fill='#1e3a8a' class='occlude-label'>Mida: 10 – 400 µm</text>
  <text x='87' y='112' text-anchor='middle' font-size='9.5' fill='#334155'>• Atomització (esfèrica)</text>
  <text x='87' y='127' text-anchor='middle' font-size='9.5' fill='#334155'>• Reducció d'òxids</text>
  <text x='87' y='142' text-anchor='middle' font-size='9.5' fill='#334155'>• Electròlisi</text>
  <text x='87' y='160' text-anchor='middle' font-size='9' font-weight='700' fill='#1d4ed8'>Dens. aparent i fluència</text>

  <line x1='154' y1='111' x2='174' y2='111' stroke='#1d4ed8' stroke-width='2.5' marker-end='url(#aBlue)'/>

  <!-- 2. Mescla -->
  <rect x='176' y='52' width='134' height='118' rx='8' fill='#f0fdf4' stroke='#16a34a' stroke-width='2'/>
  <rect x='176' y='52' width='134' height='26' rx='6' fill='#16a34a'/>
  <text x='243' y='69' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>2. Mescla / Homog.</text>
  <text x='243' y='94' text-anchor='middle' font-size='10' font-weight='700' fill='#166534'>Pols base (Fe+C, Cu...)</text>
  <text x='243' y='114' text-anchor='middle' font-size='9.5' font-weight='700' fill='#15803d' class='occlude-label'>+ Lubricants</text>
  <text x='243' y='127' text-anchor='middle' font-size='8.8' fill='#475569'>(millora compactació)</text>
  <text x='243' y='145' text-anchor='middle' font-size='9.5' font-weight='700' fill='#15803d' class='occlude-label'>+ Aglutinants</text>
  <text x='243' y='158' text-anchor='middle' font-size='8.8' fill='#475569'>(integritat peça en verd)</text>

  <line x1='310' y1='111' x2='330' y2='111' stroke='#1d4ed8' stroke-width='2.5' marker-end='url(#aBlue)'/>

  <!-- 3. Compactació -->
  <rect x='332' y='52' width='134' height='118' rx='8' fill='#fefce8' stroke='#ca8a04' stroke-width='2'/>
  <rect x='332' y='52' width='134' height='26' rx='6' fill='#ca8a04'/>
  <text x='399' y='69' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>3. Compactació</text>
  <text x='399' y='94' text-anchor='middle' font-size='10' font-weight='700' fill='#854d0e'>Premsat en matriu</text>
  <text x='399' y='112' text-anchor='middle' font-size='9.5' fill='#334155'>Punxó sup. + inf.</text>
  <text x='399' y='128' text-anchor='middle' font-size='9.5' fill='#334155'>Alta pressió en fred</text>
  <rect x='345' y='138' width='108' height='24' rx='4' fill='#fef08a' stroke='#a16207'/>
  <text x='399' y='154' text-anchor='middle' font-size='10' font-weight='700' fill='#713f12' class='occlude-label'>→ Peça EN VERD</text>

  <line x1='466' y1='111' x2='486' y2='111' stroke='#1d4ed8' stroke-width='2.5' marker-end='url(#aBlue)'/>

  <!-- 4. Sinteritzat -->
  <rect x='488' y='52' width='142' height='118' rx='8' fill='#fff7ed' stroke='#ea580c' stroke-width='2'/>
  <rect x='488' y='52' width='142' height='26' rx='6' fill='#ea580c'/>
  <text x='559' y='69' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>4. Sinteritzat (Forn)</text>
  <text x='559' y='94' text-anchor='middle' font-size='10' font-weight='700' fill='#9a3412' class='occlude-label'>T &lt; Tf (sense fondre!)</text>
  <text x='559' y='112' text-anchor='middle' font-size='9.5' fill='#334155'>Difusió atòmica entre</text>
  <text x='559' y='125' text-anchor='middle' font-size='9.5' fill='#334155'>partícules (colls d'unió)</text>
  <text x='559' y='143' text-anchor='middle' font-size='9.5' font-weight='700' fill='#c2410c'>Atmosfera controlada</text>
  <text x='559' y='157' text-anchor='middle' font-size='8.8' fill='#475569'>(evita oxidació)</text>

  <line x1='630' y1='111' x2='650' y2='111' stroke='#1d4ed8' stroke-width='2.5' marker-end='url(#aBlue)'/>

  <!-- 5. Operacions complementàries -->
  <rect x='652' y='52' width='128' height='118' rx='8' fill='#f5f3ff' stroke='#7c3aed' stroke-width='2'/>
  <rect x='652' y='52' width='128' height='26' rx='6' fill='#7c3aed'/>
  <text x='716' y='69' text-anchor='middle' font-size='10.5' font-weight='700' fill='#ffffff'>5. Op. Complem.</text>
  <text x='716' y='94' text-anchor='middle' font-size='9.5' fill='#4c1d95'>• Calibrat / encunyat</text>
  <text x='716' y='111' text-anchor='middle' font-size='9.5' fill='#4c1d95'>• Impregnació (oli)</text>
  <text x='716' y='128' text-anchor='middle' font-size='9.5' fill='#4c1d95'>• Infiltració metall</text>
  <text x='716' y='145' text-anchor='middle' font-size='9.5' fill='#4c1d95'>• Mecanització</text>
  <text x='716' y='161' text-anchor='middle' font-size='9.5' fill='#4c1d95'>• Tract. tèrmics</text>

  <!-- SECCIÓ INFERIOR: DETALL OPERACIONS COMPLEMENTÀRIES I BALANÇ -->
  <rect x='20' y='190' width='455' height='214' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='247' y='211' text-anchor='middle' font-size='12' font-weight='700' fill='#4c1d95'>OPERACIONS COMPLEMENTÀRIES CLAU</text>

  <rect x='34' y='224' width='205' height='78' rx='6' fill='#f5f3ff' stroke='#ddd6fe'/>
  <text x='136' y='241' text-anchor='middle' font-size='10.5' font-weight='700' fill='#5b21b6' class='occlude-label'>Calibrat (Repremsat)</text>
  <text x='136' y='258' text-anchor='middle' font-size='9.3' fill='#334155'>Compactació final en fred per</text>
  <text x='136' y='272' text-anchor='middle' font-size='9.3' fill='#334155'>millorar toleràncies (IT6–IT7),</text>
  <text x='136' y='286' text-anchor='middle' font-size='9.3' fill='#334155'>acabat superficial i densitat.</text>

  <rect x='253' y='224' width='208' height='78' rx='6' fill='#eff6ff' stroke='#bfdbfe'/>
  <text x='357' y='241' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e40af' class='occlude-label'>Impregnació i Infiltració</text>
  <text x='357' y='258' text-anchor='middle' font-size='9.3' fill='#334155'>• Oli en porus → coixinets</text>
  <text x='357' y='272' text-anchor='middle' font-size='9.3' fill='#334155'>  autolubricats (bronze porós).</text>
  <text x='357' y='286' text-anchor='middle' font-size='9.3' fill='#334155'>• Metall de menor Tf → segella porus.</text>

  <rect x='34' y='312' width='205' height='78' rx='6' fill='#fefce8' stroke='#fde047'/>
  <text x='136' y='329' text-anchor='middle' font-size='10.5' font-weight='700' fill='#854d0e' class='occlude-label'>Mecanització posterior</text>
  <text x='136' y='346' text-anchor='middle' font-size='9.3' fill='#334155'>Necessària per obtenir elements</text>
  <text x='136' y='360' text-anchor='middle' font-size='9.3' fill='#334155'>impossibles en matriu: forats</text>
  <text x='136' y='374' text-anchor='middle' font-size='9.3' fill='#334155'>transversals, rosques i ranures lat.</text>

  <rect x='253' y='312' width='208' height='78' rx='6' fill='#fff7ed' stroke='#fed7aa'/>
  <text x='357' y='329' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Tractaments tèrmics</text>
  <text x='357' y='346' text-anchor='middle' font-size='9.3' fill='#334155'>Cementació, carbonitruració, tremp.</text>
  <text x='357' y='360' text-anchor='middle' font-size='9.3' fill='#334155'>Gràcies a la POROSITAT, el C i el N</text>
  <text x='357' y='374' text-anchor='middle' font-size='9.3' fill='#334155'>es difonen més ràpidament!</text>

  <!-- BALANÇ AVANTATGES / INCONVENIENTS -->
  <rect x='490' y='190' width='290' height='214' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='635' y='211' text-anchor='middle' font-size='12' font-weight='700' fill='#0f172a'>AVANTATGES vs. INCONVENIENTS</text>

  <rect x='504' y='222' width='262' height='80' rx='6' fill='#f0fdf4' stroke='#86efac'/>
  <text x='514' y='238' font-size='10' font-weight='700' fill='#166534'>✓ AVANTATGES</text>
  <text x='514' y='254' font-size='9.3' fill='#14532d'>• Aprofitament material (~97%), quasi zero ferritja</text>
  <text x='514' y='268' font-size='9.3' fill='#14532d'>• Porositat controlada (filtres, autolubricats)</text>
  <text x='514' y='282' font-size='9.3' fill='#14532d'>• Combinació de materials impossibles per fosa</text>
  <text x='514' y='296' font-size='9.3' fill='#14532d'>• Alta repetibilitat i automatització en sèries grans</text>

  <rect x='504' y='310' width='262' height='82' rx='6' fill='#fef2f2' stroke='#fca5a5'/>
  <text x='514' y='326' font-size='10' font-weight='700' fill='#991b1b'>✗ INCONVENIENTS</text>
  <text x='514' y='342' font-size='9.3' fill='#7f1d1d'>• Elevat cost d'utillatges (matrius) i de la pols</text>
  <text x='514' y='356' font-size='9.3' fill='#7f1d1d'>• Emmagatzematge/manipulació delicada de pols</text>
  <text x='514' y='370' font-size='9.3' fill='#7f1d1d'>• Limitacions geomètriques (extracció vertical)</text>
  <text x='514' y='384' font-size='9.3' fill='#7f1d1d'>• Variacions de densitat en la peça compactada</text>
</svg>`,
      keyPoints: [
        "A la mescla prèvia a la compactació s'afegeixen lubricants (per facilitar la compactació i reduir fricció amb la matriu) i aglutinants (per donar integritat mecànica mínima a la peça en verd).",
        "El sinteritzat uneix les partícules per difusió en estat sòlid a una temperatura inferior a la de fusió del component principal i en atmosfera controlada per evitar oxidació.",
        "La porositat residual no sempre és un defecte: permet fabricar coixinets autolubricats (impregnats d'oli) i accelera la difusió de C i N en tractaments termoquímics (cementació, carbonitruració)."
      ],
      examTraps: [
        "Pensar que la peça es fon completament dins el forn de sinterització: FALS! La temperatura de sinterització es manté per sota del punt de fusió del metall principal (típicament 70–90% de Tf).",
        "Confondre el paper dels lubricants (milloren el premsat/compactació) amb el dels aglutinants (mantenen cohesionada la peça en verd abans d'entrar al forn).",
        "Creure que la sinterització no permet tractaments tèrmics convencionals: sí que els admet (tremp, cementació, carbonitruració) i de fet el C i N difonen més ràpid gràcies als porus."
      ]
    },
    {
      id: "m4_d5",
      title: "Regles de disseny, gruix mínim i precisions ISO en sinterització",
      subtitle: "Direcció de compactació, formes permeses vs. no permeses, gruixos crítics i qualitats IT",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='aRed' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
      <path d='M0,1 L10,5 L0,9 z' fill='#dc2626'/>
    </marker>
  </defs>

  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='15.5' font-weight='700' fill='#0f172a'>DISSENY DE PECES SINTERITZADES I QUALITATS ISO (T5.3)</text>

  <!-- BLOC 1: FORMES PERMESES -->
  <rect x='18' y='42' width='485' height='185' rx='8' fill='#ffffff' stroke='#16a34a' stroke-width='2'/>
  <rect x='18' y='42' width='485' height='26' rx='6' fill='#16a34a'/>
  <text x='260' y='59' text-anchor='middle' font-size='11.5' font-weight='700' fill='#ffffff'>✓ FORMES PERMESES (Extracció vertical en direcció de la força F)</text>

  <!-- Peça 1: Esglaonament -->
  <line x1='80' y1='76' x2='80' y2='98' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <text x='91' y='90' font-size='11' font-weight='700' fill='#dc2626'>F</text>
  <path d='M42,106 H118 V126 H100 V168 H60 V126 H42 Z' fill='#60a5fa' stroke='#1e3a8a' stroke-width='1.8'/>
  <rect x='74' y='106' width='12' height='62' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <line x1='80' y1='100' x2='80' y2='174' stroke='#0f172a' stroke-width='1' stroke-dasharray='5,3'/>
  <text x='80' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Esglaonaments</text>
  <text x='80' y='203' text-anchor='middle' font-size='9' fill='#475569'>(cares verticals)</text>

  <!-- Peça 2: Forat cec i passant -->
  <line x1='200' y1='76' x2='200' y2='98' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <text x='211' y='90' font-size='11' font-weight='700' fill='#dc2626'>F</text>
  <rect x='156' y='106' width='88' height='62' fill='#60a5fa' stroke='#1e3a8a' stroke-width='1.8'/>
  <!-- forat cec esquerra -->
  <rect x='170' y='106' width='14' height='36' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <!-- forat passant dreta -->
  <rect x='216' y='106' width='14' height='62' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <line x1='200' y1='100' x2='200' y2='174' stroke='#0f172a' stroke-width='1' stroke-dasharray='5,3'/>
  <text x='200' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Forat cec i passant</text>
  <text x='200' y='203' text-anchor='middle' font-size='9' fill='#475569'>(eix paral·lel a F)</text>

  <!-- Peça 3: Forat aixamfranat cilíndric -->
  <line x1='322' y1='76' x2='322' y2='98' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <text x='333' y='90' font-size='11' font-weight='700' fill='#dc2626'>F</text>
  <rect x='278' y='106' width='88' height='62' fill='#60a5fa' stroke='#1e3a8a' stroke-width='1.8'/>
  <rect x='304' y='106' width='36' height='24' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <rect x='314' y='130' width='16' height='38' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <line x1='322' y1='100' x2='322' y2='174' stroke='#0f172a' stroke-width='1' stroke-dasharray='5,3'/>
  <text x='322' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Forat aixamfranat</text>
  <text x='322' y='203' text-anchor='middle' font-size='9' fill='#475569'>cilíndric vertical</text>

  <!-- Peça 4: Ranura vertical -->
  <line x1='440' y1='76' x2='440' y2='98' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <text x='451' y='90' font-size='11' font-weight='700' fill='#dc2626'>F</text>
  <path d='M398,106 H482 V124 H466 V168 H414 V124 H398 Z' fill='#60a5fa' stroke='#1e3a8a' stroke-width='1.8'/>
  <rect x='433' y='106' width='14' height='62' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.5'/>
  <rect x='420' y='106' width='6' height='18' fill='#ffffff' stroke='#1e3a8a' stroke-width='1.2'/>
  <text x='440' y='190' text-anchor='middle' font-size='10' font-weight='700' fill='#1e293b' class='occlude-label'>Ranures verticals</text>
  <text x='440' y='203' text-anchor='middle' font-size='9' fill='#475569'>i dents d'engranatge</text>

  <!-- BLOC 2: FORMES NO PERMESES -->
  <rect x='518' y='42' width='264' height='185' rx='8' fill='#ffffff' stroke='#dc2626' stroke-width='2'/>
  <rect x='518' y='42' width='264' height='26' rx='6' fill='#dc2626'/>
  <text x='650' y='59' text-anchor='middle' font-size='11.5' font-weight='700' fill='#ffffff'>✗ NO PERMESES EN MATRIU</text>

  <!-- Peça prohibida 1: Forat transversal -->
  <line x1='582' y1='76' x2='582' y2='96' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <rect x='546' y='104' width='72' height='60' fill='#fca5a5' stroke='#991b1b' stroke-width='1.8'/>
  <rect x='546' y='127' width='72' height='14' fill='#ffffff' stroke='#991b1b' stroke-width='1.5'/>
  <text x='582' y='182' text-anchor='middle' font-size='9.8' font-weight='700' fill='#991b1b' class='occlude-label'>Forats transversals</text>

  <!-- Peça prohibida 2: Ranura lateral / Rosca -->
  <line x1='716' y1='76' x2='716' y2='96' stroke='#dc2626' stroke-width='2.5' marker-end='url(#aRed)'/>
  <path d='M684,104 H748 V124 H732 V142 H748 V164 H684 V142 H700 V124 H684 Z' fill='#fca5a5' stroke='#991b1b' stroke-width='1.8'/>
  <text x='716' y='182' text-anchor='middle' font-size='9.8' font-weight='700' fill='#991b1b' class='occlude-label'>Ranures laterals i rosques</text>

  <rect x='532' y='194' width='236' height='24' rx='4' fill='#fef2f2' stroke='#fca5a5'/>
  <text x='650' y='210' text-anchor='middle' font-size='9.3' font-weight='700' fill='#7f1d1d'>Requereixen mecanització posterior!</text>

  <!-- BLOC 3 INFERIOR: GRUIXOS MÍNIMS, REGLES I PRECISIONS ISO -->
  <rect x='18' y='242' width='380' height='162' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='208' y='263' text-anchor='middle' font-size='12' font-weight='700' fill='#0f172a'>CRITERIS GEOMÈTRICS I GRUIX MÍNIM</text>

  <rect x='32' y='274' width='352' height='36' rx='5' fill='#fff7ed' stroke='#fdba74'/>
  <text x='208' y='290' text-anchor='middle' font-size='10.5' font-weight='700' fill='#9a3412' class='occlude-label'>Gruix mínim de paret: ≥ 1,5 – 2 mm</text>
  <text x='208' y='303' text-anchor='middle' font-size='9' fill='#7c2d12'>(Evita punxons massa esvelts que es trenquen i mal ompliment de pols)</text>

  <text x='36' y='329' font-size='9.8' fill='#1e293b'>• <tspan font-weight='700'>Relació esveltesa (L/e):</tspan> limitar altura respecte gruix per</text>
  <text x='46' y='342' font-size='9.5' fill='#475569'>evitar grans variacions de densitat per fricció amb parets.</text>
  <text x='36' y='361' font-size='9.8' fill='#1e293b'>• <tspan font-weight='700'>Evitar cantonades vives i xamfrans aguts:</tspan> desgasten i</text>
  <text x='46' y='374' font-size='9.5' fill='#475569'>trenquen els punxons; usar radis d'acord i xamfrans ≥ 30°–45°.</text>
  <text x='36' y='393' font-size='9.8' fill='#1e293b'>• <tspan font-weight='700'>Canvis de secció suaus:</tspan> minimitzen esquerdes en verd.</text>

  <!-- BLOC 4: PRECISIONS ISO -->
  <rect x='412' y='242' width='370' height='162' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='597' y='263' text-anchor='middle' font-size='12' font-weight='700' fill='#1e40af'>PRECISIONS DIMENSIONALS ISO (QUALITATS IT)</text>

  <!-- Barra comparativa IT -->
  <rect x='432' y='278' width='330' height='36' rx='6' fill='#eff6ff' stroke='#3b82f6'/>
  <text x='446' y='294' font-size='10.5' font-weight='700' fill='#1e3a8a'>Sinteritzat estàndard (directe):</text>
  <text x='748' y='296' text-anchor='end' font-size='12' font-weight='700' fill='#1d4ed8' class='occlude-label'>IT8 – IT9</text>
  <text x='446' y='308' font-size='9' fill='#334155'>(més precís perpendicular a F que en la direcció de premsat)</text>

  <rect x='432' y='322' width='330' height='36' rx='6' fill='#f0fdf4' stroke='#16a34a'/>
  <text x='446' y='338' font-size='10.5' font-weight='700' fill='#166534'>Amb calibrat posterior (encunyat):</text>
  <text x='748' y='340' text-anchor='end' font-size='12' font-weight='700' fill='#15803d' class='occlude-label'>IT6 – IT7</text>
  <text x='446' y='352' font-size='9' fill='#334155'>(comparable a un rectificat o mecanitzat d'alta precisió)</text>

  <rect x='432' y='366' width='330' height='28' rx='5' fill='#f8fafc' stroke='#cbd5e1'/>
  <text x='597' y='384' text-anchor='middle' font-size='9.5' font-weight='700' fill='#334155'>Nota: Major precisió radial (matriu) que axial (recorregut punxó)</text>
</svg>`,
      keyPoints: [
        "La geometria de la peça ha de permetre l'extracció axial de la matriu (cares verticals paral·leles a la direcció de compactació F): s'admeten forats passants, cecs, aixamfranats verticals, ranures verticals i esglaonaments.",
        "Les perforacions transversals, les ranures laterals i les rosques NO es poden obtenir directament en la compactació; s'han de mecanitzar després del sinteritzat.",
        "La qualitat dimensional típica és IT8–IT9 directament de sinterització (més precisa en direcció perpendicular a la força de premsat) i millora fins a IT6–IT7 amb calibrat posterior."
      ],
      examTraps: [
        "Pensar que la sinterització necessita angles de sortida elevats com la fosa en sorra: al contrari, les parets exteriors solen ser verticals (paral·leles a l'eix de premsat) perquè el punxó inferior expulsa la peça axialment.",
        "Afirmar que la precisió és idèntica en totes les direccions: en direcció axial (paral·lela a la força de compactació) les toleràncies són més àmplies que en direcció radial (definida per la matriu rígida).",
        "Oblidar que gruixos de paret massa fins (< 1,5–2 mm) dificulten l'ompliment uniforme de la pols a la matriu i fan els punxons massa fràgils."
      ]
    }
  ],
  questions: []
});
