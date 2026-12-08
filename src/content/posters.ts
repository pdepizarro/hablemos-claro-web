/**
 * Carteles que llevamos a los debates a pie de calle.
 * Para añadir uno nuevo: guarda la imagen en /public/img/carteles y añade una entrada aquí.
 * `statements` es la transcripción del cartel, para lectores de pantalla y buscadores.
 */
export type Poster = {
  id: string;
  title: string;
  src: string;
  width: number;
  height: number;
  statements: string[];
};

export const posters: Poster[] = [
  {
    id: "cartel-1",
    title: "Cartel 1",
    src: "/img/carteles/cartel-1.jpg",
    width: 1130,
    height: 1600,
    statements: [
      "La inmigración debe respetar nuestra cultura y justicia. Si esto no sucede, deben ser deportados.",
      "Tener DNI no te hace ser español.",
      "No todos deberían poder votar.",
      "Las pensiones se tienen que privatizar.",
      "La izquierda se ha transformado en la anti-España.",
      "Quienes especulan con la vivienda son los políticos.",
      "El feminismo no es igualdad.",
      "La mili tiene que volver.",
      "La corrupción estatal está fuera de control.",
      "España es cristiana.",
      "Nuestra bandera no es de ningún partido político, es la que nos une a todos."
    ]
  }
];
