import type { Hotel } from "../../domain/entities/hotel";
import type { HotelRepository } from "../../domain/repository/hotel.repository";

export interface SearchHotelsInput {
  keyword?: string;
  city?: string;
  minStarRating?: number;
}

export class SearchHotels {
  constructor(private readonly hotelRepository: HotelRepository) {}

  async execute(input: SearchHotelsInput): Promise<Hotel[]> {
    if (
      input.minStarRating !== undefined &&
      (input.minStarRating < 1 || input.minStarRating > 5)
    ) {
      throw new Error("Minimum star rating must be between 1 and 5");
    }

    return this.hotelRepository.search({
      keyword: input.keyword?.trim(),
      city: input.city?.trim(),
      minStarRating: input.minStarRating,
    });
  }
}
