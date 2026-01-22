// matchers
// eslint-disable-next-line no-undef
test("test obj", () => {
  const data = { name: "dago" };
  data.lastname = "Leon";
  // eslint-disable-next-line no-undef
  expect(data).toEqual({ name: "dago", lastname: "Leon" });
});

// eslint-disable-next-line no-undef
test("null", () => {
  const data = null;
  // eslint-disable-next-line no-undef
  expect(data).toBeNull();
  // eslint-disable-next-line no-undef
  expect(data).toBeDefined();
  // eslint-disable-next-line no-undef
  expect(data).not.toBeUndefined();
});

// eslint-disable-next-line no-undef
test("boolean", () => {
  // eslint-disable-next-line no-undef
  expect(true).toEqual(true);

  // eslint-disable-next-line no-undef
  expect(false).toEqual(false);

  // eslint-disable-next-line no-undef
  expect(0).toBeFalsy();

  // eslint-disable-next-line no-undef
  expect("").toBeFalsy();

  // eslint-disable-next-line no-undef
  expect("").toBeFalsy();
});

// eslint-disable-next-line no-undef
test("string", () => {
  // eslint-disable-next-line no-undef
  expect("Dago").toMatch(/Dago/);
});

// eslint-disable-next-line no-undef
test("list / Arrays", () => {
  const numbers = [1, 2, 3, 4, 5];
  // eslint-disable-next-line no-undef
  expect(numbers).toContain(3);
});
