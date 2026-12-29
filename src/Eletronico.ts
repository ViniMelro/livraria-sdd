import { Livro } from "./Livro.js";

export class Eletronico extends Livro {
  constructor(
    titulo: string,
    autores: string,
    editora: string,
    preco: number,
    private tamanho: number,
  ) {
    super(titulo, autores, editora, preco);
  }

  getTamanho(): number {
    return this.tamanho;
  }

  setTamanho(tamanho: number): void {
    this.tamanho = tamanho;
  }

  override toString(): string {
    return `${super.toString()} | Tamanho: ${this.tamanho} KB`;
  }
}
