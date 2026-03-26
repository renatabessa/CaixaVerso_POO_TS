import type { IProduto } from "./IProduto";

export class Produto implements IProduto {
  public readonly id: number;
  public nome: string;
  public descricao: string;
  public preco: number;
  public readonly categoria: string;
  public imagem?: string;

  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    categoria: string,
    imagem?: string,
  ) {
    this.id = id;
    this.nome = nome;
    this.descricao = descricao;
    this.preco = preco;
    this.categoria = categoria;
    this.imagem = imagem;
  }

  public obterTaxaImpostoVenda(): number {
    return 0;
  }

  public obterDescricaoTaxa(): string {
    return "Sem taxa adicional";
  }

  protected obterCorBadge(): string {
    return "#666";
  }

  protected obterLabelCategoria(): string {
    return "Item";
  }

  protected obterImagemPadrao(): string {
    return "src/assets/massa-italiana-penne.jpg";
  }

  public gerarHTML(): string {
    const corBadge = this.obterCorBadge();
    const temTaxa = this.obterTaxaImpostoVenda() > 0;
    const claseTaxa = temTaxa ? "taxa-card com-taxa" : "taxa-card sem-taxa";
    const imagemProduto = this.imagem ?? this.obterImagemPadrao();

    return `
      <div class="card-produto">
          <div class="badge-categoria" style="background-color: ${corBadge}">${this.obterLabelCategoria()}</div>
          <img class="imagem-card" src="${imagemProduto}" alt="${this.nome}">
          <h3 class="titulo-card">${this.nome}</h3>
          <p class="descricao-card">${this.descricao}</p>
          <p class="${claseTaxa}">${this.obterDescricaoTaxa()}</p>
          <div class="footer-card">
          <button class="btn-card" data-id="${this.id}">Remover</button>
          <p class="preco-card">R$ ${this.preco.toFixed(2)}</p>
      </div>
        `;
  }
}

export class ProdutoLanche extends Produto {
  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    imagem?: string,
  ) {
    super(id, nome, descricao, preco, "lanche", imagem);
  }

  protected obterCorBadge(): string {
    return "#007bff";
  }

  protected obterLabelCategoria(): string {
    return "Lanche";
  }

  protected obterImagemPadrao(): string {
    return "src/assets/hamburguer1.jpg";
  }
}

export class ProdutoBebida extends Produto {
  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    imagem?: string,
  ) {
    super(id, nome, descricao, preco, "bebida", imagem);
  }

  protected obterCorBadge(): string {
    return "#c67b12";
  }

  protected obterLabelCategoria(): string {
    return "Bebida";
  }

  protected obterImagemPadrao(): string {
    return "src/assets/refrigerante.jpg";
  }
}

export class ProdutoBebidaAlcoolica extends Produto {
  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    imagem?: string,
  ) {
    super(id, nome, descricao, preco, "bebida-alcoolica", imagem);
  }

  public obterTaxaImpostoVenda(): number {
    return 0.1;
  }

  public obterDescricaoTaxa(): string {
    return "Taxa de licenciamento: 10%";
  }

  protected obterCorBadge(): string {
    return "#b13a1e";
  }

  protected obterLabelCategoria(): string {
    return "Alcoolica";
  }

  protected obterImagemPadrao(): string {
    return "src/assets/alcoolicas.jpg";
  }
}

export function criarProdutoPorCategoria(
  id: number,
  nome: string,
  descricao: string,
  preco: number,
  categoria: string,
  imagem?: string,
): Produto {
  switch (categoria) {
    case "lanche":
      return new ProdutoLanche(id, nome, descricao, preco, imagem);
    case "bebida":
      return new ProdutoBebida(id, nome, descricao, preco, imagem);
    case "bebida-alcoolica":
      return new ProdutoBebidaAlcoolica(id, nome, descricao, preco, imagem);
    default:
      return new Produto(id, nome, descricao, preco, categoria, imagem);
  }
}
