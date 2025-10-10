import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SmsLog } from 'src/Domain/Entities/sms-logs.entity';
import { SendSmsDto } from 'src/Dtos/sendsmsDto';
import { Resilient } from 'src/Infrastructure/resilienceInterceptor';
import { SmsService } from 'src/services/ApplicationServices/sms.service';

@ApiTags('sms')
@Controller('sms')
export class SmsController {
  constructor(private readonly service: SmsService) {}

  @Post('send-sms')
  @Resilient({ retries: 3, circuitBreaker: true })
  public async sendSms(@Body() body: SendSmsDto) 
   : Promise<SmsLog> {
    return this.service.sendSms(body.phoneNumber, body.message);
  }
}