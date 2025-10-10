import { Controller, Post, Body } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { CreateOrderDto } from "src/Dtos/createOrderDto";
import { CreateTriggerBaseOrderDto } from "src/Dtos/createTriggerOrderDto";
import { OrderSaga } from "src/services/ApplicationServices/order-saga.service";
import { orderPublisherService } from "src/services/ApplicationServices/order.publisher.service";

@ApiTags('orders')
@Controller("orders")
export class OrderController {
  public constructor(private readonly saga: OrderSaga,
             private readonly oederService: orderPublisherService
            ) {}

  @Post("create")
  public async createOrder(@Body() body: CreateOrderDto): Promise<string> {
    await this.saga.execute(body);
    return "Order flow executed (check logs for saga result)";
  }

  @Post("createTriggerBase")
  public async create(@Body() body: CreateTriggerBaseOrderDto) {
    return this.oederService.createOrder(body);
  }
}
