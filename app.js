const mockDB = {
    alunos: [
        { id: 1, matricula: "2024001", nome: "Lucas Rodrigues" },
        { id: 2, matricula: "2024002", nome: "Mariana Costa" }
    ],
    usuarios: [ { id: 1 } ], // Mock reduzido para exemplo
    avaliacoes: []
};

function switchTab(targetId) {
    // Atualiza links do menu
    document.querySelectorAll('.nav-link-custom').forEach(l => l.classList.remove('active'));
    const linkAtivo = document.querySelector(`.nav-link-custom[onclick="switchTab('${targetId}')"]`);
    if(linkAtivo) linkAtivo.classList.add('active');

    // Troca os painéis
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.add('d-none');
        section.classList.remove('active-section');
    });
    document.getElementById(targetId).classList.remove('d-none');
    document.getElementById(targetId).classList.add('active-section');
}

function renderApp() {
    // Atualiza contadores do Dashboard
    document.getElementById('count-alunos').innerText = mockDB.alunos.length;
    document.getElementById('count-usuarios').innerText = mockDB.usuarios.length;

    // Renderiza tabela de alunos
    document.getElementById('tbody-alunos').innerHTML = mockDB.alunos.map(a => `
        <tr>
            <td class="fw-bold text-muted">#${a.matricula}</td>
            <td class="fw-bold">${a.nome}</td>
            <td>
                <button class="btn btn-sm btn-light rounded-circle me-1"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-light text-danger rounded-circle" onclick="deletarAluno(${a.id})"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('formNovoAluno').addEventListener('submit', function(e) {
    e.preventDefault();
    mockDB.alunos.push({ 
        id: Date.now(), 
        matricula: document.getElementById('inputMatricula').value, 
        nome: document.getElementById('inputNome').value 
    });
    this.reset(); 
    bootstrap.Modal.getInstance(document.getElementById('modalNovoAluno')).hide(); 
    renderApp();
});

function deletarAluno(id) {
    if(confirm('Remover aluno?')) {
        mockDB.alunos = mockDB.alunos.filter(a => a.id !== id);
        renderApp();
    }
}

// Inicializa a aplicação
renderApp();