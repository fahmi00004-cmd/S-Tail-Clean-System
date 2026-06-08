import { IStockRepository } from '../../application/ports/IStockRepository';
import { InventoryItem } from '../../domain/entities/InventoryItem';
import { Money } from '../../domain/value-objects/Money';
import { db } from '../db/AppDatabase';

export class DexieInventoryRepository implements IStockRepository {
  async addReadyForSaleStock(item: InventoryItem): Promise<void> {
    await db.inventory.put(item);
  }

  async consumeStock(quantity: number): Promise<InventoryItem | null> {
    const items = await db.inventory.orderBy('createdAt').toArray();
    let remaining = quantity;
    for (const item of items) {
      if (item.quantity >= remaining) {
        return item;
      }
      remaining -= item.quantity;
    }
    return null;
  }

  async getReadyStockValue(): Promise<Money> {
    const items = await db.inventory.toArray();
    if (items.length === 0) return Money.zero('EGP');
    const currency = (items[0].cost as any)?.currency ?? 'EGP';
    return items.reduce((sum, item) => {
      // cost may be stored as plain object from Dexie — reconstruct Money if needed
      const cost =
        item.cost instanceof Money
          ? item.cost
          : Money.of((item.cost as any).amount ?? 0, (item.cost as any).currency ?? currency);
      return sum.add(cost);
    }, Money.zero(currency));
  }
}
