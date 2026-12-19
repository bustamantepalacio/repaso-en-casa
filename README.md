# Repaso en casa

Web en español con actividades de lectura, matemáticas y lógica para niños de 6 años. Abre `index.html` para probarla. Cada tema completado da una estrella que se guarda en el navegador.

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
