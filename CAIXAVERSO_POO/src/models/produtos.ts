import { Produto, criarProdutoPorCategoria } from "./produto";

export class Produtos {
  private produtos: Produto[] = [];
  static totalFaturamento: number = 0;

  constructor() {
    this.carregarDados();
  }

  public listarProdutos(): Produto[] {
    return this.produtos;
  }

  adicionarProduto(produto: Produto) {
    this.produtos.push(produto);
  }

  salvarDados() {
    {
      localStorage.setItem("produtos", JSON.stringify(this.produtos));
    }
  }
  
  private carregarDados() {
    const produtosArmazenados = localStorage.getItem("produtos");
    if (!produtosArmazenados) return [];

    const lista = JSON.parse(produtosArmazenados);

    this.produtos = lista.map((p: any) =>
      criarProdutoPorCategoria(
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.categoria,
        p.imagem,
      ),
    );
  }

  atualizarListaProdutos() {
    const produtoSelect = document.getElementById(
      "produto",
    ) as HTMLSelectElement | null;
    if (!produtoSelect) return;

    produtoSelect.innerHTML =
      "<option disabled selected>Selecione o produto</option>";

    this.produtos.forEach((p) => {
      const option = document.createElement("option");
      option.value = p.id.toString(); // usamos o id como valor
      option.textContent = p.nome;

      produtoSelect.appendChild(option);
    });
  }
  
  removerProduto(id: number) {
    const index = this.produtos.findIndex((produto) => produto.id === id);
    if (index !== -1) {
      this.produtos.splice(index, 1);
    }
    this.salvarDados();
  }
}
