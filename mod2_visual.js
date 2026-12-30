window.SF_MODULES = window.SF_MODULES || [];
window.SF_MODULES.push({
  id: "mod2",
  title: "T3A: Eines de Tall i Tornejament",
  topics: "T3.1–T3.3, P2, P4",
  diagrams: [
    {
      id: "m2_d1",
      title: "Geometria de l'Eina de Tall (α, β, γ, χ i γ < 0)",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d1_arrRed' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
    <marker id='m2d1_arrBlue' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>GEOMETRIA DE L'EINA: ANGLES ORTOGONALS, γ NEGATIU I POSICIÓ (χ)</text>

  <!-- PANEL 1: SECCIO A-A (alpha, beta, gamma) -->
  <rect x='16' y='44' width='260' height='220' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='146' y='64' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Secció A-A (Tall Ortogonal)</text>
  <!-- Peça -->
  <path d='M36,80 L110,80 L110,165 L145,165 L145,235 L36,235 Z' fill='#bbf7d0' stroke='#15803d' stroke-width='1.8'/>
  <!-- Ferritja -->
  <path d='M110,165 Q138,165 155,142 Q165,126 176,120 L166,108 Q150,118 142,135 Q130,150 110,148 Z' fill='#4ade80' stroke='#15803d' stroke-width='1.5'/>
  <!-- Eina (plaqueta) -->
  <polygon points='110,165 245,190 245,235 126,235' fill='#fde68a' stroke='#b45309' stroke-width='2'/>
  <!-- Linies de referencia -->
  <line x1='110' y1='165' x2='248' y2='165' stroke='#64748b' stroke-width='1' stroke-dasharray='4,3'/>
  <line x1='110' y1='165' x2='110' y2='246' stroke='#64748b' stroke-width='1' stroke-dasharray='4,3'/>
  <!-- Arcs angles -->
  <path d='M180,165 A70,70 0 0,1 178,178' fill='none' stroke='#dc2626' stroke-width='2'/>
  <path d='M162,175 A54,54 0 0,1 122,218' fill='none' stroke='#1d4ed8' stroke-width='2'/>
  <path d='M110,225 A60,60 0 0,0 123,223' fill='none' stroke='#7c3aed' stroke-width='2'/>
  <!-- Etiquetes occlude -->
  <text x='194' y='176' font-size='13' font-weight='700' fill='#dc2626' class='occlude-label'>γ (despren.)</text>
  <text x='150' y='214' font-size='13' font-weight='700' fill='#1d4ed8' class='occlude-label'>β (aresta)</text>
  <text x='72' y='232' font-size='13' font-weight='700' fill='#7c3aed' class='occlude-label'>α (incid.)</text>
  <rect x='66' y='244' width='160' height='18' rx='4' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='146' y='257' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af' class='occlude-label'>α + β + γ = 90°</text>

  <!-- PANEL 2: gamma > 0 vs gamma < 0 -->
  <rect x='288' y='44' width='256' height='220' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='416' y='64' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Despreniment Positiu vs. Negatiu</text>
  <!-- Sub-esquerra: gamma < 0 -->
  <text x='352' y='84' text-anchor='middle' font-size='11' font-weight='700' fill='#b91c1c' class='occlude-label'>γ &lt; 0 (Robusta)</text>
  <rect x='304' y='92' width='36' height='92' fill='#bbf7d0' stroke='#15803d' stroke-width='1.5'/>
  <polygon points='340,145 404,132 404,184 348,184' fill='#fed7aa' stroke='#c2410c' stroke-width='1.8'/>
  <line x1='340' y1='145' x2='408' y2='145' stroke='#64748b' stroke-dasharray='3,2'/>
  <line x1='352' y1='142' x2='360' y2='196' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d1_arrRed)'/>
  <text x='366' y='198' font-size='10' font-weight='700' fill='#dc2626'>F (compressió)</text>
  <text x='352' y='220' text-anchor='middle' font-size='10' fill='#334155'>• Materials durs / impactes</text>
  <text x='352' y='234' text-anchor='middle' font-size='10' fill='#334155'>• Plaquetes 2 cares</text>
  <text x='352' y='248' text-anchor='middle' font-size='10' fill='#334155'>• Major força de tall</text>

  <!-- Sub-dreta: gamma > 0 -->
  <line x1='418' y1='78' x2='418' y2='255' stroke='#e2e8f0' stroke-width='1'/>
  <text x='480' y='84' text-anchor='middle' font-size='11' font-weight='700' fill='#047857' class='occlude-label'>γ &gt; 0 (Tall suau)</text>
  <rect x='432' y='92' width='36' height='92' fill='#bbf7d0' stroke='#15803d' stroke-width='1.5'/>
  <polygon points='468,145 532,160 532,184 476,184' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/>
  <line x1='468' y1='145' x2='536' y2='145' stroke='#64748b' stroke-dasharray='3,2'/>
  <line x1='480' y1='148' x2='471' y2='196' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d1_arrRed)'/>
  <text x='480' y='220' text-anchor='middle' font-size='10' fill='#334155'>• Materials dúctils (Al)</text>
  <text x='480' y='234' text-anchor='middle' font-size='10' fill='#334155'>• Menys calor i força</text>
  <text x='480' y='248' text-anchor='middle' font-size='10' fill='#334155'>• Acabament fi</text>

  <!-- PANEL 3: ANGLE DE POSICIO chi (vista en planta) -->
  <rect x='556' y='44' width='228' height='220' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='670' y='64' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Vista en Planta: Posició (χ / φ)</text>
  <!-- Peça cilindrada -->
  <path d='M572,88 L675,88 L675,112 L768,112 L768,140 L572,140 Z' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <line x1='566' y1='140' x2='774' y2='140' stroke='#94a3b8' stroke-dasharray='6,3'/>
  <!-- Plaqueta en planta -->
  <polygon points='675,112 715,152 678,192 644,148' fill='#fde68a' stroke='#b45309' stroke-width='2'/>
  <!-- Linia horitzontal per chi -->
  <line x1='615' y1='112' x2='725' y2='112' stroke='#1d4ed8' stroke-width='1' stroke-dasharray='3,2'/>
  <path d='M650,112 A25,25 0 0,0 658,129' fill='none' stroke='#dc2626' stroke-width='2'/>
  <text x='598' y='128' font-size='12' font-weight='700' fill='#dc2626' class='occlude-label'>χ (o φ)</text>
  <text x='718' y='132' font-size='11' font-weight='700' fill='#7c3aed' class='occlude-label'>χ₁ (φ₁)</text>
  <text x='676' y='162' text-anchor='middle' font-size='11' font-weight='700' fill='#0f172a' class='occlude-label'>ψ</text>
  <!-- Fletxa avanc -->
  <line x1='745' y1='182' x2='698' y2='182' stroke='#dc2626' stroke-width='2.5' marker-end='url(#m2d1_arrRed)'/>
  <text x='748' y='198' text-anchor='end' font-size='11' font-weight='700' fill='#dc2626'>Avanç (a)</text>
  <text x='670' y='222' text-anchor='middle' font-size='10' fill='#334155'>χ = 90°: permet escairar</text>
  <text x='670' y='236' text-anchor='middle' font-size='10' fill='#334155'>χ petit: ferritja prima, + força radial</text>
  <text x='670' y='250' text-anchor='middle' font-size='10' fill='#334155'>Radi punta rε: afecta rugositat</text>

  <!-- PANEL INFERIOR: CORBA DESGAST VS ALPHA + TAULA -->
  <rect x='16' y='276' width='400' height='130' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='216' y='295' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Resistència al Desgast vs. Angle d'Incidència α (HSS)</text>
  <!-- Eixos -->
  <line x1='52' y1='386' x2='380' y2='386' stroke='#334155' stroke-width='1.5' marker-end='url(#m2d1_arrBlue)'/>
  <line x1='52' y1='386' x2='52' y2='306' stroke='#334155' stroke-width='1.5' marker-end='url(#m2d1_arrBlue)'/>
  <path d='M75,376 Q145,342 205,314 Q265,356 335,376' fill='none' stroke='#1d4ed8' stroke-width='2.5'/>
  <circle cx='205' cy='314' r='4' fill='#dc2626'/>
  <text x='205' y='309' text-anchor='middle' font-size='10' font-weight='700' fill='#dc2626' class='occlude-label'>Òptim ≈ 8°</text>
  <text x='115' y='336' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>Desgast per</text>
  <text x='115' y='348' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>FREGAMENT</text>
  <text x='308' y='336' text-anchor='middle' font-size='10' font-weight='700' fill='#b91c1c' class='occlude-label'>Desgast per</text>
  <text x='308' y='348' text-anchor='middle' font-size='10' font-weight='700' fill='#b91c1c' class='occlude-label'>DEBILITAT</text>
  <text x='205' y='400' text-anchor='middle' font-size='10' fill='#475569'>2°        4°        6°        8°       10°       12°   α</text>

  <!-- PANEL INFERIOR DRET: RECOMANACIONS ETSEIB -->
  <rect x='428' y='276' width='356' height='130' rx='8' fill='#eff6ff' stroke='#bfdbfe'/>
  <text x='606' y='296' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Valors Orientatius i Criteris d'Examen</text>
  <text x='442' y='318' font-size='11' fill='#0f172a'><tspan font-weight='700' fill='#b45309'>Desbast:</tspan> angle d'aresta <tspan font-weight='700' class='occlude-label'>β gran</tspan> (màxima robustesa).</text>
  <text x='442' y='338' font-size='11' fill='#0f172a'><tspan font-weight='700' fill='#047857'>Acabament:</tspan> <tspan font-weight='700' class='occlude-label'>α i γ prou grans</tspan> (tall net, poca força).</text>
  <text x='442' y='362' font-size='11' fill='#0f172a'><tspan font-weight='700'>Acer (800 MPa, metall dur):</tspan> <tspan class='occlude-label'>α = 5°–7°, γ = 4°–8°</tspan></text>
  <text x='442' y='382' font-size='11' fill='#0f172a'><tspan font-weight='700'>Alumini (metall dur):</tspan> <tspan class='occlude-label'>α = 8°–10°, γ = 10°–20°</tspan></text>
</svg>`,
      keyPoints: [
        "La suma dels tres angles ortogonals és sempre α + β + γ = 90°: augmentar γ o α redueix l'angle d'aresta β i debilita el fil.",
        "Un angle de despreniment negatiu (γ < 0) orienta la força de tall cap a l'interior de la plaqueta (treballa a compressió), ideal per a materials durs, talls interromputs i plaquetes reversibles de doble cara.",
        "L'angle d'incidència α té un òptim (≈ 8° en HSS): si és massa petit causa desgast per fregament amb la peça; si és massa gran debilita l'aresta (desgast per debilitat)."
      ],
      examTraps: [
        "Confondre desbast i acabament: en desbast interessa β gran (eina robusta), mentre que en acabament interessen α i γ grans.",
        "Pensar que γ < 0 redueix la força de tall: al contrari, γ negatiu augmenta la força de tall i la calor, però protegeix l'aresta en materials fràgils d'eina (ceràmica/metall dur).",
        "Oblidar que materials tous/dúctils com l'alumini requereixen angles α i γ molt més grans (γ = 10°–20°) que l'acer (γ = 4°–8°) per evitar l'adhesió."
      ]
    },
    {
      id: "m2_d2",
      title: "Desgast de les Eines (Cràter vs. Flanc) i Materials",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d2_arr' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
    <marker id='m2d2_arrB' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>MECANISMES DE DESGAST I MATERIALS D'EINES DE TALL</text>

  <!-- ESQUERRA: DESGAST CRATER VS FLANC -->
  <rect x='16' y='44' width='354' height='232' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='193' y='64' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Zones de Desgast: Cràter (KT) vs. Flanc (VB)</text>
  <!-- Perfil original de l'eina (discontinu) -->
  <polyline points='76,125 220,145' fill='none' stroke='#94a3b8' stroke-width='1.5' stroke-dasharray='4,3'/>
  <polyline points='76,125 96,245' fill='none' stroke='#94a3b8' stroke-width='1.5' stroke-dasharray='4,3'/>
  <!-- Cos real desgastat -->
  <path d='M84,126 L104,129 Q138,158 176,139 L220,145 L220,245 L96,245 L88,185 L84,126 Z' fill='#fde68a' stroke='#b45309' stroke-width='2'/>
  <!-- Zona crater resaltada -->
  <path d='M104,129 Q138,158 176,139 Z' fill='#fca5a5' stroke='#dc2626' stroke-width='1.5'/>
  <!-- Zona flanc resaltada -->
  <polygon points='76,125 84,126 88,185 86,185' fill='#93c5fd' stroke='#1d4ed8' stroke-width='1.5'/>
  <!-- Fletxes explicatives -->
  <line x1='150' y1='96' x2='140' y2='135' stroke='#dc2626' stroke-width='1.8' marker-end='url(#m2d2_arr)'/>
  <text x='155' y='92' font-size='11' font-weight='700' fill='#dc2626' class='occlude-label'>Desgast de CRÀTER (KT)</text>
  <text x='155' y='105' font-size='10' fill='#475569'>Cara de despreniment (Difusió + Abrasió)</text>

  <line x1='240' y1='180' x2='92' y2='160' stroke='#1d4ed8' stroke-width='1.8' marker-end='url(#m2d2_arrB)'/>
  <text x='244' y='178' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>Desgast de FLANC (VB)</text>
  <text x='244' y='191' font-size='10' fill='#475569'>Cara d'incidència (Abrasió)</text>
  <text x='244' y='204' font-size='10' fill='#475569'>Afecta precisió i rugositat</text>

  <!-- 4 mecanismes resum -->
  <rect x='28' y='252' width='330' height='18' rx='4' fill='#fef2f2' stroke='#fecaca'/>
  <text x='193' y='265' text-anchor='middle' font-size='10' font-weight='600' fill='#991b1b'>Mecanismes: Abrasió | Adhesió (dúctils) | Difusió (alta Tª) | Fatiga</text>

  <!-- DRETA: DIAGRAMA TENACITAT VS DURESA/VELOCITAT -->
  <rect x='382' y='44' width='402' height='232' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='583' y='64' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Compromís Duresa / Vc vs. Tenacitat dels Materials</text>
  <!-- Eixos -->
  <line x1='424' y1='248' x2='760' y2='248' stroke='#334155' stroke-width='1.8' marker-end='url(#m2d2_arrB)'/>
  <line x1='424' y1='248' x2='424' y2='78' stroke='#334155' stroke-width='1.8' marker-end='url(#m2d2_arrB)'/>
  <text x='595' y='266' text-anchor='middle' font-size='11' font-weight='700' fill='#334155'>Duresa, Resistència Tèrmica i Velocitat de Tall (vc) →</text>
  <text x='408' y='162' text-anchor='middle' font-size='11' font-weight='700' fill='#334155' transform='rotate(-90 408 162)'>Tenacitat (Impactes) →</text>

  <!-- Blocs materials en diagonal -->
  <rect x='438' y='88' width='86' height='34' rx='6' fill='#dbeafe' stroke='#2563eb' stroke-width='1.8'/>
  <text x='481' y='104' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af' class='occlude-label'>HSS</text>
  <text x='481' y='117' text-anchor='middle' font-size='9' fill='#1e3a8a'>Acer ràpid</text>

  <rect x='502' y='128' width='112' height='36' rx='6' fill='#dcfce7' stroke='#16a34a' stroke-width='2'/>
  <text x='558' y='144' text-anchor='middle' font-size='11' font-weight='700' fill='#166534' class='occlude-label'>Metall Dur (WC)</text>
  <text x='558' y='157' text-anchor='middle' font-size='9' fill='#15803d'>Millor equilibri + recobr.</text>

  <rect x='594' y='168' width='94' height='34' rx='6' fill='#fef3c7' stroke='#d97706' stroke-width='1.8'/>
  <text x='641' y='184' text-anchor='middle' font-size='11' font-weight='700' fill='#92400e' class='occlude-label'>Ceràmiques</text>
  <text x='641' y='197' text-anchor='middle' font-size='9' fill='#b45309'>Altíssima vc, fràgils</text>

  <rect x='662' y='206' width='104' height='34' rx='6' fill='#f3e8ff' stroke='#7c3aed' stroke-width='1.8'/>
  <text x='714' y='222' text-anchor='middle' font-size='11' font-weight='700' fill='#5b21b6' class='occlude-label'>CBN / Diamant</text>
  <text x='714' y='235' text-anchor='middle' font-size='9' fill='#6d28d9'>Màxima duresa</text>

  <!-- TAULA INFERIOR COMPARATIVA -->
  <rect x='16' y='288' width='768' height='118' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <rect x='16' y='288' width='768' height='24' rx='8' fill='#1e3a8a'/>
  <text x='90' y='304' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Material</text>
  <text x='240' y='304' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Estructura / Format</text>
  <text x='470' y='304' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Aplicació Principal</text>
  <text x='695' y='304' text-anchor='middle' font-size='11' font-weight='700' fill='#ffffff'>Limitació / Nota Clau</text>

  <text x='90' y='328' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e40af'>HSS</text>
  <text x='240' y='328' text-anchor='middle' font-size='10' fill='#334155'>Eines integrals (broques, freses)</text>
  <text x='470' y='328' text-anchor='middle' font-size='10' fill='#334155'>Talls interromputs, geometries complexes</text>
  <text x='695' y='328' text-anchor='middle' font-size='10' fill='#b91c1c' class='occlude-label'>Baixa Tª límit (~600 °C)</text>

  <line x1='24' y1='336' x2='776' y2='336' stroke='#f1f5f9'/>
  <text x='90' y='351' text-anchor='middle' font-size='10.5' font-weight='700' fill='#166534'>Metall Dur</text>
  <text x='240' y='351' text-anchor='middle' font-size='10' fill='#334155'>Plaquetes intercanviables + recobr.</text>
  <text x='470' y='351' text-anchor='middle' font-size='10' fill='#334155'>Ús general (acers, foses, Al)</text>
  <text x='695' y='351' text-anchor='middle' font-size='10' fill='#166534' class='occlude-label'>Recobriments: +duresa, -fricció</text>

  <line x1='24' y1='359' x2='776' y2='359' stroke='#f1f5f9'/>
  <text x='90' y='374' text-anchor='middle' font-size='10.5' font-weight='700' fill='#92400e'>Ceràmiques</text>
  <text x='240' y='374' text-anchor='middle' font-size='10' fill='#334155'>Al₂O₃ / Si₃N₄ (plaquetes)</text>
  <text x='470' y='374' text-anchor='middle' font-size='10' fill='#334155'>Acabament alta vc en foses i acers durs</text>
  <text x='695' y='374' text-anchor='middle' font-size='10' fill='#b91c1c' class='occlude-label'>Molt fràgils (no impactes)</text>

  <line x1='24' y1='382' x2='776' y2='382' stroke='#f1f5f9'/>
  <text x='90' y='397' text-anchor='middle' font-size='10.5' font-weight='700' fill='#5b21b6'>CBN / PCD</text>
  <text x='240' y='397' text-anchor='middle' font-size='10' fill='#334155'>Punta soldada (alt cost)</text>
  <text x='470' y='397' text-anchor='middle' font-size='10' fill='#334155'>CBN: acers trempats | PCD: Al, Cu, CFRP</text>
  <text x='695' y='397' text-anchor='middle' font-size='10' fill='#b91c1c' class='occlude-label'>PCD MAI en acers (difusió C-Fe)</text>
</svg>`,
      keyPoints: [
        "El desgast de flanc (VB) ocorre a la cara d'incidència sobretot per abrasió, mentre que el desgast de cràter (KT) ocorre a la cara de despreniment afavorit per la difusió a alta temperatura.",
        "Els carburs metàl·lics (metall dur) ofereixen la millor combinació de tenacitat i resistència al desgast; els recobriments (TiN, Al₂O₃) augmenten la duresa superficial, redueixen el fregament i resisteixen més temperatura.",
        "El diamant (PCD) s'aplica només a la punta pel seu alt cost i serveix per a materials no fèrrics abrasius, però mai per a acers per afinitat química (difusió del carboni amb el ferro)."
      ],
      examTraps: [
        "Pregunta real ETSEIB: afirmar que el desgast per abrasió a la cara d'incidència s'anomena desgast de cràter és FALS (el cràter sempre és a la cara de despreniment).",
        "Confondre adhesió i difusió: l'adhesió és enganxament físic de material dúctil a l'eina (tall recregut); la difusió és interacció a nivell molecular/atòmic afavorida per altes temperatures.",
        "Triar diamant o CBN com a 'millor combinació de tenacitat i resistència al desgast': són els més durs però molt fràgils; l'equilibri òptim són els carburs metàl·lics (metall dur)."
      ]
    },
    {
      id: "m2_d3",
      title: "Paràmetres de Tall (vc, a, p), Rugositat, Viruta i Fluids",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d3_arrR' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
    <marker id='m2d3_arrB' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>PARÀMETRES DE TALL, RUGOSITAT TEÒRICA, FERRITJA I FLUIDS</text>

  <!-- PANEL 1: ESQUEMA vc, a, p -->
  <rect x='16' y='44' width='290' height='186' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='161' y='63' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Cinemàtica del Tornejament</text>
  <!-- Cilindre D0 i Df -->
  <rect x='34' y='84' width='112' height='92' fill='#cbd5e1' stroke='#475569' stroke-width='1.5'/>
  <rect x='146' y='100' width='126' height='60' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/>
  <line x1='24' y1='130' x2='288' y2='130' stroke='#64748b' stroke-dasharray='6,3'/>
  <!-- Cota p -->
  <line x1='154' y1='84' x2='154' y2='100' stroke='#1d4ed8' stroke-width='2'/>
  <text x='162' y='96' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>p (mm)</text>
  <!-- Eina -->
  <polygon points='146,160 162,188 134,188' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/>
  <rect x='134' y='188' width='28' height='32' fill='#94a3b8' stroke='#334155'/>
  <!-- Vector avanc va -->
  <line x1='246' y1='186' x2='178' y2='186' stroke='#dc2626' stroke-width='2.5' marker-end='url(#m2d3_arrR)'/>
  <text x='214' y='202' text-anchor='middle' font-size='11' font-weight='700' fill='#dc2626' class='occlude-label'>va = a·n</text>
  <!-- Gir n i vc -->
  <path d='M52,98 A18,32 0 0,0 52,162' fill='none' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d3_arrR)'/>
  <text x='64' y='124' font-size='11' font-weight='700' fill='#dc2626' class='occlude-label'>n (rpm)</text>
  <text x='64' y='144' font-size='11' font-weight='700' fill='#1e40af' class='occlude-label'>vc = πDn/1000</text>
  <text x='161' y='222' text-anchor='middle' font-size='10' fill='#475569'>Secció ferritja: S = a · p [mm²]</text>

  <!-- PANEL 2: FORMULARI FORCES I POTENCIA -->
  <rect x='318' y='44' width='230' height='186' rx='8' fill='#eff6ff' stroke='#bfdbfe'/>
  <text x='433' y='63' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Forces, Potència i Temps</text>
  <text x='330' y='88' font-size='11' fill='#0f172a'>• Força de tall:</text>
  <text x='433' y='105' text-anchor='middle' font-size='12' font-weight='700' fill='#1d4ed8' class='occlude-label'>Fc = k · σt · a · p  [N]</text>
  <text x='433' y='120' text-anchor='middle' font-size='9.5' fill='#475569'>k ≈ 3 (elàstics/forjats) | k ≈ 5 (fosa)</text>
  <text x='330' y='142' font-size='11' fill='#0f172a'>• Potència tall i motor (η ≈ 0,7–0,8):</text>
  <text x='433' y='160' text-anchor='middle' font-size='12' font-weight='700' fill='#dc2626' class='occlude-label'>Pc = (Fc · vc) / 60000  [kW]</text>
  <text x='433' y='178' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0f172a' class='occlude-label'>Pm = Pc / η   |   MRR = p·a·vc</text>
  <text x='330' y='200' font-size='11' fill='#0f172a'>• Temps de tall (L inclou aproxim.):</text>
  <text x='433' y='218' text-anchor='middle' font-size='12' font-weight='700' fill='#047857' class='occlude-label'>tc = L / (a · n)  [min]</text>

  <!-- PANEL 3: RUGOSITAT TEORICA -->
  <rect x='560' y='44' width='224' height='186' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='672' y='63' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Rugositat Teòrica al Torn</text>
  <!-- Perfil de crestes -->
  <path d='M580,140 L580,112 Q606,136 632,112 Q658,136 684,112 Q710,136 736,112 L736,140 Z' fill='#bbf7d0' stroke='#15803d' stroke-width='1.8'/>
  <!-- Radi punta dibuixat -->
  <circle cx='658' cy='96' r='28' fill='none' stroke='#d97706' stroke-width='1.5' stroke-dasharray='3,2'/>
  <text x='658' y='92' text-anchor='middle' font-size='10.5' font-weight='700' fill='#b45309' class='occlude-label'>rε (radi punta)</text>
  <!-- Cota avanc a -->
  <line x1='632' y1='148' x2='684' y2='148' stroke='#dc2626' stroke-width='1.8'/>
  <text x='658' y='162' text-anchor='middle' font-size='11' font-weight='700' fill='#dc2626' class='occlude-label'>a (mm/volta)</text>
  <!-- Cota Rmax -->
  <line x1='746' y1='112' x2='746' y2='124' stroke='#1d4ed8' stroke-width='2'/>
  <text x='752' y='122' font-size='10' font-weight='700' fill='#1d4ed8'>Rmax</text>
  <!-- Formula -->
  <rect x='576' y='172' width='192' height='48' rx='6' fill='#fef3c7' stroke='#fcd34d'/>
  <text x='672' y='191' text-anchor='middle' font-size='12' font-weight='700' fill='#92400e' class='occlude-label'>Rmax ≈ a² / (8 · rε)</text>
  <text x='672' y='210' text-anchor='middle' font-size='11' font-weight='700' fill='#b45309' class='occlude-label'>Ra ≈ a² / (32 · rε)</text>

  <!-- PANEL INFERIOR ESQUERRA: FERRITJA I TRENCAVIRUTES -->
  <rect x='16' y='242' width='380' height='164' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='206' y='262' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Tipus de Ferritja i Control (Trencavirutes)</text>
  <rect x='28' y='272' width='112' height='78' rx='6' fill='#f0fdf4' stroke='#86efac'/>
  <text x='84' y='288' text-anchor='middle' font-size='10.5' font-weight='700' fill='#166534' class='occlude-label'>Contínua</text>
  <text x='84' y='304' text-anchor='middle' font-size='9.5' fill='#334155'>Mat. dúctils</text>
  <text x='84' y='318' text-anchor='middle' font-size='9.5' fill='#334155'>Alta vc, γ &gt; 0</text>
  <text x='84' y='334' text-anchor='middle' font-size='9' font-weight='700' fill='#b91c1c'>Cal trencavirutes!</text>

  <rect x='150' y='272' width='112' height='78' rx='6' fill='#fefce8' stroke='#fde047'/>
  <text x='206' y='288' text-anchor='middle' font-size='10.5' font-weight='700' fill='#854d0e' class='occlude-label'>Discontínua</text>
  <text x='206' y='304' text-anchor='middle' font-size='9.5' fill='#334155'>Mat. fràgils (fosa)</text>
  <text x='206' y='318' text-anchor='middle' font-size='9.5' fill='#334155'>Baixa vc, p gran</text>
  <text x='206' y='334' text-anchor='middle' font-size='9' font-weight='700' fill='#15803d'>Fàcil d'evacuar</text>

  <rect x='272' y='272' width='112' height='78' rx='6' fill='#fef2f2' stroke='#fca5a5'/>
  <text x='328' y='288' text-anchor='middle' font-size='10.5' font-weight='700' fill='#991b1b' class='occlude-label'>Tall Recregut</text>
  <text x='328' y='304' text-anchor='middle' font-size='9.5' fill='#334155'>Adhesió (BUE)</text>
  <text x='328' y='318' text-anchor='middle' font-size='9.5' fill='#334155'>Baixa vc + dúctil</text>
  <text x='328' y='334' text-anchor='middle' font-size='9' font-weight='700' fill='#b91c1c'>Empitjora Ra</text>

  <text x='206' y='372' text-anchor='middle' font-size='10' fill='#334155'><tspan font-weight='700'>Trencavirutes:</tspan> esglaó/ranura a la cara de despreniment que corba i trenca</text>
  <text x='206' y='387' text-anchor='middle' font-size='10' fill='#334155'>la ferritja llarga per evitar perills a l'operari i ratllades a la peça.</text>

  <!-- PANEL INFERIOR DRETA: FLUIDS DE TALL I REGIMS -->
  <rect x='408' y='242' width='376' height='164' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='596' y='262' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Fluids de Tall i Règims Òptims</text>
  <text x='422' y='284' font-size='10.5' fill='#0f172a'><tspan font-weight='700' fill='#1d4ed8'>Funcions:</tspan> 1) Refrigerar  2) Lubricar  3) Evacuar ferritja  4) Anticorrosió</text>
  <rect x='422' y='294' width='168' height='48' rx='5' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='506' y='310' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e40af' class='occlude-label'>Emulsions (Taladrina)</text>
  <text x='506' y='324' text-anchor='middle' font-size='9.5' fill='#334155'>Base aigua → + Refrigeració</text>
  <text x='506' y='336' text-anchor='middle' font-size='9.5' fill='#334155'>Ús: altes vc (tornejat, fresat)</text>

  <rect x='602' y='294' width='168' height='48' rx='5' fill='#fef3c7' stroke='#fcd34d'/>
  <text x='686' y='310' text-anchor='middle' font-size='10.5' font-weight='700' fill='#92400e' class='occlude-label'>Olis Purs de Tall</text>
  <text x='686' y='324' text-anchor='middle' font-size='9.5' fill='#334155'>Base oli → + Lubricació</text>
  <text x='686' y='336' text-anchor='middle' font-size='9.5' fill='#334155'>Ús: baixes vc (roscat, brotxat)</text>

  <rect x='422' y='350' width='348' height='46' rx='5' fill='#f8fafc' stroke='#cbd5e1'/>
  <text x='596' y='367' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0f172a'>Règims de Treball (Economia de Mecanització)</text>
  <text x='596' y='384' text-anchor='middle' font-size='10' fill='#334155' class='occlude-label'>Règim Econòmic (mínim cost CT) vs. Màxima Producció (mínim temps)</text>
