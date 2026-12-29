import { Impresso } from "./Impresso.js";
import { Eletronico } from "./Eletronico.js";
import {
  criarLeitor,
  lerDadosComuns,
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
  private numImpressos = 0;
  private numEletronicos = 0;
  private numVendas = 0;

  getImpressos(): Impresso[] {
    return this.impressos;
  }

  getEletronicos(): Eletronico[] {
    return this.eletronicos;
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

  async cadastrarLivro(): Promise<void> {
    const rl = criarLeitor();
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
      rl.close();
    }
  }
}
