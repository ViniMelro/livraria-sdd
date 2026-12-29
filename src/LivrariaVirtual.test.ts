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

describe("LivrariaVirtual · cadastro ambos", () => {
  it("CAD-09 cria Impresso e Eletronico com os mesmos dados comuns", () => {
    const livraria = new LivrariaVirtual();
    const comuns = { titulo: "Dom Casmurro", autores: "Machado de Assis", editora: "Garnier", preco: 30 };

    const resultado = livraria.adicionarAmbos(comuns, 10, 5, 850);

    expect(resultado).not.toBeNull();
    const { impresso, eletronico } = resultado!;
    expect(impresso.getTitulo()).toBe(eletronico.getTitulo());
    expect(impresso.getAutores()).toBe(eletronico.getAutores());
    expect(impresso.getEditora()).toBe(eletronico.getEditora());
    expect(impresso.getPreco()).toBe(eletronico.getPreco());
    expect(impresso.getFrete()).toBe(10);
    expect(impresso.getEstoque()).toBe(5);
    expect(eletronico.getTamanho()).toBe(850);
    expect(livraria.getImpressos()).toHaveLength(1);
    expect(livraria.getEletronicos()).toHaveLength(1);
  });

  it("CAD-10 não cadastra nada quando impressos está cheio", () => {
    const livraria = new LivrariaVirtual();
    for (let i = 0; i < 10; i++) {
      livraria.adicionarImpresso(dados(`Impresso ${i}`), 10, 5);
    }

    expect(livraria.podeCadastrarAmbos()).toBe("impresso");
    expect(livraria.adicionarAmbos(dados("Ambos"), 10, 5, 850)).toBeNull();
    expect(livraria.getEletronicos()).toHaveLength(0);
    expect(livraria.getNumEletronicos()).toBe(0);
    expect(livraria.formatarMensagemLimiteAmbos("impresso")).toContain("impressos");
  });

  it("CAD-10 não cadastra nada quando eletronicos está cheio", () => {
    const livraria = new LivrariaVirtual();
    for (let i = 0; i < 20; i++) {
      livraria.adicionarEletronico(dados(`Eletronico ${i}`), 850);
    }

    expect(livraria.podeCadastrarAmbos()).toBe("eletronico");
    expect(livraria.adicionarAmbos(dados("Ambos"), 10, 5, 850)).toBeNull();
    expect(livraria.getImpressos()).toHaveLength(0);
    expect(livraria.getNumImpressos()).toBe(0);
    expect(livraria.formatarMensagemLimiteAmbos("eletronico")).toContain("eletrônicos");
  });
});
