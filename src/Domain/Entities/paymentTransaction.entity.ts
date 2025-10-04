import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";
import { status } from "../Enums/status";


@Entity("payment_transactions")
export class PaymentTransaction {
  @PrimaryGeneratedColumn("uuid")
  private id: string;

  @Column()
  private orderId: string;

  @Column()
  private amount: number;

  @Column({ default: status.PENDING })
  private status: status;

  @CreateDateColumn()
  private createdAt: Date;

  private constructor(orderId: string, amount: number) {
    this.orderId = orderId;
    this.amount = amount;
    this.status = status.PENDING;
  }

  public static Create(orderId: string, amount: number): PaymentTransaction {
    return new PaymentTransaction(orderId, amount);
  }

  public markSuccess(): void {
    this.status = status.SUCCESS;
  }

  public markFailed(): void {
    this.status = status.FAILED;
  }

  public getId(): string {
    return this.id;
  }

  public getOrderId(): string {
    return this.orderId;
  }

  public getAmount(): number {
    return this.amount;
  }

  public getStatus(): status {
    return this.status;
  }
}
