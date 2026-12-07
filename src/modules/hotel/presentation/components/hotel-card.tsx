import Link from "next/link";

type HotelCardProps = {
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
};

export function HotelCard({
  name,
  slug,
  description,
  image,
  location,
}: HotelCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border bg-white">
      <Link href={`/hotels/${slug}`}>
        <div className="overflow-hidden">
          <img
            src={image}
            alt={name}
            className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="space-y-2 p-5">
          <p className="text-sm text-muted-foreground">{location}</p>

          <h3 className="text-xl font-semibold">{name}</h3>

          <p className="line-clamp-2 text-sm leading-6 text-gray-600">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}