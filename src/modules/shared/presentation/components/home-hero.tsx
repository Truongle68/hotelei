import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-gray-900 px-6 py-24 text-primary-foreground">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary-foreground/80">
            Welcome to HoteLei
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Find your place
            <br />
            to unwind.
          </h1>

          <p className="max-w-lg text-base leading-7 text-primary-foreground/80 md:text-lg">
            Discover beautiful destinations, thoughtfully selected stays,
            and unforgettable experiences.
          </p>

          <Link
            href="/hotels"
            className="inline-flex rounded-md bg-white px-6 py-3 font-medium text-gray-900 transition hover:bg-gray-200"
          >
            Explore Hotels
          </Link>
        </div>
      </div>
    </section>
  );
}