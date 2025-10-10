// src/sagas/saga-coordinator.service.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InventoryClient } from 'src/Clients/InventoryClient';
import { InventoryReleaseEvent, OrderCancelledEvent, PaymentFailedEvent } from 'src/Dtos/events';
import redisClient, { redlock } from 'src/Providers/Redlock';

@Injectable()
export class SagaOrchestrator {
  public constructor(
    private readonly events: EventEmitter2,
    private readonly inventoryClient: InventoryClient,
  ) {}

  // when payment failed
  @OnEvent('payment.failed')
  public async onPaymentFailed(event: PaymentFailedEvent) {
    const { orderId, reason } = event;
    const reservationId = `resv-${orderId}`;
    const lockKey = `locks:inventory:${reservationId}`;
    const idempotencyKey = `saga:idempotent:payment_failed:${orderId}`;

    try {
      // Idempotency check — skip if already processed
      const alreadyProcessed = await redisClient.exists(idempotencyKey);
      if (alreadyProcessed) {
        console.log(`[SagaOrchestrator] skipping duplicate payment.failed for order ${orderId}`);
        return;
      }

      // mark as processed (set TTL = 1 hour)
      await redisClient.set(idempotencyKey, '1', 'EX', 3600);

      console.log('[SagaOrchestrator] payment failed for order', orderId, 'reason:', reason);

      // Lock (with redlock) for this reservationId
      const lock = await redlock.acquire([lockKey], 5000); // TTL: 5s

      try {
        
        await this.inventoryClient.release(reservationId);
        console.log('[SagaOrchestrator] inventory released', reservationId);

        // notify others
        this.events.emit('inventory.released', new InventoryReleaseEvent(orderId, reservationId));
      } catch (err) {
        console.error('[SagaOrchestrator] failed to release inventory:', err.message);
        // TODO: publish to DLQ (Kafka/RabbitMQ)
      } finally {
        // release lock
        await lock.release().catch(() => {});
      }

      //cancel order
      this.events.emit('order.cancelled', new OrderCancelledEvent(orderId, 'payment_failed'));
    } catch (err) {
      console.error('[SagaOrchestrator] failed to handle payment.failed:', err.message);
    }
  }
}
