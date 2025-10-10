import { Injectable, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SmsLog } from 'src/Domain/Entities/sms-logs.entity';

@Injectable()
export class SmsService {
    private readonly logger = new Logger(SmsService.name);

    public constructor(
        @InjectRepository(SmsLog)
        private readonly smsRepository: Repository<SmsLog>,
    ) { }

    public async sendSms(phoneNumber: string, message: string): Promise<SmsLog> {
        const smsLog = this.smsRepository.create(
            SmsLog.Create(phoneNumber, message),
        );

        try {
            const success = Math.random() > 1;
            await new Promise((result) => setTimeout(result, 300));

            if (!success) {
                throw new Error('External SMS API failed');
            }

            smsLog.markSuccess();
            await this.smsRepository.save(smsLog);

            this.logger.log(`SMS sent successfully to ${phoneNumber}`);
        } catch (err) {
            smsLog.markFailed(err.message);
            await this.smsRepository.save(smsLog);

            this.logger.error(
                `SMS sending failed for ${phoneNumber}: ${err.message}`,
            );
            throw err;
        }

        return smsLog;
    }
}
