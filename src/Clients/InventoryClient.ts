import { Injectable } from '@nestjs/common';

// Inventory Microservice Client
@Injectable()
export class InventoryClient {
  // 80% success!
  public async reserve(productId: string, qty: number): Promise<{ reservationId: string }> {
    await new Promise((r) => setTimeout(r, 200));
    if (Math.random() < 0.8) {
      return { reservationId: `resv-${Math.random().toString(36).slice(2, 9)}` };
    }
    throw new Error('NotEnoughStock');
  }

  public async release(reservationId: string): Promise<void> {
    await new Promise((r) => setTimeout(r, 150));
    // Is Ok!
    return;
  }

   public async confirm(reservationId: string): Promise<void> {
    await new Promise((r) => setTimeout(r, 150));
    // Is Ok!
    return;
  }
}
