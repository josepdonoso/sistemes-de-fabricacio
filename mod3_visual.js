window.SF_MODULES = window.SF_MODULES || [];
window.SF_MODULES.push({
  id: "mod3",
  title: "T3B: Fresatge, Foradament, Rectificat i No Convencionals",
  topics: "T3.4–T3.6, P3",
  diagrams: [
    {
      id: "m3_d1",
      title: "Fresatge en oposició vs. en concordança",
      subtitle: "Gruix de ferritja, direcció de forces i joc cargol-femella",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='arr-red-1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/>
    </marker>
    <marker id='arr-blue-1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#1d4ed8'/>
    </marker>
    <marker id='arr-green-1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
      <path d='M 0 1 L 10 5 L 0 9 z' fill='#059669'/>
    </marker>
  </defs>

  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='28' text-anchor='middle' font-size='17' font-weight='700' fill='#0f172a'>FRESATGE PERIFÈRIC: OPOSICIÓ vs. CONCORDANÇA</text>

  <!-- Panell Esquerre: Oposició -->
  <rect x='18' y='44' width='374' height='360' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='18' y='44' width='374' height='34' rx='10' fill='#eff6ff'/>
  <text x='205' y='66' text-anchor='middle' font-size='14' font-weight='700' fill='#1e3a8a'>EN OPOSICIÓ (Up Milling / Contrari)</text>

  <!-- Peça esquerra -->
  <path d='M 45 205 L 155 205 Q 195 235 235 235 L 365 235 L 365 275 L 45 275 Z' fill='#e2e8f0' stroke='#475569' stroke-width='2'/>
  <!-- Coma de ferritja (fina a baix, gruixuda a dalt) -->
  <path d='M 218 235 Q 180 232 155 205 L 166 205 Q 190 226 222 235 Z' fill='#f59e0b' opacity='0.85' stroke='#b45309' stroke-width='1'/>

  <!-- Fresa esquerra -->
  <circle cx='215' cy='165' r='68' fill='#94a3b8' stroke='#334155' stroke-width='2'/>
  <circle cx='215' cy='165' r='16' fill='#ffffff' stroke='#334155' stroke-width='2'/>
  <!-- Dents -->
  <g fill='#475569'>
    <polygon points='215,92 224,100 206,100'/>
    <polygon points='266,114 268,125 256,118'/>
    <polygon points='288,165 280,174 280,156'/>
    <polygon points='266,216 256,212 268,205'/>
    <polygon points='215,238 206,230 224,230'/>
    <polygon points='164,216 162,205 174,212'/>
    <polygon points='142,165 150,156 150,174'/>
    <polygon points='164,114 174,118 162,125'/>
  </g>
  <!-- Gir horari -->
  <path d='M 255 128 A 54 54 0 0 1 268 182' fill='none' stroke='#1d4ed8' stroke-width='3' marker-end='url(#arr-blue-1)'/>
  <text x='278' y='158' font-size='13' font-weight='700' fill='#1d4ed8'>n (v_c)</text>

  <!-- Avanç peça cap a la dreta -->
  <line x1='55' y1='255' x2='135' y2='255' stroke='#059669' stroke-width='3.5' marker-end='url(#arr-green-1)'/>
  <text x='95' y='247' text-anchor='middle' font-size='12' font-weight='700' fill='#059669' class='occlude-label'>Avanç (a)</text>

  <!-- Força resultant cap amunt -->
  <line x1='165' y1='212' x2='90' y2='155' stroke='#dc2626' stroke-width='3' marker-end='url(#arr-red-1)'/>
  <text x='74' y='145' text-anchor='middle' font-size='12' font-weight='700' fill='#dc2626' class='occlude-label'>F (aixeca peça)</text>

  <!-- Etiquetes clau esquerra -->
  <rect x='30' y='290' width='350' height='102' rx='8' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='42' y='310' font-size='12' fill='#0f172a'>• Gruix ferritja: <tspan font-weight='700' fill='#b45309' class='occlude-label'>0 → màxim</tspan> (entrada suau, fregament)</text>
  <text x='42' y='330' font-size='12' fill='#0f172a'>• Força vertical: <tspan font-weight='700' fill='#dc2626' class='occlude-label'>Cap amunt</tspan> (evitar en xapes fines)</text>
  <text x='42' y='350' font-size='12' fill='#0f172a'>• Joc cargol-femella: <tspan font-weight='700' fill='#059669' class='occlude-label'>S'elimina</tspan> (ideal convencional)</text>
  <text x='42' y='370' font-size='12' fill='#0f172a'>• Acabat i desgast: <tspan font-weight='700' fill='#334155' class='occlude-label'>Pitjor Ra, desgast incidència</tspan></text>

  <!-- Panell Dret: Concordança -->
  <rect x='408' y='44' width='374' height='360' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='408' y='44' width='374' height='34' rx='10' fill='#ecfdf5'/>
  <text x='595' y='66' text-anchor='middle' font-size='14' font-weight='700' fill='#065f46'>EN CONCORDANÇA (Down Milling / A favor)</text>

  <!-- Peça dreta -->
  <path d='M 435 235 L 565 235 Q 605 235 645 205 L 755 205 L 755 275 L 435 275 Z' fill='#e2e8f0' stroke='#475569' stroke-width='2'/>
  <!-- Coma de ferritja (gruixuda a dalt, fina a baix) -->
  <path d='M 582 235 Q 618 232 645 205 L 634 205 Q 610 226 578 235 Z' fill='#f59e0b' opacity='0.85' stroke='#b45309' stroke-width='1'/>

  <!-- Fresa dreta -->
  <circle cx='585' cy='165' r='68' fill='#94a3b8' stroke='#334155' stroke-width='2'/>
  <circle cx='585' cy='165' r='16' fill='#ffffff' stroke='#334155' stroke-width='2'/>
  <g fill='#475569'>
    <polygon points='585,92 594,100 576,100'/>
    <polygon points='636,114 638,125 626,118'/>
    <polygon points='658,165 650,174 650,156'/>
    <polygon points='636,216 626,212 638,205'/>
    <polygon points='585,238 576,230 594,230'/>
    <polygon points='534,216 532,205 544,212'/>
    <polygon points='512,165 520,156 520,174'/>
    <polygon points='534,114 544,118 532,125'/>
  </g>
  <!-- Gir horari -->
  <path d='M 625 128 A 54 54 0 0 1 638 182' fill='none' stroke='#1d4ed8' stroke-width='3' marker-end='url(#arr-blue-1)'/>
  <text x='648' y='158' font-size='13' font-weight='700' fill='#1d4ed8'>n (v_c)</text>

  <!-- Avanç peça cap a l'esquerra -->
  <line x1='745' y1='255' x2='665' y2='255' stroke='#059669' stroke-width='3.5' marker-end='url(#arr-green-1)'/>
  <text x='705' y='247' text-anchor='middle' font-size='12' font-weight='700' fill='#059669' class='occlude-label'>Avanç (a)</text>

  <!-- Força resultant cap avall -->
  <line x1='635' y1='212' x2='610' y2='278' stroke='#dc2626' stroke-width='3' marker-end='url(#arr-red-1)'/>
  <text x='692' y='270' text-anchor='middle' font-size='12' font-weight='700' fill='#dc2626' class='occlude-label'>F (prem peça)</text>

  <!-- Etiquetes clau dreta -->
  <rect x='420' y='290' width='350' height='102' rx='8' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='432' y='310' font-size='12' fill='#0f172a'>• Gruix ferritja: <tspan font-weight='700' fill='#b45309' class='occlude-label'>màxim → 0</tspan> (impacte inicial fort)</text>
  <text x='432' y='330' font-size='12' fill='#0f172a'>• Força vertical: <tspan font-weight='700' fill='#059669' class='occlude-label'>Cap avall</tspan> (estabilitza xapes fines)</text>
  <text x='432' y='350' font-size='12' fill='#0f172a'>• Joc cargol-femella: <tspan font-weight='700' fill='#dc2626' class='occlude-label'>Vibracions</tspan> (només CNC / boles)</text>
  <text x='432' y='370' font-size='12' fill='#0f172a'>• Acabat i desgast: <tspan font-weight='700' fill='#059669' class='occlude-label'>Millor Ra, castiga punta en crosta</tspan></text>
</svg>`,
      keyPoints: [
        "En oposició (up milling), la velocitat d'avanç s'oposa a la de tall: la ferritja creix de 0 al màxim, la força tendeix a aixecar la peça i s'elimina el joc del cargol-femella (recomanat en fresadora convencional).",
        "En concordança (down milling), l'avanç va en el mateix sentit que el tall: la ferritja va del màxim a 0, la força prem la peça contra la taula (millor estabilitat i acabat) però exigeix absència de joc (CNC).",
        "En peces amb crosta dura (fosa o forja), la concordança castiga molt l'aresta perquè entra directament amb gruix màxim sobre la capa exterior dura."
      ],
      examTraps: [
        "Confondre quin mètode recomanar en fresadora convencional: sempre en OPOSICIÓ pel joc del cargol-femella, malgrat tenir pitjor acabat superficial.",
        "Pensar que en oposició no hi ha desgast: el lliscament inicial amb gruix gairebé nul provoca fregament intens i desgast de la cara d'incidència.",
        "Invertir el sentit de la força vertical: en xapes fines convé concordança (prem contra la taula), mai oposició (les aixecaria)."
      ]
    },
    {
      id: "m3_d2",
      title: "Planejat, plat divisor, portaeines i tipus de màquines",
      subtitle: "Planejat frontal vs. cilíndric, cons portaeines, fresadora CNC, centre de mecanitzat i multifuncional",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>FRESATGE: PLANEJAT, ACCESSORIS, PORTAEINES I MÀQUINES</text>

  <!-- Quadre 1: Planejat frontal vs cilíndric -->
  <rect x='16' y='40' width='378' height='175' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='205' y='60' text-anchor='middle' font-size='13' font-weight='700' fill='#1e3a8a'>1. PLANEJAT FRONTAL vs. CILÍNDRIC</text>

  <!-- Frontal -->
  <rect x='50' y='152' width='120' height='22' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <rect x='75' y='105' width='70' height='44' rx='3' fill='#64748b' stroke='#1e293b' stroke-width='1.5'/>
  <rect x='100' y='74' width='20' height='31' fill='#94a3b8' stroke='#1e293b' stroke-width='1.5'/>
  <rect x='75' y='140' width='12' height='11' fill='#f59e0b' stroke='#92400e'/>
  <rect x='133' y='140' width='12' height='11' fill='#f59e0b' stroke='#92400e'/>
  <line x1='110' y1='68' x2='110' y2='160' stroke='#1d4ed8' stroke-dasharray='4,3' stroke-width='1.5'/>
  <text x='110' y='191' text-anchor='middle' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>Frontal (eix ⊥ peça)</text>
  <text x='110' y='205' text-anchor='middle' font-size='10' fill='#475569'>Més rígid i productiu</text>

  <!-- Cilíndric -->
  <rect x='225' y='152' width='140' height='22' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <rect x='250' y='110' width='90' height='40' rx='6' fill='#64748b' stroke='#1e293b' stroke-width='1.5'/>
  <line x1='235' y1='130' x2='355' y2='130' stroke='#059669' stroke-dasharray='4,3' stroke-width='1.5'/>
  <line x1='265' y1='110' x2='285' y2='150' stroke='#e2e8f0' stroke-width='2'/>
  <line x1='290' y1='110' x2='310' y2='150' stroke='#e2e8f0' stroke-width='2'/>
  <line x1='315' y1='110' x2='335' y2='150' stroke='#e2e8f0' stroke-width='2'/>
  <text x='295' y='191' text-anchor='middle' font-size='11' font-weight='700' fill='#059669' class='occlude-label'>Cilíndric (eix ∥ peça)</text>
  <text x='295' y='205' text-anchor='middle' font-size='10' fill='#475569'>Fresa disc: sense voladiu</text>

  <!-- Quadre 2: Plat divisor i Cons portaeines -->
  <rect x='406' y='40' width='378' height='175' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='595' y='60' text-anchor='middle' font-size='13' font-weight='700' fill='#7c3aed'>2. PLAT DIVISOR I CONS PORTAEINES</text>

  <!-- Plat divisor esquemàtic -->
  <circle cx='475' cy='122' r='36' fill='#f3e8ff' stroke='#7c3aed' stroke-width='2'/>
  <circle cx='475' cy='122' r='24' fill='none' stroke='#7c3aed' stroke-dasharray='2,6' stroke-width='3'/>
  <circle cx='475' cy='122' r='8' fill='#7c3aed'/>
  <line x1='475' y1='122' x2='502' y2='106' stroke='#1e293b' stroke-width='2.5'/>
  <text x='475' y='175' text-anchor='middle' font-size='11' font-weight='700' fill='#6d28d9' class='occlude-label'>Plat divisor (P3)</text>
  <text x='475' y='190' text-anchor='middle' font-size='10' fill='#475569'>Indexat angular +</text>
  <text x='475' y='203' text-anchor='middle' font-size='10' fill='#475569'>ranures helicoïdals</text>

  <!-- Cons portaeines -->
  <polygon points='585,82 615,82 628,136 572,136' fill='#cbd5e1' stroke='#334155' stroke-width='1.8'/>
  <rect x='565' y='136' width='70' height='14' rx='2' fill='#475569'/>
  <rect x='588' y='150' width='24' height='18' fill='#94a3b8' stroke='#334155'/>
  <text x='600' y='114' text-anchor='middle' font-size='10' font-weight='700' fill='#0f172a' class='occlude-label'>7:24</text>
  <text x='700' y='92' font-size='11' font-weight='700' fill='#0f172a' class='occlude-label'>• ISO/SK / BT:</text>
  <text x='700' y='106' font-size='10' fill='#475569'>No autoblocant (ATC)</text>
  <text x='700' y='128' font-size='11' font-weight='700' fill='#0f172a' class='occlude-label'>• HSK (buit):</text>
  <text x='700' y='142' font-size='10' fill='#475569'>Doble contacte, alta rpm</text>
  <text x='700' y='164' font-size='11' font-weight='700' fill='#0f172a' class='occlude-label'>• Morse / ER:</text>
  <text x='700' y='178' font-size='10' fill='#475569'>Autoblocant / Pinces</text>

  <!-- Quadre 3: Evolució de màquines -->
  <rect x='16' y='228' width='768' height='176' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='249' text-anchor='middle' font-size='13' font-weight='700' fill='#0f172a'>3. COMPARATIVA: FRESADORA CNC vs. CENTRE DE MECANITZAT vs. MULTIFUNCIONAL</text>

  <!-- Columna A: CNC -->
  <rect x='30' y='262' width='236' height='128' rx='8' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='148' y='282' text-anchor='middle' font-size='12' font-weight='700' fill='#1e40af' class='occlude-label'>Fresadora CNC</text>
  <text x='42' y='302' font-size='11' fill='#1e293b'>• Interpolació simultània d'eixos</text>
  <text x='42' y='320' font-size='11' fill='#1e293b'>• Cargols de boles (sense joc)</text>
  <text x='42' y='338' font-size='11' fill='#1e293b'>• Permet fresat en concordança</text>
  <text x='42' y='356' font-size='11' fill='#1e293b'>• Canvi d'eina manual o bàsic</text>
  <text x='42' y='374' font-size='11' font-weight='700' fill='#1d4ed8'>→ Alta flexibilitat geomètrica</text>

  <!-- Columna B: Centre de Mecanitzat -->
  <rect x='282' y='262' width='236' height='128' rx='8' fill='#ecfdf5' stroke='#6ee7b7'/>
  <text x='400' y='282' text-anchor='middle' font-size='12' font-weight='700' fill='#065f46' class='occlude-label'>Centre de Mecanitzat (CM)</text>
  <text x='294' y='302' font-size='11' fill='#1e293b'>• CNC + <tspan font-weight='700' class='occlude-label'>ATC (canvi autom. eines)</tspan></text>
  <text x='294' y='320' font-size='11' fill='#1e293b'>• <tspan font-weight='700' class='occlude-label'>APC (taules/palets)</tspan> en paral·lel</text>
  <text x='294' y='338' font-size='11' fill='#1e293b'>• Extractor automàtic de ferritja</text>
  <text x='294' y='356' font-size='11' fill='#1e293b'>• 3 a 5 eixos (cabina tancada)</text>
  <text x='294' y='374' font-size='11' font-weight='700' fill='#dc2626'>! +eixos = menys rigidesa</text>

  <!-- Columna C: Multifuncional -->
  <rect x='534' y='262' width='236' height='128' rx='8' fill='#fef3c7' stroke='#fcd34d'/>
  <text x='652' y='282' text-anchor='middle' font-size='12' font-weight='700' fill='#92400e' class='occlude-label'>Màquina Multifuncional</text>
  <text x='546' y='302' font-size='11' fill='#1e293b'>• Combina <tspan font-weight='700' class='occlude-label'>torn + fresadora</tspan></text>
  <text x='546' y='320' font-size='11' fill='#1e293b'>• Capçal motoritzat orientable</text>
  <text x='546' y='338' font-size='11' fill='#1e293b'>• Mecanitzat complet en 1 lligada</text>
  <text x='546' y='356' font-size='11' fill='#1e293b'>• Redueix errors de reposicionat</text>
  <text x='546' y='374' font-size='11' font-weight='700' fill='#b45309'>→ Ideal peces complexes (loteig)</text>
</svg>`,
      keyPoints: [
        "El planejat frontal (eix perpendicular) és més rígid i productiu que el cilíndric; les freses de disc en fresadora horitzontal eviten el treball en voladiu i guanyen rigidesa en ranurat.",
        "Un centre de mecanitzat afegeix a la fresadora CNC canvi automàtic d'eines (ATC), taules/palets intercanviables (APC) i evacuació automàtica de ferritja; una multifuncional integra torneig i fresatge.",
        "Els cons ISO/SK i BT (conicitat 7:24) no són autoblocants per facilitar el canvi automàtic d'eines, mentre que HSK aporta doble contacte (con + cara) per a altes revolucions."
      ],
      examTraps: [
        "Creure que afegir més eixos (de 3 a 5) augmenta la rigidesa o productivitat de desbast: a més eixos, més versatilitat geomètrica però MENYS rigidesa estructural.",
        "Confondre fresadora CNC amb centre de mecanitzat: la diferència clau són els perifèrics d'automatització (magatzem/canviador d'eines, canviador de palets, extractor de ferritja).",
        "Oblidar que el plat divisor sincronitzat amb l'avanç de la taula permet fresar ranures helicoïdals, no només divisions angulars discretes."
      ]
    },
    {
      id: "m3_d3",
      title: "Foradament: Broca helicoïdal vs. Broca mandril vs. Escariador",
      subtitle: "Geometria, nombre d'arestes, rigidesa, qualitat IT i condicions de tall",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>EINES DE FORADAMENT: BROCA vs. MANDRIL vs. ESCARIADOR</text>

  <!-- Columna 1: Broca helicoïdal -->
  <rect x='18' y='44' width='244' height='360' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='18' y='44' width='244' height='32' rx='10' fill='#eff6ff'/>
  <text x='140' y='65' text-anchor='middle' font-size='13' font-weight='700' fill='#1e3a8a'>1. BROCA HELICOÏDAL</text>

  <!-- Dibuix broca -->
  <rect x='122' y='88' width='36' height='108' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <polygon points='122,196 158,196 140,214' fill='#f59e0b' stroke='#334155' stroke-width='1.8'/>
  <!-- Ranures helicoïdals -->
  <path d='M 122 115 L 158 145 M 122 150 L 158 180' stroke='#1e293b' stroke-width='3'/>
  <!-- Angle punta ψ -->
  <line x1='140' y1='214' x2='102' y2='184' stroke='#dc2626' stroke-dasharray='3,2' stroke-width='1.4'/>
  <line x1='140' y1='214' x2='178' y2='184' stroke='#dc2626' stroke-dasharray='3,2' stroke-width='1.4'/>
  <text x='140' y='230' text-anchor='middle' font-size='11' font-weight='700' fill='#dc2626' class='occlude-label'>ψ ≈ 120° (acer)</text>
  <text x='72' y='138' text-anchor='middle' font-size='10' fill='#1d4ed8' class='occlude-label'>Guies laterals</text>
  <text x='72' y='150' text-anchor='middle' font-size='9' fill='#475569'>(NO tallen)</text>
  <text x='206' y='208' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>Fil central</text>
  <text x='206' y='220' text-anchor='middle' font-size='9' fill='#dc2626'>(v_c = 0)</text>

  <!-- Característiques broca -->
  <rect x='28' y='244' width='224' height='148' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='38' y='264' font-size='11' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>2 arestes</tspan> de tall (en massís)</text>
  <text x='38' y='283' font-size='11' fill='#0f172a'>• Secció feble → <tspan font-weight='700' fill='#dc2626'>poc rígida</tspan></text>
  <text x='38' y='302' font-size='11' fill='#0f172a'>• Qualitat: <tspan font-weight='700' fill='#1d4ed8' class='occlude-label'>IT9 – IT11</tspan></text>
  <text x='38' y='321' font-size='11' fill='#0f172a'>• v_c ≈ <tspan font-weight='700' class='occlude-label'>80% torneig</tspan> | a_v ≈ D/100</text>
  <text x='38' y='340' font-size='11' fill='#0f172a'>• Centrat: puntejat o guia</text>
  <text x='38' y='359' font-size='11' fill='#0f172a'>• Forat profund: extracció ferritja</text>
  <text x='38' y='378' font-size='11' fill='#475569'>t_c = L / (a_v · n)</text>

  <!-- Columna 2: Broca mandril -->
  <rect x='278' y='44' width='244' height='360' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='278' y='44' width='244' height='32' rx='10' fill='#fef3c7'/>
  <text x='400' y='65' text-anchor='middle' font-size='13' font-weight='700' fill='#92400e'>2. BROCA MANDRIL</text>

  <!-- Dibuix broca mandril -->
  <rect x='380' y='88' width='40' height='110' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <polygon points='380,198 420,198 412,212 388,212' fill='#f59e0b' stroke='#334155' stroke-width='1.8'/>
  <path d='M 380 112 L 420 132 M 380 140 L 420 160 M 380 168 L 420 188' stroke='#1e293b' stroke-width='2.5'/>
  <text x='400' y='230' text-anchor='middle' font-size='11' font-weight='700' fill='#92400e' class='occlude-label'>Punta truncada (forat previ)</text>

  <!-- Característiques mandril -->
  <rect x='288' y='244' width='224' height='148' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='298' y='264' font-size='11' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>3 o més arestes</tspan> de tall</text>
  <text x='298' y='283' font-size='11' fill='#0f172a'>• Secció recta <tspan font-weight='700' fill='#059669' class='occlude-label'>més rígida</tspan></text>
  <text x='298' y='302' font-size='11' fill='#0f172a'>• Qualitat: <tspan font-weight='700' fill='#b45309' class='occlude-label'>IT8 – IT9</tspan> (intermèdia)</text>
  <text x='298' y='321' font-size='11' fill='#0f172a'>• Ús: eixamplar forat previ</text>
  <text x='298' y='340' font-size='11' fill='#0f172a'>• Corregeix errors d'eix/rectitud</text>
  <text x='298' y='359' font-size='11' fill='#dc2626'>• NO pot foradar en massís</text>
  <text x='298' y='378' font-size='11' fill='#475569'>Pas previ a l'escariat</text>

  <!-- Columna 3: Escariador -->
  <rect x='538' y='44' width='244' height='360' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='538' y='44' width='244' height='32' rx='10' fill='#ecfdf5'/>
  <text x='660' y='65' text-anchor='middle' font-size='13' font-weight='700' fill='#065f46'>3. ESCARIADOR (REAMER)</text>

  <!-- Dibuix escariador -->
  <rect x='640' y='88' width='40' height='114' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <polygon points='640,202 680,202 675,212 645,212' fill='#10b981' stroke='#065f46' stroke-width='1.8'/>
  <!-- Múltiples fils rectes / hèlix plana -->
  <line x1='647' y1='88' x2='647' y2='202' stroke='#1e293b' stroke-width='1.6'/>
  <line x1='654' y1='88' x2='654' y2='202' stroke='#1e293b' stroke-width='1.6'/>
  <line x1='660' y1='88' x2='660' y2='202' stroke='#1e293b' stroke-width='1.6'/>
  <line x1='666' y1='88' x2='666' y2='202' stroke='#1e293b' stroke-width='1.6'/>
  <line x1='673' y1='88' x2='673' y2='202' stroke='#1e293b' stroke-width='1.6'/>
  <text x='660' y='230' text-anchor='middle' font-size='11' font-weight='700' fill='#065f46' class='occlude-label'>Hèlix plana / múltiples fils</text>

  <!-- Característiques escariador -->
  <rect x='548' y='244' width='224' height='148' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='558' y='264' font-size='11' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>6 – 12 arestes</tspan> de tall</text>
  <text x='558' y='283' font-size='11' fill='#0f172a'>• Alta rigidesa, pas molt fi</text>
  <text x='558' y='302' font-size='11' fill='#0f172a'>• Qualitat: <tspan font-weight='700' fill='#059669' class='occlude-label'>IT6 – IT7</tspan> (acabat)</text>
  <text x='558' y='321' font-size='11' fill='#0f172a'>• Arrenca dècimes de mm</text>
  <text x='558' y='340' font-size='11' fill='#0f172a'>• Excel·lent acabat superficial</text>
  <text x='558' y='359' font-size='11' fill='#dc2626'>• NO corregeix errors de posició</text>
  <text x='558' y='378' font-size='11' fill='#475569'>Seqüència: Broca → Mandril → Escar.</text>
</svg>`,
      keyPoints: [
        "La broca helicoïdal té 2 arestes de tall, fil de tall central (on la velocitat de tall és nul·la), guies laterals que no tallen i baixa rigidesa (qualitat IT9–IT11).",
        "La broca mandril té 3 o més arestes i una secció més rígida per eixamplar forats previs i millorar-ne la geometria; l'escariador té múltiples arestes (hèlix plana) per a l'acabat precís (IT6–IT7).",
        "En foradament d'acer l'angle de punta estàndard és ψ ≈ 120°, la velocitat de tall recomanada és el 80% del torneig i l'avanç per volta orientatiu és a_v ≈ D/100 (mm)."
      ],
      examTraps: [
        "Pensar que les faixes/guies laterals de la broca helicoïdal tallen: NO tallen, només guien l'eina dins el forat.",
        "Creure que la broca acaba en un vèrtex puntual: acaba en un fil de tall central transversal que dificulta el centrat (cal puntejat previ o casquet guia).",
        "Oblidar el factor 1/2 en la potència de tall del foradament (P_c = 1/2 · F_c · v_c) perquè la velocitat de tall varia linealment de 0 al centre fins a v_c a la perifèria."
      ]
    },
    {
      id: "m3_d4",
      title: "Descodificador de moles abrasives (Codi ISO / Norton)",
      subtitle: "Abrasiu, mida de gra, duresa de la mola, estructura, aglomerant i superabrasius",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>DESCODIFICADOR D'ESPECIFICACIÓ DE MOLES</text>

  <!-- Exemple 1: Mola convencional A 46 K 5 V -->
  <rect x='20' y='40' width='455' height='118' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='247' y='58' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>EXEMPLE CONVENCIONAL (ETSEIB)</text>

  <g font-size='18' font-weight='800' text-anchor='middle'>
    <rect x='36' y='68' width='68' height='36' rx='6' fill='#dbeafe' stroke='#2563eb'/>
    <text x='70' y='92' fill='#1e40af'>A</text>
    <rect x='122' y='68' width='68' height='36' rx='6' fill='#fef3c7' stroke='#d97706'/>
    <text x='156' y='92' fill='#92400e'>46</text>
    <rect x='208' y='68' width='68' height='36' rx='6' fill='#fee2e2' stroke='#dc2626'/>
    <text x='242' y='92' fill='#991b1b'>K</text>
    <rect x='294' y='68' width='68' height='36' rx='6' fill='#e0e7ff' stroke='#4f46e5'/>
    <text x='328' y='92' fill='#3730a3'>5</text>
    <rect x='380' y='68' width='68' height='36' rx='6' fill='#dcfce7' stroke='#16a34a'/>
    <text x='414' y='92' fill='#166534'>V</text>
  </g>
  <g font-size='10' text-anchor='middle' fill='#334155'>
    <text x='70' y='120' font-weight='700' class='occlude-label'>Abrasiu</text>
    <text x='70' y='133'>Corindó</text>
    <text x='70' y='145'>(Al2O3)</text>
    <text x='156' y='120' font-weight='700' class='occlude-label'>Gra</text>
    <text x='156' y='133'>Mitjà</text>
    <text x='156' y='145'>(30–80)</text>
    <text x='242' y='120' font-weight='700' class='occlude-label'>Duresa</text>
    <text x='242' y='133'>Tova</text>
    <text x='242' y='145'>(H–K)</text>
    <text x='328' y='120' font-weight='700' class='occlude-label'>Estructura</text>
    <text x='328' y='133'>Normal</text>
    <text x='328' y='145'>(4–6)</text>
    <text x='414' y='120' font-weight='700' class='occlude-label'>Aglomerant</text>
    <text x='414' y='133'>Ceràmic</text>
    <text x='414' y='145'>(Vitrificat)</text>
  </g>

  <!-- Exemple 2: Superabrasiu D 220 N 100 B 1/8 -->
  <rect x='490' y='40' width='290' height='118' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='635' y='58' text-anchor='middle' font-size='12' font-weight='700' fill='#7c3aed'>EXEMPLE SUPERABRASIU</text>
  <text x='635' y='88' text-anchor='middle' font-size='16' font-weight='800' fill='#5b21b6'>D  220  N  100  B  1/8</text>
  <text x='504' y='110' font-size='10.5' fill='#1e293b'>• <tspan font-weight='700'>D</tspan>: Diamant | <tspan font-weight='700'>220</tspan>: Gra molt fi</text>
  <text x='504' y='126' font-size='10.5' fill='#1e293b'>• <tspan font-weight='700'>N</tspan>: Duresa mitjana | <tspan font-weight='700' class='occlude-label'>100</tspan>: 4,4 ct/cm³</text>
  <text x='504' y='142' font-size='10.5' fill='#1e293b'>• <tspan font-weight='700'>B</tspan>: Orgànic | <tspan font-weight='700'>1/8</tspan>: Gruix diamant</text>

  <!-- Taula Abrasius -->
  <rect x='20' y='170' width='372' height='234' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='206' y='190' text-anchor='middle' font-size='12.5' font-weight='700' fill='#0f172a'>MATERIALS ABRASIUS I APLICACIÓ</text>
  <rect x='30' y='198' width='352' height='22' fill='#e2e8f0'/>
  <text x='40' y='213' font-size='10.5' font-weight='700' fill='#0f172a'>Codi / Nom</text>
  <text x='145' y='213' font-size='10.5' font-weight='700' fill='#0f172a'>Duresa</text>
  <text x='205' y='213' font-size='10.5' font-weight='700' fill='#0f172a'>Ús principal</text>

  <text x='40' y='236' font-size='10.5' font-weight='700' fill='#1d4ed8' class='occlude-label'>A (Corindó)</text>
  <text x='145' y='236' font-size='10.5' fill='#334155'>8,5–9</text>
  <text x='205' y='236' font-size='10.5' fill='#0f172a'>Acers (principalment)</text>
  <line x1='30' y1='244' x2='382' y2='244' stroke='#e2e8f0'/>

  <text x='40' y='262' font-size='10.5' font-weight='700' fill='#059669' class='occlude-label'>C (Carborúndum)</text>
  <text x='145' y='262' font-size='10.5' fill='#334155'>9,2–9,3</text>
  <text x='205' y='262' font-size='10.5' fill='#0f172a'>No ferrosos, ferro fos, carburs</text>
  <line x1='30' y1='270' x2='382' y2='270' stroke='#e2e8f0'/>

  <text x='40' y='288' font-size='10.5' font-weight='700' fill='#7c3aed' class='occlude-label'>N (Borazon/CBN)</text>
  <text x='145' y='288' font-size='10.5' fill='#334155'>9,4–9,6</text>
  <text x='205' y='288' font-size='10.5' fill='#0f172a'>Acers molt durs, termoresist.</text>
  <line x1='30' y1='296' x2='382' y2='296' stroke='#e2e8f0'/>

  <text x='40' y='314' font-size='10.5' font-weight='700' fill='#b45309' class='occlude-label'>D (Diamant)</text>
  <text x='145' y='314' font-size='10.5' fill='#334155'>10</text>
  <text x='205' y='314' font-size='10.5' fill='#0f172a'>Precisió, ceràmica (NO acers!)</text>

  <rect x='30' y='330' width='352' height='62' rx='6' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='40' y='347' font-size='10.5' font-weight='700' fill='#0f172a'>Mida de gra (Codi Norton = malles/polzada):</text>
  <text x='40' y='364' font-size='10' fill='#334155'>Bast: 6–24 | Mitjà: 30–80 | Fi: 90–180 | Molt fi: 220–320 | Superfí: 400–1000</text>
  <text x='40' y='381' font-size='10' fill='#475569'>Fins a 240: tamisat. &gt;240: sedimentació / centrifugació.</text>

  <!-- Panell Dret: Duresa, Estructura i Aglomerant -->
  <rect x='408' y='170' width='372' height='234' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='594' y='190' text-anchor='middle' font-size='12.5' font-weight='700' fill='#0f172a'>DURESA, ESTRUCTURA I AGLOMERANT</text>

  <!-- Escala Duresa -->
  <rect x='420' y='200' width='348' height='74' rx='6' fill='#fef2f2' stroke='#fecaca'/>
  <text x='430' y='217' font-size='11' font-weight='700' fill='#991b1b'>Duresa (D → Z): retenció de l'aglomerant</text>
  <text x='430' y='234' font-size='10.5' fill='#1e293b'>D–G (Molt tova) · H–K (Tova) · L–O (Mitjana)</text>
  <text x='430' y='249' font-size='10.5' fill='#1e293b'>P–S (Dura) · T–W (Molt dura) · X–Z (Extra dura)</text>
  <text x='430' y='265' font-size='10.5' font-weight='700' fill='#b91c1c' class='occlude-label'>Regla: Peça DURA → Mola TOVA | Peça TOVA → Mola DURA</text>

  <!-- Estructura -->
  <rect x='420' y='282' width='348' height='54' rx='6' fill='#eef2ff' stroke='#c7d2fe'/>
  <text x='430' y='299' font-size='11' font-weight='700' fill='#3730a3'>Estructura = (Porus + Aglomerant) / Gra</text>
  <text x='430' y='316' font-size='10.5' fill='#1e293b' class='occlude-label'>0–3: Tancada | 4–6: Normal | 7–12: Oberta (més porosa)</text>
  <text x='430' y='330' font-size='10' fill='#475569'>Més oberta = evita embussament en materials tous/dúctils</text>

  <!-- Aglomerants -->
  <rect x='420' y='344' width='348' height='48' rx='6' fill='#ecfdf5' stroke='#a7f3d0'/>
  <text x='430' y='361' font-size='11' font-weight='700' fill='#065f46'>Aglomerants principals:</text>
  <text x='430' y='379' font-size='10.5' fill='#1e293b' class='occlude-label'>V: Ceràmic · B: Orgànic/Resina · R: Cautxú · M: Metàl·lic</text>
</svg>`,
      keyPoints: [
        "La duresa de la mola (lletres D a Z) NO és la duresa del gra abrasiu, sinó la força amb què l'aglomerant reté el gra: com més tova la mola, més capacitat d'autoafilat (per a peces dures).",
        "L'estructura (0–12) mesura (Porus + Aglomerant)/Gra; en moles de diamant se substitueix per la concentració en quirats/cm³ (codi 100 = 4,4 quirats/cm³).",
        "Corindó (A) per a acers, Carborúndum (C) per a no ferrosos/carburs, Borazon/CBN (N) per a acers molt durs i Diamant (D) per a precisió i ceràmiques/carburs."
      ],
      examTraps: [
        "Seleccionar una mola DURA per rectificar un material DUR: és al revés! Material dur desgasta ràpid el gra, per tant cal mola TOVA perquè el gra desgastat es desprengui i s'autoafili.",
        "Usar mola de diamant (D) per rectificar acers: el carboni del diamant reacciona químicament amb el ferro a alta temperatura; per a acers molt durs s'usa CBN (N).",
        "Confondre un nombre de gra alt (ex. 220) amb un gra gruixut: en el codi Norton és malles per polzada, per tant com MÉS ALT el número, MÉS FI és el gra."
      ]
    },
    {
      id: "m3_d5",
      title: "Rectificadores, Brunyat (Plateau-Honing) i Polit",
      subtitle: "Rectificat pla, cilíndric, sense centres (centerless) i operacions de superacabat",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>RECTIFICADORES I PROCESSOS DE SUPERACABAT</text>

  <!-- 1. Rectificadora Plana -->
  <rect x='16' y='40' width='246' height='175' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='139' y='59' text-anchor='middle' font-size='12.5' font-weight='700' fill='#1e3a8a'>1. RECTIFICADORA PLANA</text>
  <circle cx='139' cy='108' r='34' fill='#94a3b8' stroke='#334155' stroke-width='2'/>
  <circle cx='139' cy='108' r='8' fill='#ffffff' stroke='#334155'/>
  <rect x='56' y='142' width='166' height='16' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <rect x='46' y='158' width='186' height='14' fill='#475569'/>
  <text x='139' y='169' text-anchor='middle' font-size='9.5' font-weight='700' fill='#ffffff' class='occlude-label'>Plat magnètic (taula)</text>
  <text x='139' y='190' text-anchor='middle' font-size='10.5' fill='#1e293b'>Tangencial (perifèria) o Frontal</text>
  <text x='139' y='205' text-anchor='middle' font-size='10' fill='#475569'>Acabat precís de superfícies planes</text>

  <!-- 2. Rectificadora Cilíndrica -->
  <rect x='277' y='40' width='246' height='175' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='59' text-anchor='middle' font-size='12.5' font-weight='700' fill='#065f46'>2. RECTIF. CILÍNDRICA</text>
  <!-- Peça entre punts -->
  <rect x='338' y='128' width='124' height='26' fill='#cbd5e1' stroke='#334155' stroke-width='1.5'/>
  <polygon points='316,133 338,141 316,149' fill='#475569'/>
  <polygon points='484,133 462,141 484,149' fill='#475569'/>
  <!-- Mola -->
  <rect x='376' y='74' width='48' height='52' rx='4' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <text x='400' y='104' text-anchor='middle' font-size='10' font-weight='700' fill='#0f172a'>Mola</text>
  <text x='400' y='175' text-anchor='middle' font-size='10.5' font-weight='700' fill='#065f46' class='occlude-label'>Entre punts (ext. / int.)</text>
  <text x='400' y='191' text-anchor='middle' font-size='10' fill='#1e293b'>Peça gira + mola a alta v_c</text>
  <text x='400' y='205' text-anchor='middle' font-size='10' fill='#475569'>Longitudinal o en immersió</text>

  <!-- 3. Rectificadora Sense Centres -->
  <rect x='538' y='40' width='246' height='175' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='661' y='59' text-anchor='middle' font-size='12.5' font-weight='700' fill='#92400e'>3. SENSE CENTRES (CENTERLESS)</text>
  <!-- Mola rectificadora -->
  <circle cx='606' cy='116' r='38' fill='#94a3b8' stroke='#334155' stroke-width='2'/>
  <text x='606' y='119' text-anchor='middle' font-size='9.5' font-weight='700' fill='#0f172a' class='occlude-label'>Mola rectif.</text>
  <!-- Peça -->
  <circle cx='661' cy='116' r='14' fill='#f59e0b' stroke='#92400e' stroke-width='2'/>
  <text x='661' y='120' text-anchor='middle' font-size='9' font-weight='700' fill='#ffffff'>P</text>
  <!-- Regle suport -->
  <polygon points='653,131 669,131 669,164 653,164' fill='#475569'/>
  <text x='661' y='176' text-anchor='middle' font-size='9.5' font-weight='700' fill='#334155' class='occlude-label'>Regle suport</text>
  <!-- Mola reguladora -->
  <circle cx='712' cy='116' r='32' fill='#cbd5e1' stroke='#334155' stroke-width='2'/>
  <text x='712' y='119' text-anchor='middle' font-size='9' font-weight='700' fill='#0f172a' class='occlude-label'>Reguladora</text>
  <text x='661' y='194' text-anchor='middle' font-size='10' fill='#1e293b'>Sense punts: altíssima productivitat</text>
  <text x='661' y='207' text-anchor='middle' font-size='10' fill='#475569'>Reguladora inclinada → avanç axial</text>

  <!-- 4. Brunyat (Plateau-Honing) -->
  <rect x='16' y='228' width='378' height='176' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='205' y='249' text-anchor='middle' font-size='13' font-weight='700' fill='#7c3aed'>4. BRUNYAT (HONING) I PLATEAU-HONING</text>

  <!-- Perfil plateau-honing -->
  <rect x='34' y='262' width='162' height='84' rx='6' fill='#f3e8ff' stroke='#c4b5fd'/>
  <path d='M 44 295 L 74 295 L 82 325 L 90 295 L 124 295 L 132 325 L 140 295 L 184 295' fill='none' stroke='#6d28d9' stroke-width='2.8'/>
  <text x='115' y='283' text-anchor='middle' font-size='10' font-weight='700' fill='#5b21b6' class='occlude-label'>Altiplans (suport)</text>
  <text x='115' y='339' text-anchor='middle' font-size='10' font-weight='700' fill='#1d4ed8' class='occlude-label'>Valls (oli lubricant)</text>

  <text x='208' y='276' font-size='11' fill='#0f172a'>• Pedres abrasives: gir + vaivé</text>
  <text x='208' y='296' font-size='11' fill='#0f172a'>• Ratlles creuades (cross-hatch)</text>
  <text x='208' y='316' font-size='11' fill='#0f172a'>• <tspan font-weight='700' fill='#6d28d9' class='occlude-label'>Plateau-honing</tspan>: interiors</text>
  <text x='208' y='334' font-size='11' fill='#0f172a'>• Ideal: <tspan font-weight='700' class='occlude-label'>sistemes èmbol-pistó</tspan></text>
  <text x='34' y='368' font-size='10.5' fill='#334155'>• Baixa temperatura i mínim arrencament (μm).</text>
  <text x='34' y='386' font-size='10.5' fill='#334155'>• Millora cilindricitat, rodonesa i retenció d'oli.</text>

  <!-- 5. Lapejat i Polit -->
  <rect x='406' y='228' width='378' height='176' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='595' y='249' text-anchor='middle' font-size='13' font-weight='700' fill='#0f172a'>5. LAPEJAT (LAPPING) vs. POLIT (POLISHING)</text>

  <rect x='420' y='262' width='350' height='60' rx='7' fill='#eff6ff' stroke='#bfdbfe'/>
  <text x='432' y='280' font-size='11.5' font-weight='700' fill='#1e40af' class='occlude-label'>Lapejat (Superacabat amb gra lliure):</text>
  <text x='432' y='297' font-size='10.5' fill='#1e293b'>• Partícules abrasives lliures entre peça i superfície de referència.</text>
  <text x='432' y='313' font-size='10.5' fill='#1e293b'>• Acabat excel·lent (Ra molt baix); no corregeix bé errors de forma.</text>

  <rect x='420' y='332' width='350' height='60' rx='7' fill='#fef3c7' stroke='#fde68a'/>
  <text x='432' y='350' font-size='11.5' font-weight='700' fill='#92400e' class='occlude-label'>Polit (Suports tous):</text>
  <text x='432' y='367' font-size='10.5' fill='#1e293b'>• Abrasius muntats sobre <tspan font-weight='700'>suports tous</tspan> (feltre, drap, disc flexible).</text>
  <text x='432' y='383' font-size='10.5' fill='#1e293b'>• Només millora l'acabat/brillantor; ZERO correcció geomètrica.</text>
</svg>`,
      keyPoints: [
        "La rectificadora sense centres (centerless) subjecta la peça entre la mola rectificadora, la mola reguladora (inclinada per generar avanç axial) i un regle de suport, assolint altíssima productivitat.",
        "El plateau-honing és un brunyat d'interiors en dues fases que deixa altiplans plans (suport de càrrega) i valls creuades (retenció d'oli), ideal per a cilindres i sistemes èmbol-pistó.",
        "El polit utilitza abrasius sobre suports tous per millorar la brillantor/rugositat sense buscar conformació geomètrica, mentre que el lapejat empra partícules abrasives lliures contra una superfície de referència."
      ],
      examTraps: [
        "Confondre la funció de la mola reguladora en centerless: NO rectifica la peça, sinó que en controla la velocitat de rotació i (amb la seva inclinació) l'avanç axial.",
        "Pensar que el polit o el lapejat serveixen per corregir grans errors geomètrics: només busquen millorar l'acabat superficial (micro-rugositat).",
        "Oblidar que el plateau-honing és específic d'interiors (camises/cilindres) i busca retenir lubricant, no una superfície 100% mirall sense valls."
      ]
    },
    {
      id: "m3_d6",
      title: "Mecanitzat No Convencional: Electroerosió (EDM) i Ultrasons (USM)",
      subtitle: "EDM per penetració vs. fil i erosió per ultrasons: principis, aplicacions i materials",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc'/>
  <text x='400' y='26' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>MECANITZAT NO CONVENCIONAL: ELECTROEROSIÓ I ULTRASONS</text>

  <!-- 1. EDM Penetració -->
  <rect x='16' y='40' width='248' height='364' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='16' y='40' width='248' height='32' rx='10' fill='#eff6ff'/>
  <text x='140' y='61' text-anchor='middle' font-size='12.5' font-weight='700' fill='#1e3a8a'>1. EDM PENETRACIÓ</text>

  <!-- Tanc dielèctric -->
  <rect x='36' y='88' width='208' height='126' fill='#e0f2fe' stroke='#0284c7' stroke-width='1.5'/>
  <text x='140' y='103' text-anchor='middle' font-size='10' font-weight='700' fill='#0369a1' class='occlude-label'>Fluid dielèctric (oli)</text>
  <!-- Peça -->
  <path d='M 56 154 L 106 154 L 106 184 L 174 184 L 174 154 L 224 154 L 224 204 L 56 204 Z' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <!-- Elèctrode -->
  <rect x='114' y='114' width='52' height='58' fill='#b45309' stroke='#78350f' stroke-width='1.8'/>
  <text x='140' y='142' text-anchor='middle' font-size='10' font-weight='700' fill='#ffffff' class='occlude-label'>Elèctrode</text>
  <text x='140' y='154' text-anchor='middle' font-size='9' fill='#fef3c7'>(Cu / Grafit)</text>
  <!-- Espurnes -->
  <path d='M 122 174 L 126 182 M 140 174 L 138 182 M 158 174 L 155 182' stroke='#dc2626' stroke-width='2.5'/>
  <text x='204' y='196' text-anchor='middle' font-size='10' font-weight='700' fill='#0f172a'>Peça (+)</text>

  <rect x='26' y='226' width='228' height='166' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='36' y='246' font-size='11' fill='#0f172a'>• Principi: <tspan font-weight='700' fill='#dc2626' class='occlude-label'>descàrregues CC impulsos</tspan></text>
  <text x='36' y='265' font-size='11' fill='#0f172a'>• Vaporitza metall sense contacte</text>
  <text x='36' y='284' font-size='11' fill='#0f172a'>• Forma negativa de l'elèctrode</text>
  <text x='36' y='303' font-size='11' fill='#0f172a'>• Operacions: <tspan font-weight='700' class='occlude-label'>cavitats cegues</tspan></text>
  <text x='36' y='321' font-size='11' fill='#0f172a'>  i motlles / matrius complexes</text>
  <text x='36' y='342' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>• Material: NOMÉS CONDUCTORS</text>
  <text x='36' y='361' font-size='10.5' fill='#475569'>(Independent de la duresa!)</text>
  <text x='36' y='380' font-size='10.5' fill='#475569'>• Baixa velocitat d'arrencament</text>

  <!-- 2. EDM Fil -->
  <rect x='276' y='40' width='248' height='364' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='276' y='40' width='248' height='32' rx='10' fill='#ecfdf5'/>
  <text x='400' y='61' text-anchor='middle' font-size='12.5' font-weight='700' fill='#065f46'>2. EDM PER FIL (WIRE EDM)</text>

  <!-- Esquema fil -->
  <rect x='296' y='88' width='208' height='126' fill='#ecfdf5' stroke='#10b981' stroke-width='1.5'/>
  <rect x='330' y='130' width='140' height='46' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <!-- Bobines i fil -->
  <circle cx='400' cy='102' r='10' fill='#d97706' stroke='#78350f'/>
  <circle cx='400' cy='200' r='10' fill='#d97706' stroke='#78350f'/>
  <line x1='400' y1='112' x2='400' y2='190' stroke='#b45309' stroke-width='2.5'/>
  <text x='452' y='112' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>Fil continu</text>
  <text x='452' y='124' text-anchor='middle' font-size='9' fill='#475569'>(llautó / Cu)</text>
  <text x='358' y='157' text-anchor='middle' font-size='10' font-weight='700' fill='#ffffff'>Peça</text>
  <text x='348' y='198' text-anchor='middle' font-size='9.5' fill='#047857' class='occlude-label'>Aigua desionitz.</text>

  <rect x='286' y='226' width='228' height='166' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='296' y='246' font-size='11' fill='#0f172a'>• Elèctrode: <tspan font-weight='700' class='occlude-label'>fil metàl·lic fi</tspan> (Ø 0,05–0,3)</text>
  <text x='296' y='265' font-size='11' fill='#0f172a'>• Fil en moviment continu (no es</text>
  <text x='296' y='282' font-size='11' fill='#0f172a'>  reutilitza → desgast compensat)</text>
  <text x='296' y='303' font-size='11' fill='#0f172a'>• Operacions: <tspan font-weight='700' fill='#059669' class='occlude-label'>perfils passants</tspan></text>
  <text x='296' y='321' font-size='11' fill='#0f172a'>  2D i cònics (punxons, matrius)</text>
  <text x='296' y='342' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>• Material: NOMÉS CONDUCTORS</text>
  <text x='296' y='361' font-size='10.5' fill='#475569'>• Altíssima precisió i acabat</text>
  <text x='296' y='380' font-size='10.5' fill='#dc2626'>• NO pot fer cavitats cegues</text>

  <!-- 3. Ultrasons -->
  <rect x='536' y='40' width='248' height='364' rx='10' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='536' y='40' width='248' height='32' rx='10' fill='#f3e8ff'/>
  <text x='660' y='61' text-anchor='middle' font-size='12.5' font-weight='700' fill='#6d28d9'>3. ULTRASONS (USM)</text>

  <!-- Esquema USM -->
  <rect x='556' y='88' width='208' height='126' fill='#faf5ff' stroke='#a855f7' stroke-width='1.5'/>
  <polygon points='638,94 682,94 672,154 648,154' fill='#7c3aed' stroke='#4c1d95' stroke-width='1.5'/>
  <text x='660' y='125' text-anchor='middle' font-size='9.5' font-weight='700' fill='#ffffff' class='occlude-label'>Sonòtrode</text>
  <text x='720' y='118' text-anchor='middle' font-size='10' font-weight='700' fill='#6d28d9' class='occlude-label'>~20 kHz</text>
  <text x='720' y='131' text-anchor='middle' font-size='9' fill='#475569'>(vibració)</text>
  <!-- Partícules abrasives -->
  <circle cx='652' cy='162' r='2.2' fill='#b45309'/>
  <circle cx='660' cy='164' r='2.2' fill='#b45309'/>
  <circle cx='668' cy='161' r='2.2' fill='#b45309'/>
  <!-- Peça fràgil -->
  <path d='M 580 166 L 642 166 L 642 184 L 678 184 L 678 166 L 740 166 L 740 202 L 580 202 Z' fill='#cbd5e1' stroke='#334155' stroke-width='1.8'/>
  <text x='660' y='197' text-anchor='middle' font-size='10' font-weight='700' fill='#0f172a'>Peça dura i fràgil</text>

  <rect x='546' y='226' width='228' height='166' rx='7' fill='#f8fafc' stroke='#e2e8f0'/>
  <text x='556' y='246' font-size='11' fill='#0f172a'>• Principi: sonòtrode vibra i</text>
  <text x='556' y='263' font-size='11' fill='#0f172a'>  impulsa <tspan font-weight='700' fill='#b45309' class='occlude-label'>abrasiu en suspensió</tspan></text>
  <text x='556' y='284' font-size='11' fill='#0f172a'>• Arrencament per microfractura</text>
  <text x='556' y='303' font-size='11' fill='#0f172a'>• Operacions: forats/cavitats</text>
  <text x='556' y='321' font-size='11' fill='#0f172a'>  no circulars, ranures, gravats</text>
  <text x='556' y='342' font-size='11' font-weight='700' fill='#6d28d9' class='occlude-label'>• Materials: DURS I FRÀGILS</text>
  <text x='556' y='361' font-size='10.5' fill='#059669'>Conductors i NO conductors</text>
  <text x='556' y='380' font-size='10.5' fill='#475569'>(vidre, ceràmica, silici, safir)</text>
</svg>`,
      keyPoints: [
        "L'electroerosió (EDM) vaporitza material mitjançant descàrregues elèctriques per impulsos dins un fluid dielèctric, sense forces mecàniques ni dependre de la duresa, però exigeix que la peça sigui conductora elèctrica.",
        "L'EDM per penetració empra un elèctrode conformat (cavitats cegues, motlles), mentre que l'EDM per fil talla perfils passants 2D o cònics amb altíssima precisió.",
        "L'erosió per ultrasons (USM) fa vibrar un sonòtrode (~20 kHz) que impacta partícules abrasives contra la peça: és ideal per a materials durs i fràgils, inclosos els aïllants (vidre, ceràmica)."
      ],
      examTraps: [
        "Proposar electroerosió (EDM) per mecanitzar ceràmica aïllant o vidre: impossible! L'EDM només funciona en materials conductors elèctrics; per a aïllants durs i fràgils cal ultrasons (USM).",
        "Confondre EDM per fil i penetració en cavitats cegues: el fil necessita travessar la peça (només geometries passants), mentre que la penetració sí pot fer cavitats cegues.",
        "Pensar que en ultrasons l'eina (sonòtrode) talla directament el material: qui arrenca el material per microfractura són les partícules abrasives en suspensió impulsades per la vibració."
      ]
    }
  ],
  questions: []
});
