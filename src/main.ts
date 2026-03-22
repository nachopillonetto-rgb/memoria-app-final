import { cartas } from "./model.ts";
import { barajarCartas } from "./motor.ts";

console.log("ANTES:", cartas.length);

const cartasBarajadas = barajarCartas(cartas);

console.log("DESPUES:", cartasBarajadas.length);