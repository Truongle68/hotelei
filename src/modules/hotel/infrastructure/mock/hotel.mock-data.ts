import type { Hotel } from "../../domain/entities/hotel";

export const HOTEL_MOCK_DATA: Hotel[] = [
  {
    id: "hotel-001",
    name: "Meliá Vinpearl Danang Riverfront",
    slug: "melia-vinpearl-danang-riverfront",
    description:
      "A modern riverside hotel in the heart of Da Nang.",
    address: {
      street: "341 Tran Hung Dao",
      city: "Da Nang",
      country: "Vietnam",
    },
    starRating: 5,
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/930094754.jpg?k=1405fb2e26b0c02ec05b0957c453acb5696d506f607f9931c61aca31859e97d7&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/930095971.jpg?k=bf6696980ef4f0a4d99eb95c89b5df5512a5444098e18c04d0d18f96d9b7e908&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/930094035.jpg?k=19bd381877a6158153f2bcbb9da4da6a245cb9ce1bd7f34ddc6d3a978f723baa&o=",
    ],
    facilities: [
      "Swimming Pool",
      "Spa",
      "Fitness Center",
      "Restaurant",
    ],
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "hotel-002",
    name: "Meliá Vinpearl Danang Escape",
    slug: "melia-vinpearl-danang-escape",
    description:
      "Discover thoughtfully designed spaces and a comfortable getaway.",
    address: {
      street: "341 Tran Hung Dao",
      city: "Da Nang",
      country: "Vietnam",
    },
    starRating: 5,
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    ],
    facilities: [
      "Swimming Pool",
      "Spa",
      "Fitness Center",
      "Restaurant",
    ],
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "hotel-003",
    name: "Meliá Vinpearl Danang Retreat",
    slug: "melia-vinpearl-danang-retreat",
    description:
      "A peaceful destination designed for rest and memorable experiences.",
    address: {
      street: "341 Tran Hung Dao",
      city: "Da Nang",
      country: "Vietnam",
    },
    starRating: 5,
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
    ],
    facilities: [
      "Swimming Pool",
      "Spa",
      "Fitness Center",
      "Restaurant",
    ],
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
];