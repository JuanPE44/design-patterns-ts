import { AmericanCharger } from "./adapters/AmericanCharger";
import { EuropeanCharger } from "./adapters/EuropeanCharger";

const chargers = [new EuropeanCharger(), new AmericanCharger()];

for (const charger of chargers) {
  charger.conectar();
}
