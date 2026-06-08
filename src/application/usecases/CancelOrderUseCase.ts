import { IOrderRepository } from '../ports/IOrderRepository';

export class CancelOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(orderId: string): Promise<void> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw new Error('Order not found');
    order.cancel();
    await this.orderRepository.save(order);
  }
}
