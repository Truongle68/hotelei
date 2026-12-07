import type { Hotel } from "../../domain/entities/hotel";
import type { HotelRepository } from "../../domain/repository/hotel.repository";

import { HotelApi } from "../api/hotel.api";
import { HotelMapper } from "../mappers/hotel.mapper";
import { mockHotels } from "../mock/hotel.mock-data";

export class HotelRepositoryImpl implements HotelRepository {
  constructor(private readonly hotelApi: HotelApi) {}

  // api
  async findById(id: string): Promise<Hotel | null> {
    const dto = await this.hotelApi.findById(id);

    return dto ? HotelMapper.toDomain(dto) : null;
  }

  async findBySlug(slug: string): Promise<Hotel | null> {
    const dto = await this.hotelApi.findBySlug(slug);

    return dto ? HotelMapper.toDomain(dto) : null;
  }

  async findFeatured(): Promise<Hotel[]> {
    const dtos = await this.hotelApi.findFeatured();

    return dtos.map(HotelMapper.toDomain);
  }

  async search(filters: {
    keyword?: string;
    city?: string;
    minStarRating?: number;
  }): Promise<Hotel[]> {
    const dtos = await this.hotelApi.search(filters);

    return dtos.map(HotelMapper.toDomain);
  }
}
