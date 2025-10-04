import { Controller, Post, Body } from "@nestjs/common";
import { OrderSaga } from "src/services/order-saga.service";
import { orderPublisherService } from "src/services/order.publisher.service";

@Controller("orders")
export class OrderController {
  constructor(private readonly saga: OrderSaga, private readonly oederService: orderPublisherService) {}

  @Post("create")
  async createOrder(
    @Body("productId") productId: string,
    @Body("quantity") quantity: number,
    @Body("amount") amount: number,
  ): Promise<string> {
    await this.saga.execute(productId, quantity, amount);
    return "Order flow executed (check logs for saga result)";
  }

   @Post("createTriggerBase")
  public async create(@Body() body: { userId: string; items: { productId: string; quantity: number }[]; total: number }) {
    return this.oederService.createOrder(body.userId, body.items, body.total);
  }
}
