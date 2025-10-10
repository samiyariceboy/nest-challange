import { Injectable } from '@nestjs/common';

// Payment Microservice Client
@Injectable()
export class PaymentClient {
  public constructor() {}
  
  public async charge(userId: string, amount: number): Promise<{ paymentId: string }> {
    await new Promise((r) => setTimeout(r, 300));
    if (Math.random() < 0.75) {
      return { paymentId: `pay-${Math.random().toString(36).slice(2, 9)}` };
    }
    throw new Error('PaymentDeclined');
  }

  public async refund(paymentId: string): Promise<void> {
    await new Promise((r) => setTimeout(r, 200));
    console.log('[PaymentClient] refunded', paymentId);
    return;
  }
}
