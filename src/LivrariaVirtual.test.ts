import { readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import { LivrariaVirtual } from "./LivrariaVirtual.js";
import { Impresso } from "./Impresso.js";
import { Eletronico } from "./Eletronico.js";
import { Venda } from "./Venda.js";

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

describe("LivrariaVirtual · realizar venda", () => {
  it("VEN-04 valida o indice escolhido e informa quando nao corresponde a um livro", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;

    expect(livraria.resolverIndice("impresso", 0)).toBe(impresso);
    expect(livraria.resolverIndice("impresso", 1)).toBeNull();
    expect(livraria.resolverIndice("eletronico", 0)).toBeNull();
    expect(livraria.formatarMensagemIndiceInvalido()).toContain("índice");
    expect(livraria.getVendas()).toHaveLength(0);
  });

  it("VEN-09 registra venda mista com impresso e eletronico nos indices escolhidos", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico({ ...dados("O Alienista"), preco: 20 }, 850)!;

    const venda = livraria.registrarVenda("Ana", [impresso, eletronico]);

    expect(venda).toBeInstanceOf(Venda);
    expect(venda!.getCliente()).toBe("Ana");
    expect(venda!.getLivros()).toHaveLength(2);
    expect(venda!.getLivros()[0]).toBeInstanceOf(Impresso);
    expect(venda!.getLivros()[1]).toBeInstanceOf(Eletronico);
    expect(venda!.getValor()).toBe(60);
    expect(impresso.getEstoque()).toBe(4);
    expect(livraria.getVendas()).toEqual([venda]);
    expect(livraria.getNumVendas()).toBe(1);
  });

  it("VEN-09 mantem os dois livros quando impresso e eletronico tem o mesmo indice no catalogo", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico({ ...dados("O Alienista"), preco: 20 }, 850)!;

    const escolhidos = [livraria.resolverIndice("impresso", 0), livraria.resolverIndice("eletronico", 0)];
    const venda = livraria.registrarVenda("Ana", escolhidos.filter((l): l is Impresso | Eletronico => l !== null));

    expect(venda!.getLivros()).toEqual([impresso, eletronico]);
    expect(venda!.getValor()).toBe(60);
    expect(impresso.getEstoque()).toBe(4);
  });

  it("VEN-08 confirma a venda com numero, cliente e valor com duas casas", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico({ ...dados("O Alienista"), preco: 20 }, 850)!;
    const venda = livraria.registrarVenda("Ana", [impresso, eletronico])!;

    const mensagem = livraria.formatarConfirmacaoVenda(venda);

    expect(mensagem).toContain(`Venda ${venda.getNumero()}`);
    expect(mensagem).toContain("Ana");
    expect(mensagem).toContain("60,00");
  });

  it("LIS-06 reusa listarLivrosImpressos e listarLivrosEletronicos com toString", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico(dados("O Alienista"), 850)!;
    const linhasImpressos: string[] = [];
    const linhasEletronicos: string[] = [];

    livraria.listarLivrosImpressos((linha) => linhasImpressos.push(linha));
    livraria.listarLivrosEletronicos((linha) => linhasEletronicos.push(linha));

    expect(linhasImpressos.some((linha) => linha.includes(impresso.toString()))).toBe(true);
    expect(linhasEletronicos.some((linha) => linha.includes(eletronico.toString()))).toBe(true);
  });

  it("LIS-04 e LIS-05 avisam quando a listagem esta vazia", () => {
    const livraria = new LivrariaVirtual();
    const linhasImpressos: string[] = [];
    const linhasEletronicos: string[] = [];

    livraria.listarLivrosImpressos((linha) => linhasImpressos.push(linha));
    livraria.listarLivrosEletronicos((linha) => linhasEletronicos.push(linha));

    expect(linhasImpressos).toContain("Nenhum livro impresso cadastrado.");
    expect(linhasEletronicos).toContain("Nenhum livro eletrônico cadastrado.");
  });
});

describe("LivrariaVirtual · limite de vendas", () => {
  it("VEN-06 bloqueia a 51ª venda e informa o limite sem baixar estoque", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 50)!;

    expect(livraria.podeRegistrarVenda()).toBe(true);
    for (let i = 0; i < 50; i++) {
      expect(livraria.registrarVenda("Ana", [impresso])).not.toBeNull();
    }
    const estoqueApos50 = impresso.getEstoque();

    expect(livraria.podeRegistrarVenda()).toBe(false);
    expect(livraria.registrarVenda("Bruno", [impresso])).toBeNull();
    expect(livraria.getNumVendas()).toBe(50);
    expect(livraria.getVendas()).toHaveLength(50);
    expect(impresso.getEstoque()).toBe(estoqueApos50);
    expect(livraria.formatarMensagemLimiteVendas()).toContain("50");
  });
});

