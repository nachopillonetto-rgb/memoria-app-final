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
  { idFoto: 1, imagen: "https://picsum.photos/100?random=1" },
  { idFoto: 2, imagen: "https://picsum.photos/100?random=2" },
  { idFoto: 3, imagen: "https://picsum.photos/100?random=3" },
  { idFoto: 4, imagen: "https://picsum.photos/100?random=4" },
  { idFoto: 5, imagen: "https://picsum.photos/100?random=5" },
  { idFoto: 6, imagen: "https://picsum.photos/100?random=6" },
];

const crearCartaInicial = (idFoto: number, imagen: string): Carta => ({
  idFoto,
  imagen,
  estaVuelta: false,
  encontrada: false,
});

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