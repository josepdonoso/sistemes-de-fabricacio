window.SF_MODULES = window.SF_MODULES || [];
window.SF_MODULES.push({
  id: "mod5",
  title: "T6–T8: Deformació Plàstica, Plàstics i Fabricació Additiva",
  topics: "T6, T7, T8, P5",
  diagrams: [
    {
      id: "m5_d1",
      title: "Forja: Gra, Fibrat, Estampes i Martells vs. Premses",
      subtopic: "T6 · Forja",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T6 · FORJA: Gra, Fibrat, Tipus d'Estampa i Martells vs. Premses</text>

  <!-- PANEL 1: GRA I RECRISTAL·LITZACIO -->
  <rect x='14' y='52' width='250' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='71' fill='#0f172a' font-size='12' font-weight='700'>1. Afí de gra i Recristal·lització</text>
  
  <!-- Cercle 1: Fred -->
  <circle cx='58' cy='116' r='28' fill='#eff6ff' stroke='#2563eb' stroke-width='1.5'/>
  <path d='M33 108 Q58 102 83 108 M31 116 Q58 112 85 116 M34 124 Q58 120 82 124 M45 92 L50 105 M68 92 L64 106 M48 122 L44 139' stroke='#1d4ed8' stroke-width='1.2' fill='none'/>
  <text x='58' y='158' text-anchor='middle' fill='#1e40af' font-size='10' font-weight='600' class='occlude-label'>Treball en fred</text>
  <text x='58' y='170' text-anchor='middle' fill='#64748b' font-size='9'>Grans allargats</text>

  <!-- Fletxa 1 -->
  <path d='M91 116 L108 116' stroke='#475569' stroke-width='1.8'/>
  <polygon points='108,112 115,116 108,120' fill='#475569'/>
  <text x='101' y='108' text-anchor='middle' fill='#dc2626' font-size='8.5' font-weight='700'>T≥Trec</text>

  <!-- Cercle 2: Recristal·litzacio -->
  <circle cx='146' cy='116' r='28' fill='#ecfdf5' stroke='#059669' stroke-width='1.5'/>
  <g stroke='#047857' stroke-width='1' fill='none'>
    <polygon points='132,102 142,98 145,108 135,112'/>
    <polygon points='145,98 158,100 156,110 145,108'/>
    <polygon points='124,114 135,112 138,122 126,125'/>
    <polygon points='138,112 150,110 152,122 138,122'/>
    <polygon points='152,110 166,112 165,123 152,122'/>
    <polygon points='132,124 146,122 148,136 136,136'/>
    <polygon points='148,122 160,124 158,135 148,136'/>
  </g>
  <text x='146' y='158' text-anchor='middle' fill='#047857' font-size='10' font-weight='600' class='occlude-label'>Recristal·lització</text>
  <text x='146' y='170' text-anchor='middle' fill='#64748b' font-size='9'>Grans fins equiaxials</text>

  <!-- Fletxa 2 -->
  <path d='M178 116 L193 116' stroke='#475569' stroke-width='1.8'/>
  <polygon points='193,112 200,116 193,120' fill='#475569'/>

  <!-- Cercle 3: Creixement -->
  <circle cx='229' cy='116' r='26' fill='#fef2f2' stroke='#dc2626' stroke-width='1.5'/>
  <path d='M210 100 L229 116 L248 98 M229 116 L226 142 M204 122 L229 116 L252 126' stroke='#b91c1c' stroke-width='1.2' fill='none'/>
  <text x='229' y='158' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='600' class='occlude-label'>Creixement gra</text>
  <text x='229' y='170' text-anchor='middle' fill='#64748b' font-size='9'>Excés T o temps</text>

  <rect x='24' y='184' width='230' height='34' rx='5' fill='#f1f5f9' stroke='#cbd5e1'/>
  <text x='139' y='198' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700'>Reducció de forja: R = S0 / Sf ≥ 4</text>
  <text x='139' y='211' text-anchor='middle' fill='#475569' font-size='9'>Volum constant · Acer forjable: C &lt; 0,6%</text>

  <!-- PANEL 2: FIBRAT -->
  <rect x='274' y='52' width='240' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='284' y='71' fill='#0f172a' font-size='12' font-weight='700'>2. Fibrat: Mecanitzada vs. Forjada</text>

  <!-- Mecanitzada -->
  <text x='334' y='92' text-anchor='middle' fill='#b91c1c' font-size='10.5' font-weight='700' class='occlude-label'>Peça mecanitzada</text>
  <path d='M290 100 L378 100 L378 124 L350 124 L350 165 L318 165 L318 124 L290 124 Z' fill='#fee2e2' stroke='#991b1b' stroke-width='1.5'/>
  <g stroke='#dc2626' stroke-width='1' stroke-dasharray='4,2'>
    <line x1='292' y1='107' x2='376' y2='107'/>
    <line x1='292' y1='115' x2='376' y2='115'/>
    <line x1='320' y1='132' x2='348' y2='132'/>
    <line x1='320' y1='144' x2='348' y2='144'/>
    <line x1='320' y1='156' x2='348' y2='156'/>
  </g>
  <text x='334' y='182' text-anchor='middle' fill='#7f1d1d' font-size='9'>Fibres tallades</text>
  <text x='334' y='194' text-anchor='middle' fill='#64748b' font-size='8.5'>Dèbil a fatiga i tallant</text>

  <!-- Forjada -->
  <text x='452' y='92' text-anchor='middle' fill='#047857' font-size='10.5' font-weight='700' class='occlude-label'>Peça forjada</text>
  <path d='M408 100 L496 100 L496 124 L468 124 L468 165 L436 165 L436 124 L408 124 Z' fill='#d1fae5' stroke='#065f46' stroke-width='1.5'/>
  <g stroke='#059669' stroke-width='1.2' fill='none'>
    <path d='M410 106 L494 106'/>
    <path d='M410 113 Q442 113 442 126 L442 163'/>
    <path d='M494 113 Q462 113 462 126 L462 163'/>
    <path d='M452 106 L452 163'/>
  </g>
  <text x='452' y='182' text-anchor='middle' fill='#065f46' font-size='9' class='occlude-label'>Fibrat continu</text>
  <text x='452' y='194' text-anchor='middle' fill='#64748b' font-size='8.5'>Reforça zones crítiques</text>

  <text x='394' y='216' text-anchor='middle' fill='#334155' font-size='9' font-style='italic'>Orientació d'inclusions paral·lela al contorn</text>

  <!-- PANEL 3: MARTELLS VS PREMSES -->
  <rect x='524' y='52' width='262' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='534' y='71' fill='#0f172a' font-size='12' font-weight='700'>3. Martells vs. Premses</text>

  <!-- Martell -->
  <rect x='534' y='82' width='116' height='134' rx='6' fill='#fff7ed' stroke='#f97316' stroke-width='1.2'/>
  <text x='592' y='99' text-anchor='middle' fill='#c2410c' font-size='11' font-weight='700' class='occlude-label'>Martells</text>
  <text x='592' y='115' text-anchor='middle' fill='#431407' font-size='9.5'>• Per impacte (Ec)</text>
  <text x='592' y='130' text-anchor='middle' fill='#431407' font-size='9.5'>• Alta velocitat</text>
  <text x='592' y='145' text-anchor='middle' fill='#431407' font-size='9.5'>• Deformació més</text>
  <text x='592' y='157' text-anchor='middle' fill='#431407' font-size='9.5'>  superficial</text>
  <text x='592' y='173' text-anchor='middle' fill='#431407' font-size='9.5'>• Caiguda lliure /</text>
  <text x='592' y='185' text-anchor='middle' fill='#431407' font-size='9.5'>  doble efecte</text>
  <text x='592' y='204' text-anchor='middle' fill='#9a3412' font-size='9' font-weight='600'>Més econòmics</text>

  <!-- Premsa -->
  <rect x='660' y='82' width='116' height='134' rx='6' fill='#eef2ff' stroke='#6366f1' stroke-width='1.2'/>
  <text x='718' y='99' text-anchor='middle' fill='#3730a3' font-size='11' font-weight='700' class='occlude-label'>Premses</text>
  <text x='718' y='115' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>• Pressió gradual</text>
  <text x='718' y='130' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>• Baixa velocitat</text>
  <text x='718' y='145' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>• Deformació</text>
  <text x='718' y='157' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>  homogènia (nucli)</text>
  <text x='718' y='173' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>• Mecàniques /</text>
  <text x='718' y='185' text-anchor='middle' fill='#1e1b4b' font-size='9.5'>  hidràuliques</text>
  <text x='718' y='204' text-anchor='middle' fill='#3730a3' font-size='9' font-weight='600'>Millor precisió</text>

  <!-- PANEL 4: TIPUS DE FORJA (BOTTOM) -->
  <rect x='14' y='236' width='772' height='172' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='255' fill='#0f172a' font-size='12' font-weight='700'>4. Comparativa de Tipus de Forja</text>

  <!-- A: Forja lliure -->
  <rect x='26' y='265' width='236' height='132' rx='6' fill='#f8fafc' stroke='#94a3b8'/>
  <text x='144' y='282' text-anchor='middle' fill='#0f172a' font-size='11' font-weight='700' class='occlude-label'>Forja Lliure</text>
  <!-- Dibuix forja lliure -->
  <rect x='94' y='292' width='100' height='14' fill='#64748b'/>
  <path d='M118 306 Q110 318 118 330 L170 330 Q178 318 170 306 Z' fill='#f59e0b' stroke='#b45309' stroke-width='1.5'/>
  <rect x='94' y='330' width='100' height='14' fill='#64748b'/>
  <path d='M144 285 L144 291' stroke='#dc2626' stroke-width='2'/>
  <text x='144' y='361' text-anchor='middle' fill='#334155' font-size='9.5'>Sense restricció lateral (abarrilament)</text>
  <text x='144' y='374' text-anchor='middle' fill='#475569' font-size='9'>Utillatge barat · Preformes / peces senzilles</text>
  <text x='144' y='387' text-anchor='middle' fill='#475569' font-size='9'>Toleràncies baixes</text>

  <!-- B: Estampa oberta (amb rebava) -->
  <rect x='282' y='265' width='236' height='132' rx='6' fill='#f8fafc' stroke='#94a3b8'/>
  <text x='400' y='282' text-anchor='middle' fill='#0f172a' font-size='11' font-weight='700' class='occlude-label'>Estampa Oberta (amb rebava)</text>
  <!-- Dibuix estampa oberta -->
  <path d='M345 292 L455 292 L455 314 L432 314 L424 303 L376 303 L368 314 L345 314 Z' fill='#64748b'/>
  <path d='M345 344 L455 344 L455 322 L432 322 L424 333 L376 333 L368 322 L345 322 Z' fill='#64748b'/>
  <path d='M355 316 L369 316 L377 305 L423 305 L431 316 L445 316 L445 320 L431 320 L423 331 L377 331 L369 320 L355 320 Z' fill='#f59e0b' stroke='#b45309' stroke-width='1.2'/>
  <text x='459' y='321' fill='#dc2626' font-size='9' font-weight='700' class='occlude-label'>Rebava</text>
  <text x='400' y='361' text-anchor='middle' fill='#334155' font-size='9.5'>La rebava assegura l'ompliment total</text>
  <text x='400' y='374' text-anchor='middle' fill='#475569' font-size='9'>Geometries complexes · Automatitzable</text>
  <text x='400' y='387' text-anchor='middle' fill='#b91c1c' font-size='9'>Cal operació posterior de desbarbat</text>

  <!-- C: Estampa tancada (sense rebava) -->
  <rect x='538' y='265' width='236' height='132' rx='6' fill='#f8fafc' stroke='#94a3b8'/>
  <text x='656' y='282' text-anchor='middle' fill='#0f172a' font-size='11' font-weight='700' class='occlude-label'>Estampa Tancada (sense rebava)</text>
  <!-- Dibuix estampa tancada -->
  <path d='M606 300 L620 300 L620 338 L692 338 L692 300 L706 300 L706 348 L606 348 Z' fill='#64748b'/>
  <rect x='621' y='290' width='70' height='22' fill='#475569'/>
  <rect x='621' y='312' width='70' height='26' fill='#f59e0b' stroke='#b45309' stroke-width='1.2'/>
  <text x='656' y='361' text-anchor='middle' fill='#334155' font-size='9.5'>Zero rebava · Control crític de volum</text>
  <text x='656' y='374' text-anchor='middle' fill='#475569' font-size='9'>Formes simples · Alta precisió radial</text>
  <text x='656' y='387' text-anchor='middle' fill='#475569' font-size='9'>Típic en Al, Cu, Mg · Tolerància en alçada</text>
</svg>`,
      keyPoints: [
        "Per sobre de la temperatura de recristal·lització i amb una reducció de forja suficient (R = S0/Sf ≥ 4), els grans es trenquen i formen grans fins, regulars i equiaxials.",
        "El fibrat orienta les inclusions seguint el contorn de la peça forjada, reforçant les zones de concentració de tensions i millorant la resistència a fatiga respecte a una peça mecanitzada.",
        "Els martells deformen per impacte a alta velocitat (deformació més superficial), mentre que les premses apliquen pressió gradual amb deformació homogènia fins al nucli."
      ],
      examTraps: [
        "Confondre estampa oberta (amb rebava, que assegura l'ompliment i requereix desbarbat) amb estampa tancada (sense rebava, formes simples i control crític del volum del totxo).",
        "Creure que augmentar el contingut de carboni millora la forjabilitat de l'acer: és fals, la forjabilitat empitjora en augmentar el %C (òptim si C < 0,6%).",
        "Oblidar que una temperatura o temps excessius després de la recristal·lització provoquen creixement de gra, empitjorant les propietats mecàniques."
      ]
    },
    {
      id: "m5_d2",
      title: "Recalcament (Vinclament i Passos) + Extrusió Directa vs. Indirecta",
      subtopic: "T6 · Recalcament i Extrusió",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T6 · RECALCAMENT (Vinclament i Passos) + EXTRUSIÓ Directa vs. Indirecta</text>

  <!-- ESQUERRA: RECALCAMENT -->
  <rect x='14' y='52' width='260' height='356' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='72' fill='#0f172a' font-size='12' font-weight='700'>1. Recalcament (Upsetting)</text>

  <!-- Barra inicial vs Vinclament -->
  <rect x='26' y='84' width='236' height='122' rx='6' fill='#f8fafc' stroke='#cbd5e1'/>
  <!-- Correcte L <= 3d -->
  <rect x='66' y='118' width='24' height='58' fill='#3b82f6' stroke='#1d4ed8' stroke-width='1.5'/>
  <rect x='50' y='176' width='56' height='10' fill='#475569'/>
  <path d='M78 96 L78 113' stroke='#dc2626' stroke-width='2.2'/>
  <polygon points='74,112 78,118 82,112' fill='#dc2626'/>
  <text x='78' y='92' text-anchor='middle' fill='#dc2626' font-size='9.5' font-weight='700'>F</text>
  <text x='46' y='150' text-anchor='middle' fill='#1e40af' font-size='9.5' font-weight='700'>L</text>
  <text x='78' y='198' text-anchor='middle' fill='#047857' font-size='9.5' font-weight='700' class='occlude-label'>L ≤ 3d (OK)</text>

  <!-- Vinclament L > 3d -->
  <path d='M188 108 Q174 140 194 176 L210 176 Q190 140 204 108 Z' fill='#fca5a5' stroke='#b91c1c' stroke-width='1.5'/>
  <rect x='172' y='176' width='56' height='10' fill='#475569'/>
  <path d='M196 90 L196 104' stroke='#dc2626' stroke-width='2.2'/>
  <polygon points='192,103 196,108 200,103' fill='#dc2626'/>
  <text x='200' y='198' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>L &gt; 3d: Vinclament</text>

  <!-- Formula passos -->
  <rect x='26' y='216' width='236' height='84' rx='6' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='144' y='234' text-anchor='middle' fill='#1e3a8a' font-size='11' font-weight='700'>Càlcul de passos de recalcament</text>
  <text x='144' y='257' text-anchor='middle' fill='#0f172a' font-size='13' font-weight='700' class='occlude-label'>n = ln(D / d) / ln(1,5)</text>
  <text x='144' y='275' text-anchor='middle' fill='#334155' font-size='9.5'>Màx. augment per pas: d_nou ≤ 1,5 · d</text>
  <text x='144' y='290' text-anchor='middle' fill='#475569' font-size='9'>(Arrodonir sempre cap amunt)</text>

  <!-- Truc cercle-quadrat -->
  <rect x='26' y='310' width='236' height='86' rx='6' fill='#fefce8' stroke='#fde047'/>
  <text x='144' y='328' text-anchor='middle' fill='#854d0e' font-size='10.5' font-weight='700'>Estratègia per reduir passos</text>
  <circle cx='66' cy='355' r='13' fill='#fde68a' stroke='#ca8a04' stroke-width='1.5'/>
  <path d='M84 355 L102 355' stroke='#854d0e' stroke-width='1.5'/>
  <polygon points='102,352 108,355 102,358' fill='#854d0e'/>
  <rect x='114' y='342' width='26' height='26' fill='#fde68a' stroke='#ca8a04' stroke-width='1.5'/>
  <path d='M146 355 L164 355' stroke='#854d0e' stroke-width='1.5'/>
  <polygon points='164,352 170,355 164,358' fill='#854d0e'/>
  <circle cx='192' cy='355' r='16' fill='#fde68a' stroke='#ca8a04' stroke-width='1.5'/>
  <text x='144' y='386' text-anchor='middle' fill='#713f12' font-size='9.5' font-weight='600' class='occlude-label'>Cercle → Quadrat → Cercle (n parell)</text>

  <!-- DRETA SUPERIOR: ESQUEMES EXTRUSIO -->
  <rect x='284' y='52' width='502' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='294' y='71' fill='#0f172a' font-size='12' font-weight='700'>2. Extrusió Directa (cap endavant) vs. Indirecta (cap enrere)</text>

  <!-- Extrusio Directa -->
  <text x='408' y='90' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Extrusió Directa</text>
  <!-- Contenidor -->
  <path d='M355 100 L452 100 L452 122 L442 122 L442 110 L355 110 Z' fill='#475569'/>
  <path d='M355 160 L452 160 L452 138 L442 138 L442 150 L355 150 Z' fill='#475569'/>
  <!-- Matriu -->
  <polygon points='432,110 442,110 442,123 432,123' fill='#10b981'/>
  <polygon points='432,150 442,150 442,137 432,137' fill='#10b981'/>
  <!-- Totxo i sortida -->
  <path d='M370 110 L432 110 L432 123 L498 123 L498 137 L432 137 L432 150 L370 150 Z' fill='#6366f1' stroke='#312e81' stroke-width='1.2'/>
  <!-- Punxo -->
  <rect x='300' y='121' width='58' height='18' fill='#fbbf24' stroke='#b45309'/>
  <rect x='358' y='111' width='12' height='38' fill='#fbbf24' stroke='#b45309'/>
  <!-- Fletxes -->
  <path d='M305 112 L335 112' stroke='#dc2626' stroke-width='2'/>
  <polygon points='335,108 342,112 335,116' fill='#dc2626'/>
  <text x='320' y='106' text-anchor='middle' fill='#dc2626' font-size='9' font-weight='700'>F, v</text>
  <path d='M462 146 L492 146' stroke='#1d4ed8' stroke-width='2'/>
  <polygon points='492,142 499,146 492,150' fill='#1d4ed8'/>
  <text x='408' y='178' text-anchor='middle' fill='#334155' font-size='9.5'>Mateix sentit que l'èmbol · Alta fricció</text>
  <text x='408' y='191' text-anchor='middle' fill='#475569' font-size='9'>Cal lubricant · Amb mandril → peces buides</text>

  <!-- Separador vertical -->
  <line x1='530' y1='82' x2='530' y2='214' stroke='#e2e8f0' stroke-width='1.5'/>

  <!-- Extrusio Indirecta -->
  <text x='658' y='90' text-anchor='middle' fill='#047857' font-size='10.5' font-weight='700' class='occlude-label'>Extrusió Indirecta</text>
  <!-- Contenidor tancat dreta -->
  <path d='M618 100 L745 100 L745 160 L618 160 L618 150 L733 150 L733 110 L618 110 Z' fill='#475569'/>
  <!-- Matriu -->
  <rect x='642' y='110' width='12' height='13' fill='#10b981'/>
  <rect x='642' y='137' width='12' height='13' fill='#10b981'/>
  <!-- Totxo i sortida cap enrere -->
  <path d='M654 110 L733 110 L733 150 L654 150 L654 137 L572 137 L572 123 L654 123 Z' fill='#6366f1' stroke='#312e81' stroke-width='1.2'/>
  <!-- Punxo buit -->
  <rect x='564' y='112' width='78' height='10' fill='#fbbf24' stroke='#b45309'/>
  <rect x='564' y='138' width='78' height='10' fill='#fbbf24' stroke='#b45309'/>
  <!-- Fletxes -->
  <path d='M550 104 L580 104' stroke='#dc2626' stroke-width='2'/>
  <polygon points='580,100 587,104 580,108' fill='#dc2626'/>
  <text x='564' y='98' text-anchor='middle' fill='#dc2626' font-size='9' font-weight='700'>F, v</text>
  <path d='M598 130 L574 130' stroke='#ffffff' stroke-width='1.8'/>
  <polygon points='576,127 570,130 576,133' fill='#ffffff'/>
  <text x='658' y='178' text-anchor='middle' fill='#334155' font-size='9.5'>Sentit contrari · Sense fricció totxo-paret</text>
  <text x='658' y='191' text-anchor='middle' fill='#475569' font-size='9'>Longitud limitada pel punxó buit</text>

  <!-- DRETA INFERIOR: DIAGRAMA PRESSIO VS CURSA -->
  <rect x='284' y='236' width='502' height='172' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='294' y='255' fill='#0f172a' font-size='12' font-weight='700'>3. Diagrama Pressió del Punxó (p) vs. Cursa</text>

  <!-- Eixos -->
  <line x1='340' y1='378' x2='730' y2='378' stroke='#1e293b' stroke-width='1.8'/>
  <polygon points='730,374 738,378 730,382' fill='#1e293b'/>
  <line x1='340' y1='378' x2='340' y2='266' stroke='#1e293b' stroke-width='1.8'/>
  <polygon points='336,266 340,258 344,266' fill='#1e293b'/>
  <text x='324' y='324' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700' transform='rotate(-90 324 324)'>Pressió punxó (p)</text>
  <text x='535' y='397' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700'>Cursa del punxó (L totxo decreix →)</text>

  <!-- Linies verticals de fase -->
  <line x1='388' y1='268' x2='388' y2='378' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='4,3'/>
  <line x1='646' y1='268' x2='646' y2='378' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='4,3'/>
  <line x1='706' y1='268' x2='706' y2='378' stroke='#cbd5e1' stroke-width='1.2'/>

  <!-- Corba Directa -->
  <path d='M340 378 L384 282 Q390 276 402 280 L638 334 Q650 336 664 326 Q688 308 704 270' fill='none' stroke='#2563eb' stroke-width='2.8'/>
  <text x='510' y='290' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Extrusió directa (decreixent)</text>

  <!-- Corba Indirecta -->
  <path d='M340 378 L382 346 Q388 342 398 342 L642 342 Q658 342 672 332 Q692 316 704 276' fill='none' stroke='#059669' stroke-width='2.8'/>
  <text x='515' y='358' fill='#047857' font-size='10.5' font-weight='700' class='occlude-label'>Extrusió indirecta (constant)</text>

  <!-- Etiqueta topall -->
  <text x='676' y='365' text-anchor='middle' fill='#dc2626' font-size='9.5' font-weight='700' class='occlude-label'>Formació</text>
  <text x='676' y='375' text-anchor='middle' fill='#dc2626' font-size='9.5' font-weight='700'>de topall</text>
  <text x='515' y='373' text-anchor='middle' fill='#64748b' font-size='9'>← Extrusió vertadera →</text>
</svg>`,
      keyPoints: [
        "En recalcament cal evitar el vinclament (L ≤ 3d sense guia) i limitar l'augment de diàmetre a 1,5·d per pas; el nombre de passos es calcula amb n = ln(D/d) / ln(1,5).",
        "En extrusió directa el material surt en el mateix sentit que l'èmbol: hi ha alta fricció totxo–contenidor i la pressió disminueix a mesura que s'escurça el totxo fins a la formació de topall.",
        "En extrusió indirecta el material surt en sentit contrari sense fricció relativa totxo–contenidor: la pressió és menor i constant durant l'extrusió vertadera, però la longitud queda limitada pel punxó buit."
      ],
      examTraps: [
        "Invertir les corbes de pressió: la directa és més alta i decreixent; la indirecta és més baixa i plana (constant), i ambdues pugen bruscament al final per la formació de topall.",
        "Oblidar que el truc de passar de secció circular a quadrada i tornar a circular per reduir passos de recalcament exigeix sempre un nombre parell de passos.",
        "Pensar que no es poden obtenir peces buides per extrusió directa: sí que es poden utilitzant un punxó perforador (mandril)."
      ]
    },
    {
      id: "m5_d3",
      title: "Conformació de Xapa i Tubs (Punxonat, Plegat, Embotició, Laminació i Mannesmann)",
      subtopic: "T6 · Xapa, Laminació i Tubs",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T6 · XAPA I TUBS: Punxonat, Plegat, Embotició, Laminació i Mannesmann</text>

  <!-- PANEL 1: PUNXONAT -->
  <rect x='14' y='52' width='250' height='174' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='71' fill='#0f172a' font-size='12' font-weight='700'>1. Tall / Punxonat (Cisallament)</text>
  <!-- Punxo -->
  <rect x='108' y='80' width='62' height='36' fill='#64748b' stroke='#334155' stroke-width='1.2'/>
  <path d='M139 74 L139 88' stroke='#dc2626' stroke-width='2'/>
  <!-- Xapa -->
  <rect x='34' y='118' width='70' height='16' fill='#38bdf8' stroke='#0284c7'/>
  <rect x='174' y='118' width='70' height='16' fill='#38bdf8' stroke='#0284c7'/>
  <rect x='108' y='132' width='62' height='16' fill='#0ea5e9' stroke='#0369a1'/>
  <!-- Matriu -->
  <rect x='34' y='134' width='68' height='26' fill='#475569'/>
  <rect x='176' y='134' width='68' height='26' fill='#475569'/>
  <!-- Joc c -->
  <text x='104' y='173' text-anchor='middle' fill='#dc2626' font-size='9.5' font-weight='700' class='occlude-label'>Joc c (5–10% e)</text>
  <text x='139' y='191' text-anchor='middle' fill='#334155' font-size='9.5'>Cantell: arrossegament → brillant → fractura → rebava</text>
  <text x='139' y='206' text-anchor='middle' fill='#475569' font-size='9'>Tallat: peça = retall · Punxonat: peça = xapa</text>

  <!-- PANEL 2: PLEGAT -->
  <rect x='274' y='52' width='246' height='174' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='284' y='71' fill='#0f172a' font-size='12' font-weight='700'>2. Plegat i Recuperació Elàstica</text>
  <!-- Matriu en V -->
  <path d='M306 124 L354 124 L397 166 L440 124 L488 124 L488 178 L306 178 Z' fill='#475569'/>
  <!-- Xapa plegada -->
  <path d='M322 114 L397 156 L472 114' fill='none' stroke='#f59e0b' stroke-width='9' stroke-linejoin='round'/>
  <!-- Xapa springback (discontinua) -->
  <path d='M316 104 L397 152 L478 104' fill='none' stroke='#dc2626' stroke-width='1.8' stroke-dasharray='5,3'/>
  <!-- Punxo en V -->
  <polygon points='370,82 424,82 397,144' fill='#94a3b8' stroke='#334155' stroke-width='1.2'/>
  <text x='397' y='196' text-anchor='middle' fill='#dc2626' font-size='10' font-weight='700' class='occlude-label'>Recuperació elàstica (Springback)</text>
  <text x='397' y='211' text-anchor='middle' fill='#475569' font-size='9'>Ext: tracció · Int: compressió · Cal sobreplegar</text>

  <!-- PANEL 3: EMBOTICIO -->
  <rect x='530' y='52' width='256' height='174' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='540' y='71' fill='#0f172a' font-size='12' font-weight='700'>3. Embotició Profunda</text>
  <!-- Premsaxapa -->
  <rect x='552' y='98' width='58' height='14' fill='#eab308' stroke='#a16207' stroke-width='1.2'/>
  <rect x='706' y='98' width='58' height='14' fill='#eab308' stroke='#a16207' stroke-width='1.2'/>
  <!-- Punxo -->
  <rect x='620' y='80' width='76' height='68' rx='4' fill='#64748b' stroke='#334155'/>
  <!-- Xapa embotida -->
  <path d='M556 116 L614 116 L614 152 L702 152 L702 116 L760 116' fill='none' stroke='#2563eb' stroke-width='6' stroke-linejoin='round'/>
  <!-- Matriu -->
  <path d='M548 120 L608 120 L608 170 L548 170 Z' fill='#475569'/>
  <path d='M708 120 L768 120 L768 170 L708 170 Z' fill='#475569'/>
  <text x='581' y='93' text-anchor='middle' fill='#a16207' font-size='9.5' font-weight='700' class='occlude-label'>Premsaxapa</text>
  <text x='658' y='191' text-anchor='middle' fill='#1e40af' font-size='9.5' font-weight='700' class='occlude-label'>Evita arrugues a la brida</text>
  <text x='658' y='206' text-anchor='middle' fill='#475569' font-size='9'>Excés pressió → esquinçament del fons</text>

  <!-- PANEL 4: LAMINACIO -->
  <rect x='14' y='236' width='366' height='172' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='255' fill='#0f172a' font-size='12' font-weight='700'>4. Laminació (Calent vs. Fred)</text>
  <!-- Rodets -->
  <circle cx='185' cy='288' r='26' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <circle cx='185' cy='288' r='5' fill='#1e293b'/>
  <circle cx='185' cy='356' r='26' fill='#94a3b8' stroke='#334155' stroke-width='1.8'/>
  <circle cx='185' cy='356' r='5' fill='#1e293b'/>
  <!-- Xapa entrant i sortint -->
  <path d='M48 308 L162 308 L190 316 L320 316 L320 328 L190 328 L162 336 L48 336 Z' fill='#f97316' stroke='#c2410c' stroke-width='1.4'/>
  <text x='86' y='302' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700'>h0</text>
  <text x='270' y='310' text-anchor='middle' fill='#0f172a' font-size='10' font-weight='700'>hf &lt; h0</text>
  <path d='M250 322 L292 322' stroke='#ffffff' stroke-width='2'/>
  <polygon points='292,319 298,322 292,325' fill='#ffffff'/>
  <text x='197' y='397' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Calent: preformes/totxos · Fred: acabat, precisió i acritud</text>

  <!-- PANEL 5: MANNESMANN / STIEFEL -->
  <rect x='390' y='236' width='396' height='172' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='400' y='255' fill='#0f172a' font-size='12' font-weight='700'>5. Tubs sense Soldadura: Mannesmann / Stiefel</text>
  <!-- Rodets biconics -->
  <polygon points='495,274 565,264 625,278 625,294 565,304 495,294' fill='#94a3b8' stroke='#334155' stroke-width='1.5'/>
  <polygon points='495,350 565,340 625,350 625,366 565,380 495,366' fill='#94a3b8' stroke='#334155' stroke-width='1.5'/>
  <!-- Totxo i tub -->
  <rect x='415' y='306' width='135' height='32' fill='#f59e0b' stroke='#b45309' stroke-width='1.4'/>
  <rect x='550' y='306' width='185' height='10' fill='#f59e0b' stroke='#b45309' stroke-width='1.2'/>
  <rect x='550' y='328' width='185' height='10' fill='#f59e0b' stroke='#b45309' stroke-width='1.2'/>
  <!-- Mandril perforador -->
  <path d='M534 322 Q550 315 572 316 L760 316 L760 328 L572 328 Q550 329 534 322 Z' fill='#334155' stroke='#0f172a'/>
  <text x='660' y='296' text-anchor='middle' fill='#1e293b' font-size='10' font-weight='700' class='occlude-label'>Mandril perforador</text>
  <text x='462' y='296' text-anchor='middle' fill='#b45309' font-size='9.5' font-weight='600'>Totxo calent</text>
  <text x='588' y='397' text-anchor='middle' fill='#334155' font-size='9.5' class='occlude-label'>Rodets creuats generen tracció al nucli → cavitat central</text>
</svg>`,
      keyPoints: [
        "En embotició profunda, el premsaxapa (pisador) subjecta la brida contra la matriu per evitar arrugues, controlant la pressió per no causar esquinçament al fons.",
        "En plegat cal compensar la recuperació elàstica (springback) sobreplegant lleugerament; en tall/punxonat el joc c (5–10% del gruix) determina la qualitat del cantell.",
        "La laminació en calent produeix preformes (totxos, barres) i en fred millora acabat i resistència; Mannesmann/Stiefel fabriquen tubs sense soldadura perforant un totxo calent entre rodets creuats i un mandril."
      ],
      examTraps: [
        "Confondre tallat (la peça útil és el disc/retall que cau per la matriu) amb punxonat (la peça útil és la xapa foradada).",
        "Atribuir al premsaxapa la funció de tallar la xapa o d'embotir: la seva funció exclusiva és evitar la formació d'arrugues a la brida.",
        "Pensar que el procés Mannesmann produeix tubs amb soldadura longitudinal: produeix tubs sense soldadura gràcies a les tensions de tracció generades al centre del totxo."
      ]
    },
    {
      id: "m5_d4",
      title: "Classificació de Plàstics + Extrusió vs. Injecció",
      subtopic: "T7 · Plàstics",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T7 · PLÀSTICS: Classificació de Polímers + Extrusió vs. Injecció</text>

  <!-- PANEL SUPERIOR: CLASSIFICACIO -->
  <rect x='14' y='52' width='772' height='146' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='71' fill='#0f172a' font-size='12' font-weight='700'>1. Classificació dels Polímers segons Estructura i Comportament Tèrmic</text>

  <!-- Termoplastics -->
  <rect x='26' y='80' width='238' height='108' rx='6' fill='#eff6ff' stroke='#3b82f6' stroke-width='1.2'/>
  <text x='145' y='97' text-anchor='middle' fill='#1d4ed8' font-size='11' font-weight='700' class='occlude-label'>Termoplàstics</text>
  <path d='M52 112 Q85 104 118 112 T184 112 T236 112' fill='none' stroke='#2563eb' stroke-width='2'/>
  <path d='M52 124 Q85 118 118 124 T184 124 T236 124' fill='none' stroke='#2563eb' stroke-width='2'/>
  <text x='145' y='144' text-anchor='middle' fill='#1e3a8a' font-size='9.5'>Cadenes lineals / ramificades</text>
  <text x='145' y='158' text-anchor='middle' fill='#047857' font-size='9.5' font-weight='700' class='occlude-label'>Reversibles · Reciclables · Soldables</text>
  <text x='145' y='174' text-anchor='middle' fill='#475569' font-size='9'>PE, PP, PVC, PS, ABS, PET, PA, PMMA</text>

  <!-- Termoestables -->
  <rect x='281' y='80' width='238' height='108' rx='6' fill='#fef2f2' stroke='#ef4444' stroke-width='1.2'/>
  <text x='400' y='97' text-anchor='middle' fill='#b91c1c' font-size='11' font-weight='700' class='occlude-label'>Termoestables</text>
  <g stroke='#dc2626' stroke-width='1.8'>
    <line x1='315' y1='110' x2='485' y2='110'/>
    <line x1='315' y1='126' x2='485' y2='126'/>
    <line x1='340' y1='110' x2='350' y2='126'/>
    <line x1='380' y1='110' x2='375' y2='126'/>
    <line x1='420' y1='110' x2='430' y2='126'/>
    <line x1='460' y1='110' x2='455' y2='126'/>
  </g>
  <text x='400' y='144' text-anchor='middle' fill='#7f1d1d' font-size='9.5'>Xarxa 3D molt reticulada (curat)</text>
  <text x='400' y='158' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>Irreversibles · No es fonen (degraden)</text>
  <text x='400' y='174' text-anchor='middle' fill='#475569' font-size='9'>Epoxi, fenòliques, polièster, PU rígid</text>

  <!-- Elastomers -->
  <rect x='536' y='80' width='238' height='108' rx='6' fill='#ecfdf5' stroke='#10b981' stroke-width='1.2'/>
  <text x='655' y='97' text-anchor='middle' fill='#047857' font-size='11' font-weight='700' class='occlude-label'>Elastòmers</text>
  <path d='M570 118 Q585 104 600 118 T630 118 T660 118 T690 118 T720 118' fill='none' stroke='#059669' stroke-width='2'/>
  <line x1='615' y1='110' x2='615' y2='126' stroke='#047857' stroke-width='2'/>
  <line x1='675' y1='110' x2='675' y2='126' stroke='#047857' stroke-width='2'/>
  <text x='655' y='144' text-anchor='middle' fill='#065f46' font-size='9.5'>Cadenes enrotllades + pocs ponts</text>
  <text x='655' y='158' text-anchor='middle' fill='#047857' font-size='9.5' font-weight='700' class='occlude-label'>Gran elasticitat (Vulcanització)</text>
  <text x='655' y='174' text-anchor='middle' fill='#475569' font-size='9'>Cautxú, silicona, neoprè, EPDM</text>

  <!-- PANEL INFERIOR ESQUERRA: EXTRUSIO -->
  <rect x='14' y='208' width='380' height='200' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='227' fill='#0f172a' font-size='12' font-weight='700'>2. Extrusió de Plàstics (Procés CONTINU)</text>
  <!-- Tremuja -->
  <polygon points='54,242 96,242 82,274 68,274' fill='#cbd5e1' stroke='#475569' stroke-width='1.3'/>
  <text x='75' y='238' text-anchor='middle' fill='#475569' font-size='9' font-weight='600'>Tremuja</text>
  <!-- Cilindre i resistencies -->
  <rect x='50' y='274' width='225' height='40' fill='#e2e8f0' stroke='#334155' stroke-width='1.5'/>
  <rect x='95' y='267' width='160' height='7' fill='#ef4444'/>
  <rect x='95' y='314' width='160' height='7' fill='#ef4444'/>
  <!-- Cargol d'Arquimedes -->
  <rect x='50' y='288' width='215' height='12' fill='#64748b'/>
  <path d='M65 276 L75 312 M85 276 L95 312 M105 276 L115 312 M125 276 L135 312 M145 276 L155 312 M165 276 L175 312 M185 276 L195 312 M205 276 L215 312 M225 276 L235 312 M245 276 L255 312' stroke='#1e293b' stroke-width='2.5'/>
  <!-- Filera / Capcal -->
  <polygon points='275,274 305,283 305,305 275,314' fill='#0284c7' stroke='#0369a1' stroke-width='1.4'/>
  <!-- Perfil continu -->
  <rect x='305' y='288' width='76' height='12' fill='#38bdf8' stroke='#0284c7'/>
  <text x='160' y='337' text-anchor='middle' fill='#0f172a' font-size='9.5' font-weight='700' class='occlude-label'>Cargol gira (NO avança axialment)</text>
  <text x='290' y='270' text-anchor='middle' fill='#0369a1' font-size='9' font-weight='700' class='occlude-label'>Filera</text>
  <text x='204' y='356' text-anchor='middle' fill='#334155' font-size='9.5'>Zones: Alimentació → Compressió → Dosificació</text>
  <text x='204' y='372' text-anchor='middle' fill='#475569' font-size='9'>Productes: perfils constants, tubs, làmines, film</text>
  <text x='204' y='388' text-anchor='middle' fill='#475569' font-size='9'>Calibratge i bany de refredament a la sortida</text>

  <!-- PANEL INFERIOR DRETA: INJECCIO -->
  <rect x='406' y='208' width='380' height='200' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='416' y='227' fill='#0f172a' font-size='12' font-weight='700'>3. Emmotllament per Injecció (Procés CÍCLIC)</text>
  <!-- Tremuja -->
  <polygon points='442,242 480,242 468,274 454,274' fill='#cbd5e1' stroke='#475569' stroke-width='1.3'/>
  <!-- Cilindre -->
  <rect x='436' y='274' width='175' height='40' fill='#e2e8f0' stroke='#334155' stroke-width='1.5'/>
  <rect x='474' y='267' width='122' height='7' fill='#ef4444'/>
  <rect x='474' y='314' width='122' height='7' fill='#ef4444'/>
  <!-- Cargol-embol -->
  <rect x='436' y='288' width='155' height='12' fill='#64748b'/>
  <path d='M450 276 L460 312 M470 276 L480 312 M490 276 L500 312 M510 276 L520 312 M530 276 L540 312 M550 276 L560 312 M570 276 L580 312' stroke='#1e293b' stroke-width='2.5'/>
  <!-- Fletxa moviment axial -->
  <path d='M415 294 L433 294' stroke='#dc2626' stroke-width='2.2'/>
  <polygon points='431,290 437,294 431,298' fill='#dc2626'/>
  <!-- Broquet -->
  <polygon points='611,284 632,290 632,298 611,304' fill='#475569'/>
  <!-- Motlle refrigerat -->
  <rect x='632' y='252' width='62' height='84' fill='#94a3b8' stroke='#334155' stroke-width='1.5'/>
  <rect x='694' y='252' width='62' height='84' fill='#cbd5e1' stroke='#334155' stroke-width='1.5'/>
  <!-- Cavitat -->
  <path d='M632 292 L670 292 L670 272 L724 272 L724 316 L670 316 L670 296 L632 296 Z' fill='#38bdf8' stroke='#0284c7' stroke-width='1.2'/>
  <!-- Canals refrigeracio -->
  <circle cx='652' cy='266' r='4' fill='#0ea5e9'/>
  <circle cx='652' cy='322' r='4' fill='#0ea5e9'/>
  <circle cx='738' cy='266' r='4' fill='#0ea5e9'/>
  <circle cx='738' cy='322' r='4' fill='#0ea5e9'/>

  <text x='524' y='337' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>Cargol gira + avança (èmbol)</text>
  <text x='694' y='246' text-anchor='middle' fill='#0369a1' font-size='9.5' font-weight='700' class='occlude-label'>Motlle refrigerat</text>
  <text x='596' y='356' text-anchor='middle' fill='#334155' font-size='9.5'>Cicle: Tancament → Injecció → Compactació → Refred. → Expulsió</text>
  <text x='596' y='372' text-anchor='middle' fill='#475569' font-size='9'>Peces 3D complexes · Grans sèries · Motlles cars</text>
  <text x='596' y='388' text-anchor='middle' fill='#475569' font-size='9'>Compactació compensa la contracció del polímer</text>
</svg>`,
      keyPoints: [
        "Els termoplàstics (cadenes lineals/ramificades) són reversibles tèrmicament i reciclables; els termoestables (xarxa 3D curada) són irreversibles i es degraden en reescalfar; els elastòmers tenen pocs ponts (vulcanització) i gran elasticitat.",
        "L'extrusió de plàstics és un procés continu (el cargol d'Arquimedes només gira) per obtenir perfils de secció constant, tubs o làmines a través d'una filera.",
        "La injecció és un procés cíclic on el cargol gira per plastificar i avança axialment com un èmbol per omplir un motlle refrigerat (en termoplàstics), amb fase de compactació per compensar la contracció."
      ],
      examTraps: [
        "Afirmar que en injecció de termoplàstics el motlle s'escalfa per solidificar la peça: fals, el motlle es refrigera (només s'escalfa quan s'injecten termoestables per provocar el curat).",
        "Confondre el moviment del cargol: en extrusió només gira; en injecció gira (dosificació) i es desplaça axialment (injecció i compactació).",
        "Creure que tots els plàstics es poden reciclar per fusió: només els termoplàstics es fonen de manera reversible."
      ]
    },
    {
      id: "m5_d5",
      title: "Compressió, Bufat (Extrusió/Injecció) i Termoconformat",
      subtopic: "T7 · Processos de Conformació de Plàstics",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T7 · COMPRESSIÓ, BUFAT (Extrusió/Injecció) i TERMOCONFORMAT</text>

  <!-- PANEL 1: COMPRESSIO -->
  <rect x='14' y='52' width='244' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='71' fill='#0f172a' font-size='12' font-weight='700'>1. Emmotllament per Compressió</text>
  <!-- Motlle superior -->
  <path d='M78 86 L194 86 L194 102 L166 102 L166 122 L106 122 L106 102 L78 102 Z' fill='#64748b' stroke='#334155'/>
  <path d='M136 74 L136 85' stroke='#dc2626' stroke-width='2.2'/>
  <!-- Carrega termoestable -->
  <path d='M104 126 Q136 116 168 126 L168 142 L104 142 Z' fill='#f97316' stroke='#c2410c' stroke-width='1.4'/>
  <!-- Motlle inferior calent -->
  <path d='M78 118 L102 118 L102 144 L170 144 L170 118 L194 118 L194 162 L78 162 Z' fill='#475569'/>
  <circle cx='90' cy='152' r='4' fill='#ef4444'/>
  <circle cx='182' cy='152' r='4' fill='#ef4444'/>
  <text x='136' y='179' text-anchor='middle' fill='#b91c1c' font-size='10' font-weight='700' class='occlude-label'>Típic de TERMOESTABLES</text>
  <text x='136' y='194' text-anchor='middle' fill='#334155' font-size='9.5'>Motlle calent (curat) + pressió</text>
  <text x='136' y='209' text-anchor='middle' fill='#475569' font-size='9'>Sense bevedors · Cicles més llargs</text>

  <!-- PANEL 2: BUFAT -->
  <rect x='268' y='52' width='518' height='175' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='278' y='71' fill='#0f172a' font-size='12' font-weight='700'>2. Emmotllament per Bufat (Peces buides de paret prima)</text>

  <!-- A: Extrusio-bufat -->
  <rect x='280' y='80' width='242' height='136' rx='6' fill='#f8fafc' stroke='#cbd5e1'/>
  <text x='401' y='96' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Extrusió–Bufat</text>
  <!-- Parison -->
  <rect x='314' y='105' width='18' height='54' fill='#38bdf8' stroke='#0284c7' stroke-width='1.2'/>
  <text x='323' y='172' text-anchor='middle' fill='#0369a1' font-size='9' font-weight='700' class='occlude-label'>Pàrison</text>
  <path d='M342 132 L364 132' stroke='#475569' stroke-width='1.8'/>
  <polygon points='364,129 370,132 364,135' fill='#475569'/>
  <!-- Motlle i ampolla -->
  <path d='M382 106 L402 106 L402 118 L388 128 L388 164 L444 164 L444 128 L430 118 L430 106 L450 106 L450 172 L382 172 Z' fill='#64748b'/>
  <path d='M404 106 L404 118 L390 128 L390 162 L442 162 L442 128 L428 118 L428 106 Z' fill='#bae6fd' stroke='#0284c7' stroke-width='1.5'/>
  <path d='M416 100 L416 136' stroke='#2563eb' stroke-width='2'/>
  <text x='474' y='136' fill='#2563eb' font-size='9' font-weight='700'>Aire</text>
  <text x='401' y='191' text-anchor='middle' fill='#334155' font-size='9'>Tanca i pessiga el fons (rebava inferior)</text>
  <text x='401' y='205' text-anchor='middle' fill='#475569' font-size='8.5'>Bidons, dipòsits, envasos PE/PP</text>

  <!-- B: Injeccio-bufat -->
  <rect x='532' y='80' width='242' height='136' rx='6' fill='#f8fafc' stroke='#cbd5e1'/>
  <text x='653' y='96' text-anchor='middle' fill='#047857' font-size='10.5' font-weight='700' class='occlude-label'>Injecció–Bufat (i Estirat)</text>
  <!-- Preforma -->
  <path d='M564 112 L582 112 L582 152 Q573 162 564 152 Z' fill='#34d399' stroke='#059669' stroke-width='1.4'/>
  <rect x='561' y='108' width='24' height='5' fill='#047857'/>
  <text x='573' y='172' text-anchor='middle' fill='#047857' font-size='9' font-weight='700' class='occlude-label'>Preforma</text>
  <path d='M594 132 L616 132' stroke='#475569' stroke-width='1.8'/>
  <polygon points='616,129 622,132 616,135' fill='#475569'/>
  <!-- Ampolla PET -->
  <path d='M654 108 L674 108 L674 118 L688 128 L688 164 L640 164 L640 128 L654 118 Z' fill='#a7f3d0' stroke='#059669' stroke-width='1.5'/>
  <line x1='664' y1='100' x2='664' y2='160' stroke='#047857' stroke-width='2' stroke-dasharray='3,2'/>
  <text x='726' y='130' text-anchor='middle' fill='#047857' font-size='9' font-weight='700'>Vareta +</text>
  <text x='726' y='142' text-anchor='middle' fill='#047857' font-size='9' font-weight='700'>Aire</text>
  <text x='653' y='191' text-anchor='middle' fill='#334155' font-size='9'>Coll roscat precís · Sense rebava al fons</text>
  <text x='653' y='205' text-anchor='middle' fill='#475569' font-size='8.5'>Ampolles PET · Millor control de gruix</text>

  <!-- PANEL INFERIOR: TERMOCONFORMAT -->
  <rect x='14' y='236' width='772' height='172' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/>
  <text x='24' y='255' fill='#0f172a' font-size='12' font-weight='700'>3. Termoconformat (Partint de LÀMINA termoplàstica escalfada i tova)</text>

  <!-- A: Buit -->
  <rect x='26' y='265' width='238' height='132' rx='6' fill='#eff6ff' stroke='#93c5fd'/>
  <text x='145' y='282' text-anchor='middle' fill='#1d4ed8' font-size='10.5' font-weight='700' class='occlude-label'>Termoconformat per Buit</text>
  <!-- Motlle femella -->
  <path d='M78 300 L94 300 L94 344 L196 344 L196 300 L212 300 L212 356 L78 356 Z' fill='#64748b'/>
  <!-- Lamina adaptada -->
  <path d='M78 296 L98 296 L98 340 L192 340 L192 296 L212 296' fill='none' stroke='#f59e0b' stroke-width='4'/>
  <!-- Fletxes buit -->
  <path d='M126 346 L126 364 M164 346 L164 364' stroke='#2563eb' stroke-width='1.8'/>
  <text x='145' y='376' text-anchor='middle' fill='#1d4ed8' font-size='9.5' font-weight='700'>↓ Succió (Buit)</text>
  <text x='145' y='390' text-anchor='middle' fill='#475569' font-size='9'>Econòmic · Motlles simples · P ≤ 1 bar</text>

  <!-- B: Pressio -->
  <rect x='281' y='265' width='238' height='132' rx='6' fill='#fefce8' stroke='#fde047'/>
  <text x='400' y='282' text-anchor='middle' fill='#a16207' font-size='10.5' font-weight='700' class='occlude-label'>Termoconformat per Pressió</text>
  <path d='M334 304 L350 304 L350 344 L450 344 L450 304 L466 304 L466 356 L334 356 Z' fill='#64748b'/>
  <path d='M334 300 L354 300 L354 340 L446 340 L446 300 L466 300' fill='none' stroke='#f59e0b' stroke-width='4'/>
  <path d='M382 288 L382 324 M418 288 L418 324' stroke='#dc2626' stroke-width='1.8'/>
  <polygon points='378,322 382,329 386,322' fill='#dc2626'/>
  <polygon points='414,322 418,329 422,322' fill='#dc2626'/>
  <text x='400' y='376' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700'>↓ Aire comprimit superior</text>
  <text x='400' y='390' text-anchor='middle' fill='#475569' font-size='9'>Millor definició de detalls · Cicles ràpids</text>

  <!-- C: Mecanic -->
  <rect x='536' y='265' width='238' height='132' rx='6' fill='#ecfdf5' stroke='#6ee7b7'/>
  <text x='655' y='282' text-anchor='middle' fill='#047857' font-size='10.5' font-weight='700' class='occlude-label'>Termoconformat Mecànic</text>
  <path d='M588 304 L604 304 L604 344 L706 344 L706 304 L722 304 L722 356 L588 356 Z' fill='#64748b'/>
  <rect x='616' y='294' width='78' height='42' rx='4' fill='#94a3b8' stroke='#334155'/>
  <path d='M588 300 L608 300 L608 340 L702 340 L702 300 L722 300' fill='none' stroke='#f59e0b' stroke-width='4'/>
  <text x='655' y='376' text-anchor='middle' fill='#047857' font-size='9.5' font-weight='700'>Punxó auxiliar / Contramotlle</text>
  <text x='655' y='390' text-anchor='middle' fill='#475569' font-size='9'>Gruix més uniforme en peces profundes</text>
</svg>`,
      keyPoints: [
        "L'emmotllament per compressió s'empra principalment per a termoestables i elastòmers: la càrrega es premsa dins d'un motlle calent fins al curat químic, sense canals d'alimentació ni malbaratament.",
        "En extrusió-bufat s'infla un tub extrudit calent (pàrison) pessigat al fons; en injecció-bufat es parteix d'una preforma injectada (ex. PET) que garanteix un coll roscat precís i sense rebava inferior.",
        "El termoconformat parteix d'una làmina termoplàstica reblanida (no fosa) i l'adapta al motlle per buit, per pressió d'aire o amb ajuda mecànica (punxó auxiliar) per homogeneïtzar gruixos."
      ],
      examTraps: [
        "Confondre termoconformat amb injecció o extrusió: el termoconformat NO fon el polímer ni parteix de granza, sinó d'una làmina prèvia escalfada fins a estat tou.",
        "Intercanviar pàrison (extrusió-bufat, deixa rebava al fons) amb preforma (injecció-bufat, coll calibrat i sense rebava).",
        "Associar l'emmotllament per compressió a grans sèries de termoplàstics: els cicles serien massa lents perquè caldria escalfar i refredar el motlle en cada cicle."
      ]
    },
    {
      id: "m5_d6",
      title: "Fabricació Additiva (T8 + P5): FFF, SLA, SLS, SLM i Binder Jetting",
      subtopic: "T8 + P5 · Fabricació Additiva",
      svg: `<svg viewBox='0 0 800 420' xmlns='http://www.w3.org/2000/svg' font-family='system-ui, -apple-system, sans-serif'>
  <rect width='800' height='420' rx='12' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='0' y='0' width='800' height='42' rx='12' fill='#1e293b'/>
  <rect x='0' y='28' width='800' height='14' fill='#1e293b'/>
  <text x='20' y='27' fill='#f8fafc' font-size='15' font-weight='700'>T8 + P5 · FABRICACIÓ ADDITIVA: FFF, SLA, SLS, SLM i Binder Jetting</text>

  <!-- 5 COLUMNES PER LES 5 TECNOLOGIES -->
  <!-- 1. FFF / FDM -->
  <rect x='12' y='52' width='148' height='356' rx='8' fill='#ffffff' stroke='#3b82f6' stroke-width='1.4'/>
  <rect x='12' y='52' width='148' height='30' rx='8' fill='#2563eb'/>
  <text x='86' y='71' text-anchor='middle' fill='#ffffff' font-size='11.5' font-weight='700'>FFF / FDM</text>
  <text x='86' y='96' text-anchor='middle' fill='#1d4ed8' font-size='9.5' font-weight='700' class='occlude-label'>Sòlid (Filament)</text>
  <!-- Esquema FFF -->
  <rect x='76' y='108' width='20' height='26' fill='#64748b'/>
  <polygon points='76,134 96,134 89,146 83,146' fill='#f59e0b'/>
  <line x1='86' y1='102' x2='86' y2='110' stroke='#2563eb' stroke-width='3'/>
  <rect x='36' y='148' width='100' height='8' rx='3' fill='#3b82f6'/>
  <rect x='36' y='157' width='100' height='8' rx='3' fill='#60a5fa'/>
  <rect x='36' y='166' width='100' height='8' rx='3' fill='#93c5fd'/>
  <rect x='26' y='175' width='120' height='8' fill='#334155'/>
  <!-- Specs -->
  <text x='20' y='202' fill='#0f172a' font-size='9.5' font-weight='700'>Principi:</text>
  <text x='20' y='215' fill='#334155' font-size='9'>Extrusió de termoplàstic</text>
  <text x='20' y='227' fill='#334155' font-size='9'>fos (PLA, ABS, PETG)</text>
  <text x='20' y='248' fill='#0f172a' font-size='9.5' font-weight='700'>Suports:</text>
  <rect x='20' y='254' width='132' height='22' rx='4' fill='#fee2e2'/>
  <text x='86' y='269' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>SÍ (voladissos &gt;45°)</text>
  <text x='20' y='296' fill='#0f172a' font-size='9.5' font-weight='700'>Porositat / Anisotropia:</text>
  <text x='20' y='310' fill='#334155' font-size='9'>Alta anisotropia en Z</text>
  <text x='20' y='322' fill='#334155' font-size='9'>Buits entre cordons</text>
  <text x='20' y='344' fill='#0f172a' font-size='9.5' font-weight='700'>Clau P5:</text>
  <text x='20' y='358' fill='#475569' font-size='8.8'>Efecte escalonat</text>
  <text x='20' y='370' fill='#475569' font-size='8.8'>Baix cost · Prototips</text>
  <text x='20' y='382' fill='#475569' font-size='8.8'>Infill configurable</text>

  <!-- 2. SLA / DLP -->
  <rect x='169' y='52' width='148' height='356' rx='8' fill='#ffffff' stroke='#7c3aed' stroke-width='1.4'/>
  <rect x='169' y='52' width='148' height='30' rx='8' fill='#7c3aed'/>
  <text x='243' y='71' text-anchor='middle' fill='#ffffff' font-size='11.5' font-weight='700'>SLA / DLP</text>
  <text x='243' y='96' text-anchor='middle' fill='#6d28d9' font-size='9.5' font-weight='700' class='occlude-label'>Fluid (Resina UV)</text>
  <!-- Esquema SLA -->
  <rect x='184' y='128' width='118' height='55' fill='#ede9fe' stroke='#7c3aed' stroke-width='1.4'/>
  <rect x='204' y='142' width='78' height='22' fill='#a78bfa' stroke='#5b21b6'/>
  <line x1='243' y1='104' x2='243' y2='142' stroke='#9333ea' stroke-width='2' stroke-dasharray='3,2'/>
  <text x='262' y='118' fill='#7e22ce' font-size='8.5' font-weight='700'>UV</text>
  <rect x='194' y='165' width='98' height='7' fill='#334155'/>
  <!-- Specs -->
  <text x='177' y='202' fill='#0f172a' font-size='9.5' font-weight='700'>Principi:</text>
  <text x='177' y='215' fill='#334155' font-size='9'>Fotopolimerització en</text>
  <text x='177' y='227' fill='#334155' font-size='9'>cuba (resina termoest.)</text>
  <text x='177' y='248' fill='#0f172a' font-size='9.5' font-weight='700'>Suports:</text>
  <rect x='177' y='254' width='132' height='22' rx='4' fill='#fee2e2'/>
  <text x='243' y='269' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>SÍ (ancoratge + volad.)</text>
  <text x='177' y='296' fill='#0f172a' font-size='9.5' font-weight='700'>Porositat / Acabat:</text>
  <text x='177' y='310' fill='#047857' font-size='9' font-weight='700' class='occlude-label'>Molt baixa (quasi densa)</text>
  <text x='177' y='322' fill='#334155' font-size='9'>Màxima resolució</text>
  <text x='177' y='344' fill='#0f172a' font-size='9.5' font-weight='700'>Postprocés:</text>
  <text x='177' y='358' fill='#475569' font-size='8.8'>Rentat IPA + Postcurat</text>
  <text x='177' y='370' fill='#475569' font-size='8.8'>UV · Peces fràgils</text>
  <text x='177' y='382' fill='#475569' font-size='8.8'>Molt isòtropa</text>

  <!-- 3. SLS -->
  <rect x='326' y='52' width='148' height='356' rx='8' fill='#ffffff' stroke='#059669' stroke-width='1.4'/>
  <rect x='326' y='52' width='148' height='30' rx='8' fill='#059669'/>
  <text x='400' y='71' text-anchor='middle' fill='#ffffff' font-size='11.5' font-weight='700'>SLS (Polímers)</text>
  <text x='400' y='96' text-anchor='middle' fill='#047857' font-size='9.5' font-weight='700' class='occlude-label'>Llit de Pols (PA12)</text>
  <!-- Esquema SLS -->
  <rect x='341' y='128' width='118' height='55' fill='#d1fae5' stroke='#059669' stroke-width='1.4'/>
  <rect x='362' y='140' width='76' height='26' fill='#047857'/>
  <line x1='400' y1='104' x2='400' y2='140' stroke='#dc2626' stroke-width='2'/>
  <text x='424' y='118' fill='#dc2626' font-size='8.5' font-weight='700'>Làser</text>
  <!-- Specs -->
  <text x='334' y='202' fill='#0f172a' font-size='9.5' font-weight='700'>Principi:</text>
  <text x='334' y='215' fill='#334155' font-size='9'>Sinterització selectiva</text>
  <text x='334' y='227' fill='#334155' font-size='9'>per làser en pols calenta</text>
  <text x='334' y='248' fill='#0f172a' font-size='9.5' font-weight='700'>Suports:</text>
  <rect x='334' y='254' width='132' height='22' rx='4' fill='#dcfce7'/>
  <text x='400' y='269' text-anchor='middle' fill='#15803d' font-size='9.5' font-weight='700' class='occlude-label'>NO (pols autosoport.)</text>
  <text x='334' y='296' fill='#0f172a' font-size='9.5' font-weight='700'>Porositat:</text>
  <text x='334' y='310' fill='#b45309' font-size='9' font-weight='700' class='occlude-label'>Mitjana (superf. rugosa)</text>
  <text x='334' y='322' fill='#334155' font-size='9'>Sinterització sense fusió</text>
  <text x='334' y='344' fill='#0f172a' font-size='9.5' font-weight='700'>Avantatge:</text>
  <text x='334' y='358' fill='#475569' font-size='8.8'>Geometries complexes</text>
  <text x='334' y='370' fill='#475569' font-size='8.8'>i peces encaixades</text>
  <text x='334' y='382' fill='#475569' font-size='8.8'>Peces funcionals PA12</text>

  <!-- 4. SLM / DMLS -->
  <rect x='483' y='52' width='148' height='356' rx='8' fill='#ffffff' stroke='#dc2626' stroke-width='1.4'/>
  <rect x='483' y='52' width='148' height='30' rx='8' fill='#dc2626'/>
  <text x='557' y='71' text-anchor='middle' fill='#ffffff' font-size='11.5' font-weight='700'>SLM / DMLS</text>
  <text x='557' y='96' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>Llit de Pols Metàl·lica</text>
  <!-- Esquema SLM -->
  <rect x='498' y='128' width='118' height='55' fill='#fee2e2' stroke='#dc2626' stroke-width='1.4'/>
  <rect x='519' y='138' width='76' height='22' fill='#475569'/>
  <!-- Suports metal·lics -->
  <line x1='526' y1='160' x2='526' y2='176' stroke='#b91c1c' stroke-width='2'/>
  <line x1='557' y1='160' x2='557' y2='176' stroke='#b91c1c' stroke-width='2'/>
  <line x1='588' y1='160' x2='588' y2='176' stroke='#b91c1c' stroke-width='2'/>
  <rect x='506' y='176' width='102' height='7' fill='#1e293b'/>
  <line x1='557' y1='104' x2='557' y2='138' stroke='#dc2626' stroke-width='2.5'/>
  <!-- Specs -->
  <text x='491' y='202' fill='#0f172a' font-size='9.5' font-weight='700'>Principi:</text>
  <text x='491' y='215' fill='#334155' font-size='9'>Fusió completa per làser</text>
  <text x='491' y='227' fill='#334155' font-size='9'>en gas inert (Ar / N2)</text>
  <text x='491' y='248' fill='#0f172a' font-size='9.5' font-weight='700'>Suports:</text>
  <rect x='491' y='254' width='132' height='22' rx='4' fill='#fee2e2'/>
  <text x='557' y='269' text-anchor='middle' fill='#b91c1c' font-size='9.5' font-weight='700' class='occlude-label'>SÍ (tensions + calor!)</text>
  <text x='491' y='296' fill='#0f172a' font-size='9.5' font-weight='700'>Porositat:</text>
  <text x='491' y='310' fill='#047857' font-size='9' font-weight='700' class='occlude-label'>Molt baixa (~99% dens.)</text>
  <text x='491' y='322' fill='#334155' font-size='9'>Propietats quasi forja</text>
  <text x='491' y='344' fill='#0f172a' font-size='9.5' font-weight='700'>Postprocés:</text>
  <text x='491' y='358' fill='#475569' font-size='8.8'>Alleujament tensions,</text>
  <text x='491' y='370' fill='#475569' font-size='8.8'>tall placa (EDM) i</text>
  <text x='491' y='382' fill='#475569' font-size='8.8'>retirada de suports</text>

  <!-- 5. Binder Jetting -->
  <rect x='640' y='52' width='148' height='356' rx='8' fill='#ffffff' stroke='#d97706' stroke-width='1.4'/>
  <rect x='640' y='52' width='148' height='30' rx='8' fill='#d97706'/>
  <text x='714' y='71' text-anchor='middle' fill='#ffffff' font-size='11.5' font-weight='700'>Binder Jetting</text>
  <text x='714' y='96' text-anchor='middle' fill='#b45309' font-size='9.5' font-weight='700' class='occlude-label'>Pols + Aglutinant</text>
  <!-- Esquema BJ -->
  <rect x='655' y='128' width='118' height='55' fill='#fef3c7' stroke='#d97706' stroke-width='1.4'/>
  <rect x='676' y='142' width='76' height='24' fill='#f59e0b' stroke='#b45309'/>
  <rect x='696' y='104' width='36' height='14' fill='#475569'/>
  <circle cx='706' cy='125' r='2' fill='#2563eb'/>
  <circle cx='714' cy='131' r='2' fill='#2563eb'/>
  <circle cx='722' cy='125' r='2' fill='#2563eb'/>
  <!-- Specs -->
  <text x='648' y='202' fill='#0f172a' font-size='9.5' font-weight='700'>Principi:</text>
  <text x='648' y='215' fill='#334155' font-size='9'>Capçal inkjet diposita</text>
  <text x='648' y='227' fill='#334155' font-size='9'>aglutinant sobre pols</text>
  <text x='648' y='248' fill='#0f172a' font-size='9.5' font-weight='700'>Suports:</text>
  <rect x='648' y='254' width='132' height='22' rx='4' fill='#dcfce7'/>
  <text x='714' y='269' text-anchor='middle' fill='#15803d' font-size='9.5' font-weight='700' class='occlude-label'>NO (pols autosoport.)</text>
  <text x='648' y='296' fill='#0f172a' font-size='9.5' font-weight='700'>Porositat:</text>
  <text x='648' y='310' fill='#b91c1c' font-size='9' font-weight='700' class='occlude-label'>Alta en verd → forn</text>
  <text x='648' y='322' fill='#334155' font-size='9'>Porositat residual / inf.</text>
  <text x='648' y='344' fill='#0f172a' font-size='9.5' font-weight='700'>Postprocés clau:</text>
  <text x='648' y='358' fill='#475569' font-size='8.8'>Desaglutinat +</text>
  <text x='648' y='370' fill='#475569' font-size='8.8'>Sinterització al forn</text>
  <text x='648' y='382' fill='#475569' font-size='8.8'>(contracció 15–20%)</text>
</svg>`,
      keyPoints: [
        "FFF (filament termoplàstic) i SLA (resina líquida UV termoestable) requereixen suports; FFF presenta alta anisotropia en Z i efecte escalonat, mentre SLA ofereix màxima resolució i mínima porositat.",
        "En llit de pols, SLS (polímers com PA12) NO necessita suports perquè la pols envoltant sosté la peça (porositat mitjana), però SLM (metalls) SÍ necessita suports metàl·lics per ancorar, dissipar calor i frenar tensions tèrmiques.",
        "Binder Jetting diposita aglutinant líquid sobre pols sense suports, però la peça en verd és porosa i fràgil i exigeix desaglutinat i sinterització al forn (amb contracció del 15–20%)."
      ],
      examTraps: [
        "Assumir que totes les tecnologies de llit de pols prescindeixen de suports: SLS i Binder Jetting no en necessiten, però SLM (metall) SÍ que en necessita per tensions tèrmiques residuals i ancoratge a la placa base.",
        "Confondre SLS (sinterització de polímers, superfície porosa) amb SLM (fusió completa de metalls, densitat ~99%, atmosfera inerta).",
        "Oblidar que SLA utilitza resines fotopolímeres termoestables (irreversibles) que requereixen rentat amb alcohol isopropílic (IPA) i postcurat UV."
      ]
    }
  ],
  questions: []
});
