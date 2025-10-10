import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { InventoryReservation } from "src/Domain/Entities/inventoryReservation.entity";

@Injectable()
export class InventoryService {
  public constructor(
    @InjectRepository(InventoryReservation)
    private readonly inventoryRepo: Repository<InventoryReservation>,
  ) {}

  public async reserve(productId: string, quantity: number): Promise<InventoryReservation> {
    // todo: check available real inventory and then reserve!
    const reservation = InventoryReservation.Reserve(productId, quantity);
    return await this.inventoryRepo.save(reservation);
  }

  public async release(reservation: InventoryReservation): Promise<void> {
    await this.inventoryRepo.remove(reservation);
  }
}
