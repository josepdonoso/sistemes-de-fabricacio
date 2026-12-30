# Auditoria tècnica — Atles de Sistemes de Fabricació

## Resultat global

**Estat: bona base per començar una prova de publicació; encara no és una validació final de producció.**

| Comprovació | Resultat |
|---|---:|
| Fitxers lliurats | 26/26 |
| Mòduls | 5/5 |
| Fitxers visuals | 5/5 |
| Fitxers de preguntes | 20/20 |
| Preguntes | 500 |
| Preguntes per mòdul | 100 cadascun |
| Tandes | 20/20 de 25 preguntes |
| Diagrames SVG | 29 |
| SVG XML vàlids | 29/29 |
| Etiquetes `occlude-label` | 390 |
| Diagrames amb 3 `keyPoints` i 3 `examTraps` | 29/29 |
| IDs de preguntes duplicats | 0 |
| IDs de diagrames duplicats | 0 |
| Referències `diagramRef` inexistents | 0 |
| Referències SVG internes sense destinació | 0 |
| IDs SVG duplicats entre diagrames | 0 |
| Errors de sintaxi als 25 JS | 0 |
| Errors de sintaxi als 2 scripts inline de `index.html` | 0 |
| Referències `<script src>` absents | 0 |

## Distribució de preguntes

Cada mòdul té exactament la mateixa distribució:

| Tipus | Preguntes per mòdul |
|---|---:|
| `falsa` | 36 |
| `certa` | 32 |
| `quantes` | 16 |
| `visual` | 16 |
| **Total** | **100** |

Totes les preguntes tenen quatre opcions i un `correctIndex` dins del rang. Les IDs són seqüencials de `mX_q001` a `mX_q100`, sense repeticions. Les 16 preguntes visuals de cada mòdul apunten a diagrames existents.

## Diagrames

| Mòdul | Tema | SVG |
|---|---|---:|
| 1 | T1–T2: Introducció, metrologia i qualitat | 6 |
| 2 | T3A: Eines de tall i tornejament | 6 |
| 3 | T3B: Fresatge, foradament, rectificat i no convencionals | 6 |
| 4 | T4–T5: Fosa i sinterització | 5 |
| 5 | T6–T8: Deformació, plàstics i fabricació additiva | 6 |
| **Total** | | **29** |

Els 29 SVG s'han renderitzat per a una inspecció visual general. La sintaxi XML és vàlida, les referències internes a `marker`/altres recursos es resolen dins de cada SVG i no s'han detectat IDs repetits entre els diagrames. Els gràfics tenen 390 etiquetes marcades per a Active Recall.

## Comprovacions de l'`index.html`

- Carrega els 25 fitxers JS existents en l'ordre adequat: visual + quatre tandes per mòdul.
- Inicialitza `window.SF_MODULES` i `window.SF_EXTRA_QUESTIONS` abans de carregar les dades.
- Fusiona les preguntes suplementàries amb els mòduls i deduplica per ID.
- Inclou navegació per mòdul, atles SVG, oclusió, banc d'errors/semàfor, simulador de mòdul i simulacre global.
- Inclou exportació/importació JSON del progrés.
- No depèn de llibreries externes ni d'URL externes per funcionar.
- Els 25 camins de `<script src>` existeixen a la mateixa carpeta.

## Millores necessàries abans de considerar-la acabada

1. **Historial de simulacres:** ara es desa `semaphore`, `seen` i `failed`; no es desa una col·lecció de resultats amb data, puntuació, encerts/errors/blancs i durada.
2. **Dificultat:** les preguntes no tenen un camp estructurat `difficulty` (per exemple, bàsica/mitjana/alta o 1–3), així que el simulador no pot oferir un filtre real per dificultat.
3. **Taxonomia de subtemes:** hi ha 94 subtemes diferents al mòdul 1, 96 al mòdul 2, 29 al mòdul 3, 99 al mòdul 4 i 61 al mòdul 5. En mòduls 1, 2 i 4 moltes preguntes tenen una etiqueta única; el filtre de subtema es converteix pràcticament en un selector de preguntes individuals. Convé afegir una categoria superior estable (`topicGroup`) o normalitzar les etiquetes.
4. **Protecció de les respostes:** `correctIndex` està al JavaScript que es descarrega al navegador. Un visitant pot inspeccionar-lo. No s'ha de tractar aquest banc com un examen confidencial. Per protegir les respostes caldria una API/servidor que corregeixi al servidor.
5. **Persistència:** `localStorage` guarda el progrés en el navegador i dispositiu actual; no hi ha comptes ni sincronització al núvol.
6. **Puntuació oficial:** el codi aplica `+6/N`, `−2/N`, `0` en blanc i limita la nota inferior a zero. La documentació de planificació aportada conté també un exemple de `+0,5`/`−1/6`, que només coincideix amb aquella fórmula quan `N=12`. Cal verificar el criteri oficial exacte abans d'etiquetar la puntuació com a nota oficial.
7. **Verificació d'allotjament:** encara no s'ha publicat a GitHub Pages ni s'ha provat incrustada a Google Sites. Cal comprovar la càrrega externa, el comportament de `localStorage` dins l'iframe i l'altura de la incrustació després de tenir la URL real.
8. **Revisió de contingut:** aquesta auditoria comprova forma, estructura i enllaços; no valida cadascuna de les 500 respostes ni totes les afirmacions tècniques contra els apunts i els exàmens oficials.

## Recomanació

Conservar els 26 fitxers originals i fer primer un desplegament de prova sense reescriure el contingut. Després, fer una iteració acotada del motor per afegir historial de notes, dificultat i agrupació de subtemes. En paral·lel, validar el contingut tècnic amb les fonts acadèmiques abans de presentar el banc com a material definitiu.
