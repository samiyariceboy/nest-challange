import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PaymentTransaction } from "src/Domain/Entities/paymentTransaction.entity";

@Injectable()
export class PaymentService {
  public constructor(
    @InjectRepository(PaymentTransaction)
    private readonly paymentRepo: Repository<PaymentTransaction>,
  ) {}

  public async processPayment(orderId: string, amount: number): Promise<PaymentTransaction> {
    const transaction = PaymentTransaction.Create(orderId, amount);

    // simulate payament status
    const isSuccess = Math.random() > 0.3; // 70% success | 30% failed
    if (isSuccess) {
      transaction.markSuccess();
    } else {
      transaction.markFailed();
    }

    return await this.paymentRepo.save(transaction);
  }

  public async refund(payment: PaymentTransaction) {
    //TODO: refund payment.
  }
}
