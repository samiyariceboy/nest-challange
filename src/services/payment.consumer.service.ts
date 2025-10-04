// src/listeners/payment.listener.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PaymentClient } from 'src/clients/payment.client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { retry, handleAll, ExponentialBackoff } from 'cockatiel';
import { InventoryReservedEvent, PaymentCompletedEvent, PaymentFailedEvent } from 'src/Dtos/events';

@Injectable()
export class PaymentListener {
  public constructor(
    private readonly payment: PaymentClient,
    private readonly events: EventEmitter2
  ) {}

  @OnEvent('inventory.reserved')
  public async handleInventoryReserved(event: InventoryReservedEvent) {
    console.log('[PaymentListener] Received inventory.reserved for order', event.orderId);

    const policy = retry(handleAll, {
      maxAttempts: 3,
      backoff: new ExponentialBackoff({ initialDelay: 400, maxDelay: 3000 }),
    });

    try {
      // create order/then user check/ then amount lookup. | but for test use execute
      const chargeResult = await policy.execute(() => this.payment.charge('user-unknown', 100));
      console.log('[PaymentListener] charged', chargeResult.paymentId);

      this.events.emit('payment.completed', new PaymentCompletedEvent(event.orderId, chargeResult.paymentId));
    } catch (err) {
      console.error('[PaymentListener] payment failed:', err.message);
      this.events.emit('payment.failed', new PaymentFailedEvent(event.orderId, err.message));
    }
  }
}
