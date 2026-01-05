import { type CustomerType } from "./customer-type";
import {
  PrecioDescuento,
  PrecioNormal,
  PrecioPorcentaje,
  PricingStrategy,
} from "./pricing-strategy";

export interface PricingConfig {
  premiumDiscount: number;
  empresaPercentage: number;
}

export class PricingStrategySelector {
  constructor(private readonly config: PricingConfig) {}

  getStrategy(type: CustomerType): PricingStrategy {
    switch (type) {
      case "PREMIUM":
        return new PrecioDescuento(this.config.premiumDiscount);
      case "EMPRESA":
        return new PrecioPorcentaje(this.config.empresaPercentage);
      default:
        return new PrecioNormal();
    }
  }
}
