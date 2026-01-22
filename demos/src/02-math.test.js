/* eslint-disable no-undef */
const { sum, multiply, divide, average, subtraction } = require("./02-math");

test("adds 1 +3 should be 4", () => {
  const rta = sum(1, 3);
  expect(rta).toBe(4);
});

test("should be 4", () => {
  const rta = multiply(1, 4);

  expect(rta).toBe(4);
});

test("should divide", () => {
  const rta = divide(6, 3);
  expect(rta).toBe(2);

  const rta2 = divide(5, 2);
  expect(rta2).toBe(2.5);
});

test("should average", () => {
  const rta = average(3.5, 4.0, 5.0);
  expect(rta).toBe(4.166666666666667);

  const rta2 = average(2.5, 6.0, 10.0);
  expect(rta2).toBe(6.166666666666667);
});

test("should subtraction", () => {
  const rta = subtraction(10, 5);

  expect(rta).toBe(5);
});
