# Repaso en casa

Web en español con actividades de lectura, matemáticas y lógica para niños de 6 años. Abre `index.html` para probarla. Cada tema completado da una estrella que se guarda en el navegador.

[Abrir la web de repaso](https://bustamantepalacio.github.io/repaso-en-casa/)

## Progreso

- **Contenido.** Hay 15 ejercicios en español, cinco por tema. La web permite reintentar cada pregunta y muestra cuándo la respuesta es correcta.
- **Seguimiento.** La sección **Mi progreso** muestra qué temas se han completado. Cada tema da una estrella y el navegador la conserva al recargar la página. Otro dispositivo empieza con su propio progreso.
- **Publicación.** El sitio está publicado en GitHub Pages desde la raíz de la rama `main`.
- **Verificación.** Se probaron en Edge los 15 ejercicios, los reintentos, el guardado al recargar y el diseño a 360 px de ancho. También se comprobó que la web publicada sirve los archivos del juego y la ilustración.

## Posibles mejoras

1. **Ampliar los ejercicios por nivel.** Empezar con sílabas, sumas hasta 10 y patrones de dos elementos. Añadir retos más largos según lo que ya haga con soltura.
2. **Añadir pistas visuales.** Usar dibujos para contar o reconocer palabras y ofrecer una pista cuando una pregunta cueste.
3. **Variar cada sesión.** Seleccionar cinco preguntas de un banco más amplio y mezclar las opciones para que pueda repetir un tema con ejercicios distintos.
4. **Mostrar qué conviene repasar.** Guardar en el navegador los primeros intentos por tema y mostrar al adulto qué ejercicios costaron más.

## Publicar en GitHub Pages

1. Crea un repositorio llamado `repaso-en-casa`. Con GitHub Free, elige **Public** para usar Pages. Si vas a subir fotos, nombres u otros datos personales, mantenlos fuera de este repositorio.
2. Sube el contenido de esta carpeta a la raíz del repositorio en la rama `main`, incluidos `index.html` y la carpeta `assets`.
3. En **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y `/(root)` y pulsa **Save**.
4. Cuando termine la publicación, abre la dirección que aparece en **Settings → Pages**. Normalmente será `https://TU-USUARIO.github.io/repaso-en-casa/`.

[Guía oficial de publicación con GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Añadir ejercicios

Edita [actividades.js](actividades.js). Dentro de `preguntas` copia una pregunta del tema que quieres ampliar y cambia su texto, sus opciones y el valor de `correcta`. El valor `0` corresponde a la primera opción, `1` a la segunda y `2` a la tercera.

```js
{ texto: '¿Cuánto es 2 + 2?', opciones: ['3', '4', '5'], correcta: 1 },
```

Al guardar en la rama de publicación, GitHub Pages actualiza la web con los nuevos ejercicios.
