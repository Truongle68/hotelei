import { HomeHero } from "@/modules/shared/presentation/components/home-hero";
import { FeaturedHotels } from "@/modules/hotel/presentation/components/featured-hotels";
import { createGetFeaturedHotels } from "@/modules/hotel/infrastructure/factories/get-featured-hotels.factory";

export default async function HomePage() {
    const getFeaturedHotels = createGetFeaturedHotels();

    const hotels = await getFeaturedHotels.execute();

    const featuredHotels = hotels.map((hotel) => ({
        id: hotel.id,
        name: hotel.name,
        slug: hotel.slug,
        description: hotel.description,
        image: hotel.images[0],
        location: `${hotel.address.city}, ${hotel.address.country}`,
    }))
  return (
    <>
      <HomeHero />

      <main className="mx-auto max-w-7xl space-y-20 px-4 py-16 md:px-6">
        <FeaturedHotels hotels={featuredHotels} />
      </main>
    </>
  );
}