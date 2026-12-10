# Galería fotográfica interactiva

Ejercicio de JavaScript para actualizar el DOM al entrar y salir de una miniatura.

[Abrir la galería](https://ecpachecop-bit.github.io/galeria-fotografica-interactiva/)

## Funcionamiento

- `upDate(previewPic)` muestra en la consola el evento, el `alt` y el `src`; después actualiza el texto y la imagen de fondo del panel `image`.
- `unDo()` restaura `background-image: url('')` y el mensaje «Pase el ratón por encima de una imagen para mostrarla aquí».
- Las miniaturas usan `onmouseover` y `onmouseout`. También admiten Tab mediante `onfocus` y `onblur`.

## Archivos

```text
index.html
css/gallery.css
js/gallery.js
imagenes/bacon.jpg
imagenes/bacon2.JPG
imagenes/bacon3.jpg
README.md
.nojekyll
.gitignore
```

Puede examinar directamente el [JavaScript](js/gallery.js) y el [HTML](index.html). Para usar la galería en su computador, abra `index.html`. Las fotografías están incluidas y no requieren conexión.

## Publicación

El proyecto es un sitio estático, sin instalación ni compilación. GitHub Pages utiliza la rama `main` y la carpeta raíz `/(root)`. `index.html` debe permanecer en la raíz, junto con las carpetas de estilos, JavaScript e imágenes.

## Comprobación antes de entregar

Pase el ratón por cada foto y retírelo. Compruebe el cambio de descripción, el fondo y la restauración del mensaje. Abra también el enlace publicado para comprobar que las tres fotos cargan. Complete después las revisiones por pares que le asigne el curso.

## Atribución

Adaptación educativa de [JS - Gallery Homework, de Colleen van Lent](https://codepen.io/ColleenEMc/pen/wKYxZa). Se conservan las fotografías del ejemplo y los nombres `image`, `preview`, `upDate` y `unDo`. Las fotografías no se presentan como material propio.
