import { CustomerType } from "./customer-type";
import { PriceCalculator } from "./price-calculator";
import {
  PricingConfig,
  PricingStrategySelector,
} from "./pricing-strategy-selector";

const config: PricingConfig = {
  premiumDiscount: 0.8,
  empresaPercentage: 15,
};

const selector = new PricingStrategySelector(config);

const customer: { type: CustomerType } = { type: "PREMIUM" };
const strategy = selector.getStrategy(customer.type);

const calculator = new PriceCalculator(strategy);
const finalPrice = calculator.calculate(1500);

console.log(`Precio final para ${customer.type}: ${finalPrice}`);
