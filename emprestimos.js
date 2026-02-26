let usuarios = [
    // Exemplo de usuário cadastrado
    { id: 1, nome: "João Silva", email: "joao@email.com" },
    { id: 2, nome: "Maria Oliveira", email: "maria@email.com" }
];

// Função para cadastrar um usuário
function cadastrarUsuario(nome, email) {
    const id = usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1;
    const usuario = { id, nome, email };
    usuarios.push(usuario);
    return usuario;
}

// Função para listar todos os usuários
function listarUsuarios() {
    return usuarios;
}

// Função para buscar usuário por ID
function buscarUsuarioPorId(id) {
    return usuarios.find(usuario => usuario.id === id);
}

// Exportando as funções para serem usadas em outros módulos
module.exports = {
    cadastrarUsuario,
    listarUsuarios,
    buscarUsuarioPorId
};