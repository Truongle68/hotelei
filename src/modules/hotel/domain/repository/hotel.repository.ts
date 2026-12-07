import { Hotel } from "../entities/hotel";

export interface HotelRepository {
  findAll(): Promise<Hotel[]>;
  findById(id: string): Promise<Hotel | null>;

  findBySlug(slug: string): Promise<Hotel | null>;

  findFeatured(): Promise<Hotel[]>;

  search(filters: {
    keyword?: string;
    city?: string;
    minStarRating?: number;
  }): Promise<Hotel[]>;
}