</svg>`,
      keyPoints: [
        "La rugositat teòrica al torn depèn quadràticament de l'avanç i inversament del radi de punta: Rmax ≈ a²/(8·rε); reduir a la meitat l'avanç redueix la rugositat a una quarta part.",
        "La força de tall Fc = k·σt·a·p usa k ≈ 3 en materials elàstics (laminats/forjats) i k ≈ 5 en materials poc elàstics (fosa); la potència de motor Pm = Pc/η inclou el rendiment mecànic (η ≈ 0,7–0,8).",
        "Les emulsions (base aigua) prioritzen la refrigeració a altes vc, mentre que els olis purs prioritzen la lubricació a baixes velocitats i grans esforços (roscat)."
      ],
      examTraps: [
        "Oblidar el factor 1000 a vc = π·D·n/1000 o el factor 60·1000 a Pc = Fc·vc/60000 [kW] quan vc és en m/min.",
        "Multiplicar per η en lloc de dividir: la potència del motor sempre ha de ser MAJOR que la potència de tall (Pm = Pc / η).",
        "Confondre règim econòmic (cost mínim per peça) amb règim de màxima producció (temps mínim per peça): la vc de màxima producció és sempre superior a la vc econòmica."
      ]
    },
    {
      id: "m2_d4",
      title: "Operacions de Torn (Cilindrat, Refrentat, Ranurat/Tronzat, Roscat i 3 Cons)",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d4_arrR' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
    <marker id='m2d4_arrB' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>OPERACIONS DE TORNEJAMENT I 3 MÈTODES DE MECANITZACIÓ DE CONS</text>

  <!-- FILA SUPERIOR: 4 OPERACIONS CLAU -->
  <!-- 1. Cilindrat vs Refrentat -->
  <rect x='16' y='44' width='184' height='166' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='108' y='62' text-anchor='middle' font-size='11.5' font-weight='700' fill='#1e3a8a'>Cilindrat vs. Refrentat</text>
  <!-- Cilindrat -->
  <rect x='28' y='74' width='52' height='36' fill='#cbd5e1' stroke='#475569'/>
  <rect x='80' y='80' width='48' height='24' fill='#e2e8f0' stroke='#475569'/>
  <polygon points='80,104 88,118 74,118' fill='#fde68a' stroke='#b45309'/>
  <line x1='124' y1='114' x2='94' y2='114' stroke='#dc2626' stroke-width='2' marker-end='url(#m2d4_arrR)'/>
  <text x='134' y='96' font-size='9.5' font-weight='700' fill='#0f172a' class='occlude-label'>Cilindrat</text>
  <text x='134' y='108' font-size='9' fill='#475569'>a ∥ eix Z</text>
  <!-- Refrentat -->
  <rect x='28' y='132' width='68' height='36' fill='#cbd5e1' stroke='#475569'/>
  <line x1='22' y1='150' x2='112' y2='150' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <polygon points='96,162 110,170 110,156' fill='#fde68a' stroke='#b45309'/>
  <line x1='103' y1='188' x2='103' y2='168' stroke='#dc2626' stroke-width='2' marker-end='url(#m2d4_arrR)'/>
  <text x='120' y='148' font-size='9.5' font-weight='700' fill='#0f172a' class='occlude-label'>Refrentat</text>
  <text x='120' y='160' font-size='9' fill='#b91c1c'>vc → 0 al centre!</text>
  <text x='108' y='202' text-anchor='middle' font-size='9' fill='#475569'>CNC usa G96 (vc constant)</text>

  <!-- 2. Ranurat vs Tronzat -->
  <rect x='212' y='44' width='196' height='166' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='310' y='62' text-anchor='middle' font-size='11.5' font-weight='700' fill='#1e3a8a'>Ranurat vs. Tronzat (Segat)</text>
  <!-- Ranurat -->
  <path d='M224,78 L272,78 L272,94 L286,94 L286,78 L302,78 L302,126 L224,126 Z' fill='#cbd5e1' stroke='#475569'/>
  <rect x='273' y='118' width='12' height='30' fill='#fde68a' stroke='#b45309' stroke-width='1.5'/>
  <line x1='279' y1='168' x2='279' y2='152' stroke='#dc2626' stroke-width='2' marker-end='url(#m2d4_arrR)'/>
  <text x='263' y='184' text-anchor='middle' font-size='10' font-weight='700' fill='#0f172a' class='occlude-label'>Ranurat</text>
  <text x='263' y='198' text-anchor='middle' font-size='9' fill='#475569'>Fil recte (parcial)</text>
  <!-- Tronzat -->
  <path d='M322,78 L360,78 L374,102 L360,126 L322,126 Z' fill='#cbd5e1' stroke='#475569'/>
  <rect x='376' y='78' width='20' height='48' fill='#e2e8f0' stroke='#475569'/>
  <polygon points='362,126 376,102 376,148 362,148' fill='#fed7aa' stroke='#c2410c' stroke-width='1.5'/>
  <line x1='369' y1='168' x2='369' y2='152' stroke='#dc2626' stroke-width='2' marker-end='url(#m2d4_arrR)'/>
  <text x='362' y='184' text-anchor='middle' font-size='10' font-weight='700' fill='#b91c1c' class='occlude-label'>Tronzat (Segat)</text>
  <text x='362' y='198' text-anchor='middle' font-size='9' fill='#b91c1c'>Fil inclinat (sense punxa)</text>

  <!-- 3. Roscat -->
  <rect x='420' y='44' width='196' height='166' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='518' y='62' text-anchor='middle' font-size='11.5' font-weight='700' fill='#1e3a8a'>Roscat (Torn Convencional)</text>
  <!-- Peça roscada -->
  <rect x='436' y='78' width='90' height='36' fill='#cbd5e1' stroke='#475569'/>
  <polyline points='526,78 532,84 538,78 544,84 550,78 556,84 562,78 562,114 556,108 550,114 544,108 538,114 532,108 526,114' fill='#e2e8f0' stroke='#475569'/>
  <!-- Eina de roscar -->
  <polygon points='544,108 552,126 536,126' fill='#fde68a' stroke='#b45309' stroke-width='1.5'/>
  <!-- Eix de roscar (cargol patro) -->
  <rect x='436' y='140' width='162' height='12' fill='#c7d2fe' stroke='#4338ca'/>
  <text x='518' y='150' text-anchor='middle' font-size='8.5' font-weight='700' fill='#312e81'>Cargol patró (pas Ph, gir nh)</text>
  <!-- Formula roscat -->
  <rect x='434' y='162' width='168' height='40' rx='5' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='518' y='178' text-anchor='middle' font-size='11' font-weight='700' fill='#1d4ed8' class='occlude-label'>a = P  (avanç = pas)</text>
  <text x='518' y='195' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0f172a' class='occlude-label'>P / Ph = nh / n = z / zh</text>

  <!-- 4. Altres operacions -->
  <rect x='628' y='44' width='156' height='166' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='706' y='62' text-anchor='middle' font-size='11.5' font-weight='700' fill='#1e3a8a'>Altres Operacions</text>
  <text x='638' y='84' font-size='10' fill='#0f172a'><tspan font-weight='700' fill='#1d4ed8' class='occlude-label'>Mandrinat:</tspan></text>
  <text x='638' y='97' font-size='9.5' fill='#475569'>Cilindrat interior de forats</text>
  <text x='638' y='118' font-size='10' fill='#0f172a'><tspan font-weight='700' fill='#1d4ed8' class='occlude-label'>Foradat coaxial:</tspan></text>
  <text x='638' y='131' font-size='9.5' fill='#475569'>Gira peça; broca avança</text>
  <text x='638' y='152' font-size='10' fill='#0f172a'><tspan font-weight='700' fill='#1d4ed8' class='occlude-label'>Grafilat (moletejat):</tspan></text>
  <text x='638' y='165' font-size='9.5' fill='#475569'>Deformació plàstica</text>
  <text x='638' y='178' font-size='9.5' fill='#b91c1c'>(SENSE arrencament!)</text>
  <text x='638' y='198' font-size='9.5' fill='#475569'>Copiat: plantilla o CNC</text>

  <!-- FILA INFERIOR: 3 METODES DE CONS -->
  <rect x='16' y='222' width='768' height='184' rx='8' fill='#ffffff' stroke='#cbd5e1'/>
  <text x='400' y='242' text-anchor='middle' font-size='13' font-weight='700' fill='#1e3a8a'>3 MÈTODES DE MECANITZACIÓ DE CONS AL TORN CONVENCIONAL</text>

  <!-- Metode 1: Carro orientable -->
  <rect x='28' y='254' width='238' height='140' rx='6' fill='#f0fdf4' stroke='#86efac'/>
  <text x='147' y='272' text-anchor='middle' font-size='11' font-weight='700' fill='#166534' class='occlude-label'>1. Inclinació Carro (Xarrió)</text>
  <polygon points='54,288 124,298 124,322 54,332' fill='#cbd5e1' stroke='#475569'/>
  <line x1='42' y1='310' x2='142' y2='310' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <line x1='134' y1='340' x2='66' y2='328' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d4_arrR)'/>
  <text x='158' y='306' font-size='9.5' fill='#0f172a'>• Cons <tspan font-weight='700'>curts</tspan></text>
  <text x='158' y='321' font-size='9.5' fill='#0f172a'>• Qualsevol angle</text>
  <text x='158' y='336' font-size='9.5' fill='#0f172a'>• Ext. i interiors</text>
  <text x='147' y='366' text-anchor='middle' font-size='9.5' font-weight='700' fill='#b91c1c'>Limitació: avanç manual</text>
  <text x='147' y='380' text-anchor='middle' font-size='9' fill='#475569'>(cursa limitada del xarrió)</text>

  <!-- Metode 2: Contrapunt descentrat -->
  <rect x='281' y='254' width='238' height='140' rx='6' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='400' y='272' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af' class='occlude-label'>2. Desplaçament Contrapunt</text>
  <polygon points='304,296 420,304 420,320 304,328' fill='#cbd5e1' stroke='#475569'/>
  <polygon points='420,312 442,306 442,318' fill='#fde047' stroke='#a16207'/>
  <line x1='294' y1='312' x2='448' y2='312' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <line x1='424' y1='336' x2='324' y2='336' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d4_arrR)'/>
  <text x='400' y='354' text-anchor='middle' font-size='9.5' fill='#0f172a'>• Cons <tspan font-weight='700'>llargs</tspan> i <tspan font-weight='700'>petita conicitat</tspan></text>
  <text x='400' y='369' text-anchor='middle' font-size='9.5' fill='#0f172a'>• Avanç automàtic longitudinal</text>
  <text x='400' y='384' text-anchor='middle' font-size='9.5' font-weight='700' fill='#b91c1c'>Només exteriors entre punts!</text>

  <!-- Metode 3: Copiador / Regla guia -->
  <rect x='534' y='254' width='238' height='140' rx='6' fill='#fef3c7' stroke='#fcd34d'/>
  <text x='653' y='272' text-anchor='middle' font-size='11' font-weight='700' fill='#92400e' class='occlude-label'>3. Regla Copiadora / CNC</text>
  <polygon points='556,286 644,300 644,322 556,336' fill='#cbd5e1' stroke='#475569'/>
  <line x1='668' y1='290' x2='744' y2='306' stroke='#1d4ed8' stroke-width='3'/>
  <text x='706' y='286' text-anchor='middle' font-size='9' font-weight='700' fill='#1d4ed8'>Regla / Plantilla</text>
  <line x1='638' y1='336' x2='574' y2='324' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d4_arrR)'/>
  <text x='653' y='354' text-anchor='middle' font-size='9.5' fill='#0f172a'>• Cons <tspan font-weight='700'>llargs</tspan> i <tspan font-weight='700'>angles grans</tspan></text>
  <text x='653' y='369' text-anchor='middle' font-size='9.5' fill='#0f172a'>• Avanç automàtic, alta repetibilitat</text>
  <text x='653' y='384' text-anchor='middle' font-size='9.5' font-weight='700' fill='#166534'>En CNC: interpolació lineal X+Z</text>
</svg>`,
      keyPoints: [
        "En refrentat (escairat) a rpm constants, la velocitat de tall disminueix progressivament fins a 0 al centre de la peça; en torn CNC s'evita programant velocitat de tall constant (G96).",
        "L'eina de tronzar (segar) té el fil inclinat perquè la peça se separi per un punt controlat sense deixar punxa (tetó), a diferència de l'eina de ranurar que té el fil recte.",
        "Per mecanitzar cons en torn convencional: carro orientable (curts, qualsevol angle), contrapunt descentrat (llargs, angle petit, només exteriors entre punts) i copiador (llargs, angles grans)."
      ],
      examTraps: [
        "Confondre el grafilat (moletejat) amb una operació d'arrencament de ferritja: és una deformació plàstica per pressió amb rodets durs.",
        "Creure que el foradat al torn gira la broca: al torn convencional gira la peça i la broca (al contrapunt) només fa el moviment d'avanç axial coaxial.",
        "Aplicar la fórmula de roscat amb cargol patró (P/Ph = nh/n = z/zh) al torn CNC: aquesta relació d'engranatges és exclusiva del torn convencional."
      ]
    },
    {
      id: "m2_d5",
      title: "Fixació de Peces i Eines (P4: Arpes, Punts, Llunetes i Altura Punta)",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d5_arrR' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>FIXACIÓ DE PECES (P4) I POSICIONAMENT DE L'EINA AL TORN</text>

  <!-- BLOC SUPERIOR: FIXACIO DE PECES (4 sistemes) -->
  <!-- 3 arpes -->
  <rect x='16' y='44' width='182' height='152' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='107' y='62' text-anchor='middle' font-size='11' font-weight='700' fill='#1e3a8a' class='occlude-label'>Plat 3 Arpes (Universal)</text>
  <circle cx='107' cy='112' r='36' fill='#e2e8f0' stroke='#475569' stroke-width='1.8'/>
  <circle cx='107' cy='112' r='14' fill='#93c5fd' stroke='#1d4ed8' stroke-width='1.5'/>
  <!-- 3 arpes a 120 graus -->
  <rect x='101' y='78' width='12' height='20' fill='#334155'/>
  <rect x='76' y='118' width='18' height='10' fill='#334155' transform='rotate(-30 85 123)'/>
  <rect x='120' y='118' width='18' height='10' fill='#334155' transform='rotate(30 129 123)'/>
  <text x='107' y='166' text-anchor='middle' font-size='9.5' fill='#334155'>Autocentrant (ràpid)</text>
  <text x='107' y='180' text-anchor='middle' font-size='9.5' fill='#475569'>Peces cilíndriques / hexag.</text>

  <!-- 4 arpes -->
  <rect x='210' y='44' width='182' height='152' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='301' y='62' text-anchor='middle' font-size='11' font-weight='700' fill='#1e3a8a' class='occlude-label'>Plat 4 Arpes Independ.</text>
  <circle cx='301' cy='112' r='36' fill='#e2e8f0' stroke='#475569' stroke-width='1.8'/>
  <rect x='287' y='98' width='28' height='28' fill='#fde68a' stroke='#b45309' stroke-width='1.5'/>
  <!-- 4 arpes -->
  <rect x='296' y='78' width='10' height='20' fill='#334155'/>
  <rect x='296' y='126' width='10' height='20' fill='#334155'/>
  <rect x='267' y='107' width='20' height='10' fill='#334155'/>
  <rect x='315' y='107' width='20' height='10' fill='#334155'/>
  <text x='301' y='166' text-anchor='middle' font-size='9.5' fill='#334155'>Peces quadrades / excèntr.</text>
  <text x='301' y='180' text-anchor='middle' font-size='9.5' fill='#b91c1c'>Centrat lent (comparador)</text>

  <!-- Entre punts -->
  <rect x='404' y='44' width='186' height='152' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='497' y='62' text-anchor='middle' font-size='11' font-weight='700' fill='#1e3a8a' class='occlude-label'>Muntatge Entre Punts</text>
  <!-- Plat arrossegament + brida -->
  <rect x='418' y='84' width='12' height='56' fill='#475569'/>
  <polygon points='430,104 446,112 430,120' fill='#fde047' stroke='#a16207'/>
  <rect x='446' y='100' width='96' height='24' fill='#cbd5e1' stroke='#475569'/>
  <polygon points='558,104 542,112 558,120' fill='#fde047' stroke='#a16207'/>
  <rect x='558' y='98' width='18' height='28' fill='#64748b'/>
  <line x1='412' y1='112' x2='582' y2='112' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <text x='497' y='146' text-anchor='middle' font-size='9' fill='#475569'>Punt fix + Brida + Contrapunt giratori</text>
  <text x='497' y='166' text-anchor='middle' font-size='9.5' font-weight='700' fill='#166534'>Màxima concentricitat</text>
  <text x='497' y='180' text-anchor='middle' font-size='9.5' fill='#334155'>Permet desmuntar i remuntar</text>

  <!-- Llunetes -->
  <rect x='602' y='44' width='182' height='152' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='693' y='62' text-anchor='middle' font-size='11' font-weight='700' fill='#1e3a8a' class='occlude-label'>Llunetes (Fixa i Mòbil)</text>
  <circle cx='693' cy='112' r='32' fill='none' stroke='#475569' stroke-width='5'/>
  <circle cx='693' cy='112' r='11' fill='#cbd5e1' stroke='#334155' stroke-width='1.5'/>
  <!-- 3 suports de lluneta -->
  <line x1='693' y1='80' x2='693' y2='101' stroke='#dc2626' stroke-width='4'/>
  <line x1='666' y1='128' x2='683' y2='118' stroke='#dc2626' stroke-width='4'/>
  <line x1='720' y1='128' x2='703' y2='118' stroke='#dc2626' stroke-width='4'/>
  <text x='693' y='164' text-anchor='middle' font-size='9.5' font-weight='700' fill='#b45309'>Peces esveltes (L/D gran)</text>
  <text x='693' y='179' text-anchor='middle' font-size='9.5' fill='#334155'>Eviten flexió i vibracions</text>

  <!-- BLOC INFERIOR ESQUERRA: ALTURA DE LA PUNTA DE L'EINA -->
  <rect x='16' y='208' width='488' height='198' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <text x='260' y='228' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Altura de la Punta de l'Eina Respecte l'Eix de Gir</text>

  <!-- 1. A l'altura (correcte) -->
  <circle cx='80' cy='292' r='32' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/>
  <line x1='40' y1='292' x2='156' y2='292' stroke='#16a34a' stroke-width='1.2' stroke-dasharray='4,2'/>
  <polygon points='112,292 152,296 152,310 116,310' fill='#fde68a' stroke='#b45309' stroke-width='1.5'/>
  <text x='96' y='252' text-anchor='middle' font-size='10.5' font-weight='700' fill='#166534' class='occlude-label'>A l'eix (Nominal)</text>
  <text x='96' y='342' text-anchor='middle' font-size='10' font-weight='700' fill='#166534' class='occlude-label'>γ = γ₀ , α = α₀</text>
  <text x='96' y='358' text-anchor='middle' font-size='9' fill='#334155'>Obligatori en refrentat</text>
  <text x='96' y='371' text-anchor='middle' font-size='9' fill='#334155'>i tronzat (sense tetó)</text>

  <!-- 2. Per sobre (desbast) -->
  <line x1='176' y1='242' x2='176' y2='392' stroke='#e2e8f0'/>
  <circle cx='242' cy='292' r='32' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/>
  <line x1='202' y1='292' x2='318' y2='292' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <polygon points='272,276 312,280 312,294 276,294' fill='#fed7aa' stroke='#c2410c' stroke-width='1.5'/>
  <text x='258' y='252' text-anchor='middle' font-size='10.5' font-weight='700' fill='#b45309' class='occlude-label'>Per sobre l'eix</text>
  <text x='258' y='342' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309' class='occlude-label'>γ &gt; γ₀ , α &lt; α₀</text>
  <text x='258' y='358' text-anchor='middle' font-size='9' fill='#334155'>Apte per a DESBAST</text>
  <text x='258' y='371' text-anchor='middle' font-size='9' fill='#b91c1c'>(α massa petit = frega)</text>

  <!-- 3. Per sota (acabament) -->
  <line x1='338' y1='242' x2='338' y2='392' stroke='#e2e8f0'/>
  <circle cx='404' cy='292' r='32' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/>
  <line x1='364' y1='292' x2='480' y2='292' stroke='#94a3b8' stroke-dasharray='4,2'/>
  <polygon points='434,308 474,312 474,326 438,326' fill='#dbeafe' stroke='#1d4ed8' stroke-width='1.5'/>
  <text x='420' y='252' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1d4ed8' class='occlude-label'>Per sota l'eix</text>
  <text x='420' y='342' text-anchor='middle' font-size='10' font-weight='700' fill='#1d4ed8' class='occlude-label'>γ &lt; γ₀ , α &gt; α₀</text>
  <text x='420' y='358' text-anchor='middle' font-size='9' fill='#334155'>Apte per a ACABAMENT</text>
  <text x='420' y='371' text-anchor='middle' font-size='9' fill='#475569'>(eina tendeix a apartar-se)</text>

  <!-- BLOC INFERIOR DRETA: VOLADIS I FIXACIO CNC -->
  <rect x='516' y='208' width='268' height='198' rx='8' fill='#eff6ff' stroke='#bfdbfe'/>
  <text x='650' y='228' text-anchor='middle' font-size='12' font-weight='700' fill='#1e3a8a'>Voladís Mínim i Fixació d'Eines</text>
  <!-- Esquema voladis -->
  <circle cx='556' cy='276' r='22' fill='#cbd5e1' stroke='#475569'/>
  <rect x='578' y='268' width='62' height='16' fill='#fde68a' stroke='#b45309'/>
  <rect x='590' y='284' width='50' height='26' fill='#64748b' stroke='#334155'/>
  <text x='584' y='316' text-anchor='middle' font-size='10' font-weight='700' fill='#166534' class='occlude-label'>b mínim ✓</text>
  <text x='652' y='264' font-size='10' fill='#0f172a'>• Eina ⊥ a l'eix de gir</text>
  <text x='652' y='280' font-size='10' fill='#0f172a'>• <tspan font-weight='700'>Minimitzar voladís (b)</tspan></text>
  <text x='652' y='296' font-size='10' fill='#0f172a'>  per evitar vibracions</text>
  <line x1='528' y1='326' x2='772' y2='326' stroke='#bfdbfe'/>
  <text x='528' y='345' font-size='10.5' font-weight='700' fill='#1e40af'>Porta-eines habituals:</text>
  <text x='528' y='362' font-size='10' fill='#0f172a'>• <tspan font-weight='700'>Convencional:</tspan> torreta fixa/giratòria</text>
  <text x='528' y='378' font-size='10' fill='#0f172a'>• <tspan font-weight='700'>CNC:</tspan> torreta automàtica modular</text>
  <text x='540' y='394' font-size='10' font-weight='700' fill='#dc2626' class='occlude-label'>VDI (DIN 69880) / BOT (Bolt-On)</text>
</svg>`,
      keyPoints: [
        "El plat de 3 arpes és autocentrant (ràpid, per peces cilíndriques/hexagonals), el de 4 arpes independents fixa peces asimètriques o excèntriques, i el muntatge entre punts dona la màxima concentricitat.",
        "L'eina ha d'estar fixada perpendicularment a l'eix i amb el mínim voladís (b) possible per evitar flexions i vibracions; en torn CNC s'usen porta-eines modulars VDI o BOT.",
        "Col·locar la punta per sobre de l'eix augmenta γ i redueix α (apte per desbast); per sota redueix γ i augmenta α (apte per acabament); per refrentar i tronzar ha d'estar exactament a l'eix."
      ],
      examTraps: [
        "Invertir l'efecte de l'altura de la punta en cilindrat exterior: per SOBRE l'eix dona γ > γ₀ i α < α₀ (desbast), mentre que per SOTA dona γ < γ₀ i α > α₀ (acabament).",
        "Confondre la funció de la lluneta: s'usa per suportar peces esveltes (gran relació L/D) que flectirien sota la força de tall, no per centrar peces asimètriques.",
        "Oblidar que en muntatge entre punts cal una brida i un plat d'arrossegament per transmetre el parell de gir a la peça, ja que el punt fix per si sol no l'arrossega."
      ]
    },
    {
      id: "m2_d6",
      title: "Tipus de Torns (Universal, Revòlver, Automàtic, a l'Aire, Vertical i CNC + Eix Y)",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <defs>
    <marker id='m2d6_arr' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#1d4ed8'/>
    </marker>
    <marker id='m2d6_arrR' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'>
      <path d='M0,1 L9,5 L0,9 z' fill='#dc2626'/>
    </marker>
  </defs>
  <rect x='0' y='0' width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <text x='400' y='28' text-anchor='middle' font-size='16' font-weight='700' fill='#0f172a'>CLASSIFICACIÓ DE TORNS CONVENCIONALS I CENTRES DE TORNEJAT CNC</text>

  <!-- FILA 1: TORNS CONVENCIONALS I ESPECIALS -->
  <!-- Universal -->
  <rect x='16' y='44' width='184' height='136' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <rect x='16' y='44' width='184' height='22' rx='6' fill='#dbeafe'/>
  <text x='108' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af' class='occlude-label'>1. Universal / Paral·lel</text>
  <text x='26' y='84' font-size='10' fill='#0f172a'>• Contrapunt + xarrió</text>
  <text x='26' y='100' font-size='10' fill='#0f172a'>• Màxima flexibilitat manual</text>
  <text x='26' y='116' font-size='10' fill='#0f172a'>• Tallers petits, prototips</text>
  <text x='108' y='162' text-anchor='middle' font-size='10' font-weight='700' fill='#1d4ed8'>Sèries: Unitàries / Curtes</text>

  <!-- Revolver -->
  <rect x='212' y='44' width='184' height='136' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <rect x='212' y='44' width='184' height='22' rx='6' fill='#dcfce7'/>
  <text x='304' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#166534' class='occlude-label'>2. Torn Revòlver</text>
  <text x='222' y='84' font-size='10' fill='#0f172a'>• Torreta giratòria multi-eina</text>
  <text x='222' y='100' font-size='10' fill='#0f172a'>• Alimentació des de barra</text>
  <text x='222' y='116' font-size='10' fill='#0f172a'>• Sense contrapunt clàssic</text>
  <text x='304' y='162' text-anchor='middle' font-size='10' font-weight='700' fill='#166534'>Sèries: Mitjanes / Llargues</text>

  <!-- Automatic -->
  <rect x='408' y='44' width='184' height='136' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <rect x='408' y='44' width='184' height='22' rx='6' fill='#fef3c7'/>
  <text x='500' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#92400e' class='occlude-label'>3. Torn Automàtic</text>
  <text x='418' y='84' font-size='10' fill='#0f172a'>• Sense operari (lleves/CNC)</text>
  <text x='418' y='100' font-size='10' fill='#0f172a'>• <tspan font-weight='700'>Multifus:</tspan> vàries peces</text>
  <text x='418' y='114' font-size='10' fill='#0f172a'>  alhora en fases consecutives</text>
  <text x='418' y='132' font-size='9.5' fill='#475569'>• Capçal mòbil (suís): esveltes</text>
  <text x='500' y='162' text-anchor='middle' font-size='10' font-weight='700' fill='#b45309'>Sèries: Molt Llargues</text>

  <!-- A l'aire vs Vertical -->
  <rect x='604' y='44' width='180' height='136' rx='8' fill='#ffffff' stroke='#e2e8f0'/>
  <rect x='604' y='44' width='180' height='22' rx='6' fill='#f3e8ff'/>
  <text x='694' y='59' text-anchor='middle' font-size='11' font-weight='700' fill='#5b21b6' class='occlude-label'>4. A l'Aire vs. Vertical</text>
  <text x='614' y='82' font-size='10' font-weight='700' fill='#7c3aed'>A l'aire (frontal):</text>
  <text x='614' y='96' font-size='9.5' fill='#334155'>• Ø molt gran, L curta</text>
  <text x='614' y='110' font-size='9.5' fill='#334155'>• Eix horitzontal, sense contrap.</text>
  <line x1='614' y1='118' x2='774' y2='118' stroke='#e2e8f0'/>
  <text x='614' y='134' font-size='10' font-weight='700' fill='#5b21b6'>Vertical (plat horitz.):</text>
  <text x='614' y='148' font-size='9.5' fill='#334155'>• <tspan font-weight='700'>Gran pes</tspan> i grans Ø</text>
  <text x='614' y='162' font-size='9.5' fill='#334155'>• Recolzada al terra (gravetat)</text>

  <!-- FILA 2: TORN CNC vs CENTRE DE TORNEJAT + EIX Y -->
  <rect x='16' y='194' width='768' height='212' rx='8' fill='#ffffff' stroke='#cbd5e1'/>
  <text x='400' y='214' text-anchor='middle' font-size='13' font-weight='700' fill='#1e3a8a'>EVOLUCIÓ CNC: TORN 2 EIXOS → CENTRE DE TORNEJAT (EIX C, Y I DOBLE CAPÇAL)</text>

  <!-- Esquema eixos CNC amb eix Y i C -->
  <rect x='28' y='226' width='272' height='168' rx='6' fill='#f8fafc' stroke='#cbd5e1'/>
  <text x='164' y='244' text-anchor='middle' font-size='11' font-weight='700' fill='#0f172a'>Cinemàtica Centre de Tornejat</text>
  <!-- Capcal + Peca -->
  <rect x='42' y='278' width='44' height='68' fill='#475569' rx='3'/>
  <rect x='86' y='292' width='80' height='40' fill='#cbd5e1' stroke='#334155' stroke-width='1.5'/>
  <!-- Eix Z -->
  <line x1='86' y1='312' x2='245' y2='312' stroke='#1d4ed8' stroke-width='2.2' marker-end='url(#m2d6_arr)'/>
  <text x='254' y='316' font-size='12' font-weight='700' fill='#1d4ed8' class='occlude-label'>Z</text>
  <!-- Eix X -->
  <line x1='190' y1='312' x2='190' y2='258' stroke='#dc2626' stroke-width='2.2' marker-end='url(#m2d6_arrR)'/>
  <text x='190' y='252' text-anchor='middle' font-size='12' font-weight='700' fill='#dc2626' class='occlude-label'>X</text>
  <!-- Eix Y (perpendicular) -->
  <line x1='190' y1='312' x2='228' y2='350' stroke='#059669' stroke-width='2.2' marker-end='url(#m2d6_arr)'/>
  <text x='238' y='362' font-size='12' font-weight='700' fill='#059669' class='occlude-label'>Y (fresat)</text>
  <!-- Eix C (gir controlat capcal) -->
  <path d='M104,282 A14,30 0 0,0 104,342' fill='none' stroke='#7c3aed' stroke-width='2.2' marker-end='url(#m2d6_arrR)'/>
  <text x='124' y='282' font-size='11' font-weight='700' fill='#7c3aed' class='occlude-label'>C (angular)</text>
  <text x='164' y='384' text-anchor='middle' font-size='9.5' fill='#475569'>Torreta amb eines motoritzades</text>

  <!-- Comparativa caracteristiques -->
  <rect x='314' y='226' width='222' height='168' rx='6' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='425' y='246' text-anchor='middle' font-size='11' font-weight='700' fill='#1e40af'>Torn CNC (2 eixos: X, Z)</text>
  <text x='324' y='268' font-size='10' fill='#0f172a'>✓ vc variable contínua (G96)</text>
  <text x='324' y='286' font-size='10' fill='#0f172a'>✓ Geometries complexes (cons, radis)</text>
  <text x='324' y='304' font-size='10' fill='#0f172a'>✓ Reducció temps morts i defectes</text>
  <text x='324' y='322' font-size='10' fill='#0f172a'>✓ Més seguretat (tancament) i qualitat</text>
  <line x1='324' y1='334' x2='524' y2='334' stroke='#bfdbfe'/>
  <text x='324' y='352' font-size='10' fill='#b91c1c'>✗ Major inversió inicial</text>
  <text x='324' y='368' font-size='10' fill='#b91c1c'>✗ Manteniment i formació (CAD/CAM)</text>

  <rect x='548' y='226' width='224' height='168' rx='6' fill='#f0fdf4' stroke='#86efac'/>
  <text x='660' y='246' text-anchor='middle' font-size='11' font-weight='700' fill='#166534'>Centre de Tornejat Avançat</text>
  <text x='558' y='268' font-size='10' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>Eines motoritzades + Eix C:</tspan></text>
  <text x='566' y='282' font-size='9.5' fill='#334155'>Foradat NO coaxial i fresat bàsic</text>
  <text x='558' y='302' font-size='10' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>Eix Y:</tspan> fresat fora d'eix (cares</text>
  <text x='566' y='316' font-size='9.5' fill='#334155'>planes, xaveters, forats descentrats)</text>
  <text x='558' y='336' font-size='10' fill='#0f172a'>• <tspan font-weight='700' class='occlude-label'>Doble capçal (sub-spindle):</tspan></text>
  <text x='566' y='350' font-size='9.5' fill='#334155'>Mecanitza les 2 cares en 1 màquina</text>
  <text x='558' y='370' font-size='10' fill='#0f172a'>• Calibrat, control vida eina i càrrega</text>
  <text x='566' y='384' font-size='9.5' fill='#334155'>automàtica de peces</text>
</svg>`,
      keyPoints: [
        "El torn a l'aire (eix horitzontal, sense contrapunt) és per a peces de gran diàmetre i longitud curta; el torn vertical (plat horitzontal) és per a peces de gran pes i grans dimensions recolzades per gravetat.",
        "Un centre de tornejat supera un torn CNC de 2 eixos afegint eines motoritzades i eix C (foradat no coaxial), control de vida d'eina, calibrat i canvi automàtic de peces.",
        "Afegir eix Y dona plena flexibilitat en fresat descentrat; afegir doble capçal permet mecanitzar les dues estacades (cares) de la peça sense intervenció manual (i 2 peces alhora amb doble torreta)."
      ],
      examTraps: [
        "Confondre torn a l'aire i torn vertical: tots dos mecanitzen grans diàmetres, però el vertical s'escull quan el PES és molt elevat per evitar flexions i facilitar la fixació al plat horitzontal.",
        "Confondre torn automàtic multifus amb centre de tornejat de doble capçal: el multifus mecanitza tantes peces com fusos simultàniament en fases consecutives per a sèries molt llargues.",
        "Pensar que un torn CNC estàndard (X, Z) pot fer forats fora de l'eix de revolució: per això calen eines motoritzades + eix C (i idealment eix Y)."
      ]
    }
  ],
  questions: []
});
