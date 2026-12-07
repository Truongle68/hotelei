import { HotelCard } from "./hotel-card";

type FeaturedHotel = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
};

type FeaturedHotelsProps = {
  hotels: FeaturedHotel[];
};

export function FeaturedHotels({ hotels }: FeaturedHotelsProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Our selection
        </p>

        <h2 className="text-3xl font-bold tracking-tight">
          Featured Hotels
        </h2>

        <p className="max-w-2xl text-gray-600">
          Discover some of our selected destinations for your next stay.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} {...hotel} />
        ))}
      </div>
    </section>
  );
}