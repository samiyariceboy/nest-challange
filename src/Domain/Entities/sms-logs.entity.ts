import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { status } from 'src/Domain/Enums/status';

// DDD Match
@Entity('sms_logs')
export class SmsLog {
  @PrimaryGeneratedColumn('uuid')
  private id: number;

  @Column()
  private phoneNumber: string;

  @Column()
  private message: string;

  @Column({ default: status.PENDING })
  private status: status;

  @Column({ nullable: true })
  private error: string;

  @CreateDateColumn()
  private createdAt: Date;

  private constructor(phoneNumber: string, message: string, status: status) {
    this.phoneNumber = phoneNumber;
    this.message = message;
    this.status = status;
  }

  public static Create(phoneNumber: string, message: string): SmsLog {
    return new SmsLog(phoneNumber, message, status.PENDING);
  }

  public markSuccess(): void {
    this.status = status.SUCCESS;
    this.error = null;
  }

  public markFailed(error: string): void {
    this.status = status.FAILED;
    this.error = error;
  }

  public getId(): number {
    return this.id;
  }

  public getPhoneNumber(): string {
    return this.phoneNumber;
  }

  public getMessage(): string {
    return this.message;
  }

  public getStatus(): status {
    return this.status;
  }

  public getError(): string {
    return this.error;
  }

  public getCreatedAt(): Date {
    return this.createdAt;
  }
}
