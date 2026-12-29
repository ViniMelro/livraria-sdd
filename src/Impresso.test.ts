import { describe, it, expect } from "vitest";
import { Livro } from "./Livro.js";
import { Impresso } from "./Impresso.js";

describe("Impresso", () => {
  it("CAD-01 cria um Impresso com todos os atributos do UML", () => {
    const livro = new Impresso("Dom Casmurro", "Machado de Assis", "Garnier", 30, 10, 5);

    expect(livro).toBeInstanceOf(Livro);
    expect(livro.getTitulo()).toBe("Dom Casmurro");
    expect(livro.getFrete()).toBe(10);
    expect(livro.getEstoque()).toBe(5);
  });

  it("CAD-03 toString mostra todos os atributos com duas casas", () => {
    const livro = new Impresso("Dom Casmurro", "Machado de Assis", "Garnier", 30, 10, 5);
    const texto = livro.toString();

    expect(texto).toContain("Dom Casmurro");
    expect(texto).toContain("Machado de Assis");
    expect(texto).toContain("Garnier");
    expect(texto).toContain("30.00");
    expect(texto).toContain("10.00");
    expect(texto).toContain("5");
  });
});
