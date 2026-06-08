import { Money } from '../value-objects/Money';

export class InventoryItem {
  readonly id: string;
  readonly description: string;
  readonly quantity: number;
  readonly cost: Money;
  readonly createdAt: string;

  constructor(id: string, description: string, quantity: number, cost: Money) {
    if (quantity <= 0) {
      throw new Error('Inventory quantity must be positive.');
    }
    this.id = id;
    this.description = description;
    this.quantity = quantity;
    this.cost = cost;
    this.createdAt = new Date().toISOString();
  }
}
