export interface IVenda {
  id: number;
  produtoId: number;
  quantidade: number;
  data: Date;
  subtotal: number;
  imposto: number;
  total: number;
}