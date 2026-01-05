import { PricingStrategy } from './pricing-strategy';

export class PriceCalculator {
  constructor(private strategy: PricingStrategy) {}

  setStrategy(strategy: PricingStrategy) {
    this.strategy = strategy;
  }

  calculateFinalPrice(basePrice: number): number {
    return this.strategy.calculate(basePrice);
  }
}
