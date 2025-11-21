

function validarBusca(texto) {
  if (!texto) return true;
  if (texto.length < 2) return false;
  return true;
}

module.exports = validarBusca;
