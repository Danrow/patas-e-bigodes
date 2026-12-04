// Cada registro reúne o ID do campo, o nome e o preço. Em Parte 2, use essa lista ao integrar o novo serviço.
const servicos = [
  { campo: "banho-tosa", nome: "Banho e Tosa", preco: 60 },
  { campo: "consulta", nome: "Consulta veterinária", preco: 25 },
  { campo: "vacina", nome: "Plano de vacinas", preco: 45 }
];

const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");

// Formata um valor em reais para a tela. O cálculo continua usando números.
function emReais(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Lê as quantidades atuais e retorna os itens e o total, ou uma mensagem de erro.
function montarOrcamento() {
  const itens = [];
  let total = 0;

  // Percorre o catálogo e soma apenas os serviços com quantidade positiva.
  for (const servico of servicos) {
    const campo = document.getElementById(servico.campo);
    const quantidade = Number(campo.value);
    if (campo.validity.badInput || !Number.isInteger(quantidade) || quantidade < 0) {
      return { erro: "Informe quantidades inteiras iguais ou maiores que zero." };
    }
    if (quantidade > 0) {
      const subtotal = quantidade * servico.preco;
      itens.push(quantidade + " × " + servico.nome + " — " + emReais(subtotal));
      total += subtotal;
    }
  }

  if (itens.length === 0) {
    return { erro: "Escolha pelo menos um serviço." };
  }
  return { itens, total };
}

// O clique em Calcular mostra uma prévia com os valores atuais do formulário.
document.getElementById("calcular").addEventListener("click", function () {
  const orcamento = montarOrcamento();
  const previa = document.getElementById("previa");
  mensagem.textContent = "";
  previa.textContent = orcamento.erro || [...orcamento.itens, "Total: " + emReais(orcamento.total)].join("\n");
});

// Parte 2: trate o clique em Revisar. Confira os dados atuais antes de mostrar a confirmação.
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  // Complete a validação e mostre a confirmação com os dados atuais.
});

// Ao clicar botão solicitar adiciona 1 a quantidade caso o valor do campo seja 0.
function banhotosa(){
  var input = document.getElementById("banho-tosa");
  if (input.value === "0") input.value = "1";
  input.focus();
}
function consulta(){
  var input = document.getElementById("consulta");
  if (input.value === "0") input.value = "1";
  input.focus();
}
function vacina(){
  var input = document.getElementById("vacina");
  if (input.value === "0") input.value = "1";
  input.focus();
}

// Ao focar no campo caso o valor seja 0 apaga o 0, e caso tirar o focus e ter nada no campo coloca 0 no campo.
document.getElementById("banho-tosa").addEventListener("focus", function() {
    if (this.value === "0") this.value = "";
});
document.getElementById("banho-tosa").addEventListener("blur", function() {
    if (this.value === "") this.value = "0";
});
document.getElementById("consulta").addEventListener("focus", function() {
    if (this.value === "0") this.value = "";
});
document.getElementById("consulta").addEventListener("blur", function() {
    if (this.value === "") this.value = "0";
});
document.getElementById("vacina").addEventListener("focus", function() {
    if (this.value === "0") this.value = "";
});
document.getElementById("vacina").addEventListener("blur", function() {
    if (this.value === "") this.value = "0";
});

// Parte 1: observe como cada link do catálogo identifica um campo do formulário.
// Ligue os links do catálogo aos campos de quantidade.
// Parte 2: ao voltar, o formulário precisa conservar o que o cliente preencheu.
// Implemente o retorno para edição sem apagar os valores do formulário.
