const { calculateRectanglePerimeter } = require('../src/rectangleCalculator');

describe('Rectangle Perimeter Calculator', () => {

  // Unit Test 1: Test valid positive integer inputs
  test('should correctly calculate perimeter with positive integers', () => {
    const length = 5;
    const width = 3;
    const expectedPerimeter = 16; // 2 * (5 + 3)

    const result = calculateRectanglePerimeter(length, width);

    expect(result).toBe(expectedPerimeter);
  });

  // Unit Test 2: Test valid decimal inputs
  test('should correctly calculate perimeter with decimal numbers', () => {
    const length = 10.5;
    const width = 7.25;
    const expectedPerimeter = 35.5; // 2 * (10.5 + 7.25)

    const result = calculateRectanglePerimeter(length, width);

    expect(result).toBe(expectedPerimeter);
  });

  // Unit Test 3: Test error handling for invalid inputs
  test('should throw error for negative or zero values', () => {
    // Test negative length
    expect(() => {
      calculateRectanglePerimeter(-5, 3);
    }).toThrow('Length and width must be positive numbers');

    // Test zero width
    expect(() => {
      calculateRectanglePerimeter(5, 0);
    }).toThrow('Length and width must be positive numbers');

    // Test non-numeric input
    expect(() => {
      calculateRectanglePerimeter('5', 3);
    }).toThrow('Length and width must be numbers');
  });

});
