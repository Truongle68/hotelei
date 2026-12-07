export interface Hotel {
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

  createdAt: Date;
  updatedAt: Date;
}
