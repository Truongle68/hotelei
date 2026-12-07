type HotelOverviewProps = {
  description: string;
};

export function HotelOverview({ description }: HotelOverviewProps) {
  return (
    <section>
      <h2>About this hotel</h2>
      <p>{description}</p>
    </section>
  );
}