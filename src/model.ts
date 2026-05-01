export interface Carta {
  idFoto: number;
  imagen: string;
  estaVuelta: boolean;
  encontrada: boolean;
}

interface InfoCarta {
  idFoto: number;
  imagen: string;
}

const infoCartas: InfoCarta[] = [
<<<<<<< HEAD
  { idFoto: 1, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/1.png" },
  { idFoto: 2, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/2.png" },
  { idFoto: 3, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/3.png" },
  { idFoto: 4, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/4.png" },
  { idFoto: 5, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/5.png" },
  { idFoto: 6, imagen: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/memo/6.png" },
=======
  { idFoto: 1, imagen: "https://picsum.photos/100?random=1" },
  { idFoto: 2, imagen: "https://picsum.photos/100?random=2" },
  { idFoto: 3, imagen: "https://picsum.photos/100?random=3" },
  { idFoto: 4, imagen: "https://picsum.photos/100?random=4" },
  { idFoto: 5, imagen: "https://picsum.photos/100?random=5" },
  { idFoto: 6, imagen: "https://picsum.photos/100?random=6" },
>>>>>>> 829c38a1b9ef7383b22e8f98736436ba42d3ae8c
];

const crearCartaInicial = (idFoto: number, imagen: string): Carta => ({
  idFoto,
  imagen,
  estaVuelta: false,
  encontrada: false,
});

<<<<<<< HEAD
export const crearColeccionDeCartasInicial = (): Carta[] =>
  infoCartas.flatMap((carta) => [
    crearCartaInicial(carta.idFoto, carta.imagen),
    crearCartaInicial(carta.idFoto, carta.imagen),
  ]);

export type EstadoPartida =
  | "PartidaNoIniciada"
  | "CeroCartasLevantadas"
  | "UnaCartaLevantada"
  | "DosCartasLevantadas"
  | "PartidaCompleta";

export interface Tablero {
  cartas: Carta[];
  estadoPartida: EstadoPartida;
  indiceCartaVolteadaA: number | undefined;
  indiceCartaVolteadaB: number | undefined;
}
=======
const crearColeccionDeCartasInicial = (
  infoCartas: InfoCarta[]
): Carta[] => {
  const cartas: Carta[] = [];

  infoCartas.forEach((info) => {
    cartas.push(crearCartaInicial(info.idFoto, info.imagen));
    cartas.push(crearCartaInicial(info.idFoto, info.imagen)); // DUPLICA
  });

  return cartas;
};

export const cartas: Carta[] =
  crearColeccionDeCartasInicial(infoCartas);
>>>>>>> 829c38a1b9ef7383b22e8f98736436ba42d3ae8c
