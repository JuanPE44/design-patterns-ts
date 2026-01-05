# Ejercicio: Patrón Strategy aplicado a saludos

Este ejercicio introduce el patrón de diseño Strategy como primer patrón de comportamiento para un equipo junior. La idea central es separar **qué se hace** (saludar) de **cómo se hace** (la forma concreta del saludo), evitando condicionales en la lógica principal y permitiendo cambiar el comportamiento eligiendo una estrategia distinta.

## Premisa del ejercicio
- Existe una clase `Greeter` que saluda a usuarios.
- `Greeter` depende de una interfaz `GreetingStrategy`.
- El saludo puede variar según el contexto.
- `Greeter` no debe modificarse al agregar nuevos saludos.

## Instrucciones
- Crea diferentes estrategias de saludo.
- Cada estrategia debe implementar la interfaz `GreetingStrategy`.
- No uses `if/else` dentro de `Greeter`.
- Agrega nuevos saludos sin tocar `Greeter`; solo define nuevas estrategias.

## Estrategias a implementar
- `SaludoFormal`: `"Buenas tardes, <nombre>."`
- `SaludoAmigable`: `"¡Qué onda <nombre>!"`
- `SaludoRobot`: `"Hola <nombre>. Soy un sistema."`

## Comportamiento esperado (ejemplo)
- Con `SaludoFormal` y nombre `Ana`: `Buenas tardes, Ana.`
- Con `SaludoAmigable` y nombre `Luis`: `¡Qué onda Luis!`
- Con `SaludoRobot` y nombre `Pat`: `Hola Pat. Soy un sistema.`

## Reflexión
- ¿Qué problema resuelve Strategy en este ejercicio?
- ¿Qué parte del sistema cambia cuando agregas un nuevo saludo?
- ¿Cómo agregarías un cuarto saludo sin modificar `Greeter`?

---

## Código base (TypeScript)

### `src/greeting-strategy.ts`
```ts
export interface GreetingStrategy {
  greet(name: string): string;
}
```

### `src/greeter.ts`
```ts
import { GreetingStrategy } from './greeting-strategy';

export class Greeter {
  constructor(private readonly strategy: GreetingStrategy) {}

  greet(name: string): string {
    return this.strategy.greet(name);
  }
}
```

### `src/example.ts`
```ts
import { Greeter } from './greeter';
import type { GreetingStrategy } from './greeting-strategy';

// Reemplaza esta variable por una estrategia concreta (por ejemplo, new SaludoFormal()).
const chosenStrategy: GreetingStrategy = {
  greet: (name: string) => `TODO: implementar estrategia para ${name}`,
};

const greeter = new Greeter(chosenStrategy);

console.log(greeter.greet('Ada'));
console.log(greeter.greet('Grace'));
```
