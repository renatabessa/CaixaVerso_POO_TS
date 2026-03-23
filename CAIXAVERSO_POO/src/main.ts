const botaoAdicionar = document.getElementById(
  "btn_form",
) as HTMLButtonElement | null;
const cardapioArea = document.querySelector(
  ".cardapio-area",
) as HTMLElement | null;

interface IProduto {
  id: Number;
  nome: string;
  descricao: string;
  preco: Number;
  categoria: string;
  //imagem?: File; // Propriedade para armazenar a imagem do produto
}

const produtos: IProduto[] = [];

class Produto implements IProduto {
  public readonly id: Number;
  public nome: string;
  public descricao: string;
  public preco: Number;
  public readonly categoria: string;
  //public imagem?: File; // Propriedade para armazenar a imagem do produto

  constructor(
    id: Number,
    nome: string,
    descricao: string,
    preco: Number,
    categoria: string,
  ) {
    this.id = id;
    this.nome = nome;
    this.descricao = descricao;
    this.preco = preco;
    this.categoria = categoria;
    //this.imagem = imagem; // Adicionei a propriedade de imagem, mas ainda não está sendo usada
  }
}

interface IVenda {
  id: number;
  produtoId: number;
  quantidade: number;
  data: Date;
  total: number;
}

class Venda implements IVenda {
  public readonly id: number;
  public readonly produtoId: number;
  public quantidade: number;
  public data: Date;
  public total: number;

  constructor(produtoId: number, quantidade: number, precoUnitario: number) {
    this.id = Date.now();
    this.produtoId = produtoId;
    this.quantidade = quantidade;
    this.data = new Date();
    this.total = quantidade * precoUnitario;
  }
}

// Recuperar produtos do localStorage ao carregar a página

window.onload = () => {
  recuperarProdutos();
  recuperarVendas();
  exibirProdutos();
  atualizarListaProdutos();
};

function recuperarProdutos() {
  const produtosArmazenados = localStorage.getItem("produtos");
  if (produtosArmazenados) {
    const lista: IProduto[] = JSON.parse(produtosArmazenados);
    lista.forEach((p) => (p.preco = parseFloat(p.preco.toString()))); // força conversão
    produtos.push(...lista);
  }
}

function recuperarVendas() {
  const vendasArmazenadas = localStorage.getItem("vendas");
  if (vendasArmazenadas) {
    // limpa o array antes de popular novamente
    vendas.length = 0;

    const lista: IVenda[] = JSON.parse(vendasArmazenadas);

    lista.forEach((v) => {
      const precoUnitario = v.total / v.quantidade;
      const venda = new Venda(v.produtoId, v.quantidade, precoUnitario);

      // sobrescreve os campos que vieram do JSON
      venda.total = v.total;
      venda.data = new Date(v.data);

      vendas.push(venda);
    });

    // exibe imediatamente após recuperar
    exibirVendas();
  }
}

console.log(produtos); //apenas para verificar se os produtos estão sendo recuperados corretamente, depois dele funcionar, pode ser removido

// Adicionatr produto ao cardápio

if (botaoAdicionar) {
  botaoAdicionar.addEventListener("click", (e) => {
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

    const id = Date.now();
    cadastrarProduto(new Produto(id, nome, descricao, preco, categoria));
    console.log(nome, descricao, preco, categoria);
    armazenarProdutos();
    exibirProdutos();
    limparFormularioGenerico("cadastro-form");
    atualizarListaProdutos();
  });
}

function cadastrarProduto(produto: Produto) {
  produtos.push(produto);
  console.log(produtos);
  atualizarListaProdutos();
}

function armazenarProdutos() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function exibirProdutos() {
  if (!cardapioArea) return;
  cardapioArea.innerHTML = "";
  produtos.forEach((produto: Produto) => {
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
    }

    card.classList.add("cardapio-card");
    card.innerHTML = `
            <img class="imagem-card" src="src/assets/massa-italiana-penne.jpg" alt="${produto.nome}">
            <h3 class="titulo-card">${produto.nome}</h3>
            <p class="descricao-card">${produto.descricao}</p>
            <div class="footer-card">      
                <button class="btn-card" data-id="${produto.id}">Remover</button>
                <p class="preco-card">R$ ${produto.preco.toFixed(2)}</p>
            </div>
        `;
    cardapioArea.appendChild(card);
  });
}

//function limparFormulario() {
 // const nomeInput = document.getElementById("nome") as HTMLInputElement | //null;
 // const descricaoInput = document.getElementById(
 //   "descricao",
//  ) as HTMLInputElement | null;
//  const precoInput = document.getElementById(
//   "preco",
 // ) as HTMLInputElement | null;
 // const categoriaSelect = document.getElementById(
 //   "categoria",
 // ) as HTMLSelectElement | null;
 // // const imagemInput = document.getElementById("imagem") as //HTMLInputElement | null;

//  if (nomeInput) nomeInput.value = "";
 // if (descricaoInput) descricaoInput.value = "";
 // if (precoInput) precoInput.value = "";
 // if (categoriaSelect) categoriaSelect.value = "Selecione a categoria";
 // // if (imagemInput) imagemInput.value = "";
//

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
  const index = produtos.findIndex((produto) => produto.id === Number(id));
  console.log("index encontrado: " + index);
  if (index !== -1) {
    produtos.splice(index, 1);
  }
  armazenarProdutos();
  exibirProdutos();
  atualizarListaProdutos();
}

const botaoRegistro = document.getElementById("btn_registro") as HTMLButtonElement | null;
const vendas: Venda[] = [];

if (botaoRegistro) {
  botaoRegistro.addEventListener("click", (e) => {
    e.preventDefault();

    const produtoSelect = document.getElementById("produto") as HTMLSelectElement;
    const quantidade = parseInt((document.getElementById("quantidade") as HTMLInputElement).value);

    if (!produtoSelect.value || isNaN(quantidade) || quantidade <= 0) {
      alert("Selecione um produto e informe uma quantidade válida.");
      return;
    }

    const produto = produtos.find(p => p.id === Number(produtoSelect.value));
    if (!produto) {
      alert("Produto não encontrado.");
      return;
    }

    const venda = new Venda(Number(produto.id), quantidade, Number(produto.preco));
    vendas.push(venda);
    localStorage.setItem("vendas", JSON.stringify(vendas));
    exibirVendas();
  });
}

function exibirVendas() {
  const tabela = document.getElementById("tabela-vendas") as HTMLTableElement | null;
  if (!tabela) return;

  const corpo = tabela.querySelector("tbody");
  if (!corpo) return;

  // limpa antes de desenhar
  corpo.innerHTML = "";

  vendas.forEach((venda) => {
    const produto = produtos.find(p => p.id === venda.produtoId);

    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${produto?.nome ?? "Produto desconhecido"}</td>
      <td>${venda.quantidade}</td>
      <td>R$ ${venda.total.toFixed(2)}</td>
      <td>${new Date(venda.data).toLocaleString()}</td>
    `;
    corpo.appendChild(linha);
  });
}

function atualizarListaProdutos() {
  const produtoSelect = document.getElementById("produto") as HTMLSelectElement | null;
  if (!produtoSelect) return;

  produtoSelect.innerHTML = "<option disabled selected>Selecione o produto</option>";

  produtos.forEach((p) => {
    const option = document.createElement("option");
    option.value = p.id.toString(); // usamos o id como valor
    option.textContent = p.nome;
    produtoSelect.appendChild(option);
  });
}

function limparFormularioGenerico(formId: string) {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  // percorre todos os elementos do formulário
  Array.from(form.elements).forEach((element) => {
    if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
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
