import type { IVenda } from "./IVenda";
//import { Produto } from "./produto";

export class Venda implements IVenda {
  public readonly id: number;
  public readonly produtoId: number;
  public quantidade: number;
  public data: Date;
  public subtotal: number;
  public imposto: number;
  public total: number;

  private static faturamentoDiario: number = 0;

  constructor(
    produtoId: number,
    quantidade: number,
    precoUnitario: number,
    taxaImposto: number = 0,
  ) {
    this.id = Date.now();
    this.produtoId = produtoId;
    this.quantidade = quantidade;
    this.data = new Date();
    this.subtotal = quantidade * precoUnitario;
    this.imposto = this.subtotal * taxaImposto;
    this.total = this.subtotal + this.imposto;

    Venda.faturamentoDiario += this.total;
  }

  public static getFaturamentoDiario(): number {
    return Venda.faturamentoDiario;
  }

  public static resetarFaturamento(): void {
    Venda.faturamentoDiario = 0;
  }

//    public gerarHTMLVenda(): string {
//    return `
//      <td>${roduto?.nome ?? "Produto desconhecido"}</td>
 //     <td>${this.quantidade}</td>
 //     <td>R$ ${this.total.toFixed(2)}</td>
//      <td>${new Date(this.data).toLocaleString()}</td>
//`
//  }
}