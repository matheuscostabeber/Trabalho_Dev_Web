const data = {
  produtos: [
    {
      id: 1,
      nome: "Camiseta Oversized Preta",
      preco: 99.90,
      imagem: "/img/camiseta1.jpg",
      descricao: "Camiseta estilo streetwear oversized, tecido premium.",
      categoria: "Streetwear"
    },
    {
      id: 2,
      nome: "Moletom Hoodie Preto",
      preco: 199.90,
      imagem: "/img/moletom1.jpg",
      descricao: "Moletom confortável e estiloso, ideal para noites frias.",
      categoria: "Streetwear"
    },
    {
      id: 3,
      nome: "Boné Classic Black",
      preco: 59.90,
      imagem: "/img/bone1.jpg",
      descricao: "Boné minimalista preto, combina com tudo.",
      categoria: "Acessórios"
    }
  ],

  carrinho: [],

  dados_sobre: {
    nome: "Streetwear Co.",
    descricao: "Moda urbana minimalista e moderna.",
    redes: {
      instagram: "https://instagram.com/streetwear.co",
      twitter: "https://twitter.com/streetwear.co"
    }
  }
};

module.exports = data;
