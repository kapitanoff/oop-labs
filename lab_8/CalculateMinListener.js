import AbstractTextMatrixListener from "./AbstractTextMatrixListener.js";

// Дополнительная вычисляемая характеристика для лабораторной работы.
export default class CalculateMinListener extends AbstractTextMatrixListener {
  initialization(matrix) {
    this.min = matrix.getValue(0, 0);
  }

  nextStep(matrix, i, j) {
    const value = matrix.getValue(i, j);

    if (value < this.min) {
      this.min = value;
    }
  }

  finalization(matrix) {
    this.element.textContent = `Min: ${this.min}`;
  }
}
