import AbstractTextMatrixListener from "./AbstractTextMatrixListener.js";

export default class CalculateMaxListener extends AbstractTextMatrixListener {
  initialization(matrix) {
    this.max = matrix.getValue(0, 0);
  }

  nextStep(matrix, i, j) {
    const value = matrix.getValue(i, j);

    if (value > this.max) {
      this.max = value;
    }
  }

  finalization(matrix) {
    this.element.textContent = `Max: ${this.max}`;
  }
}
