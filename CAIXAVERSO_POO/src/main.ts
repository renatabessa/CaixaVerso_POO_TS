import { Produtos } from "./models/produtos";
import { Produto, criarProdutoPorCategoria } from "./models/produto";
import { Venda } from "./models/venda";
import { vendas } from "./models/vendas";

// cria um gerenciador de produtos
const gerenciadorProdutos = new Produtos();

const botaoAdicionar = document.getElementById(
  "btn_form",
) as HTMLButtonElement | null;
const cardapioArea = document.querySelector(
  ".cardapio-area",
) as HTMLElement | null;

window.onload = () => {
  inicializarPaineisFormulario();
  recuperarVendas();
  exibirProdutos();
  gerenciadorProdutos.atualizarListaProdutos();
};

function inicializarPaineisFormulario() {
  const botoes = document.querySelectorAll(".form-toggle");

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const painel = botao.closest(".form-panel");
      if (!painel) return;

      const estaAberto = painel.classList.toggle("is-open");
      botao.setAttribute("aria-expanded", String(estaAberto));
    });
  });
}

function recuperarVendas() {
  const vendasArmazenadas = gerenciadorVendas.carregarDadoVendas();

  if (vendasArmazenadas) {
    exibirVendas();
  }
}

console.log(gerenciadorProdutos); //apenas para verificar se os produtos estão sendo recuperados corretamente, depois dele funcionar, pode ser removido

// Adicionatr produto ao cardápio

if (botaoAdicionar) {
  botaoAdicionar.addEventListener("click", async (e) => {
    e.preventDefault();

    const categoriaSelect = document.getElementById(
      "categoria",
    ) as HTMLSelectElement;
    if (
      !categoriaSelect ||
      categoriaSelect.value === "" ||
      categoriaSelect.value === "Selecione a categoria"
    ) {
      alert("Por favor, selecione uma categoria antes de continuar.");
      return; // interrompe o cadastro
    }

    const nome = (document.getElementById("nome") as HTMLInputElement).value;
    const descricao = (document.getElementById("descricao") as HTMLInputElement)
      .value;
    const preco = parseFloat(
      (document.getElementById("preco") as HTMLInputElement).value,
    );
    const categoria = (
      document.getElementById("categoria") as HTMLSelectElement
    ).value;
    const imagemInput = document.getElementById(
      "imagem",
    ) as HTMLInputElement | null;
    const imagem = await lerImagemComoDataUrl(imagemInput?.files?.[0]);

    const id = Date.now();
    cadastrarProduto(
      criarProdutoPorCategoria(id, nome, descricao, preco, categoria, imagem),
    );
    console.log(nome, descricao, preco, categoria);
    gerenciadorProdutos.salvarDados();
    exibirProdutos();
    limparFormularioGenerico("cadastro-form");
    gerenciadorProdutos.atualizarListaProdutos();
  });
}

function lerImagemComoDataUrl(arquivo?: File): Promise<string | undefined> {
  if (!arquivo) {
    return Promise.resolve(undefined);
  }

  return new Promise((resolve, reject) => {
    const leitor = new FileReader();

    leitor.onload = () => resolve(leitor.result as string);
    leitor.onerror = () => reject(new Error("Nao foi possivel ler a imagem."));

    leitor.readAsDataURL(arquivo);
  });
}

function cadastrarProduto(produto: Produto) {
  gerenciadorProdutos.adicionarProduto(produto);
  gerenciadorProdutos.atualizarListaProdutos();
  console.log(gerenciadorProdutos.listarProdutos());
}

function exibirProdutos() {
  if (!cardapioArea) return;
  cardapioArea.innerHTML = "";
  const lista = gerenciadorProdutos.listarProdutos();

  lista.forEach((produto: Produto) => {
    const card = document.createElement("li");
    switch (produto.categoria) {
      case "lanche":
        card.classList.add("cardapio-lanche");
        console.log("categoria lanche encontrada");
        break;
      case "bebida":
        card.classList.add("cardapio-bebida");
        console.log("categoria bebida encontrada");
        break;
      case "bebida-alcoolica":
        card.classList.add("cardapio-bebida-alcoolica");
        console.log("categoria bebida alcoolica encontrada");
        break;
    }

    card.classList.add("cardapio-card");
    card.classList.add("cardapio-card");
    card.innerHTML = produto.gerarHTML();
    cardapioArea.appendChild(card);
  });
}

