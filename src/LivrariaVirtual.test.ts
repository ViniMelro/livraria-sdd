import { describe, it, expect } from "vitest";
import { LivrariaVirtual } from "./LivrariaVirtual.js";

const dados = (titulo: string) => ({ titulo, autores: "Autor", editora: "Editora", preco: 30 });

describe("LivrariaVirtual · cadastro com limites", () => {
  it("CAD-04 bloqueia o 11º impresso e informa o limite", () => {
    const livraria = new LivrariaVirtual();

    for (let i = 0; i < 10; i++) {
      expect(livraria.adicionarImpresso(dados(`Impresso ${i}`), 10, 5)).not.toBeNull();
    }

    expect(livraria.podeCadastrarImpresso()).toBe(false);
    expect(livraria.adicionarImpresso(dados("Extra"), 10, 5)).toBeNull();
    expect(livraria.getNumImpressos()).toBe(10);
    expect(livraria.getImpressos()).toHaveLength(10);
    expect(livraria.formatarMensagemLimite("impresso")).toContain("10");
  });

  it("CAD-07 bloqueia o 21º eletrônico e informa o limite", () => {
    const livraria = new LivrariaVirtual();

    for (let i = 0; i < 20; i++) {
      expect(livraria.adicionarEletronico(dados(`Eletronico ${i}`), 850)).not.toBeNull();
    }

    expect(livraria.podeCadastrarEletronico()).toBe(false);
    expect(livraria.adicionarEletronico(dados("Extra"), 850)).toBeNull();
    expect(livraria.getNumEletronicos()).toBe(20);
    expect(livraria.getEletronicos()).toHaveLength(20);
    expect(livraria.formatarMensagemLimite("eletronico")).toContain("20");
  });

  it("CAD-11 confirma o cadastro com o título do livro", () => {
    const livraria = new LivrariaVirtual();

    expect(livraria.formatarConfirmacaoCadastro("Dom Casmurro")).toContain("Dom Casmurro");
  });
});
