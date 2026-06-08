import { DomainEvent } from '../common/DomainEvent';

export class OrderCreatedEvent extends DomainEvent {
  constructor(aggregateId: string) {
    super(aggregateId, 'OrderCreated');
  }
}

export class OrderItemAddedEvent extends DomainEvent {
  constructor(aggregateId: string, public readonly orderItemId: string) {
    super(aggregateId, 'OrderItemAdded');
  }
}

export class OrderCancelledEvent extends DomainEvent {
  constructor(aggregateId: string) {
    super(aggregateId, 'OrderCancelled');
  }
}
