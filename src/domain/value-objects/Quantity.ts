export class Quantity {
  readonly value: number;

  constructor(value: number) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error('Quantity must be a positive integer.');
    }
    this.value = value;
  }
}
