export interface PricingStrategy {
  calculate(basePrice: number): number;
}

export class PrecioNormal implements PricingStrategy {
  calculate(basePrice: number): number {
    return basePrice;
  }
}

export class PrecioDescuento implements PricingStrategy {
  constructor(private readonly discount: number) {}

  calculate(basePrice: number): number {
    return basePrice * this.discount;
  }
}

export class PrecioPorcentaje implements PricingStrategy {
  constructor(private readonly percentage: number) {}

  calculate(basePrice: number): number {
    return basePrice * (1 - this.percentage / 100);
  }
}
