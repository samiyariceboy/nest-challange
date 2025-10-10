import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'Unique product identifier' })
  @IsString()
  productId: string;

  @ApiProperty({ example: 2, description: 'Quantity of the product to order' })
  @IsNumber()
  quantity: number;

  @ApiProperty({ example: 50000, description: 'Total amount for the order' })
  @IsNumber()
  amount: number;
}
