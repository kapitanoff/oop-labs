/**
 * Контракт IGenerator:
 * getName() -> string
 * getElement(i, j) -> number
 */

export class ZeroGenerator {
  getName() {
    return "Нулевая матрица";
  }

  getElement(i, j) {
    return 0;
  }
}

export class IdentityGenerator {
  getName() {
    return "Единичная матрица";
  }

  getElement(i, j) {
    return i === j ? 1 : 0;
  }
}

export class DiagonalGenerator {
  getName() {
    return "Диагональная матрица";
  }

  getElement(i, j) {
    return i === j ? Math.floor(Math.random() * 100) : 0;
  }
}

export class RandomGenerator {
  getName() {
    return "Случайная матрица";
  }

  getElement(i, j) {
    return Math.floor(Math.random() * 100);
  }
}

// Дополнительный генератор
export class CheckerboardGenerator {
  getName() {
    return "Шахматная матрица";
  }

  getElement(i, j) {
    return (i + j) % 2 === 0 ? 1 : 0;
  }
}
