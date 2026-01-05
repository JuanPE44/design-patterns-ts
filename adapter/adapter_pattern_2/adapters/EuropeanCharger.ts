import { Charger } from "../domain/Charger";

export class EuropeanCharger implements Charger {
  conectar(): void {
    console.log("Conectando European Charger");
  }
}
