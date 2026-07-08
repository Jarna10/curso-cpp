function obtenerElemento(id) {
  return document.getElementById(id);
}

async function cargarCodigoFuente(path, outputId) {
  const output = obtenerElemento(outputId);
  if (!output) {
    return;
  }

  try {
    const respuesta = await fetch(path);
    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar el archivo: ${path}`);
    }

    output.textContent = await respuesta.text();
  } catch (error) {
    output.textContent = `Error al cargar el código fuente.\n${error.message}`;
  }
}

function ejecutarCodigo() {
  const entrada = obtenerElemento("entrada-usuario");
  const salida = obtenerElemento("salida-programa");

  if (!salida) {
    return;
  }

  const valorEntrada = entrada ? entrada.value.trim() : "";
  salida.textContent = [
    "Integración con Judge0 CE pendiente.",
    "Esta función está lista para conectar el envío de código y entrada.",
    `Entrada capturada: ${valorEntrada || "(vacía)"}`,
  ].join("\n");
}

function inicializarEjercicio() {
  const body = document.body;
  const codigoPath = body.dataset.codigoPath;

  if (codigoPath) {
    cargarCodigoFuente(codigoPath, "codigo-fuente");
  }

  const botonEjecutar = obtenerElemento("boton-ejecutar");
  if (botonEjecutar) {
    botonEjecutar.addEventListener("click", ejecutarCodigo);
  }
}

document.addEventListener("DOMContentLoaded", inicializarEjercicio);