//remover produto do cardápio
if (cardapioArea) {
  cardapioArea.addEventListener("click", (evento) => {
    const target = evento.target as HTMLElement;
    if (target.classList.contains("btn-card")) {
      const id = target.getAttribute("data-id");
      if (id) removerProduto(id);
    }
  });
}

function removerProduto(id: string) {
  gerenciadorProdutos.removerProduto(Number(id)); // usa o método da classe
  exibirProdutos(); // renderiza de novo
  gerenciadorProdutos.atualizarListaProdutos(); // se você tiver esse método
}

const botaoRegistro = document.getElementById(
  "btn_registro",
) as HTMLButtonElement | null;

// ====== VENDAS=====

// cria um gerenciador de produtos

const gerenciadorVendas = new vendas();

//const vendas: Venda[] = [];

if (botaoRegistro) {
  botaoRegistro.addEventListener("click", (e) => {
    e.preventDefault();

    const produtoSelect = document.getElementById(
      "produto",
    ) as HTMLSelectElement;
    const quantidade = parseInt(
      (document.getElementById("quantidade") as HTMLInputElement).value,
    );

    if (!produtoSelect.value || isNaN(quantidade) || quantidade <= 0) {
      alert("Selecione um produto e informe uma quantidade válida.");
      return;
    }

    const produto = gerenciadorProdutos
      .listarProdutos()
      .find((p) => p.id === Number(produtoSelect.value));
    if (!produto) {
      alert("Produto não encontrado.");
      return;
    }

    const taxaImposto = produto.obterTaxaImpostoVenda();
    const venda = new Venda(Number(produto.id), quantidade, Number(produto.preco), taxaImposto);
    gerenciadorVendas.adicionarProdutoVendas(venda);
    gerenciadorVendas.salvarDadosVendas();
    exibirVendas();
  });
}

function exibirVendas() {
  console.log(gerenciadorVendas);
  const tabela = document.getElementById(
    "tabela-vendas",
  ) as HTMLTableElement | null;
  if (!tabela) return;

  const corpo = tabela.querySelector("tbody");
  if (!corpo) return;

  // limpa antes de desenhar
  corpo.innerHTML = "";
  const vendasListadas = gerenciadorVendas.listarVendas();
  vendasListadas.forEach((venda) => {
    const produto = gerenciadorProdutos
      .listarProdutos()
      .find((p) => p.id === venda.produtoId);
    const detalheImposto =
      venda.imposto > 0
        ? `<small class="imposto-info">Imposto: R$ ${venda.imposto.toFixed(2)}</small>`
        : `<small class="imposto-info">Sem taxa adicional</small>`;

    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${produto?.nome ?? "Produto desconhecido"}</td>
      <td>${venda.quantidade}</td>
      <td>R$ ${venda.total.toFixed(2)}<br>${detalheImposto}</td>
      <td>${new Date(venda.data).toLocaleString()}</td>
    `;
    corpo.appendChild(linha);
  });

  atualizarFaturamentoDiario();
}

function atualizarFaturamentoDiario(): void {
  const totalElement = document.getElementById("total-faturamento");
  if (!totalElement) return;

  const faturamento = Venda.getFaturamentoDiario();
  totalElement.textContent = `R$ ${faturamento.toFixed(2)}`;
}

function limparFormularioGenerico(formId: string) {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  // percorre todos os elementos do formulário
  Array.from(form.elements).forEach((element) => {
    if (
      element instanceof HTMLInputElement ||
      element instanceof HTMLTextAreaElement
    ) {
      if (element.type === "file") {
        element.value = ""; // limpa campo de arquivo
      } else {
        element.value = ""; // limpa texto, número, etc.
      }
    }
    if (element instanceof HTMLSelectElement) {
      element.selectedIndex = 0; // volta para a primeira opção
    }
  });
}
