import { HotelCard } from "./hotel-card";

export type HotelListingItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
};

type HotelListingProps = {
  hotels: HotelListingItem[];
};

export function HotelListing({ hotels }: HotelListingProps) {
  if (hotels.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No hotels found.
      </p>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} {...hotel} />
      ))}
    </section>
  );
}