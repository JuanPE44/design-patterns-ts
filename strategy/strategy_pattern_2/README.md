# Patrones de diseño: Strategy (Nivel 2)

Este ejercicio practica el patrón Strategy para separar reglas de cálculo que cambian del flujo principal. En lugar de llenar la clase principal con `if/else`, las variaciones de lógica viven en estrategias intercambiables.

## Premisa del ejercicio
- Hay una clase `PriceCalculator` que calcula el precio final.
- `PriceCalculator` depende de una interfaz `PricingStrategy`.
- El cálculo puede cambiar según descuentos o promociones.
- `PriceCalculator` no debe modificarse cuando aparezcan nuevas reglas de precio.

## Lo que debes hacer
- Implementa diferentes estrategias de cálculo de precio.
- Cada estrategia debe ser una clase separada que implemente `PricingStrategy`.
- No uses `if/else` dentro de `PriceCalculator`.
- Cambiar el cálculo debe implicar cambiar la estrategia (o agregar una nueva), no editar `PriceCalculator`.

## Estrategias a implementar
- `PrecioNormal`: devuelve el precio sin cambios.
- `DescuentoPorcentaje`: aplica un descuento porcentual (ejemplo: 10%).
- `DescuentoFijo`: resta un monto fijo (ejemplo: 500).

## Comportamiento esperado (ejemplo)
- Precio base: 10 000.
- Con `PrecioNormal` → 10 000.
- Con `DescuentoPorcentaje` de 10% → 9 000.
- Con `DescuentoFijo` de 500 → 9 500.

## Reflexión (responde al terminar)
- ¿Dónde estaría el `if` si no existiera Strategy?
- ¿Qué parte del sistema cambia y cuál permanece estable?
- ¿Cómo agregarías un nuevo descuento sin tocar `PriceCalculator`?


