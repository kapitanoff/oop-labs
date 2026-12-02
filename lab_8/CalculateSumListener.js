import AbstractTextMatrixListener from "./AbstractTextMatrixListener.js";

export default class CalculateSumListener extends AbstractTextMatrixListener {
  initialization(matrix) {
    this.sum = 0;
  }

  nextStep(matrix, i, j) {
    this.sum += matrix.getValue(i, j);
  }

  finalization(matrix) {
    this.element.textContent = `Sum: ${this.sum}`;
  }
}
