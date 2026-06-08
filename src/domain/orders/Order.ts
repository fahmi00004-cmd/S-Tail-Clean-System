import { AggregateRoot } from '../common/AggregateRoot';
import { Money } from '../value-objects/Money';
import { OrderStatus } from './OrderStatus';
import { OrderItem, OrderItemSnapshot } from './OrderItem';
import { OrderCreatedEvent, OrderItemAddedEvent, OrderCancelledEvent } from './OrderEvents';

export type OrderSnapshot = {
  readonly id: string;
  readonly orderNumber: string;
  readonly customerName: string;
  readonly status: OrderStatus;
  readonly price: { readonly value: number; readonly currency: string };
  readonly items: OrderItemSnapshot[];
  readonly createdAt: string;
};

export class Order extends AggregateRoot<string> {
  readonly orderNumber: string;
  readonly customerName: string;
  readonly price: Money;
  readonly createdAt: string;

  status: OrderStatus;

  private readonly _items: OrderItem[] = [];

  /** Read-only view of items — external code cannot push directly. */
  get items(): ReadonlyArray<OrderItem> {
    return this._items;
  }

  // ─── Private constructor — use create() or reconstitute() ─────────────────

  private constructor(
    id: string,
    orderNumber: string,
    customerName: string,
    price: Money,
    status: OrderStatus,
    createdAt: string
  ) {
    super(id);
    this.orderNumber = orderNumber;
    this.customerName = customerName;
    this.price = price;
    this.status = status;
    this.createdAt = createdAt;
  }

  // ─── Factory: new order (emits domain event) ──────────────────────────────

  static create(props: {
    id: string;
    orderNumber: string;
    customerName: string;
    price: Money;
  }): Order {
    const order = new Order(
      props.id,
      props.orderNumber,
      props.customerName,
      props.price,
      OrderStatus.PENDING,
      new Date().toISOString()
    );
    order.addDomainEvent(new OrderCreatedEvent(order.id));
    return order;
  }

  // ─── Factory: rehydrate from persistence (no domain events emitted) ───────

  static reconstitute(snapshot: OrderSnapshot, items: OrderItem[]): Order {
    const order = new Order(
      snapshot.id,
      snapshot.orderNumber,
      snapshot.customerName,
      Money.of(snapshot.price.value, snapshot.price.currency),
      snapshot.status,
      snapshot.createdAt
    );
    for (const item of items) {
      order._items.push(item);
    }
    return order;
  }

  // ─── Mutations ────────────────────────────────────────────────────────────

  addItem(item: OrderItem): void {
    this._items.push(item);
    this.addDomainEvent(new OrderItemAddedEvent(this.id, item.id));
  }

  cancel(): void {
    if (this.status === OrderStatus.CANCELLED) return;
    if (this.status === OrderStatus.COMPLETED) {
      throw new Error('Completed orders cannot be cancelled.');
    }
    this.status = OrderStatus.CANCELLED;
    this.addDomainEvent(new OrderCancelledEvent(this.id));
  }

  // ─── Snapshot ─────────────────────────────────────────────────────────────

  snapshot(): OrderSnapshot {
    return {
      id: this.id,
      orderNumber: this.orderNumber,
      customerName: this.customerName,
      status: this.status,
      price: { value: this.price.amount, currency: this.price.currency },
      items: this._items.map((i) => i.snapshot()),
      createdAt: this.createdAt,
    };
  }
}
