export class PieceType {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly modelIds: string[] = [],
    public readonly measurementDefinitionIds: string[] = []
  ) {
    if (!id) {
      throw new Error('PieceType id is required.');
    }
    if (!name) {
      throw new Error('PieceType name is required.');
    }
  }
}
