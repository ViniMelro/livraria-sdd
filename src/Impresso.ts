import { Livro } from "./Livro.js";

export class Impresso extends Livro {
  constructor(
    titulo: string,
    autores: string,
    editora: string,
    preco: number,
    private frete: number,
    private estoque: number,
  ) {
    super(titulo, autores, editora, preco);
  }

  getFrete(): number {
    return this.frete;
  }

  setFrete(frete: number): void {
    this.frete = frete;
  }

  getEstoque(): number {
    return this.estoque;
  }

  setEstoque(estoque: number): void {
    this.estoque = estoque;
  }

  override atualizarEstoque(): void {
    this.estoque -= 1;
  }

  override toString(): string {
    return `${super.toString()} | Frete: ${this.frete.toFixed(2)} | Estoque: ${this.estoque}`;
  }
}
