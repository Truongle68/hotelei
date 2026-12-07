import type { Hotel } from "../../domain/entities/hotel";
import { HotelRepository } from "../../domain/repository/hotel.repository";
import { HOTEL_MOCK_DATA } from "../mock/hotel.mock-data";

export class HotelRepositoryMock implements HotelRepository {
  async findAll(): Promise<Hotel[]> {
    return HOTEL_MOCK_DATA;
  }

  async findById(id: string): Promise<Hotel | null> {
    return HOTEL_MOCK_DATA.find((hotel) => hotel.id === id) ?? null;
  }

  async findBySlug(slug: string): Promise<Hotel | null> {
    return HOTEL_MOCK_DATA.find((hotel) => hotel.slug === slug) ?? null;
  }

  async findFeatured(): Promise<Hotel[]> {
    return HOTEL_MOCK_DATA;
  }

  async search(filters: {
    keyword?: string;
    city?: string;
    minStarRating?: number;
  }): Promise<Hotel[]> {
    return HOTEL_MOCK_DATA.filter((hotel) => {
      const matchesKeyword =
        !filters.keyword ||
        hotel.name.toLowerCase().includes(filters.keyword.toLowerCase());

      const matchesCity =
        !filters.city ||
        hotel.address.city.toLowerCase() === filters.city.toLowerCase();

      const matchesStarRating =
        filters.minStarRating === undefined ||
        hotel.starRating >= filters.minStarRating;

      return (
        matchesKeyword &&
        matchesCity &&
        matchesStarRating
      );
    });
  }
  }
