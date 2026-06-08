import { InventoryItem } from '../../domain/entities/InventoryItem';
import { Money } from '../../domain/value-objects/Money';

export interface IStockRepository {
  addReadyForSaleStock(item: InventoryItem): Promise<void>;
  consumeStock(quantity: number): Promise<InventoryItem | null>;
  getReadyStockValue(): Promise<Money>;
}
