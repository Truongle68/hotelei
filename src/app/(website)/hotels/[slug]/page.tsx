import { Suspense } from "react";
import { notFound } from "next/navigation";
import { createGetHotelDetails } from "@/modules/hotel/infrastructure/factories/get-hotel-details.factory";
import { HotelOverview } from "@/modules/hotel/presentation/components/hotel-overview";
import { HotelGallery } from "@/modules/hotel/presentation/components/hotel-gallery";

type HotelPageProps = {
  params: Promise<{ slug: string }>;
};

export default function HotelPage({ params }: HotelPageProps) {
  return (
    <Suspense fallback={<p>Loading hotel...</p>}>
      <HotelContent params={params} />
    </Suspense>
  );
}

async function HotelContent({ params }: HotelPageProps) {
  const { slug } = await params;

  const getHotelDetails = createGetHotelDetails();
  const hotel = await getHotelDetails.execute(slug);

  if (!hotel) {
    notFound();
  }

  return (
  <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-6 md:py-12">
    <section className="space-y-2">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {hotel.name}
      </h1>

      <p className="text-sm text-muted-foreground md:text-base">
        {hotel.address.city}, {hotel.address.country}
      </p>
    </section>

    <HotelGallery images={hotel.images} />

    <section className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <HotelOverview description={hotel.description} />
      </div>

      <aside className="rounded-xl border p-6">
        <h2 className="text-xl font-semibold">
          Hotel information
        </h2>

        <p className="mt-4 text-gray-600">
          Explore the hotel and its facilities.
        </p>
      </aside>
    </section>
  </main>
);
}