const livros = require('./livros');

// Cadastrar um livro
livros.cadastrarLivro('Dom Casmurro', 'Machado de Assis', 1899);

// Listar todos os livros
console.log(livros.listarLivros());

// Buscar um livro pelo ID
console.log(livros.buscarLivroPorId(1));

// Atualizar um livro
livros.atualizarLivro(1, 'O Senhor dos Anéis: A Sociedade do Anel', 'J.R.R. Tolkien', 1954, false);

// Remover um livro
livros.removerLivro(2);

const usuarios = require('./usuarios');

// Cadastrar um usuário
usuarios.cadastrarUsuario('Carlos Souza', 'carlos@email.com');

// Listar todos os usuários
console.log(usuarios.listarUsuarios());

// Buscar um usuário pelo ID
console.log(usuarios.buscarUsuarioPorId(1));

const usuarios = require('./usuarios');

// Cadastrar um usuário
usuarios.cadastrarUsuario('Carlos Souza', 'carlos@email.com');

// Listar todos os usuários
console.log(usuarios.listarUsuarios());

// Buscar um usuário pelo ID
console.log(usuarios.buscarUsuarioPorId(1));