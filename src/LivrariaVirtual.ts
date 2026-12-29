import type { Interface } from "node:readline/promises";
import { Impresso } from "./Impresso.js";
import { Eletronico } from "./Eletronico.js";
import { Livro } from "./Livro.js";
import { Venda } from "./Venda.js";
import {
  criarLeitor,
  formatarMensagemOpcaoInvalida,
  lerDadosComuns,
  parseOpcaoMenu,
  perguntarInteiro,
  perguntarNumero,
  perguntarTexto,
  type DadosComuns,
} from "./entrada.js";

export class LivrariaVirtual {
  private static readonly MAX_IMPRESSOS = 10;
  private static readonly MAX_ELETRONICOS = 20;
  private static readonly MAX_VENDAS = 50;

  private impressos: Impresso[] = [];
  private eletronicos: Eletronico[] = [];
  private vendas: Venda[] = [];
  private numImpressos = 0;
  private numEletronicos = 0;
  private numVendas = 0;

  getImpressos(): Impresso[] {
    return this.impressos;
  }

  getEletronicos(): Eletronico[] {
    return this.eletronicos;
  }

  getVendas(): Venda[] {
    return this.vendas;
  }

  getNumImpressos(): number {
    return this.numImpressos;
  }

  getNumEletronicos(): number {
    return this.numEletronicos;
  }

  getNumVendas(): number {
    return this.numVendas;
  }

  podeCadastrarImpresso(): boolean {
    return this.numImpressos < LivrariaVirtual.MAX_IMPRESSOS;
  }

  podeCadastrarEletronico(): boolean {
    return this.numEletronicos < LivrariaVirtual.MAX_ELETRONICOS;
  }

  podeCadastrarAmbos(): "ok" | "impresso" | "eletronico" {
    if (!this.podeCadastrarImpresso()) return "impresso";
    if (!this.podeCadastrarEletronico()) return "eletronico";
    return "ok";
  }

  podeRegistrarVenda(): boolean {
    return this.numVendas < LivrariaVirtual.MAX_VENDAS;
  }

  adicionarImpresso(dados: DadosComuns, frete: number, estoque: number): Impresso | null {
    if (!this.podeCadastrarImpresso()) return null;
    const livro = new Impresso(
      dados.titulo,
      dados.autores,
      dados.editora,
      dados.preco,
      frete,
      estoque,
    );
    this.impressos.push(livro);
    this.numImpressos += 1;
    return livro;
  }

  adicionarEletronico(dados: DadosComuns, tamanho: number): Eletronico | null {
    if (!this.podeCadastrarEletronico()) return null;
    const livro = new Eletronico(
      dados.titulo,
      dados.autores,
      dados.editora,
      dados.preco,
      tamanho,
    );
    this.eletronicos.push(livro);
    this.numEletronicos += 1;
    return livro;
  }

  formatarMensagemLimite(tipo: "impresso" | "eletronico"): string {
    const limite =
      tipo === "impresso" ? LivrariaVirtual.MAX_IMPRESSOS : LivrariaVirtual.MAX_ELETRONICOS;
    const nome = tipo === "impresso" ? "impressos" : "eletrônicos";
    return `Limite de ${limite} livros ${nome} atingido. Cadastro não realizado.`;
  }

  formatarMensagemLimiteAmbos(bloqueio: "impresso" | "eletronico"): string {
    return `Cadastro "ambos" não realizado: ${this.formatarMensagemLimite(bloqueio)}`;
  }

  formatarConfirmacaoCadastro(titulo: string): string {
    return `Livro "${titulo}" cadastrado.`;
  }

  adicionarAmbos(
    dados: DadosComuns,
    frete: number,
    estoque: number,
    tamanho: number,
  ): { impresso: Impresso; eletronico: Eletronico } | null {
    if (this.podeCadastrarAmbos() !== "ok") return null;

    const impresso = new Impresso(
      dados.titulo,
      dados.autores,
      dados.editora,
      dados.preco,
      frete,
      estoque,
    );
    const eletronico = new Eletronico(
      dados.titulo,
      dados.autores,
      dados.editora,
      dados.preco,
      tamanho,
    );
    this.impressos.push(impresso);
    this.eletronicos.push(eletronico);
    this.numImpressos += 1;
    this.numEletronicos += 1;
    return { impresso, eletronico };
  }

