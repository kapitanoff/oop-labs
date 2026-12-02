import {
  ZeroGenerator,
  IdentityGenerator,
  DiagonalGenerator,
  RandomGenerator,
  CheckerboardGenerator
} from "./generators.js";

export default class MatrixData {
  static generators = [
    new ZeroGenerator(),
    new IdentityGenerator(),
    new DiagonalGenerator(),
    new RandomGenerator(),
    new CheckerboardGenerator()
  ];

  // Наблюдатели создаются в index.js, поскольку им нужны HTML-элементы.
  static listeners = [];
}
