import { PriceCalculator } from "./price-calculator";
import {
  DescuentoFijo,
  DescuentoPorcentaje,
  PrecioNormal,
  PricingStrategy,
} from "./pricing-strategy";

// Estrategias a implementar por el equipo:
// - PrecioNormal
// - DescuentoPorcentaje
// - DescuentoFijo

function runExample(strategy: PricingStrategy, basePrice: number) {
  const calculator = new PriceCalculator(strategy);
  const finalPrice = calculator.calculateFinalPrice(basePrice);
  console.log(`Precio final con ${strategy.constructor.name}: ${finalPrice}`);
}

// Sustituye las instancias siguientes por tus implementaciones de estrategia
// y ejecuta este archivo para comprobar el resultado.
runExample(new PrecioNormal(), 10000);
runExample(new DescuentoPorcentaje(10), 10000);
runExample(new DescuentoFijo(5000), 10000);
