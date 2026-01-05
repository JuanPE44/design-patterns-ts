import { Charger } from "../domain/Charger";

export class AmericanCharger implements Charger {
  conectar(): void {
    console.log("Conectando American Charger");
  }
}
