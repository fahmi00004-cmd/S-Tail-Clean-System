export class MeasurementDefinition {
  constructor(
    public readonly id: string,
    public readonly pieceTypeId: string,
    public readonly label: string,
    public readonly unit: string,
    public readonly minValue?: number,
    public readonly maxValue?: number
  ) {
    if (!id) {
      throw new Error('MeasurementDefinition id is required.');
    }
    if (!pieceTypeId) {
      throw new Error('MeasurementDefinition pieceTypeId is required.');
    }
    if (!label) {
      throw new Error('MeasurementDefinition label is required.');
    }
    if (!unit) {
      throw new Error('MeasurementDefinition unit is required.');
    }
  }
}
