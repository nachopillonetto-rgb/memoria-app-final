<<<<<<< HEAD
import type { Carta, Tablero } from "./model";
import { crearColeccionDeCartasInicial } from "./model";

export const barajarCartas = (cartas: Carta[]): Carta[] => {
  const cartasBarajadas = [...cartas];

  for (let i = cartasBarajadas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartasBarajadas[i], cartasBarajadas[j]] = [
      cartasBarajadas[j],
      cartasBarajadas[i],
    ];
  }

  return cartasBarajadas;
};

export const crearTableroInicial = (): Tablero => ({
  cartas: barajarCartas(crearColeccionDeCartasInicial()),
  estadoPartida: "CeroCartasLevantadas",
  indiceCartaVolteadaA: undefined,
  indiceCartaVolteadaB: undefined,
});

export const sePuedeVoltearLaCarta = (
  tablero: Tablero,
  indice: number
): boolean => {
  const carta = tablero.cartas[indice];

  return (
    tablero.estadoPartida !== "PartidaNoIniciada" &&
    tablero.estadoPartida !== "DosCartasLevantadas" &&
    tablero.estadoPartida !== "PartidaCompleta" &&
    !carta.estaVuelta &&
    !carta.encontrada
  );
};

export const voltearLaCarta = (tablero: Tablero, indice: number): Tablero => {
  if (!sePuedeVoltearLaCarta(tablero, indice)) {
    return tablero;
  }

  const cartas = tablero.cartas.map((carta, posicion) =>
    posicion === indice ? { ...carta, estaVuelta: true } : carta
  );

  if (tablero.estadoPartida === "CeroCartasLevantadas") {
    return {
      ...tablero,
      cartas,
      estadoPartida: "UnaCartaLevantada",
      indiceCartaVolteadaA: indice,
      indiceCartaVolteadaB: undefined,
    };
  }

  return {
    ...tablero,
    cartas,
    estadoPartida: "DosCartasLevantadas",
    indiceCartaVolteadaB: indice,
  };
};

export const sonPareja = (
  indiceA: number,
  indiceB: number,
  tablero: Tablero
): boolean => tablero.cartas[indiceA].idFoto === tablero.cartas[indiceB].idFoto;

export const esPartidaCompleta = (tablero: Tablero): boolean =>
  tablero.cartas.every((carta) => carta.encontrada);

export const parejaEncontrada = (
  tablero: Tablero,
  indiceA: number,
  indiceB: number
): Tablero => {
  const cartas = tablero.cartas.map((carta, indice) =>
    indice === indiceA || indice === indiceB
      ? { ...carta, encontrada: true, estaVuelta: true }
      : carta
  );

  const nuevoTablero: Tablero = {
    ...tablero,
    cartas,
    estadoPartida: "CeroCartasLevantadas",
    indiceCartaVolteadaA: undefined,
    indiceCartaVolteadaB: undefined,
  };

  return esPartidaCompleta(nuevoTablero)
    ? { ...nuevoTablero, estadoPartida: "PartidaCompleta" }
    : nuevoTablero;
};

export const parejaNoEncontrada = (
  tablero: Tablero,
  indiceA: number,
  indiceB: number
): Tablero => ({
  ...tablero,
  cartas: tablero.cartas.map((carta, indice) =>
    indice === indiceA || indice === indiceB
      ? { ...carta, estaVuelta: false }
      : carta
  ),
  estadoPartida: "CeroCartasLevantadas",
  indiceCartaVolteadaA: undefined,
  indiceCartaVolteadaB: undefined,
});
=======
import { Carta } from "./model.ts";

export const barajarCartas = (cartas: Carta[]): Carta[] => {
  const copia = [...cartas];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
};
>>>>>>> 829c38a1b9ef7383b22e8f98736436ba42d3ae8c
