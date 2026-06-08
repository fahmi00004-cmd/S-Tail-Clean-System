export abstract class DomainEvent {
  public readonly occurredAt: string;

  constructor(
    public readonly aggregateId: string,
    public readonly eventType: string
  ) {
    if (!aggregateId) {
      throw new Error('Domain event aggregateId is required.');
    }
    if (!eventType) {
      throw new Error('Domain event type is required.');
    }
    this.occurredAt = new Date().toISOString();
  }
}
