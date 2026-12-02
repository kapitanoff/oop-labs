export default class DisplayMatrixListener {
  constructor(element) {
    this.element = element;
  }

  matrixUpdated(matrix) {
    let text = "";

    for (let i = 0; i < matrix.getSize(); i++) {
      const row = [];

      for (let j = 0; j < matrix.getSize(); j++) {
        row.push(String(matrix.getValue(i, j)).padStart(3, " "));
      }

      text += row.join(" ") + "\n";
    }

    this.element.value = text;
  }
}
