export function add(...values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

export function subtract(initial: number, ...values: number[]): number {
  return values.reduce((acc, value) => acc - value, initial);
}

export function multiply(...values: number[]): number {
  if (values.length === 0) {
    return 1;
  }

  return values.reduce((product, value) => product * value, 1);
}

export function divide(numerator: number, denominator: number): number {
  if (denominator === 0) {
    throw new RangeError('Cannot divide by zero');
  }

  return numerator / denominator;
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('Min cannot be larger than max');
  }

  return Math.min(max, Math.max(min, value));
}

export function mean(values: number[]): number {
  if (values.length === 0) {
    throw new Error('Cannot compute mean for empty array');
  }

  return add(...values) / values.length;
}

export function factorial(input: number): number {
  if (!Number.isInteger(input)) {
    throw new TypeError('Factorial input must be an integer');
  }

  if (input < 0) {
    throw new RangeError('Factorial input must be non-negative');
  }

  let result = 1;
  for (let i = 2; i <= input; i += 1) {
    result *= i;
  }

  return result;
}

export function isPrime(value: number): boolean {
  if (!Number.isInteger(value) || value <= 1) {
    return false;
  }

  if (value === 2) {
    return true;
  }

  if (value % 2 === 0) {
    return false;
  }

  for (let i = 3; i * i <= value; i += 2) {
    if (value % i === 0) {
      return false;
    }
  }

  return true;
}
