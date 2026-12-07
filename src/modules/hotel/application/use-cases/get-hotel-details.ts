import type { Hotel } from "../../domain/entities/hotel";
import type { HotelRepository } from "../../domain/repository/hotel.repository";

export class GetHotelDetails {
  constructor(private readonly hotelRepository: HotelRepository) {}

  async execute(slug: string): Promise<Hotel | null> {
    if (!slug.trim()) {
      return null;
    }

    return this.hotelRepository.findBySlug(slug);
  }
}
