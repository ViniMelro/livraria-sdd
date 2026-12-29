import { describe, it, expect } from "vitest";
import { Impresso } from "./Impresso.js";

describe("Livro", () => {
  it("CAD-02 expõe os atributos comuns por getters e setters", () => {
    const livro = new Impresso("Dom Casmurro", "Machado de Assis", "Garnier", 30, 10, 5);

    expect(livro.getTitulo()).toBe("Dom Casmurro");
    expect(livro.getAutores()).toBe("Machado de Assis");
    expect(livro.getEditora()).toBe("Garnier");
    expect(livro.getPreco()).toBe(30);

    livro.setTitulo("Memórias Póstumas");
    livro.setAutores("Machado de Assis, Ana Souza");
    livro.setEditora("Garnier, 1881");
    livro.setPreco(35.5);

    expect(livro.getTitulo()).toBe("Memórias Póstumas");
    expect(livro.getAutores()).toBe("Machado de Assis, Ana Souza");
    expect(livro.getEditora()).toBe("Garnier, 1881");
    expect(livro.getPreco()).toBe(35.5);
  });
});
