type HotelHeroProps = {
  name: string;
  description: string;
};

export function HotelHero({ name, description }: HotelHeroProps) {
  return (
    <section>
      <h1>{name}</h1>
      <p>{description}</p>
    </section>
  );
}