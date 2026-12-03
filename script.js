// TROQUE pelo número da Sheila (55 + DDD + número, sem espaços)
const whatsapp = "5579999999999";

const servicos = [
  {
    id: 1,
    nome: "Manicure",
    descricao: "Cuidado completo das mãos: cutículas, lixa e esmaltação.",
    preco: 30,
    imagem: "imagens/perfeicao.jpg"
  },
  {
    id: 2,
    nome: "Pedicure",
    descricao: "Cuidado completo dos pés com esmaltação.",
    preco: 35,
    imagem: "imagens/unhas .jpg"
  },
  {
    id: 3,
    nome: "Esmaltação em Gel",
    descricao: "Brilho e durabilidade por até 20 dias.",
    preco: 60,
    imagem: "imagens/gel.jpg"
  },
  {
    id: 4,
    nome: "Alongamento",
    descricao: "Alongamento em gel ou fibra com acabamento perfeito.",
    preco: 120,
    imagem: "imagens/alongamento.jpg"
  }
];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function linkWhatsapp(mensagem) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const descricao = document.createElement("p");
  descricao.className = "descricao";
  descricao.textContent = servico.descricao;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = formatarPreco(servico.preco);

  const botao = document.createElement("a");
  botao.className = "btn-card";
  botao.target = "_blank";
  botao.textContent = "Agendar";
  botao.href = linkWhatsapp(`Olá Sheila! Quero agendar: ${servico.nome}.`);

  card.append(imagem, nome, descricao, preco, botao);
  return card;
}

function mostrarServicos() {
  const lista = document.getElementById("lista-servicos");
  servicos.forEach(function (servico) {
    lista.appendChild(criarCard(servico));
  });
}

document.getElementById("btn-agendar").href =
  linkWhatsapp("Olá Sheila! Gostaria de agendar um horário.");

mostrarServicos();