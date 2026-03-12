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