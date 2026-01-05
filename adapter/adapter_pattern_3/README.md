# Ejercicio: Patrón Adapter para proveedores de pago

Este ejercicio practica el patrón **Adapter** en un escenario realista de integración de pagos. El objetivo es adaptar interfaces incompatibles sin agregar lógica de negocio extra ni modificar código que no controlas.

## ¿Qué es el patrón Adapter?
Adapter actúa como un traductor entre interfaces incompatibles. Permite que un cliente use una API que no conoce, envolviéndola en una interfaz que sí entiende. No añade reglas de negocio; solo adapta nombres, firmas y estructuras de datos.

## Premisa del ejercicio
- El dominio expone la interfaz `PaymentProvider`.
- `CheckoutService` depende únicamente de `PaymentProvider`.
- Existen dos APIs externas de pago con contratos diferentes e incompatibles.
- No puedes modificar ninguna API externa.
- No puedes modificar el dominio.
- Debes crear adapters que traduzcan cada API externa a la interfaz esperada por el dominio.

## APIs externas
- **FastPayAPI**
  - Método: `makePayment(total: number): string`
  - Devuelve una referencia si el pago es exitoso.
  - Lanza una excepción si el pago falla.
- **SafeMoneyAPI**
  - Método: `execute(payload: { amountInCents: number })`
  - Devuelve un objeto con un flag `ok` y un posible `txId`.
  - No lanza excepciones.

## Instrucciones del ejercicio
- Archivos y clases existentes:
  - `PaymentProvider` (interfaz del dominio).
  - `PaymentResult` (tipo de respuesta del dominio).
  - `CheckoutService` (usa únicamente `PaymentProvider`).
  - `FastPayAPI` y `SafeMoneyAPI` (APIs externas incompatibles).
  - Ejemplo de uso que hoy no funciona sin adapters.
- Lo que debes implementar:
  - Crear un adapter para `FastPayAPI`.
  - Crear un adapter para `SafeMoneyAPI`.
  - Usar cada adapter para que `CheckoutService` pueda cobrar con cada proveedor.
- Restricciones explícitas:
  - No modifiques `PaymentProvider`, `PaymentResult` ni `CheckoutService`.
  - No modifiques `FastPayAPI` ni `SafeMoneyAPI`.
  - Los adapters deben ser clases separadas.
- Comportamiento esperado al finalizar:
  - `CheckoutService` puede procesar pagos exitosos con ambas APIs externas a través de sus adapters.
  - Los errores se traducen al contrato del dominio (`PaymentResult`) sin filtrar detalles propios de cada API.

## Reflexión (responde en tu solución)
1. ¿Cuál es la única responsabilidad de un adapter en este contexto?
2. ¿En qué se diferencia adaptar una interfaz de implementar lógica de negocio?
3. ¿Qué sucede cuando se agrega un nuevo proveedor externo con una API distinta?

## Código base (TypeScript)

```ts
export interface PaymentProvider {
  pay(total: number): PaymentResult;
}

export type PaymentResult = {
  ok: boolean;
  reference?: string;
  error?: string;
};

export class CheckoutService {
  constructor(private readonly provider: PaymentProvider) {}

  processCheckout(total: number): PaymentResult {
    if (total <= 0) {
      return { ok: false, error: "Total inválido" };
    }

    return this.provider.pay(total);
  }
}

// APIs externas (no modificables)
export class FastPayAPI {
  makePayment(total: number): string {
    if (total > 5000) {
      throw new Error("FastPay rechazó el monto");
    }
    return `FAST-${Date.now()}`;
  }
}

export class SafeMoneyAPI {
  execute(payload: { amountInCents: number }) {
    if (payload.amountInCents <= 0) {
      return { ok: false };
    }
    return { ok: true, txId: `SAFE-${Date.now()}` };
  }
}

// Ejemplo de uso (hoy falla porque no hay adapters)
const checkoutWithFastPay = new CheckoutService(new FastPayAPI());
checkoutWithFastPay.processCheckout(100); // ❌ FastPayAPI no implementa PaymentProvider

const checkoutWithSafeMoney = new CheckoutService(new SafeMoneyAPI());
checkoutWithSafeMoney.processCheckout(100); // ❌ SafeMoneyAPI no implementa PaymentProvider

// Tu tarea: crear adapters para que ambos casos funcionen sin cambiar el dominio ni las APIs externas.
```
