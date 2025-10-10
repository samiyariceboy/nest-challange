// src/events/events.ts
export class OrderCreatedEvent {
  public constructor(
        public readonly orderId: string,
        public readonly userId: string,
        public readonly items: { productId: string; quantity: number }[],
        public readonly total: number,
    ) {}
}

export class InventoryReservedEvent {
  public constructor(
        public readonly orderId: string,
        public readonly reservationId: string
    ) {}
}

export class InventoryReservationFailedEvent {
  public constructor(
        public readonly orderId: string,
        public readonly reason: string
    ) {}
}

export class PaymentCompletedEvent {
    public constructor(
        public readonly orderId: string,
        public readonly paymentId: string
    ) {}
}

export class PaymentFailedEvent {
  public constructor(
        public readonly orderId: string,
        public readonly reason: string
    ) {}
}

export class InventoryReleaseEvent {
  public constructor(
        public readonly orderId: string,
        public readonly reservationId: string
    ) {}
}

export class OrderCancelledEvent {
  public constructor(
        public readonly orderId: string,
        public readonly reason?: string
    ) {}
}

export class OrderConfirmedEvent {
      public constructor(
        public readonly orderId: string,
        public readonly reason?: string
    ) {}
}