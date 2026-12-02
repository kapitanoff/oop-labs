import Matrix from "./matrix.js";
import MatrixData from "./MatrixData.js";
import DisplayMatrixListener from "./DisplayMatrixListener.js";
import CalculateSumListener from "./CalculateSumListener.js";
import CalculateMaxListener from "./CalculateMaxListener.js";
import CalculateTraceListener from "./CalculateTraceListener.js";
import CalculateMinListener from "./CalculateMinListener.js";

const generatorSelect = document.querySelector("#generator-select");
const regenerateButton = document.querySelector("#regenerate-button");

const matrixOutput = document.querySelector("#matrix-output");
const maxOutput = document.querySelector("#max-output");
const sumOutput = document.querySelector("#sum-output");
const traceOutput = document.querySelector("#trace-output");
const minOutput = document.querySelector("#min-output");

const matrix = new Matrix();

// Создание наблюдателей.
MatrixData.listeners = [
  new DisplayMatrixListener(matrixOutput),
  new CalculateMaxListener(maxOutput),
  new CalculateSumListener(sumOutput),
  new CalculateTraceListener(traceOutput),
  new CalculateMinListener(minOutput)
];

// Регистрация наблюдателей в источнике событий.
for (const listener of MatrixData.listeners) {
  matrix.addListener(listener);
}

// Заполнение выпадающего списка генераторами из MatrixData.
for (let i = 0; i < MatrixData.generators.length; i++) {
  const generator = MatrixData.generators[i];
  const option = document.createElement("option");

  option.value = String(i);
  option.textContent = generator.getName();

  generatorSelect.append(option);
}

// Установка начального генератора и первое заполнение матрицы.
matrix.setGenerator(MatrixData.generators[0]);
matrix.update();

// При выборе другого генератора заменяем стратегию и обновляем матрицу.
generatorSelect.addEventListener("change", () => {
  const selectedIndex = Number(generatorSelect.value);

  matrix.setGenerator(MatrixData.generators[selectedIndex]);
  matrix.update();
});

// Кнопка повторного заполнения нужна, в частности, для генераторов случайных чисел.
regenerateButton.addEventListener("click", () => {
  matrix.update();
});
