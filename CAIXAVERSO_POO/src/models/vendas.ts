import { Venda } from "./venda";

export class vendas {
  private vendas: Venda[] = [];
  static totalFaturamento: number = 0;

  constructor() {
    this.carregarDadoVendas();
  }

  public listarVendas(): Venda[] {
    return this.vendas;
  }

  adicionarProdutoVendas(venda: Venda) {
    this.vendas.push(venda);
  }

  salvarDadosVendas() {
    {
      localStorage.setItem("vendas", JSON.stringify(this.vendas));
    }
  }

  carregarDadoVendas(): string | null {
    const vendasArmazenadas = localStorage.getItem("vendas");
    if (!vendasArmazenadas) return null;

    const lista = JSON.parse(vendasArmazenadas) as Array<{
      produtoId: number;
      quantidade: number;
      subtotal?: number;
      imposto?: number;
      preco?: number;
      total?: number;
      data?: string | Date;
    }>;

    this.vendas = lista.map((p) => {
      const subtotal =
        typeof p.subtotal === "number"
          ? p.subtotal
          : typeof p.total === "number"
            ? p.total - Number(p.imposto ?? 0)
            : p.quantidade * Number(p.preco ?? 0);

      const imposto = Number(p.imposto ?? 0);
      const precoUnitario = p.quantidade > 0 ? subtotal / p.quantidade : 0;

      const venda = new Venda(p.produtoId, p.quantidade, precoUnitario, 0);
      venda.subtotal = subtotal;
      venda.imposto = imposto;
      venda.total =
        typeof p.total === "number" ? p.total : venda.subtotal + venda.imposto;

      if (p.data) {
        venda.data = new Date(p.data);
      }

      return venda;
    });

    return vendasArmazenadas;
  }
}
