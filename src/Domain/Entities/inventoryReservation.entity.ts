import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("inventory_reservations")
export class InventoryReservation {
  @PrimaryGeneratedColumn("uuid")
  private id: string;

  @Column()
  private productId: string;

  @Column()
  private reservedQuantity: number;

  @CreateDateColumn()
  private createdAt: Date;

  private constructor(productId: string, reservedQuantity: number) {
    this.productId = productId;
    this.reservedQuantity = reservedQuantity;
  }

  public static Reserve(productId: string, reservedQuantity: number): InventoryReservation {
    return new InventoryReservation(productId, reservedQuantity);
  }

  public getId(): string {
    return this.id;
  }

  public getProductId(): string {
    return this.productId;
  }

  public getReservedQuantity(): number {
    return this.reservedQuantity;
  }
}