describe("LivrariaVirtual · listar todos os livros", () => {
  it("LIS-03 listarLivros chama listarLivrosImpressos e listarLivrosEletronicos nessa ordem", () => {
    const livraria = new LivrariaVirtual();
    const ordem: string[] = [];
    const impressos = vi
      .spyOn(livraria, "listarLivrosImpressos")
      .mockImplementation(() => ordem.push("impressos"));
    const eletronicos = vi
      .spyOn(livraria, "listarLivrosEletronicos")
      .mockImplementation(() => ordem.push("eletronicos"));

    livraria.listarLivros();

    expect(impressos).toHaveBeenCalledTimes(1);
    expect(eletronicos).toHaveBeenCalledTimes(1);
    expect(ordem).toEqual(["impressos", "eletronicos"]);
  });

  it("LIS-03 listarLivros exibe impressos e eletronicos via toString", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico(dados("O Alienista"), 850)!;
    const linhas: string[] = [];

    livraria.listarLivros((linha) => linhas.push(linha));

    expect(linhas.some((linha) => linha.includes(impresso.toString()))).toBe(true);
    expect(linhas.some((linha) => linha.includes(eletronico.toString()))).toBe(true);
    expect(linhas.indexOf(`[0] ${impresso.toString()}`)).toBeLessThan(
      linhas.indexOf(`[0] ${eletronico.toString()}`),
    );
  });

  it("LIS-03 listarLivros com listas vazias exibe as duas mensagens", () => {
    const livraria = new LivrariaVirtual();
    const linhas: string[] = [];

    livraria.listarLivros((linha) => linhas.push(linha));

    expect(linhas).toEqual([
      "Nenhum livro impresso cadastrado.",
      "Nenhum livro eletrônico cadastrado.",
    ]);
  });
});

describe("LivrariaVirtual · listar vendas", () => {
  it("VND-01 e VND-03 exibem numero, cliente, livros e valor com duas casas", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso(dados("Dom Casmurro"), 10, 5)!;
    const eletronico = livraria.adicionarEletronico({ ...dados("O Alienista"), preco: 20 }, 850)!;
    const venda = livraria.registrarVenda("Ana", [impresso, eletronico])!;
    const linhas: string[] = [];

    livraria.listarVendas((linha) => linhas.push(linha));

    expect(linhas).toContain(
      `Venda ${venda.getNumero()} | Cliente: Ana | Valor: R$ 60,00`,
    );
    expect(linhas).toContain(impresso.toString());
    expect(linhas).toContain(eletronico.toString());
  });

  it("VND-03 mantem duas casas decimais mesmo quando o valor e inteiro ou tem uma casa", () => {
    const livraria = new LivrariaVirtual();
    const impresso = livraria.adicionarImpresso({ ...dados("Dom Casmurro"), preco: 30.5 }, 10, 5)!;
    const venda = livraria.registrarVenda("Ana", [impresso])!;
    const linhas: string[] = [];

    livraria.listarVendas((linha) => linhas.push(linha));

    expect(linhas.some((linha) => linha.includes(`Venda ${venda.getNumero()}`) && linha.includes("40,50"))).toBe(true);
  });

  it("VND-02 exibe mensagem quando nao ha vendas registradas", () => {
    const livraria = new LivrariaVirtual();
    const linhas: string[] = [];

    livraria.listarVendas((linha) => linhas.push(linha));

    expect(linhas).toEqual(["Nenhuma venda registrada."]);
  });
});

describe("LivrariaVirtual · menu principal", () => {
  it("MEN-01 exibe as cinco opcoes do menu na ordem", () => {
    const menu = LivrariaVirtual.formatarMenu();
    const opcoes = [
      "1 - Cadastrar livro",
      "2 - Realizar venda",
      "3 - Listar livros",
      "4 - Listar vendas",
      "5 - Sair",
    ];

    for (const opcao of opcoes) expect(menu).toContain(opcao);
    const posicoes = opcoes.map((opcao) => menu.indexOf(opcao));
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
  });

  it("MEN-02 despacha cada opcao valida ao metodo correspondente", async () => {
    const livraria = new LivrariaVirtual();
    const cadastrar = vi.spyOn(livraria, "cadastrarLivro").mockResolvedValue();
    const vender = vi.spyOn(livraria, "realizarVenda").mockResolvedValue();
    const listarLivros = vi.spyOn(livraria, "listarLivros").mockImplementation(() => {});
    const listarVendas = vi.spyOn(livraria, "listarVendas").mockImplementation(() => {});

    expect(await LivrariaVirtual.executarOpcaoMenu(livraria, 1)).toBe(true);
    expect(cadastrar).toHaveBeenCalledTimes(1);
    expect(await LivrariaVirtual.executarOpcaoMenu(livraria, 2)).toBe(true);
    expect(vender).toHaveBeenCalledTimes(1);
    expect(await LivrariaVirtual.executarOpcaoMenu(livraria, 3)).toBe(true);
    expect(listarLivros).toHaveBeenCalledTimes(1);
    expect(await LivrariaVirtual.executarOpcaoMenu(livraria, 4)).toBe(true);
    expect(listarVendas).toHaveBeenCalledTimes(1);
  });

  it("MEN-05 encerra sem chamar nenhuma operacao", async () => {
    const livraria = new LivrariaVirtual();
    const cadastrar = vi.spyOn(livraria, "cadastrarLivro").mockResolvedValue();
    const vender = vi.spyOn(livraria, "realizarVenda").mockResolvedValue();
    const listarLivros = vi.spyOn(livraria, "listarLivros").mockImplementation(() => {});
    const listarVendas = vi.spyOn(livraria, "listarVendas").mockImplementation(() => {});

    expect(await LivrariaVirtual.executarOpcaoMenu(livraria, 5)).toBe(false);
    expect(cadastrar).not.toHaveBeenCalled();
    expect(vender).not.toHaveBeenCalled();
    expect(listarLivros).not.toHaveBeenCalled();
    expect(listarVendas).not.toHaveBeenCalled();
  });

  it("MEN-06 src/main.ts inicia o programa com await LivrariaVirtual.main()", () => {
    const codigo = readFileSync(new URL("./main.ts", import.meta.url), "utf8");

    expect(codigo).toContain("await LivrariaVirtual.main()");
  });
});
