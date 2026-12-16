# Protocolo de validación de EduGame

## A. Pruebas de corrección

1. Ejecutar `node --test tests/*.test.mjs`.
2. Registrar fecha, sistema operativo y versión de Node.js.
3. Conservar la salida de la terminal en `docs/pruebas.txt`.
4. Si una prueba falla, no modificar el resultado esperado para “hacerla pasar” sin revisar primero el algoritmo.

## B. Pruebas manuales de la interfaz

| Prueba | Acción | Resultado esperado | Estado / observación |
|---|---|---|---|
| Inicio | Abrir `http://localhost:3000` | Aparece la selección de nivel, área y modalidad | Pendiente de verificar en PC del usuario |
| Juegos | Iniciar cada uno de los seis juegos | Se muestra la pantalla y se puede volver al menú | Pendiente |
| Dos jugadores | Elegir modalidad local | Los turnos alternan al responder | Pendiente |
| Rival virtual | Elegir modalidad bot | El rival puede sumar puntos o avanzar | Pendiente |
| Pausa | Pausar y continuar | La partida cambia de estado | Pendiente |
| Laberinto | Generar mapa y solicitar ruta óptima | Se muestra mapa válido y pista Dijkstra | Pendiente |
| Ecosistema | Avanzar varias generaciones | Cambia el arreglo de celdas y se actualizan conteos | Pendiente |
| Laboratorio | Ejecutar Monte Carlo y grafo | Se muestran métricas y recorridos | Pendiente |

## C. Repetición de benchmarks

Ejecutar `node benchmark.mjs` en el equipo de exposición. El archivo `docs/resultados.csv` se actualiza. No reemplazar `docs/resultados_iniciales.csv`.

Anotar junto con los resultados:
- Fecha y hora.
- Modelo de procesador y memoria RAM, si se conocen.
- Sistema operativo.
- Versión de Node.js.
- Número de repeticiones.
- Si había otros programas exigentes abiertos.

## D. Interpretación

Los tiempos de ejecución pueden variar por procesador, carga del sistema y calentamiento del entorno. Comparar algoritmos con el mismo mapa y tamaño de entrada. BFS informa pasos/aristas; Dijkstra informa costo ponderado. Son métricas distintas y deben analizarse por separado.
