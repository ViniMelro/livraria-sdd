import { describe, it, expect } from "vitest";
import { Livro } from "./Livro.js";
import { Eletronico } from "./Eletronico.js";

describe("Eletronico", () => {
  it("CAD-05 cria um Eletronico com tamanho em KB e sem frete", () => {
    const livro = new Eletronico("O Alienista", "Machado de Assis", "Garnier", 20, 850);

    expect(livro).toBeInstanceOf(Livro);
    expect(livro.getTitulo()).toBe("O Alienista");
    expect(livro.getTamanho()).toBe(850);
    expect(livro.getFrete()).toBe(0);
  });

  it("CAD-06 toString mostra todos os atributos e o tamanho", () => {
    const livro = new Eletronico("O Alienista", "Machado de Assis", "Garnier", 20, 850);
    const texto = livro.toString();

    expect(texto).toContain("O Alienista");
    expect(texto).toContain("Machado de Assis");
    expect(texto).toContain("Garnier");
    expect(texto).toContain("20.00");
    expect(texto).toContain("850");
  });
});
