export interface IProduto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem?: string;
  gerarHTML():string;
  obterTaxaImpostoVenda(): number;
  obterDescricaoTaxa(): string;
}