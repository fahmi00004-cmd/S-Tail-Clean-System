/**
 * Port interface for ID generation.
 * Allows injection of deterministic IDs in tests and UUID generation in production.
 */
export interface IIdGenerator {
  generate(): string;
}
