import { FacilityItem } from "./ui/facility-item";

type HotelFacilitiesProps = {
  facilities: string[];
};

export function HotelFacilities({ facilities }: HotelFacilitiesProps) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">Facilities</h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {facilities.map((facility) => (
          <FacilityItem key={facility} name={facility} />
        ))}
      </div>
    </section>
  );
}