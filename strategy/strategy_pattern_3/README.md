# Ejercicio: Strategy con selección automática

Este ejercicio es el nivel 3 (final) de introducción al patrón Strategy. Aquí verás que una estrategia define **cómo** hacer algo, pero otra parte del sistema decide **cuándo** usar cada estrategia según el contexto.

## 1) ¿Qué es el patrón Strategy?
- Strategy encapsula la lógica de *cálculo/comportamiento* detrás de una interfaz común.
- Permite cambiar el *cómo* sin modificar al cliente que usa la estrategia.
- La elección de la estrategia es responsabilidad de otra pieza: un selector, fábrica o contexto que decide *cuándo* usar cada variante.

## 2) Premisa del ejercicio
- Hay una clase `PriceCalculator` que calcula precios.
- `PriceCalculator` depende **solo** de la interfaz `PricingStrategy`.
- Existen distintas estrategias de cálculo de precios.
- El tipo de cliente determina qué estrategia usar.
- `PriceCalculator` **no debe modificarse**.

## 3) Contexto del problema
Tipos de cliente y reglas:
- `REGULAR` → precio normal.
- `PREMIUM` → descuento porcentual (ejemplo: 10%).
- `EMPRESA` → descuento fijo (ejemplo: 1000).

## 4) Instrucciones
- Implementa un selector de estrategias según el tipo de cliente.
- El selector debe devolver una `PricingStrategy`.
- No coloques lógica de selección dentro de `PriceCalculator`.
- No coloques lógica de selección dentro de las estrategias.
- Debe ser fácil agregar nuevos tipos de cliente sin tocar `PriceCalculator`.

## 5) Ejemplo de comportamiento esperado
- Cliente `REGULAR` con precio base 1500 → recibe 1500.
- Cliente `PREMIUM` con precio base 1500 → aplica un descuento porcentual (p. ej. 10% → 1350).
- Cliente `EMPRESA` con precio base 1500 → aplica un descuento fijo (p. ej. -1000 → 500).

## 6) Reflexión (responde después de resolver)
- ¿En qué componente debería vivir la lógica de selección de estrategia?
- ¿Qué pasa si se agregan más tipos de cliente o reglas nuevas?
- ¿Por qué `PriceCalculator` no debería conocer estas reglas?
