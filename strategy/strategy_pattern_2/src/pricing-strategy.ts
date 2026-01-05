export interface PricingStrategy {
  calculate(basePrice: number): number;
}

export class PrecioNormal implements PricingStrategy {
  calculate(basePrice: number): number {
    return basePrice;
  }
}

export class DescuentoPorcentaje implements PricingStrategy {
  constructor(private readonly porcentaje: number) {}
  calculate(basePrice: number): number {
    return basePrice * (1 - this.porcentaje / 100);
  }
}

export class DescuentoFijo implements PricingStrategy {
  constructor(private readonly descuento: number) {}
  calculate(basePrice: number): number {
    return basePrice - this.descuento;
  }
}
