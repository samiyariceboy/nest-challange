import { Injectable } from "@nestjs/common";
import { OrderService } from "../DomainServices/order.service";
import { InventoryService } from "../DomainServices/inventory.service";
import { PaymentService } from "../DomainServices/payment.service";
import { Order } from "src/Domain/Entities/order.entity";
import { InventoryReservation } from "src/Domain/Entities/inventoryReservation.entity";
import { PaymentTransaction } from "src/Domain/Entities/paymentTransaction.entity";
import { status } from "src/Domain/Enums/status";
import { CreateOrderDto } from "src/Dtos/createOrderDto";

@Injectable()
export class OrderSaga {
  constructor(
    private readonly orderService: OrderService,
    private readonly inventoryService: InventoryService,
    private readonly paymentService: PaymentService,
  ) {}

  // Orchestrator service!
  public async execute(req: CreateOrderDto): Promise<void> {
    let order: Order = null;
    let reservation: InventoryReservation = null;
    let payment: PaymentTransaction = null;

    try {
      // Step 1: Create Order
      order = await this.orderService.createOrder(req.productId, req.quantity);
      console.log(`Order created: ${order.getId()}`);

      // Step 2: Reserve Inventory
      reservation = await this.inventoryService.reserve(req.productId, req.quantity);
      console.log(`Inventory reserved: ${reservation.getId()}`);

      // Step 3: Process Payment
      payment = await this.paymentService.processPayment(order.getId(), req.amount);

      if (payment.getStatus() === status.SUCCESS) {
        order = await this.orderService.completeOrder(order);
        console.log("Order completed successfully!");
      } else {
        throw new Error("Payment failed!");
      }
    } catch (err) {
      console.error("Saga failed:", err.message);

      // Compensation / Rollback
      if (payment && payment.getStatus() === status.FAILED) {
        // TODO: Rolling back!
        await this.paymentService.refund(payment);
        console.log("Payment compensation skipped (already failed).");
      }

      if (reservation) {
        await this.inventoryService.release(reservation);
        console.log("Inventory released.");
      }

      if (order) {
        await this.orderService.cancelOrder(order);
        console.log("Order cancelled.");
      }
    }
  }
}
