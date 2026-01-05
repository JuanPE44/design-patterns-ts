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
  execute(payload: { amountInCents: number }): { ok: boolean; txId?: string } {
    if (payload.amountInCents <= 0) {
      return { ok: false };
    }
    return { ok: true, txId: `SAFE-${Date.now()}` };
  }
}

export class FastPayAPIAdapter implements PaymentProvider {
  constructor(private fastPayAPI: FastPayAPI) {}

  pay(total: number) {
    const reference = this.fastPayAPI.makePayment(total);

    return { ok: true, reference };
  }
}

export class SafeMoneyAPIAdapter implements PaymentProvider {
  constructor(private safeMoneyAPI: SafeMoneyAPI) {}

  pay(total: number) {
    const { ok, txId } = this.safeMoneyAPI.execute({
      amountInCents: total * 100,
    });

    return { ok, reference: txId };
  }
}

// Ejemplo de uso (falla porque no hay adapters)
const checkoutWithFastPay = new CheckoutService(
  new FastPayAPIAdapter(new FastPayAPI()),
);
checkoutWithFastPay.processCheckout(100); // ❌ FastPayAPI no implementa PaymentProvider

const checkoutWithSafeMoney = new CheckoutService(
  new SafeMoneyAPIAdapter(new SafeMoneyAPI()),
);
checkoutWithSafeMoney.processCheckout(100); // ❌ SafeMoneyAPI no implementa PaymentProvider

// Tu tarea: crear adapters para que ambos casos funcionen sin cambiar el dominio ni las APIs externas.
