import { Order, OrderSnapshot } from '../../domain/orders/Order';

export interface IOrderRepository {
  save(order: Order): Promise<void>;
  findAll(): Promise<OrderSnapshot[]>;
  findById(orderId: string): Promise<Order | null>;
}
