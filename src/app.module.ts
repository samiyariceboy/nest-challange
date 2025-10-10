import { Module } from '@nestjs/common';
import { AppController } from './controllers/app.controller';
import { AppService } from './services/app.service';
import { SmsService } from './services/sms.service';
import { SmsController } from './controllers/sms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SmsLog } from './Domain/Entities/sms-logs.entity';
import { EventBusModule } from './Modules/event-bus.module';
import { OrderController } from './controllers/order.controller';
import { OrderService } from './services/order.service';
import { InventoryClient } from './Clients/InventoryClient';
import { InventoryListener } from './services/order.consumer.service';
import { PaymentClient } from './Clients/PaymentClient';
import { PaymentListener } from './services/payment.consumer.service';
import { SagaOrchestrator } from './services/order.saga.Orchestrator.service';
import { orderPublisherService } from './services/order.publisher.service';
import { PaymentService } from './services/payment.service';
import { OrderSaga } from './services/order-saga.service';
import { Order } from './Domain/Entities/order.entity';
import { PaymentTransaction } from './Domain/Entities/paymentTransaction.entity';
import { InventoryReservation } from './Domain/Entities/inventoryReservation.entity';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { PaymentModule } from './Modules/payment.module';
import { InventoryService } from './services/inventory.service';

@Module({
  imports: [
    EventBusModule,
    PaymentModule,
    EventEmitterModule.forRoot(),
    
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'localhost',
      port: 1433,
      username: 'sa',
      password: 'samiyarIranserver.ir',
      database: 'Mahdad-Challange-Db',
      entities: [SmsLog, Order, PaymentTransaction, InventoryReservation],
      synchronize: true,
      extra: {
        options: {
          encrypt: false,
          trustServerCertificate: true,
        },
      },
    }),

    TypeOrmModule.forFeature([SmsLog, Order, PaymentTransaction, InventoryReservation]),
  ],
  controllers: [
       AppController,
       SmsController,
       OrderController
    ],
  providers: [

    OrderService,
    orderPublisherService,
    SagaOrchestrator,

    AppService,
    SmsService,
    InventoryClient,
    InventoryService,
    InventoryListener,
    OrderSaga
  ],
})
export class AppModule { }
