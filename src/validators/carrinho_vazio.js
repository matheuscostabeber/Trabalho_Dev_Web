

function validarCarrinhoVazio(itens) {
  if (!itens || itens.length === 0) {
    return false;
  }
  return true;
}

module.exports = validarCarrinhoVazio;
