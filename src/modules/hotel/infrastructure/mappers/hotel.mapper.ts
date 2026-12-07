import type { Hotel } from "../../domain/entities/hotel";
import type { HotelApiDto } from "../api/hotel.api";

export class HotelMapper {
  static toDomain(dto: HotelApiDto): Hotel {
    return {
      id: dto.id,
      name: dto.name,
      slug: dto.slug,
      description: dto.description,

      address: {
        street: dto.address.street,
        city: dto.address.city,
        country: dto.address.country,
      },

      starRating: dto.starRating,
      images: dto.images,
      facilities: dto.facilities,

      createdAt: new Date(dto.createdAt),
      updatedAt: new Date(dto.updatedAt),
    };
  }
}