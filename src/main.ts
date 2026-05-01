<<<<<<< HEAD
export {};
=======
import { cartas } from "./model.ts";
import { barajarCartas } from "./motor.ts";

console.log("ANTES:", cartas.length);

const cartasBarajadas = barajarCartas(cartas);

console.log("DESPUES:", cartasBarajadas.length);
>>>>>>> 829c38a1b9ef7383b22e8f98736436ba42d3ae8c
