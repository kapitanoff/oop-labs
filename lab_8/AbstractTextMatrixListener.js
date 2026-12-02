export default class AbstractTextMatrixListener {
  constructor(element) {
    this.element = element;
  }

  // Шаблонный метод: общая последовательность вычисления.
  matrixUpdated(matrix) {
    this.initialization(matrix);

    for (let i = 0; i < matrix.getSize(); i++) {
      for (let j = 0; j < matrix.getSize(); j++) {
        this.nextStep(matrix, i, j);
      }
    }

    this.finalization(matrix);
  }

  // Абстрактные шаги моделируются методами-заглушками.
  initialization(matrix) {
    throw new Error("Метод initialization() должен быть реализован наследником");
  }

  nextStep(matrix, i, j) {
    throw new Error("Метод nextStep() должен быть реализован наследником");
  }

  finalization(matrix) {
    throw new Error("Метод finalization() должен быть реализован наследником");
  }
}
