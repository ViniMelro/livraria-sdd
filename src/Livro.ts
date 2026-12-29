export abstract class Livro {
  constructor(
    private titulo: string,
    private autores: string,
    private editora: string,
    private preco: number,
  ) {}

  getTitulo(): string {
    return this.titulo;
  }

  setTitulo(titulo: string): void {
    this.titulo = titulo;
  }

  getAutores(): string {
    return this.autores;
  }

  setAutores(autores: string): void {
    this.autores = autores;
  }

  getEditora(): string {
    return this.editora;
  }

  setEditora(editora: string): void {
    this.editora = editora;
  }

  getPreco(): number {
    return this.preco;
  }

  setPreco(preco: number): void {
    this.preco = preco;
  }

  getFrete(): number {
    return 0;
  }

  atualizarEstoque(): void {
    // Livros sem controle de estoque não sofrem baixa na venda.
  }

  toString(): string {
    return `${this.titulo} | ${this.autores} | ${this.editora} | ${this.preco.toFixed(2)}`;
  }
}