  async cadastrarLivro(leitor?: Interface): Promise<void> {
    const rl = leitor ?? criarLeitor();
    try {
      console.log("Tipo (1 - impresso, 2 - eletrônico, 3 - ambos):");
      const tipo = await perguntarInteiro(rl, "Opção: ");

      if (tipo === 1) {
        if (!this.podeCadastrarImpresso()) {
          console.log(this.formatarMensagemLimite("impresso"));
          return;
        }
        const dados = await lerDadosComuns((prompt) => perguntarTexto(rl, prompt));
        const frete = await perguntarNumero(rl, "Frete do impresso (ex.: 10.00): ");
        const estoque = await perguntarInteiro(rl, "Estoque do impresso: ");
        const livro = this.adicionarImpresso(dados, frete, estoque);
        if (livro) console.log(this.formatarConfirmacaoCadastro(livro.getTitulo()));
      } else if (tipo === 2) {
        if (!this.podeCadastrarEletronico()) {
          console.log(this.formatarMensagemLimite("eletronico"));
          return;
        }
        const dados = await lerDadosComuns((prompt) => perguntarTexto(rl, prompt));
        const tamanho = await perguntarInteiro(rl, "Tamanho do eletrônico (KB): ");
        const livro = this.adicionarEletronico(dados, tamanho);
        if (livro) console.log(this.formatarConfirmacaoCadastro(livro.getTitulo()));
      } else if (tipo === 3) {
        const bloqueio = this.podeCadastrarAmbos();
        if (bloqueio !== "ok") {
          console.log(this.formatarMensagemLimiteAmbos(bloqueio));
          return;
        }
        const dados = await lerDadosComuns((prompt) => perguntarTexto(rl, prompt));
        const frete = await perguntarNumero(rl, "Frete do impresso (ex.: 10.00): ");
        const estoque = await perguntarInteiro(rl, "Estoque do impresso: ");
        const tamanho = await perguntarInteiro(rl, "Tamanho do eletrônico (KB): ");
        const resultado = this.adicionarAmbos(dados, frete, estoque, tamanho);
        if (resultado) {
          console.log(
            `Livro impresso e eletrônico "${dados.titulo}" cadastrados.`,
          );
        }
      } else {
        console.log("Tipo inválido. Escolha 1, 2 ou 3.");
      }
    } finally {
      if (!leitor) rl.close();
    }
  }

  listarLivrosImpressos(
    escrever: (linha: string) => void = (linha) => console.log(linha),
  ): void {
    if (this.impressos.length === 0) {
      escrever("Nenhum livro impresso cadastrado.");
      return;
    }
    this.impressos.forEach((livro, index) => escrever(`[${index}] ${livro.toString()}`));
  }

  listarLivrosEletronicos(
    escrever: (linha: string) => void = (linha) => console.log(linha),
  ): void {
    if (this.eletronicos.length === 0) {
      escrever("Nenhum livro eletrônico cadastrado.");
      return;
    }
    this.eletronicos.forEach((livro, index) => escrever(`[${index}] ${livro.toString()}`));
  }

  listarLivros(escrever: (linha: string) => void = (linha) => console.log(linha)): void {
    this.listarLivrosImpressos(escrever);
    this.listarLivrosEletronicos(escrever);
  }

  resolverIndice(tipo: "impresso" | "eletronico", index: number): Livro | null {
    const lista = tipo === "impresso" ? this.impressos : this.eletronicos;
    return lista[index] ?? null;
  }

  formatarMensagemIndiceInvalido(): string {
    return "Índice inválido. Escolha um índice da listagem.";
  }

  formatarConfirmacaoVenda(venda: Venda): string {
    return `Venda ${venda.getNumero()} registrada. Cliente: ${venda.getCliente()}. Valor: R$ ${venda
      .getValor()
      .toFixed(2)
      .replace(".", ",")}`;
  }

