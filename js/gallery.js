// Se conservan los nombres upDate y unDo del código inicial del curso.

function upDate(previewPic) {
  // Estos mensajes permiten comprobar el evento y los datos de la miniatura.
  console.log("Se ejecutó upDate");
  console.log("Texto alternativo:", previewPic.alt);
  console.log("Fuente de la imagen:", previewPic.src);

  const image = document.getElementById("image");

  // textContent coloca el alt como texto, sin interpretarlo como HTML.
  image.textContent = previewPic.alt;
  image.style.backgroundImage = 'url("' + previewPic.src + '")';
}

function unDo() {
  const image = document.getElementById("image");

  // Al salir de la miniatura, restauramos el fondo y el mensaje originales.
  image.style.backgroundImage = "url('')";
  image.textContent = "Pase el ratón por encima de una imagen para mostrarla aquí";
}
