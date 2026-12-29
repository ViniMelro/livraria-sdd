import { describe, it, expect } from "vitest";
import {
  formatarMensagemOpcaoInvalida,
  lerDadosComuns,
  parseInteiro,
  parseNumero,
  parseOpcaoMenu,
} from "./entrada.js";

describe("entrada · dados comuns", () => {
  it("CAD-08 pede título, autores, editora e preço uma única vez", async () => {
    const perguntas: string[] = [];
    const respostas = ["Dom Casmurro", "Machado de Assis", "Garnier", "30"];

    const dados = await lerDadosComuns(async (prompt) => {
      perguntas.push(prompt);
      return respostas.shift() ?? "";
    });

    expect(perguntas).toHaveLength(4);
    expect(dados).toEqual({
      titulo: "Dom Casmurro",
      autores: "Machado de Assis",
      editora: "Garnier",
      preco: 30,
    });
  });
});

describe("entrada · validação do menu", () => {
  it("MEN-03 aceita apenas as opções inteiras de 1 a 5", () => {
    for (const opcao of [1, 2, 3, 4, 5]) {
      expect(parseOpcaoMenu(String(opcao))).toBe(opcao);
      expect(parseOpcaoMenu(` ${opcao} `)).toBe(opcao);
    }

    for (const invalida of ["0", "6", "9", "-1", "2.5", "x", ""]) {
      expect(parseOpcaoMenu(invalida)).toBeNull();
    }
    expect(formatarMensagemOpcaoInvalida()).toContain("1 a 5");
  });

  it("MEN-04 rejeita letras onde o sistema espera um número", () => {
    expect(parseInteiro("x")).toBeNull();
    expect(parseNumero("abc")).toBeNull();
    expect(parseInteiro("3")).toBe(3);
  });
});
