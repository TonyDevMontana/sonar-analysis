const utils = require('../src/utils');

describe('Utils Tests', () => {
  describe('CalculateSum', () => {
    test('adds two positive numbers', () => {
      expect(utils.CalculateSum(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(utils.CalculateSum(-2, -3)).toBe(-5);
    });

    test('adds mixed numbers', () => {
      expect(utils.CalculateSum(-2, 3)).toBe(1);
    });
  });

  describe('calculate_difference', () => {
    test('subtracts two numbers', () => {
      expect(utils.calculate_difference(5, 3)).toBe(2);
    });

    test('handles negative results', () => {
      expect(utils.calculate_difference(3, 5)).toBe(-2);
    });
  });

  describe('divide', () => {
    test('divides two numbers', () => {
      expect(utils.divide(10, 2)).toBe(5);
    });

    test('division by zero returns Infinity', () => {
      expect(utils.divide(10, 0)).toBe(Infinity);
    });
  });

  describe('calculateShippingCost', () => {
    test('returns 10 for weight less than 5', () => {
      expect(utils.calculateShippingCost(3)).toBe(10);
    });

    test('returns 25 for weight between 5 and 19', () => {
      expect(utils.calculateShippingCost(10)).toBe(25);
    });

    test('returns 50 for weight 20 and above', () => {
      expect(utils.calculateShippingCost(25)).toBe(50);
    });

    test('boundary check at 5', () => {
      expect(utils.calculateShippingCost(5)).toBe(25);
    });

    test('boundary check at 20', () => {
      expect(utils.calculateShippingCost(20)).toBe(50);
    });
  });

  describe('riskyOperation', () => {
    test('does not throw error', () => {
      expect(() => utils.riskyOperation()).not.toThrow();
    });
  });

  describe('debugFunction', () => {
    test('returns the input data', () => {
      const input = { name: 'shub' };
      expect(utils.debugFunction(input)).toBe(input);
    });
  });
});
