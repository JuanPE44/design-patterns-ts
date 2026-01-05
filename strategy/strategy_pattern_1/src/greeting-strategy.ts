export interface GreetingStrategy {
  greet(name: string): string;
}

export class SaludoFormal implements GreetingStrategy {
  greet(name: string): string {
    return `hola, ${name}!`;
  }
}

export class SaludoAmigable implements GreetingStrategy {
  greet(name: string): string {
    return `Bom dia, ${name}!`;
  }
}

export class SaludoRobot implements GreetingStrategy {
  greet(name: string): string {
    return `H o l a, ${name} soy un robot!`;
  }
}
