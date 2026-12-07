import type { Hotel } from "../../domain/entities/hotel";
import type { HotelRepository } from "../../domain/repository/hotel.repository";

export class GetFeaturedHotels {
  constructor(private readonly hotelRepository: HotelRepository) {}

  async execute(): Promise<Hotel[]> {
    return this.hotelRepository.findFeatured();
  }
}
