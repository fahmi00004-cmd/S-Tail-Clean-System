export abstract class ValueObject {
  abstract toPrimitives(): unknown;

  equals(vo?: ValueObject): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    return JSON.stringify(this.toPrimitives()) === JSON.stringify(vo.toPrimitives());
  }
}
