const {criarProduto} = require('./controllers/ProdutoController');

const Produto =  riarProduto('Livro', 50,99, 'Livro para ler.');

console.log(`Produto criado: ${Produto.nome} - R$${Produto.preco} - ${Produto.descricao}`);