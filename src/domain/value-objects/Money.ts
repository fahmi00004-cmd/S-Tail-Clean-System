/**
 * Money Value Object — stores amount as integer cents (BigInt) to avoid float rounding errors.
 * All arithmetic is performed on cents. The `amount` getter converts back to decimal for display.
 */
export class Money {
  private readonly _cents: bigint;
  readonly currency: string;

  private constructor(cents: bigint, currency: string) {
    if (!currency) throw new Error('Money currency is required.');
    this._cents = cents;
    this.currency = currency;
  }

  /** Primary factory — accepts a decimal number (e.g. 12.50) and converts to cents internally. */
  static of(amount: number, currency: string): Money {
    if (!Number.isFinite(amount)) throw new Error('Money amount must be a finite number.');
    if (amount < 0) throw new Error('Money amount cannot be negative.');
    return new Money(BigInt(Math.round(amount * 100)), currency);
  }

  /** Factory from raw cents (BigInt) — used for deserialization. */
  static fromCents(cents: bigint, currency: string): Money {
    return new Money(cents, currency);
  }

  static zero(currency: string): Money {
    return new Money(0n, currency);
  }

  /** Decimal amount for display/serialization (e.g. 12.50). */
  get amount(): number {
    return Number(this._cents) / 100;
  }

  /** Raw cents for storage and arithmetic. */
  get cents(): bigint {
    return this._cents;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this._cents + other._cents, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    if (other._cents > this._cents) {
      throw new Error('Subtraction would result in negative Money.');
    }
    return new Money(this._cents - other._cents, this.currency);
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor) || factor < 0) throw new Error('Multiply factor must be a non-negative finite number.');
    return new Money(BigInt(Math.round(Number(this._cents) * factor)), this.currency);
  }

  equals(other: Money): boolean {
    return this._cents === other._cents && this.currency === other.currency;
  }

  isZero(): boolean {
    return this._cents === 0n;
  }

  isNegative(): boolean {
    return this._cents < 0n;
  }

  toString(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }

  /** Serialize to plain object for Dexie/JSON storage. */
  toPrimitive(): { cents: string; currency: string } {
    return { cents: this._cents.toString(), currency: this.currency };
  }

  /** Deserialize from Dexie/JSON storage. */
  static fromPrimitive(p: { cents: string; currency: string }): Money {
    return new Money(BigInt(p.cents), p.currency);
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(`Cannot operate on Money values with different currencies: ${this.currency} vs ${other.currency}`);
    }
  }
}
