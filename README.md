# Repaso en casa

Web en español con actividades de lectura, matemáticas y lógica para niños de 6 años. Abre `index.html` para probarla. Cada tema completado da una estrella que se guarda en el navegador.

[Abrir la web de repaso](https://bustamantepalacio.github.io/repaso-en-casa/)

## Progreso

- **Contenido.** Hay 81 ejercicios en español, nueve por nivel en cada tema. La web permite reintentar cada pregunta y muestra cuándo la respuesta es correcta.
- **Rondas.** Cada intento tiene cuatro preguntas distintas de las de la ronda anterior del mismo nivel. Cuando vuelve a salir una pregunta, sus opciones cambian de orden. El historial se guarda en el navegador.
- **Apoyo visual.** Los 27 ejercicios de Fácil muestran un dibujo, una serie o una fila de números. Todos los ejercicios incluyen una pista desplegable, con ilustraciones o diagramas en otros niveles cuando ayudan a razonar.
- **Lectura en voz alta.** Pulsa **Escuchar** para oír el enunciado en español. Para oír la ayuda, abre **Pista** y pulsa **Escuchar pista**. Ambos botones leen a un ritmo pausado y prefieren una voz de Google en español si el navegador la ofrece. En los demás casos usan una voz en español del dispositivo.
- **Seguimiento.** Completar una ronda normal da una estrella por tema. **Mi progreso** conserva las estrellas y muestra el número de ejercicios practicados por tema y nivel. Agrupa primero las preguntas pendientes de repaso, ordenadas por número de errores. Si más adelante se acierta una pregunta a la primera, aparece como superada. El historial de respuestas empieza al usar esta versión y se guarda en el navegador.
- **Repaso dirigido.** Abre un tema y nivel en **Mi progreso** y pulsa **Practicar pendientes** para jugar solo con sus preguntas marcadas para repasar. Al terminar, puedes volver al mismo nivel del resumen con la lista actualizada.
- **Publicación.** El sitio está publicado en GitHub Pages desde la raíz de la rama `main`.
- **Verificación de las actividades.** Se probaron 27 rondas en los nueve niveles, incluidas la rotación de preguntas, la mezcla de opciones y los reintentos. También se comprobó el repaso de pendientes, la conservación del progreso al recargar y el diseño a 360 px de ancho.
- **Verificación del audio.** En Edge se probó la lectura por separado del enunciado y de la pista con la voz Laura a velocidad 0,78. La preferencia por una voz de Google en español se verificó con una lista simulada. En Chrome se comprobó la reproducción con la voz de respaldo.

| Nivel | Lectura | Matemáticas | Lógica |
| --- | --- | --- | --- |
| Fácil | Letras y sílabas | Conteo y orden hasta 10 | Clasificación y patrones sencillos |
| Medio | Rimas y frases cortas | Sumas y restas hasta 10 | Reglas y secuencias |
| Reto | Comprensión de historias de dos frases | Problemas con números hasta 20 | Acertijos con dos pistas |

## Posibles mejoras

1. **Elegir y preescuchar la voz.** Mostrar las voces en español que ofrece el navegador y permitir ajustar la velocidad. Probar una voz real de Google en un dispositivo donde esté disponible.
2. **Ampliar la práctica por habilidad.** Añadir ejercicios de sílabas, cálculo y patrones en función de las dificultades observadas. Mostrar en **Mi progreso** qué habilidad se repite entre las preguntas pendientes.
3. **Añadir pistas en pasos cortos.** Resaltar una sílaba, marcar el punto de partida en una fila de números o señalar la pareja que se repite en un patrón.
4. **Guardar una copia del progreso.** Permitir exportar e importar estrellas y respuestas para recuperarlas o trasladarlas a otro navegador.
5. **Verificar en teléfonos y tabletas.** Probar los botones de audio, la apertura de pistas y el repaso de pendientes en Android y iPad.

## Publicar en GitHub Pages

1. Crea un repositorio llamado `repaso-en-casa`. Con GitHub Free, elige **Public** para usar Pages. Si vas a subir fotos, nombres u otros datos personales, mantenlos fuera de este repositorio.
2. Sube el contenido de esta carpeta a la raíz del repositorio en la rama `main`, incluidos `index.html` y la carpeta `assets`.
3. En **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y `/(root)` y pulsa **Save**.
4. Cuando termine la publicación, abre la dirección que aparece en **Settings → Pages**. Normalmente será `https://TU-USUARIO.github.io/repaso-en-casa/`.

[Guía oficial de publicación con GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Añadir ejercicios

Edita [actividades.js](actividades.js). Busca el tema y el nivel que quieres ampliar dentro de `niveles`. Copia una entrada de `preguntas` y cambia el texto, las opciones y el valor de `correcta`. El valor `0` corresponde a la primera opción, `1` a la segunda y `2` a la tercera.

En `pista`, da un paso que ayude a pensar la respuesta. Si incluyes `dibujo`, descríbelo también en `alternativa` para lectores de pantalla.

```js
{
  texto: '¿Cuánto es 2 + 2?', opciones: ['3', '4', '5'], correcta: 1,
  dibujo: '● ● + ● ●', alternativa: 'Dos puntos más otros dos puntos',
  pista: 'Junta los dos grupos y cuenta todos los puntos.',
},
```

Al guardar en la rama de publicación, GitHub Pages actualiza la web con los nuevos ejercicios.
