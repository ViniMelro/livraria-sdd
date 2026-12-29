import { Livro } from "./Livro.js";

export class Venda {
  private static numVendas = 0;

  private livros: Livro[] = [];
  private readonly numero: number;
  private cliente: string;
  private valor = 0;

  constructor(cliente: string) {
    Venda.numVendas += 1;
    this.numero = Venda.numVendas;
    this.cliente = cliente;
  }

  static getNumVendas(): number {
    return Venda.numVendas;
  }

  getNumero(): number {
    return this.numero;
  }

  getCliente(): string {
    return this.cliente;
  }

  setCliente(cliente: string): void {
    this.cliente = cliente;
  }

  getValor(): number {
    return this.valor;
  }

  getLivros(): Livro[] {
    return this.livros;
  }

  addLivro(l: Livro, index: number): void {
    this.livros[index] = l;
    this.recalcularValor();
    l.atualizarEstoque();
  }

  listarLivros(): string {
    return this.livros
      .filter((livro): livro is Livro => livro !== undefined)
      .map((livro) => livro.toString())
      .join("\n");
  }

  private recalcularValor(): void {
    let total = 0;
    for (const livro of this.livros) {
      if (livro !== undefined) total += livro.getPreco() + livro.getFrete();
    }
    this.valor = total;
  }
}
