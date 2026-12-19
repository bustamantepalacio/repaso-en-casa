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
- **Verificación.** Se probaron en Edge los nueve niveles, los reintentos, el guardado de estrellas al recargar y el diseño a 360 px de ancho.

| Nivel | Lectura | Matemáticas | Lógica |
| --- | --- | --- | --- |
| Fácil | Letras y sílabas | Conteo y orden hasta 10 | Clasificación y patrones sencillos |
| Medio | Rimas y frases cortas | Sumas y restas hasta 10 | Reglas y secuencias |
| Reto | Comprensión de historias de dos frases | Problemas con números hasta 20 | Acertijos con dos pistas |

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
