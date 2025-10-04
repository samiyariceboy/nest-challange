import { Controller, Post, Body } from '@nestjs/common';
import { SmsLog } from 'src/Domain/Entities/sms-logs.entity';
import { Resilient } from 'src/Infrastructure/resilienceInterceptor';
import { SmsService } from 'src/services/sms.service';

@Controller('sms')
export class SmsController {
  constructor(private readonly service: SmsService) {}

  @Post('send-sms')
  @Resilient({ retries: 3, circuitBreaker: true })
  public async sendSms(@Body('phoneNumber') phoneNumber: string, @Body('message') message: string) 
   : Promise<SmsLog> {
    return this.service.sendSms(phoneNumber, message);
  }
}