import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'Product identifier' })
  @IsString()
  productId: string;

  @ApiProperty({ example: 3, description: 'Quantity of that product' })
  @IsNumber()
  quantity: number;
}

export class CreateTriggerBaseOrderDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'User ID creating the order' })
  @IsString()
  userId: string;

  @ApiProperty({
    type: [OrderItemDto],
    description: 'Array of products and their quantities',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiProperty({ example: 150000, description: 'Total cost of all items' })
  @IsNumber()
  total: number;
}
