import { PricingStrategy } from './pricing-strategy';

export class PriceCalculator {
  constructor(private strategy: PricingStrategy) {}

  updateStrategy(strategy: PricingStrategy): void {
    this.strategy = strategy;
  }

  calculate(basePrice: number): number {
    return this.strategy.calculate(basePrice);
  }
}