  formatarMensagemLimiteVendas(): string {
    return `Limite de ${LivrariaVirtual.MAX_VENDAS} vendas atingido. Venda não registrada.`;
  }

  registrarVenda(cliente: string, livros: Livro[]): Venda | null {
    if (!this.podeRegistrarVenda()) return null;
    const venda = new Venda(cliente);
    livros.forEach((livro, index) => venda.addLivro(livro, index));
    this.vendas.push(venda);
    this.numVendas += 1;
    return venda;
  }

  async realizarVenda(leitor?: Interface): Promise<void> {
    if (!this.podeRegistrarVenda()) {
      console.log(this.formatarMensagemLimiteVendas());
      return;
    }
    const rl = leitor ?? criarLeitor();
    try {
      const cliente = await perguntarTexto(rl, "Nome do cliente: ");
      let quantidade = await perguntarInteiro(rl, "Quantidade de livros (mínimo 1): ");
      while (quantidade < 1) {
        console.log("Informe ao menos 1 livro.");
        quantidade = await perguntarInteiro(rl, "Quantidade de livros (mínimo 1): ");
      }

      const livrosEscolhidos: Livro[] = [];
      for (let i = 0; i < quantidade; i++) {
        console.log("Tipo do livro (1 - impresso, 2 - eletrônico):");
        const opcao = await perguntarInteiro(rl, "Opção: ");
        if (opcao !== 1 && opcao !== 2) {
          console.log("Tipo inválido. Escolha 1 ou 2.");
          i -= 1;
          continue;
        }
        const tipo = opcao === 1 ? "impresso" : "eletronico";
        if (tipo === "impresso") this.listarLivrosImpressos();
        else this.listarLivrosEletronicos();

        while (true) {
          const index = await perguntarInteiro(rl, "Índice do livro: ");
          const livro = this.resolverIndice(tipo, index);
          if (livro) {
            livrosEscolhidos.push(livro);
            break;
          }
          console.log(this.formatarMensagemIndiceInvalido());
        }
      }

      const venda = this.registrarVenda(cliente, livrosEscolhidos);
      if (venda) console.log(this.formatarConfirmacaoVenda(venda));
    } finally {
      if (!leitor) rl.close();
    }
  }

  listarVendas(escrever: (linha: string) => void = (linha) => console.log(linha)): void {
    if (this.vendas.length === 0) {
      escrever("Nenhuma venda registrada.");
      return;
    }
    this.vendas.forEach((venda) => {
      escrever(
        `Venda ${venda.getNumero()} | Cliente: ${venda.getCliente()} | Valor: R$ ${venda
          .getValor()
          .toFixed(2)
          .replace(".", ",")}`,
      );
      for (const linha of venda.listarLivros().split("\n")) {
        if (linha) escrever(linha);
      }
    });
  }

  static formatarMenu(): string {
    return [
      "===== LIVRARIA VIRTUAL =====",
      "1 - Cadastrar livro",
      "2 - Realizar venda",
      "3 - Listar livros",
      "4 - Listar vendas",
      "5 - Sair",
    ].join("\n");
  }

  static async executarOpcaoMenu(
    livraria: LivrariaVirtual,
    opcao: number,
    leitor?: Interface,
  ): Promise<boolean> {
    switch (opcao) {
      case 1:
        await livraria.cadastrarLivro(leitor);
        return true;
      case 2:
        await livraria.realizarVenda(leitor);
        return true;
      case 3:
        livraria.listarLivros();
        return true;
      case 4:
        livraria.listarVendas();
        return true;
      case 5:
        return false;
      default:
        return true;
    }
  }

  static async main(): Promise<void> {
    const livraria = new LivrariaVirtual();
    const rl = criarLeitor();
    try {
      while (true) {
        console.log(LivrariaVirtual.formatarMenu());
        const opcao = parseOpcaoMenu(await perguntarTexto(rl, "Opção: "));
        if (opcao === null) {
          console.log(formatarMensagemOpcaoInvalida());
          continue;
        }
        const continuar = await LivrariaVirtual.executarOpcaoMenu(livraria, opcao, rl);
        if (!continuar) break;
      }
    } finally {
      rl.close();
    }
  }
}
