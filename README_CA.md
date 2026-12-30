# Atles interactiu de Sistemes de Fabricació

Aquest paquet conté el motor i els 25 fitxers JavaScript de contingut que formen l'aplicació.

## Contingut

- `index.html`: motor de l'aplicació.
- `mod1_visual.js` ... `mod5_visual.js`: esquemes SVG, punts clau i trampes d'examen.
- `mod1_q1.js` ... `mod5_q4.js`: quatre tandes de 25 preguntes per mòdul.
- `.nojekyll`: evita que GitHub Pages processi el projecte amb Jekyll.
- `AUDITORIA_TECNICA.md`: resultats de la comprovació estàtica.
- `PREVISUALITZACIO_DIAGRAMES.jpg`: làmina amb els 29 SVG.

## Provar-ho en local

1. Descomprimeix aquest paquet.
2. Mantén `index.html`, els 25 `.js` i `.nojekyll` a la mateixa carpeta.
3. Obre `index.html` amb un navegador modern.
4. Comprova que el menú mostri 5 mòduls, 29 SVG i 100 preguntes per mòdul.

Per a una prova més semblant a l'allotjament web, també pots obrir un servidor local estàtic des d'aquesta carpeta, per exemple amb `python -m http.server 8000`, i visitar `http://localhost:8000`.

## Publicar amb GitHub Pages

1. Crea un repositori GitHub per al projecte.
2. Puja al directori arrel del repositori tots els fitxers d'aquest paquet. No posis `index.html` dins d'una subcarpeta.
3. Fes el repositori públic si fas servir GitHub Free.
4. A GitHub, obre **Settings → Pages**.
5. A **Build and deployment**, tria **Deploy from a branch**.
6. Selecciona la branca `main` i la carpeta `/ (root)` i desa.
7. Espera que GitHub Pages indiqui la URL publicada i obre-la directament per comprovar que carrega.

Quan actualitzis un mòdul, substitueix només el fitxer corresponent al repositori i fes un nou commit. Com que els camins dels `<script src="...">` són relatius, els 26 fitxers originals poden continuar junts a l'arrel.

## Integrar-lo a Google Sites

1. Obre el teu Google Sites en mode edició.
2. Ves a **Insereix → Incorpora → Per URL** (o crea una pàgina d'incrustació completa).
3. Enganxa la URL HTTPS de GitHub Pages.
4. Ajusta la mida/altura del bloc o utilitza la pàgina completa incrustada.
5. Publica el Google Sites i prova el resultat des de la URL pública, no només des de la previsualització de l'editor.

Google Sites permet incorporar pàgines externes, però la pàgina allotjada també ha de permetre que es mostri dins d'un `iframe`. Cal comprovar aquest punt amb la URL publicada real; si no es pot incrustar, no és un error dels SVG ni de les preguntes, sinó una restricció d'incrustació de l'allotjament.

## Límits importants abans de fer-la pública

- Els bancs de preguntes es carreguen al navegador. Per tant, les respostes correctes (`correctIndex`) també són visibles per a qualsevol persona que inspeccioni els fitxers JavaScript. Aquesta arquitectura és adequada per a una eina d'estudi oberta, però no protegeix un examen privat.
- El progrés es desa a `localStorage` del navegador. No se sincronitza automàticament entre dispositius ni entre navegadors.
- El motor actual desa semàfor, preguntes vistes i preguntes fallades, però no conserva un historial de notes de cada simulacre.
- La dificultat de cada pregunta no està etiquetada amb un camp específic. El filtre actual és per subtema, i alguns mòduls tenen massa subtemes únics per fer-lo còmode.
- Abans d'utilitzar la nota com si fos oficial, cal confirmar amb el criteri de l'assignatura la penalització i si la nota neta té un mínim de zero. El motor actual calcula `+6/N` per encert, `−2/N` per error i `0` en blanc, amb topall mínim de zero.

## Abast de l'auditoria

S'han validat la sintaxi JavaScript, l'estructura dels bancs de preguntes, les referències entre preguntes i diagrames, la sintaxi XML dels SVG i la presència de les etiquetes d'Active Recall. Aquesta auditoria no certifica que totes les afirmacions tècniques i respostes siguin correctes respecte dels apunts o dels exàmens oficials: aquesta validació de contingut és una fase separada.
