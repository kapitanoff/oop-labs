export default class Matrix {
  #size = 10;
  #contents = [];
  #generator;
  #listeners = [];

  getSize() {
    return this.#size;
  }

  setGenerator(generator) {
    this.#generator = generator;
  }

  addListener(listener) {
    if (!listener || typeof listener.matrixUpdated !== "function") {
      throw new TypeError(
        "Наблюдатель должен иметь метод matrixUpdated(matrix)",
      );
    }

    this.#listeners.push(listener);
  }

  removeListener(listener) {
    this.#listeners = this.#listeners.filter((item) => item !== listener);
  }

  notifyAboutUpdate() {
    for (const listener of this.#listeners) {
      listener.matrixUpdated(this);
    }
  }

  update() {
    if (!this.#generator) {
      throw new Error(
        "Перед обновлением матрицы необходимо установить генератор",
      );
    }

    this.#contents = [];

    for (let i = 0; i < this.#size; i++) {
      const row = [];

      for (let j = 0; j < this.#size; j++) {
        row.push(this.#generator.getElement(i, j));
      }

      this.#contents.push(row);
    }

    this.notifyAboutUpdate();
  }

  getValue(i, j) {
    if (i < 0 || i >= this.#size || j < 0 || j >= this.#size) {
      throw new RangeError(
        "Индексы элемента матрицы находятся вне допустимого диапазона",
      );
    }

    return this.#contents[i][j];
  }
}
