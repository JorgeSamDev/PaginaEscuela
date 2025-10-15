let indiceActual = 0
const comentarios = document.querySelectorAll('.burbujaComentario')

function mostrarComentario(nuevoIndice) {
  comentarios.forEach(c => c.classList.remove('visible'))
  comentarios[nuevoIndice].classList.add('visible')
}

function cambiarComentario(direccion) {
  indiceActual += direccion
  if (indiceActual < 0) indiceActual = comentarios.length - 1
  if (indiceActual >= comentarios.length) indiceActual = 0
  mostrarComentario(indiceActual)
}

mostrarComentario(indiceActual)
