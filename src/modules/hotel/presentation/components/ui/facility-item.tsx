type FacilityItemProps = {
  name: string;
};

export function FacilityItem({ name }: FacilityItemProps) {
  return (
    <div className="flex items-center gap-2">
      <span aria-hidden="true">✓</span>
      <span>{name}</span>
    </div>
  );
}