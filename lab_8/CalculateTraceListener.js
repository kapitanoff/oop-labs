import AbstractTextMatrixListener from "./AbstractTextMatrixListener.js";

export default class CalculateTraceListener extends AbstractTextMatrixListener {
  initialization(matrix) {
    this.trace = 0;
  }

  nextStep(matrix, i, j) {
    if (i === j) {
      this.trace += matrix.getValue(i, j);
    }
  }

  finalization(matrix) {
    this.element.textContent = `Trace: ${this.trace}`;
  }
}
