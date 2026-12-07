export interface HotelApiDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  starRating: number;
  images: string[];
  facilities: string[];
  createdAt: string;
  updatedAt: string;
}

export class HotelApi {
  constructor(private readonly baseUrl: string) {}

  async findById(id: string): Promise<HotelApiDto | null> {
    return this.get(`/hotels/${encodeURIComponent(id)}`);
  }

  async findBySlug(slug: string): Promise<HotelApiDto | null> {
    return this.get(`/hotels/slug/${encodeURIComponent(slug)}`);
  }

  async findFeatured(): Promise<HotelApiDto[]> {
    return (await this.get<HotelApiDto[]>("/hotels/featured")) ?? [];
  }

  async search(filters: {
    keyword?: string;
    city?: string;
    minStarRating?: number;
  }): Promise<HotelApiDto[]> {
    const params = new URLSearchParams();

    if (filters.keyword) {
      params.set("keyword", filters.keyword);
    }

    if (filters.city) {
      params.set("city", filters.city);
    }

    if (filters.minStarRating !== undefined) {
      params.set("minStarRating", String(filters.minStarRating));
    }

    return (
      (await this.get<HotelApiDto[]>(`/hotels?${params.toString()}`)) ?? []
    );
  }

  private async get<T>(endpoint: string): Promise<T | null> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      cache: "no-store",
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Hotel API error: ${response.status}`);
    }

    return response.json() as Promise<T>;
  }
}
