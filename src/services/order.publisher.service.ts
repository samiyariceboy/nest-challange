// src/services/order.service.ts
import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { OrderCreatedEvent } from 'src/Dtos/events';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class orderPublisherService {
  constructor(private readonly events: EventEmitter2) {}

  public async createOrder(userId: string, items: { productId: string; quantity: number }[], total: number) {
    const orderId = uuidv4();
    //save order in database by get repository
    // sample implemented in sms log service 
    
    console.log(`[OrderService] created order ${orderId}`);

    // raise event
    this.events.emit('order.created', new OrderCreatedEvent(orderId, userId, items, total));
    return { orderId };
  }
}
