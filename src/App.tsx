import { useState } from "react";
import type { Tablero } from "./model";
import {
  crearTableroInicial,
  parejaEncontrada,
  parejaNoEncontrada,
  sonPareja,
  voltearLaCarta,
} from "./motor";

function App() {
  const [tablero, setTablero] = useState<Tablero | undefined>(undefined);
  const [intentos, setIntentos] = useState(0);

  const iniciarPartida = () => {
    setTablero(crearTableroInicial());
    setIntentos(0);
  };

  const manejarClickCarta = (indice: number) => {
    if (!tablero) return;

    const nuevoTablero = voltearLaCarta(tablero, indice);
    setTablero(nuevoTablero);

    const { indiceCartaVolteadaA, indiceCartaVolteadaB } = nuevoTablero;

    if (
      nuevoTablero.estadoPartida === "DosCartasLevantadas" &&
      indiceCartaVolteadaA !== undefined &&
      indiceCartaVolteadaB !== undefined
    ) {
      setIntentos((intentosActuales) => intentosActuales + 1);

      if (sonPareja(indiceCartaVolteadaA, indiceCartaVolteadaB, nuevoTablero)) {
        setTimeout(() => {
          setTablero((tableroActual) =>
            tableroActual
              ? parejaEncontrada(tableroActual, indiceCartaVolteadaA, indiceCartaVolteadaB)
              : tableroActual
          );
        }, 700);
      } else {
        setTimeout(() => {
          setTablero((tableroActual) =>
            tableroActual
              ? parejaNoEncontrada(tableroActual, indiceCartaVolteadaA, indiceCartaVolteadaB)
              : tableroActual
          );
        }, 1000);
      }
    }
  };

  return (
    <main className="app">
      <h1>Juego de memoria</h1>

      <section className="panel">
        <button onClick={iniciarPartida}>Iniciar partida</button>
        <p>Intentos: {intentos}</p>
      </section>

      {!tablero && <p>Pulsa “Iniciar partida” para empezar.</p>}

      {tablero?.estadoPartida === "PartidaCompleta" && <h2>¡Has ganado! 🎉</h2>}

      {tablero && (
        <section className="tablero">
          {tablero.cartas.map((carta, indice) => {
            const estaVisible = carta.estaVuelta || carta.encontrada;

            return (
              <button
                key={indice}
                className="carta"
                onClick={() => manejarClickCarta(indice)}
                disabled={
                  carta.encontrada ||
                  tablero.estadoPartida === "DosCartasLevantadas"
                }
              >
                {estaVisible ? (
                  <img src={carta.imagen} alt="Carta del juego de memoria" />
                ) : (
                  <div className="reverso"></div>
                )}
              </button>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default App;
