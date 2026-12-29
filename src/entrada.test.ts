import { describe, it, expect } from "vitest";
import { lerDadosComuns } from "./entrada.js";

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
