// Seleção dos elementos usados nas interações do site
const botaoMenu = document.getElementById('botao-menu');
const linksMenu = document.getElementById('links-menu');
const botaoTema = document.getElementById('botao-tema');
const formulario = document.getElementById('form-contato');
const mensagemFormulario = document.getElementById('mensagem-formulario');
const detalhesProjeto = document.getElementById('detalhes-projeto');
const botoesDetalhes = document.querySelectorAll('.botao-detalhes');

// Abre e fecha o menu em telas menores
botaoMenu.addEventListener('click', () => {
    linksMenu.classList.toggle('ativo');
});

// Fecha o menu quando o usuário clica em um link
linksMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        linksMenu.classList.remove('ativo');
    });
});

// Alterna entre tema claro e tema escuro
botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('tema-escuro');

    if (document.body.classList.contains('tema-escuro')) {
        botaoTema.textContent = 'Tema claro';
    } else {
        botaoTema.textContent = 'Tema escuro';
    }
});

// Textos exibidos na seção de portfólio ao clicar em "Ver detalhes"
const informacoesProjetos = {
    cofrinho: 'O Projeto Cofrinho Virtual trabalha conceitos de lógica, organização de classes, métodos e controle de valores. Ele representa uma aplicação simples para praticar fundamentos importantes da programação.',
    portfolio: 'O Portfólio Pessoal Web foi desenvolvido com HTML5, CSS3 e JavaScript puro. Ele apresenta informações pessoais, formação, projetos e um formulário de contato com validação.',
    calculadora: 'A Calculadora Simples é um exemplo de projeto para praticar operadores matemáticos, entrada de dados e resposta visual ao usuário por meio da programação.',
    pagina: 'A Página de Apresentação é uma atividade voltada para treinar estrutura HTML, organização de conteúdo, uso de CSS e boas práticas de diagramação visual.'
};

// Mostra os detalhes de cada projeto de forma dinâmica
botoesDetalhes.forEach((botao) => {
    botao.addEventListener('click', () => {
        const projetoSelecionado = botao.dataset.projeto;
        detalhesProjeto.textContent = informacoesProjetos[projetoSelecionado];
    });
});

// Validação do formulário de contato
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Expressão simples para verificar se o e-mail tem formato válido
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (nome === '' || email === '' || mensagem === '') {
        mensagemFormulario.textContent = 'Preencha todos os campos antes de enviar.';
        mensagemFormulario.className = 'mensagem-formulario erro';
        return;
    }

    if (!emailValido) {
        mensagemFormulario.textContent = 'Digite um e-mail válido. Exemplo: usuario@dominio.com';
        mensagemFormulario.className = 'mensagem-formulario erro';
        return;
    }

    mensagemFormulario.textContent = 'Mensagem enviada com sucesso!';
    mensagemFormulario.className = 'mensagem-formulario sucesso';
    formulario.reset();
});
