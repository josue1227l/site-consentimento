const form = document.getElementById("dataForm");
const mensagem = document.getElementById("mensagem");
const baixarBtn = document.getElementById("baixarDados");
const consentPopup = document.getElementById("consentPopup");
const aceitarBtn = document.getElementById("aceitar");
const recusarBtn = document.getElementById("recusar");

let dadosUsuario = {};
let consentimentoGeral = false;

// Função para validar nome e email
function validarDados(nome, email) {
    if (nome.length < 3) {
        alert("Nome deve ter pelo menos 3 caracteres.");
        return false;
    }
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert("Email inválido.");
        return false;
    }
    return true;
}

// Popup de consentimento inicial
aceitarBtn.addEventListener("click", () => {
    consentPopup.style.display = "none";
    consentimentoGeral = true;
});

recusarBtn.addEventListener("click", () => {
    consentPopup.style.display = "none";
    consentimentoGeral = false;
    alert("Você não poderá enviar dados sem consentimento.");
});

// Formulário
form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!consentimentoGeral) {
        mensagem.textContent = "Você precisa aceitar o consentimento geral para enviar dados.";
        return;
    }

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const consentimento = document.getElementById("consentimento").checked;

    if (!validarDados(nome, email)) return;

    if (consentimento) {
        dadosUsuario = { nome, email };
        mensagem.textContent = "Dados enviados com sucesso! Obrigado pelo consentimento.";
        form.reset();
    } else {
        mensagem.textContent = "Você precisa concordar com a coleta de dados para enviar o formulário.";
    }
});

// Baixar dados
baixarBtn.addEventListener("click", function() {
    if (Object.keys(dadosUsuario).length === 0) {
        alert("Nenhum dado para baixar.");
        return;
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dadosUsuario, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "meus_dados.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
});