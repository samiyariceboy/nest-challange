// src/sagas/saga-coordinator.service.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InventoryClient } from 'src/Clients/InventoryClient';
import { OrderConfirmedEvent, PaymentCompletedEvent } from 'src/Dtos/events';
import redisClient, { redlock } from 'src/Providers/Redlock';

@Injectable()
export class SagaOrchestrator {
  constructor(
    private readonly events: EventEmitter2,
    private readonly inventoryClient: InventoryClient,
  ) {}

  @OnEvent('payment.completed')
  public async onPaymentCompleted(event: PaymentCompletedEvent) {
    const { orderId, paymentId } = event;
    const reservationId = `resv-${orderId}`;
    const lockKey = `locks:inventory:${reservationId}`;
    const idempotencyKey = `saga:idempotent:payment_completed:${orderId}`;

    try {
      // Idempotency check — skip if already processed
      const alreadyProcessed = await redisClient.exists(idempotencyKey);
      if (alreadyProcessed) {
        console.log(`[SagaOrchestrator] skipping duplicate payment.completed for order ${orderId}`);
        return;
      }

      await redisClient.set(idempotencyKey, '1', 'EX', 3600);

      console.log(`[SagaOrchestrator] payment completed for order ${orderId}, paymentId=${paymentId}`);

      // Finalize
      await this.inventoryClient.confirm(reservationId);
      console.log(`[SagaOrchestrator] inventory confirmed for ${reservationId}`);

      // order confirmed
      this.events.emit('order.confirmed', new OrderConfirmedEvent(orderId, paymentId));

      // if needed!
      await redisClient.del(`locks:inventory:${reservationId}`);
    } catch (err) {
      console.error('[SagaOrchestrator] failed to handle payment.completed:', err.message);
      // TODO: ارسال به DLQ برای retry بعدی
    }
  }
}
