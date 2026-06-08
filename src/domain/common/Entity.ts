export abstract class Entity<TId = string> {
  constructor(public readonly id: TId) {
    if (id === null || id === undefined) {
      throw new Error('Entity id cannot be null or undefined.');
    }
  }

  equals(entity?: Entity<TId>): boolean {
    if (entity === null || entity === undefined) {
      return false;
    }
    return this.id === entity.id;
  }
}
