export class Model {
  constructor(
    public readonly id: string,
    public readonly pieceTypeId: string,
    public readonly name: string,
    public readonly sku: string
  ) {
    if (!id) {
      throw new Error('Model id is required.');
    }
    if (!pieceTypeId) {
      throw new Error('Model pieceTypeId is required.');
    }
    if (!name) {
      throw new Error('Model name is required.');
    }
  }
}
