import { Greeter } from "./greeter";
import { type GreetingStrategy, SaludoRobot } from "./greeting-strategy";

// Reemplaza esta variable por una estrategia concreta (por ejemplo, new SaludoFormal()).
const chosenStrategy: GreetingStrategy = new SaludoRobot();

const greeter = new Greeter(chosenStrategy);

console.log(greeter.greet("Ada"));
console.log(greeter.greet("Grace"));
