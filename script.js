console.log("Sistema da turma iniciado com sucesso!");

// ==========================================
// 1. SAUDAÇÃO BASEADA NO HORÁRIO
// ==========================================
const elementoSaudacao = document.getElementById('mensagem-saudacao');
const horaAtual = new Date().getHours();

if (horaAtual >= 5 && horaAtual < 12) {
    elementoSaudacao.innerText = "Bom dia, turma!";
} else if (horaAtual >= 12 && horaAtual < 18) {
    elementoSaudacao.innerText = "Boa tarde, turma!";
} else {
    elementoSaudacao.innerText = "Boa noite, turma!";
}

// ==========================================
// 2. SISTEMA DE REGRAS DINÂMICAS
// ==========================================
const regras = [
    { icone: "🌐", titulo: "Regra do Site", texto: "Sempre cheque os prazos das atividades por aqui antes de perguntar no grupo." },
    { icone: "🕒", titulo: "Aulas da Manhã", texto: "A tolerância de atraso no primeiro horário é de apenas 10 minutos." },
    { icone: "📱", titulo: "Grupo do WhatsApp", texto: "Evite mandar mensagens para a coordenação ou professores depois das 18h." },
    { icone: "🚨", titulo: "Emergências", texto: "Em caso de falta de professor, a liberação só ocorre com aviso prévio da direção." }
];

let indiceRegraAtual = 0;
const containerRegras = document.getElementById('regras-dinamicas');

function atualizarRegra() {
    containerRegras.classList.add('escondido');

    setTimeout(() => {
        const regra = regras[indiceRegraAtual];
        containerRegras.innerHTML = `
            <span>${regra.icone}</span>
            <div>
                <strong>${regra.titulo}</strong>
                <p>${regra.texto}</p>
            </div>
        `;
        
        containerRegras.classList.remove('escondido');
        indiceRegraAtual = (indiceRegraAtual + 1) % regras.length;
        
    }, 500);
}

atualizarRegra();
setInterval(atualizarRegra, 5000);

// ==========================================
// 3. NAVEGAÇÃO ENTRE ABAS (MENU)
// ==========================================
function mudarAba(idAbaDesejada) {
    // Esconde todas as abas
    const todasAbas = document.querySelectorAll('.conteudo-aba');
    todasAbas.forEach(aba => {
        aba.classList.add('escondido');
    });

    // Mostra a aba desejada
    const abaAtiva = document.getElementById(idAbaDesejada);
    if(abaAtiva) {
        abaAtiva.classList.remove('escondido');
    }

    // Gerencia a cor dos botões do menu
    const todosBotoes = document.querySelectorAll('.btn-menu');
    todosBotoes.forEach(botao => {
        botao.classList.remove('ativo');
    });

    // Pega o botão que foi clicado e adiciona a classe 'ativo' (azul)
    if(event && event.currentTarget) {
        event.currentTarget.classList.add('ativo');
    }

}
// ==========================================
// 4. SISTEMA DE LOGIN DO ADMIN (Simulação)
// ==========================================
function fazerLogin() {
    // 1. Pegamos o que o usuário digitou nas caixinhas
    const usuarioInput = document.getElementById('admin-user').value;
    const senhaInput = document.getElementById('admin-senha').value;
    const msgErro = document.getElementById('msg-erro-login');

    // 2. A nossa verificação (O Segurança)
    if (usuarioInput === 'admin' && senhaInput === '1234') {
        
        // Se acertou: 
        msgErro.classList.add('escondido'); // Esconde a mensagem de erro (caso estivesse aparecendo)
        
        // Limpa as caixinhas para não ficar salvo
        document.getElementById('admin-user').value = '';
        document.getElementById('admin-senha').value = '';

        // Joga o Administrador para o painel secreto!
        mudarAba('aba-admin');
        
    } else {
        // Se errou: Mostra a mensagem vermelha de erro
        msgErro.classList.remove('escondido');
    }
}

// Função para o botão de "Sair da Conta"
function sairAdmin() {
    // Apenas joga o usuário de volta para a tela inicial
    mudarAba('aba-inicio');
}

// Abre a janelinha
function abrirModalAviso() {
    document.getElementById('modal-aviso').classList.remove('escondido');
}

// Fecha a janelinha
function fecharModalAviso() {
    document.getElementById('modal-aviso').classList.add('escondido');
}

// A função principal: Salvar e mostrar no Mural
function salvarAviso() {
    // 1. Pega os valores digitados
    const titulo = document.getElementById('novo-titulo').value;
    const data = document.getElementById('nova-data').value;
    const desc = document.getElementById('nova-descricao').value;

    // 2. Validação simples: não deixa salvar vazio
    if (titulo === '' || desc === '') {
        alert("Por favor, preencha o título e a descrição!");
        return;
    }

    // 3. Seleciona o container do mural lá na Aba Início
    const mural = document.querySelector('.secao-avisos');

    // 4. Cria o "molde" do novo card (HTML dinâmico)
    const novoCard = `
        <article class="card">
            <h3>${titulo}</h3>
            <span class="etiqueta-data">${data}</span>
            <p>${desc}</p>
        </article>
    `;

    // 5. Adiciona o novo card no TOPO do mural (antes dos outros)
    mural.insertAdjacentHTML('afterbegin', `<h2>📢 Últimos Avisos</h2>` === mural.firstChild.innerHTML ? 'afterbegin' : 'beforeend', mural.innerHTML += novoCard);
    
    // Dica de Sênior: O jeito mais fácil de inserir no topo mantendo o H2
    mural.innerHTML = `<h2>📢 Últimos Avisos</h2>` + novoCard + mural.innerHTML.replace('<h2>📢 Últimos Avisos</h2>', '');

    // 6. Limpa tudo e fecha o modal
    document.getElementById('novo-titulo').value = '';
    document.getElementById('nova-data').value = '';
    document.getElementById('nova-descricao').value = '';
    fecharModalAviso();
    
    // 7. Feedback e volta para a Home para ver o resultado
    alert("Aviso publicado com sucesso!");
    mudarAba('aba-inicio');
}