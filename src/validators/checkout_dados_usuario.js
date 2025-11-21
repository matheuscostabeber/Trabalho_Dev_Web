

function validarCheckout(dados) {
  if (!dados.nome) return false;
  if (!dados.endereco) return false;
  if (!dados.cep) return false;
  if (!dados.email) return false;

  return true;
}

module.exports = validarCheckout;
