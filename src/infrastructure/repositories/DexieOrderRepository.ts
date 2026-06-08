import { IOrderRepository } from '../../application/ports/IOrderRepository';
import { Order, OrderSnapshot } from '../../domain/orders/Order';
import { OrderItem } from '../../domain/orders/OrderItem';
import { MeasurementValue } from '../../domain/catalog/MeasurementValue';
import { Money } from '../../domain/value-objects/Money';
import { db } from '../db/AppDatabase';

export class DexieOrderRepository implements IOrderRepository {
  async save(order: Order): Promise<void> {
    await db.orders.put(order.snapshot());
  }

  async findAll(): Promise<OrderSnapshot[]> {
    return await db.orders.toArray();
  }

  async findById(orderId: string): Promise<Order | null> {
    const snapshot = await db.orders.get(orderId);
    if (!snapshot) return null;

    const items = (Array.isArray((snapshot as any).items) ? (snapshot as any).items : []).map(
      (item: any) => {
        const measurements = (item.measurements ?? []).map(
          (m: any) =>
            new MeasurementValue(
              m.id ?? `m-${Date.now()}`,
              m.measurementDefinitionId,
              m.value
            )
        );
        return new OrderItem(
          item.id ?? `item-${Date.now()}`,
          item.pieceTypeId ?? item.description ?? 'unknown',
          item.modelId ?? 'unknown',
          item.quantity ?? item.qty ?? 1,
          measurements
        );
      }
    );

    // Use reconstitute() — does NOT emit domain events
    return Order.reconstitute(
      {
        id: snapshot.id,
        orderNumber: snapshot.orderNumber,
        customerName: snapshot.customerName,
        status: snapshot.status,
        price: snapshot.price,
        items: [],        // items passed separately below
        createdAt: snapshot.createdAt,
      },
      items
    );
  }
}
