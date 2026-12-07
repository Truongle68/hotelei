import { createGetHotels } from "@/modules/hotel/infrastructure/factories/get-hotels-fatory";
import { HotelExplorer } from "@/modules/hotel/presentation/components/hotel-explorer";
import { Suspense } from "react";

export default async function HotelsPage() {
  const getHotels = createGetHotels();

  const hotels = await getHotels.execute();

  const hotelItems = hotels.map((hotel) => ({
    id: hotel.id,
    name: hotel.name,
    slug: hotel.slug,
    description: hotel.description,
    image: hotel.images[0],
    location: `${hotel.address.city}, ${hotel.address.country}`,
    starRating: hotel.starRating
  }));

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 md:px-6 md:py-16">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Discover
        </p>

        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
          Explore our hotels
        </h1>

        <p className="max-w-2xl text-gray-600">
          Discover exceptional destinations and find the perfect hotel
          for your next stay.
        </p>
      </section>

      <Suspense fallback={<p>Loading hotels...</p>}>
        <HotelExplorer hotels={hotelItems} />
      </Suspense>
    </main>
  );
}