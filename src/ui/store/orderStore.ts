import { defineStore } from 'pinia';
import { DexieRepositoryFactory } from '../../infrastructure/RepositoryFactory';
import { OrderSnapshot } from '../../domain/orders/Order';
import { CreateOrderUseCase } from '../../application/usecases/CreateOrderUseCase';
import { CancelOrderUseCase } from '../../application/usecases/CancelOrderUseCase';

const repositories = DexieRepositoryFactory.create();
const createOrderUseCase = new CreateOrderUseCase(repositories.orderRepository);
const cancelOrderUseCase = new CancelOrderUseCase(repositories.orderRepository);

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [] as OrderSnapshot[],
  }),
  actions: {
    async loadOrders() {
      this.orders = await repositories.orderRepository.findAll();
    },
    async createOrder(payload: {
      orderNumber: string;
      customerName: string;
      price: number;
      currency: string;
      items: Array<{ description: string; quantity: number; unitPrice: number }>;
    }) {
      const domainPayload = {
        orderNumber: payload.orderNumber,
        customerName: payload.customerName,
        price: payload.price,
        currency: payload.currency,
        items: payload.items.map((i) => ({
          pieceTypeId: 'unknown',
          modelId: 'unknown',
          quantity: i.quantity,
        })),
      };
      await createOrderUseCase.execute(domainPayload as any);
      await this.loadOrders();
    },
    async cancelOrder(orderId: string) {
      await cancelOrderUseCase.execute(orderId);
      await this.loadOrders();
    },
  },
});
