import { GreetingStrategy } from './greeting-strategy';

export class Greeter {
  constructor(private readonly strategy: GreetingStrategy) {}

  greet(name: string): string {
    return this.strategy.greet(name);
  }
}
