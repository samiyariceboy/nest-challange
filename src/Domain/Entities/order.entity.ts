import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";
import { orderStatus } from "../Enums/orderStatus";

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn("uuid")
  private id: string;

  @Column()
  private productId: string;

  @Column()
  private quantity: number;

  @Column({ default: orderStatus.PENDING })
  private status: orderStatus;

  @CreateDateColumn()
  private createdAt: Date;

  private constructor(productId: string, quantity: number) {
    this.productId = productId;
    this.quantity = quantity;
    this.status = orderStatus.PENDING;
  }

  public static Create(productId: string, quantity: number) : Order {
    return new Order(productId, quantity);
  }

  public markCompleted(): void {
    this.status = orderStatus.COMPLETED;
  }

  public markCancelled(): void {
    this.status = orderStatus.CANCELED;
  }

  public getId(): string {
    return this.id;
  }

  public getProductId(): string {
    return this.productId;
  }

  public getQuantity(): number {
    return this.quantity;
  }

  public getStatus(): orderStatus {
    return this.status;
  }
}