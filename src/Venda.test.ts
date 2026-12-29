import { describe, it, expect } from "vitest";
import { Venda } from "./Venda.js";
import { Impresso } from "./Impresso.js";
import { Eletronico } from "./Eletronico.js";

const impresso = () => new Impresso("Dom Casmurro", "Machado de Assis", "Garnier", 30, 10, 5);
const eletronico = () => new Eletronico("O Alienista", "Machado de Assis", "Garnier", 20, 850);

describe("Venda", () => {
  it("VEN-01 atribui numero sequencial a partir do contador static numVendas", () => {
    const primeira = new Venda("Ana");
    const segunda = new Venda("Bruno");

    expect(segunda.getNumero()).toBe(primeira.getNumero() + 1);
    expect(Venda.getNumVendas()).toBe(segunda.getNumero());
  });

  it("VEN-02 soma preco e frete de cada livro, com frete zero para eletronicos", () => {
    const venda = new Venda("Ana");
    venda.addLivro(impresso(), 0);
    venda.addLivro(eletronico(), 1);

    expect(venda.getValor()).toBe(60);
  });

  it("VEN-03 coloca o livro na posicao index de livros", () => {
    const venda = new Venda("Ana");
    const primeiro = impresso();
    const segundo = eletronico();

    venda.addLivro(primeiro, 0);
    venda.addLivro(segundo, 2);

    expect(venda.getLivros()[0]).toBe(primeiro);
    expect(venda.getLivros()[1]).toBeUndefined();
    expect(venda.getLivros()[2]).toBe(segundo);
  });

  it("VEN-05 chama atualizarEstoque() do impresso vendido", () => {
    const venda = new Venda("Ana");
    const livro = impresso();

    venda.addLivro(livro, 0);
    expect(livro.getEstoque()).toBe(4);

    venda.addLivro(eletronico(), 1);
    expect(livro.getEstoque()).toBe(4);
  });

  it("VEN-07 listarLivros usa o toString() de cada livro", () => {
    const venda = new Venda("Ana");
    const livroImpresso = impresso();
    const livroEletronico = eletronico();
    venda.addLivro(livroImpresso, 0);
    venda.addLivro(livroEletronico, 1);

    const lista = venda.listarLivros();

    expect(lista).toContain(livroImpresso.toString());
    expect(lista).toContain(livroEletronico.toString());
  });
});
