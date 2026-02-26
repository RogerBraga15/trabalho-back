let livros = [
    // Exemplo de livro cadastrado
    { id: 1, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954, disponivel: true },
    { id: 2, titulo: "1984", autor: "George Orwell", ano: 1949, disponivel: true }
];

// Função para cadastrar um livro
function cadastrarLivro(titulo, autor, ano) {
    const id = livros.length ? livros[livros.length - 1].id + 1 : 1;
    const livro = { id, titulo, autor, ano, disponivel: true };
    livros.push(livro);
    return livro;
}

// Função para listar todos os livros
function listarLivros() {
    return livros;
}

// Função para buscar livro por ID
function buscarLivroPorId(id) {
    return livros.find(livro => livro.id === id);
}

// Função para atualizar livro
function atualizarLivro(id, titulo, autor, ano, disponivel) {
    const livro = buscarLivroPorId(id);
    if (livro) {
        livro.titulo = titulo || livro.titulo;
        livro.autor = autor || livro.autor;
        livro.ano = ano || livro.ano;
        livro.disponivel = (disponivel !== undefined) ? disponivel : livro.disponivel;
        return livro;
    }
    return null;  // Retorna null se o livro não for encontrado
}

// Função para remover um livro
function removerLivro(id) {
    const index = livros.findIndex(livro => livro.id === id);
    if (index !== -1) {
        livros.splice(index, 1);
        return true;  // Livro removido com sucesso
    }
    return false;  // Livro não encontrado
}

// Exportando as funções para serem usadas em outros módulos
module.exports = {
    cadastrarLivro,
    listarLivros,
    buscarLivroPorId,
    atualizarLivro,
    removerLivro
};