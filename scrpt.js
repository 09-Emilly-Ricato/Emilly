const API_URL = 'http://localhost:8080/usuarios';

// 1. FUNÇÃO PARA LISTAR USUÁRIOS (GET)
async function listarUsuarios() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar usuários');
        
        const usuarios = await response.json(); // Retorna o Map { id: "nome" }
        console.log('Usuários cadastrados:', usuarios);
        
        // Exemplo: Se tiver uma lista <ul id="lista"> no HTML
        const listaElement = document.getElementById('lista');
        if (listaElement) {
            listaElement.innerHTML = ''; // Limpa a lista
            Object.entries(usuarios).forEach(([id, nome]) => {
                listaElement.innerHTML += `<li>ID: ${id} - Nome: ${nome}</li>`;
            });
        }
    } catch (error) {
        console.error('Erro na requisição GET:', error);
    }
}

// 2. FUNÇÃO PARA CRIAR USUÁRIO (POST)
async function criarUsuario(id, nome) {
    try {
        // Envia como RequestParam (URLSearchParams) conforme configurado no Spring
        const urlComParametros = `${API_URL}?id=${id}&nome=${encodeURIComponent(nome)}`;
        
        const response = await fetch(urlComParametros, {
            method: 'POST'
        });

        if (!response.ok) throw new Error('Erro ao criar usuário');

        const resultadoText = await response.text();
        console.log(resultadoText);
        
        // Atualiza a lista na tela após cadastrar
        listarUsuarios();
    } catch (error) {
        console.error('Erro na requisição POST:', error);
    }
}

// Executa a listagem assim que a página carregar
document.addEventListener('DOMContentLoaded', listarUsuarios);

    
    // Todo o restante do seu código (métodos, variáveis) fica aqui dentro...
