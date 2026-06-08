export class MeasurementValue {
  constructor(
    public readonly id: string,
    public readonly measurementDefinitionId: string,
    public readonly value: number,
    public readonly recordedAt: Date = new Date()
  ) {
    if (!id) {
      throw new Error('MeasurementValue id is required.');
    }
    if (!measurementDefinitionId) {
      throw new Error('MeasurementValue measurementDefinitionId is required.');
    }
    if (!Number.isFinite(value)) {
      throw new Error('MeasurementValue must be a finite number.');
    }
  }
}
