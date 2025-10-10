// src/listeners/inventory.listener.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { EventEmitter2 } from '@nestjs/event-emitter';
import { retry, handleAll, ExponentialBackoff } from 'cockatiel';
import { InventoryClient } from 'src/Clients/InventoryClient';
import { InventoryReservationFailedEvent, InventoryReservedEvent, OrderCreatedEvent } from 'src/Dtos/events';

@Injectable()
export class InventoryListener {
  public constructor(private readonly inventory: InventoryClient, private readonly events: EventEmitter2) {}

  @OnEvent('order.created')
  public async handleOrderCreated(event: OrderCreatedEvent) 
  {
    console.log('[InventoryListener] Received order.created', event.orderId);

    const policy = retry(handleAll, {
      maxAttempts: 3,
      backoff: new ExponentialBackoff({ initialDelay: 300, maxDelay: 2000 }),
    });

    try {
      // reserve each item - first item fetch for test
      const first = event.items[0];
      //action
      const result = await policy.execute(() => this.inventory.reserve(first.productId, first.quantity));
      console.log('[InventoryListener] reserved', result.reservationId);

      this.events.emit('inventory.reserved', new InventoryReservedEvent(event.orderId, result.reservationId));
    } catch (err) {
      console.error('[InventoryListener] reservation failed:', err.message);
      this.events.emit('inventory.reservation.failed', new InventoryReservationFailedEvent(event.orderId, err.message));
    }
  }
}
