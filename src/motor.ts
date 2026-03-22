import { Carta } from "./model.ts";

export const barajarCartas = (cartas: Carta[]): Carta[] => {
  const copia = [...cartas];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
};