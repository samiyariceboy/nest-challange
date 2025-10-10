import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "src/Domain/Entities/order.entity";

@Injectable()
export class OrderService {
 public constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  public async createOrder(productId: string, quantity: number): Promise<Order> {
    const order = Order.Create(productId, quantity);
    return await this.orderRepo.save(order);
  }

  public async cancelOrder(order: Order): Promise<Order> {
    order.markCancelled();
    return await this.orderRepo.save(order);
  }

  public async completeOrder(order: Order): Promise<Order> {
    order.markCompleted();
    return await this.orderRepo.save(order);
  }
}
