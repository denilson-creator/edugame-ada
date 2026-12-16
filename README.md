# EduGame v2.0 — Aprende, compite, descubre

Prototipo académico de videojuegos educativos para estudiantes de educación inicial y primaria. Esta versión conserva JavaScript y módulos `.mjs`, no necesita instalar dependencias externas y se ejecuta localmente con Node.js.

## 1. Requisitos

- Node.js 18 o superior (la versión del usuario, Node.js 26.13.1, cumple este requisito).
- Windows, PowerShell o una terminal compatible.
- Navegador actualizado: Chrome o Edge.
- Visual Studio Code para revisar y modificar el código.

No se necesita `npm install`. El proyecto no tiene dependencias de terceros.

## 2. Ejecutar en Windows

1. Descomprime el ZIP en una carpeta como `Documentos\EduGame` (no en `C:\Windows\System32`).
2. Haz doble clic en `iniciar.bat`.
3. Se abrirá el navegador en `http://localhost:3000`.
4. Mantén abierta la ventana de comandos mientras uses EduGame.
5. Para cerrar el servidor, vuelve a la consola y presiona `Ctrl + C`.

Si PowerShell bloquea `npm.ps1`, no es necesario cambiar la política de seguridad: utiliza `npm.cmd test` o ejecuta los archivos `.bat`.

## 3. Ejecutar pruebas y mediciones

- Doble clic en `pruebas.bat` para ejecutar pruebas y generar nuevas mediciones.
- Desde PowerShell, dentro de la carpeta del proyecto:
  - `node --test tests/*.test.mjs`
  - `node benchmark.mjs`
- `npm.cmd test` ejecuta las pruebas.
- `npm.cmd run bench` ejecuta las mediciones.

El benchmark actualiza `docs/resultados.csv`. La primera medición recibida con el proyecto se conserva en `docs/resultados_iniciales.csv` para poder comparar el estado inicial con futuras ejecuciones.

## 4. Contenido de la aplicación

- Tira y afloja.
- Carrera de sacos.
- Escalada del saber.
- Laberinto del saber.
- Búsqueda del tesoro.
- Guardianes de la naturaleza.
- Laboratorio algorítmico.

Incluye modalidad individual, dos jugadores por turnos y rival virtual en los juegos que la implementan. El laboratorio permite explorar algoritmos complementarios.

## 5. Tecnologías reales de esta versión

| Tecnología | Uso actual |
|---|---|
| HTML | Estructura de la página. |
| CSS | Diseño y estilos adaptables. |
| JavaScript ES Modules (`.mjs`) | Lógica de juegos y algoritmos. |
| Canvas 2D | Dibujo y animación de escenarios competitivos. |
| Node.js | Servidor HTTP local. |
| CSV / XLSX | Registro y análisis de mediciones. |

**No se debe afirmar que esta versión ya utiliza React, TypeScript, Babylon.js, Blender, Socket.IO o SQLite.** La incorporación de un motor 3D es una mejora futura y debe implementarse y probarse antes de incluirla como tecnología usada.

## 6. Estructura principal

- `public/algorithms.mjs`: funciones y estructuras algorítmicas documentadas.
- `public/app.mjs`: interfaz, juegos, preguntas e integración de algoritmos.
- `public/style.css`: presentación visual.
- `public/index.html`: documento HTML principal.
- `server.mjs`: servidor local.
- `benchmark.mjs`: mediciones de rendimiento.
- `tests/algorithms.test.mjs`: pruebas automatizadas.
- `docs/Fichas_tecnicas_algoritmos.md`: fichas para estudiar y defender cada algoritmo.
- `docs/Fichas_tecnicas_algoritmos.docx`: versión Word de las fichas.
- `docs/Mapa_trazabilidad.md`: relación entre algoritmo, función, archivo y videojuego.
- `docs/EduGame_Resultados_Experimentales.xlsx`: datos, resúmenes y gráficos del conjunto inicial.

## 7. Documentación para la exposición

Antes de preparar las diapositivas, estudia `docs/Fichas_tecnicas_algoritmos.md` y `docs/Mapa_trazabilidad.md`. Allí se distingue qué algoritmos se utilizan directamente en los juegos y cuáles se demuestran en el laboratorio.

No afirmes que Monte Carlo adapta automáticamente la dificultad: esa selección de dificultad matemática se realiza mediante `weighted()`. Trie se utiliza para búsqueda por prefijo en el laboratorio, no para seleccionar las preguntas de Comunicación. Backtracking también se demuestra en el laboratorio.

## 8. Alcance y limitaciones conocidas

- Los gráficos actuales son Canvas 2D; no son escenarios 3D reales.
- El multijugador entre dispositivos y la persistencia de usuarios no están implementados.
- Los bancos de preguntas son ejemplos pequeños y aún deben revisarse frente al currículo MINEDU.
- Guardianes de la naturaleza es un autómata celular didáctico, no un modelo ecológico calibrado.
- Las pruebas automatizadas validan comportamiento del código, no eficacia pedagógica.
- No se ha realizado un estudio con estudiantes que permita afirmar que EduGame mejora el aprendizaje.
- Los tiempos de benchmark dependen de la computadora y deben repetirse en el equipo de exposición.

## 9. Ruta recomendada de desarrollo

1. Confirmar que la versión v2.0 funciona en el equipo del usuario.
2. Estudiar y validar las fichas de algoritmos con los temas realmente desarrollados en clase.
3. Revisar y ampliar los bancos de preguntas según nivel y currículo.
4. Mejorar progresivamente las escenas; evaluar Babylon.js para la futura versión 3D sin eliminar el motor algorítmico.
5. Repetir benchmarks y pruebas de interfaz en el equipo de exposición.
6. Elaborar el informe y las diapositivas usando únicamente resultados y funcionalidades comprobados.
