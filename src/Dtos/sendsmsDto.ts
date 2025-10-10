// src/Dtos/send-sms.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SendSmsDto {
  @ApiProperty({ example: '+989121234567', description: 'Phone number to send the SMS to' })
  @IsString()
  phoneNumber: string;

  @ApiProperty({ example: 'Your verification code is 1234', description: 'Message content' })
  @IsString()
  message: string;
}