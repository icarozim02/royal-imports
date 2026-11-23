// Nomes de grife/fragrancia de terceiros (lidos das paginas 10-15 e 23-26 do PDF) que nunca
// podem aparecer no seed. Comparacao sem caixa e em limite de palavra.
export const FORBIDDEN_NAMES: string[] = [
  "dior", "miss dior", "chanel", "blue de chanel", "chance", "coco mademoiselle", "invictus", "valentino",
  "burberry", "212", "good girl", "scandal", "le male", "la male", "phantom", "phanton", "my self",
  "d&g", "la vie", "olympea", "black opium", "alien", "amor amor", "l'interdit", "l\u2019interdit",
  "black xs", "la belle", "kenzo", "eternity", "angel", "fantasy", "sauvage", "eros", "one million",
  "1 million", "lady million", "mont blanc", "animale", "joop", "pure xs", "bad boy", "devotion",
  "versace", "chloe", "euphoria", "creed", "aventus", "nina ricci", "ysl", "libre", "j'adore",
  "hypnotic poison", "hypinotic poison", "la nuit tresor", "my way", "the most wanted", "heroes",
  "high heel", "robotic", "red lady",
];

export function forbiddenRegex(): RegExp {
  const esc = FORBIDDEN_NAMES.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(String.raw`(?<![\p{L}\p{N}])(${esc.join("|")})(?![\p{L}\p{N}])`, "iu");
}
