type HotelGalleryProps = {
  images: string[];
};

export function HotelGallery({ images }: HotelGalleryProps) {
  const galleryImages = images.slice(0, 3);

  if (galleryImages.length === 0) {
    return null;
  }

  if (galleryImages.length === 1) {
    return (
      <section className="grid grid-cols-1">
        <img
          src={galleryImages[0]}
          alt="Hotel"
          className="h-[400px] w-full rounded-xl object-cover"
        />
      </section>
    );
  }

  if (galleryImages.length === 2) {
    return (
      <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {galleryImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Hotel image ${index + 1}`}
            className="h-[300px] w-full rounded-xl object-cover"
          />
        ))}
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-3 md:grid-cols-2 md:grid-rows-2">
      <img
        src={galleryImages[0]}
        alt="Hotel main image"
        className="h-[300px] w-full rounded-xl object-cover md:row-span-2 md:h-full"
      />

      {galleryImages.slice(1).map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Hotel image ${index + 2}`}
          className="h-[200px] w-full rounded-xl object-cover md:h-full"
        />
      ))}
    </section>
  );
}