import { divide } from "../src/calculator.js";

describe("divide(a, b)", () => {
test("positive: divides two valid numbers", () => {
expect(divide(10, 2)).toBe(5);
});

test("negative: throws TypeError if a is not a number", () => {
expect(() => divide("10", 2)).toThrow(TypeError);
expect(() => divide("10", 2)).toThrow("Both arguments must be numbers");
});

test("negative: throws TypeError if b is not a number", () => {
expect(() => divide(10, "2")).toThrow(TypeError);
expect(() => divide(10, "2")).toThrow("Both arguments must be numbers");
});

test("negative: throws TypeError if a is NaN", () => {
expect(() => divide(NaN, 2)).toThrow(TypeError);
expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
});

test("negative: throws TypeError if b is NaN", () => {
expect(() => divide(10, NaN)).toThrow(TypeError);
expect(() => divide(10, NaN)).toThrow("Arguments cannot be NaN");
});

test("negative: throws RangeError when dividing by zero", () => {
expect(() => divide(10, 0)).toThrow(RangeError);
expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
});
});