import { forwardRef, Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentClient } from 'src/Clients/PaymentClient';
import { InventoryReservation } from 'src/Domain/Entities/inventoryReservation.entity';
import { Order } from 'src/Domain/Entities/order.entity';
import { PaymentTransaction } from 'src/Domain/Entities/paymentTransaction.entity';
import { SmsLog } from 'src/Domain/Entities/sms-logs.entity';
import { PaymentListener } from 'src/services/ConsumerServices/payment.consumer.service';
import { PaymentService } from 'src/services/DomainServices/payment.service';

@Module({
  imports: [
        EventEmitterModule.forRoot(),
        TypeOrmModule.forFeature([SmsLog, Order, PaymentTransaction, InventoryReservation]),
  ],
  providers: [
      PaymentClient,
      PaymentService,
      PaymentListener
    ],
  exports: [
    PaymentClient,
    PaymentService
  ],
})
export class PaymentModule {}
