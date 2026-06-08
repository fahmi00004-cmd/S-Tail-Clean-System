import { IOrderRepository } from '../ports/IOrderRepository';
import { Order } from '../../domain/orders/Order';
import { OrderItem } from '../../domain/orders/OrderItem';
import { Money } from '../../domain/value-objects/Money';

export class CreateOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(payload: {
    orderNumber: string;
    customerName: string;
    price: number;
    currency: string;
    items: Array<{
      id?: string;
      pieceTypeId: string;
      modelId: string;
      quantity: number;
      measurements?: { measurementDefinitionId: string; value: number }[];
    }>;
  }): Promise<void> {
    const order = Order.create({
      id: `order-${Date.now()}`,
      orderNumber: payload.orderNumber,
      customerName: payload.customerName,
      price: Money.of(payload.price, payload.currency),
    });

    for (const it of payload.items) {
      const item = new OrderItem(
        it.id ?? `item-${Date.now()}`,
        it.pieceTypeId,
        it.modelId,
        it.quantity,
        (it.measurements ?? []).map((m) => ({
          measurementDefinitionId: m.measurementDefinitionId,
          value: m.value,
        })) as any
      );
      order.addItem(item);
    }

    await this.orderRepository.save(order);
  }
}
