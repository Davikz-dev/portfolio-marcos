// Abre e fecha o menu em telas menores
const botaoMenu = document.getElementById("botaoMenu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
  menu.classList.toggle("ativo");
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("ativo");
  });
});

// Alterna entre tema escuro e claro
const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("tema-claro");

  if (document.body.classList.contains("tema-claro")) {
    botaoTema.textContent = "Escuro";
  } else {
    botaoTema.textContent = "Claro";
  }
});

// Mostra e esconde detalhes dos projetos
const botoesDetalhes = document.querySelectorAll(".botao-detalhes");

botoesDetalhes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const detalhes = botao.nextElementSibling;

    if (detalhes.style.display === "block") {
      detalhes.style.display = "none";
      botao.textContent = "detalhes";
    } else {
      detalhes.style.display = "block";
      botao.textContent = "fechar";
    }
  });
});

// Validação do formulário de contato
const formulario = document.getElementById("formularioContato");
const retorno = document.getElementById("retorno");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nome === "" || email === "" || mensagem === "") {
    retorno.textContent = "Preencha todos os campos antes de enviar.";
    retorno.className = "retorno erro";
    return;
  }

  if (!emailValido.test(email)) {
    retorno.textContent = "Digite um e-mail válido.";
    retorno.className = "retorno erro";
    return;
  }

  retorno.textContent = "Mensagem enviada com sucesso!";
  retorno.className = "retorno sucesso";

  formulario.reset();
});
