import { createInterface, type Interface } from "node:readline/promises";
import process from "node:process";

export interface DadosComuns {
  titulo: string;
  autores: string;
  editora: string;
  preco: number;
}

export function criarLeitor(): Interface {
  return createInterface({ input: process.stdin, output: process.stdout });
}

export async function perguntarTexto(rl: Interface, prompt: string): Promise<string> {
  return (await rl.question(prompt)).trim();
}

export function parseNumero(valor: string): number | null {
  const normalizado = valor.trim().replace(",", ".");
  if (normalizado === "") return null;
  const numero = Number(normalizado);
  return Number.isFinite(numero) && numero >= 0 ? numero : null;
}

export function parseInteiro(valor: string): number | null {
  const numero = parseNumero(valor);
  return numero !== null && Number.isInteger(numero) ? numero : null;
}

export type OpcaoMenu = 1 | 2 | 3 | 4 | 5;

export function parseOpcaoMenu(valor: string): OpcaoMenu | null {
  const numero = parseInteiro(valor);
  if (numero === null || numero < 1 || numero > 5) return null;
  return numero as OpcaoMenu;
}

export function formatarMensagemOpcaoInvalida(): string {
  return "Opção inválida. Digite um número de 1 a 5.";
}

export async function perguntarNumero(rl: Interface, prompt: string): Promise<number> {
  while (true) {
    const numero = parseNumero(await perguntarTexto(rl, prompt));
    if (numero !== null) return numero;
    console.log("Valor inválido. Digite um número.");
  }
}

export async function perguntarInteiro(rl: Interface, prompt: string): Promise<number> {
  while (true) {
    const numero = parseInteiro(await perguntarTexto(rl, prompt));
    if (numero !== null) return numero;
    console.log("Valor inválido. Digite um número inteiro.");
  }
}

export async function lerDadosComuns(
  perguntar: (prompt: string) => Promise<string>,
): Promise<DadosComuns> {
  const titulo = await perguntar("Título: ");
  const autores = await perguntar("Autores: ");
  const editora = await perguntar("Editora: ");
  while (true) {
    const texto = await perguntar("Preço (ex.: 39.90): ");
    const preco = parseNumero(texto);
    if (preco !== null) return { titulo, autores, editora, preco };
    console.log("Valor inválido. Digite um preço.");
  }
}
