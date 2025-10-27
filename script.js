// --- Lógica do Dark Mode ---
const htmlElement = document.documentElement;
const darkModeToggle = document.getElementById('darkModeToggle');

function toggleDarkMode() {
    htmlElement.classList.toggle('dark-mode');
    const isDarkMode = htmlElement.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    // Aplica o tema Dark se for a preferência salva
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark-mode');
    }
}

document.addEventListener('DOMContentLoaded', loadTheme); 

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', toggleDarkMode);
}


// --- Lógica do Modal ---
const modal = document.getElementById('myModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.querySelector('.close-btn');

if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });
}

if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});


// --- Lógica de Máscaras (Refatorada) ---
function mascara(valor, padrao) {
    let i = 0;
    const v = valor.replace(/\D/g, ''); 
    return padrao.replace(/./g, (c) => (/[9]/).test(c) ? v[i++] : c);
}

const telefoneInput = document.getElementById('telefone');
const cpfInput = document.getElementById('cpf');
const rgInput = document.getElementById('rg');

if (telefoneInput) {
    telefoneInput.addEventListener('input', (e) => {
        e.target.value = mascara(e.target.value, '(99) 99999-9999');
    });
}

if (cpfInput) {
    cpfInput.addEventListener('input', (e) => {
        e.target.value = mascara(e.target.value, '999.999.999-99');
    });
}

if (rgInput) {
    rgInput.addEventListener('input', (e) => {
        e.target.value = mascara(e.target.value, '99.999.999-9');
    });
}


// --- Lógica do Formulário (Salvar e Navegar) ---
const form = document.getElementById('cadastroForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const dados = {
            nome: document.getElementById('nome').value,
            endereco: document.getElementById('endereco').value,
            telefone: document.getElementById('telefone').value,
            cpf: document.getElementById('cpf').value,
            idade: document.getElementById('idade').value,
            rg: document.getElementById('rg').value
        };

        // Salva no localStorage
        localStorage.setItem('dadosCadastro', JSON.stringify(dados));
        
        // Navega para a segunda página
        window.location.href = 'dados.html'; 
    });
}


// --- Lógica para Exibir Dados (Segunda Página: dados.html) ---
function exibirDadosSalvos() {
    const dadosContainer = document.getElementById('dadosSalvosContainer');
    
    // Verifica se estamos na página de exibição (assumindo que é dados.html)
    const isDadosPage = window.location.pathname.endsWith('dados.html') || window.location.pathname.endsWith('/dados.html');

    if (isDadosPage && dadosContainer) {
        
        const dadosJSON = localStorage.getItem('dadosCadastro');
        
        if (dadosJSON) {
            const dados = JSON.parse(dadosJSON);
            
            let htmlConteudo = '<h2>✅ Dados de Cadastro Salvos</h2>';
            htmlConteudo += '<div class="dados-grid">';
            
            const chavesOrdenadas = {
                'nome': 'Nome Completo',
                'endereco': 'Endereço',
                'telefone': 'Telefone',
                'cpf': 'CPF',
                'rg': 'RG',
                'idade': 'Idade'
            };

            for (const chave in chavesOrdenadas) {
                if (dados.hasOwnProperty(chave)) {
                    htmlConteudo += `<div class="grid-item"><strong>${chavesOrdenadas[chave]}:</strong> ${dados[chave]}</div>`;
                }
            }
            htmlConteudo += '</div>';
            dadosContainer.innerHTML = htmlConteudo;
            
        } else {
            dadosContainer.innerHTML = '<h2>🛑 Nenhum dado de cadastro encontrado.</h2><p>Por favor, volte para a página inicial e preencha o formulário.</p><button onclick="window.location.href=\'index.html\'">Voltar para Cadastro</button>';
        }
    }
}

document.addEventListener('DOMContentLoaded', exibirDadosSalvos);