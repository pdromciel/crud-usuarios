// Array para armazenar os usuários (simula um banco de dados)
let usuarios = [];
let editingId = null;

// Função para gerar ID único
function generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
}

// Função para criar usuário (CREATE)
function createUser(userData) {
    const newUser = {
        id: generateId(),
        ...userData,
        createdAt: new Date().toLocaleString('pt-BR')
    };
    
    usuarios.push(newUser);
    renderUsers();
    showSuccessMessage('Usuário adicionado com sucesso!');
}

// Função para atualizar usuário (UPDATE)
function updateUser(id, userData) {
    const index = usuarios.findIndex(user => user.id === id);
    if (index !== -1) {
        usuarios[index] = {
            ...usuarios[index],
            ...userData,
            updatedAt: new Date().toLocaleString('pt-BR')
        };
        renderUsers();
        showSuccessMessage('Usuário atualizado com sucesso!');
    }
}

// Função para deletar usuário (DELETE)
function deleteUser(id) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
        usuarios = usuarios.filter(user => user.id !== id);
        renderUsers();
        showSuccessMessage('Usuário excluído com sucesso!');
    }
}

// Função para renderizar a lista de usuários (READ)
function renderUsers() {
    const container = document.getElementById('users-container');
    
    if (usuarios.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span>📋</span>
                <p>Nenhum usuário cadastrado ainda.<br>Adicione o primeiro usuário acima!</p>
            </div>
        `;
        return;
    }

    const table = `
        <table class="users-table">
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Telefone</th>
                    <th>Cargo</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                ${usuarios.map(user => `
                    <tr>
                        <td>${user.nome}</td>
                        <td>${user.email}</td>
                        <td>${user.telefone}</td>
                        <td>${user.cargo}</td>
                        <td>
                            <div class="actions">
                                <button class="btn btn-edit" onclick="editUser('${user.id}')">
                                    ✏️ Editar
                                </button>
                                <button class="btn btn-delete" onclick="deleteUser('${user.id}')">
                                    🗑️ Excluir
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = table;
}

// Função para editar usuário
function editUser(id) {
    const user = usuarios.find(u => u.id === id);
    if (user) {
        // Preenche o formulário com os dados do usuário
        document.getElementById('nome').value = user.nome;
        document.getElementById('email').value = user.email;
        document.getElementById('telefone').value = user.telefone;
        document.getElementById('cargo').value = user.cargo;
        
        // Altera o estado para edição
        editingId = id;
        document.getElementById('form-title').textContent = '✏️ Editar Usuário';
        document.getElementById('submit-btn').textContent = 'Atualizar Usuário';
        
        // Scroll para o formulário
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Função para cancelar edição
function cancelEdit() {
    editingId = null;
    document.getElementById('user-form').reset();
    document.getElementById('form-title').textContent = ' Adicionar Novo Usuário';
    document.getElementById('submit-btn').textContent = 'Adicionar Usuário';
}

// Função para mostrar mensagem de sucesso
function showSuccessMessage(message) {
    // Remove mensagem anterior se existir
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = `✅ ${message}`;
    document.body.appendChild(messageDiv);
    
    // Remove a mensagem após 3 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Event listener para o formulário
document.getElementById('user-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const userData = {
        nome: formData.get('nome').trim(),
        email: formData.get('email').trim(),
        telefone: formData.get('telefone').trim(),
        cargo: formData.get('cargo').trim()
    };
    
    // Validação básica
    if (!userData.nome || !userData.email || !userData.telefone || !userData.cargo) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    if (editingId) {
        // Atualizar usuário existente
        updateUser(editingId, userData);
        cancelEdit();
    } else {
        // Criar novo usuário
        createUser(userData);
        this.reset();
    }
});

// Inicializa a aplicação quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    renderUsers();

});