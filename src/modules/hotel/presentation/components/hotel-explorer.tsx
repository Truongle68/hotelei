
"use client";

import { useMemo } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import { HotelListing } from "./hotel-listing";

export type HotelExplorerItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
  starRating: number;
};

type HotelExplorerProps = {
  hotels: HotelExplorerItem[];
};

export function HotelExplorer({ hotels }: HotelExplorerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // URL is the source of truth
  const keyword = searchParams.get("keyword") ?? "";
  const city = searchParams.get("city") ?? "";
  const rating = searchParams.get("rating") ?? "";
  const sort = searchParams.get("sort") ?? "recommended";

  function updateSearchParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  function clearFilters() {
    router.replace(pathname, { scroll: false });
  }

  const cities = useMemo(
    () => [...new Set(hotels.map((hotel) => hotel.location))].sort(),
    [hotels]
  );

  const filteredHotels = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    const filtered = hotels.filter((hotel) => {
      const matchesKeyword =
        hotel.name.toLowerCase().includes(normalizedKeyword) ||
        hotel.description.toLowerCase().includes(normalizedKeyword);

      const matchesCity = !city || hotel.location === city;

      const matchesRating =
        !rating || hotel.starRating >= Number(rating);

      return matchesKeyword && matchesCity && matchesRating;
    });

    // Sort the filtered results
    switch (sort) {
      case "rating-desc":
        return [...filtered].sort(
          (a, b) => b.starRating - a.starRating
        );

      case "name-asc":
        return [...filtered].sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      default:
        return filtered;
    }
  }, [hotels, keyword, city, rating, sort]);

  const activeFilters = [
    keyword ? { key: "keyword", label: `Search: ${keyword}` } : null,
    city ? { key: "city", label: city } : null,
    rating ? { key: "rating", label: `${rating}+ stars` } : null,
  ].filter(
    (filter): filter is { key: string; label: string } =>
      filter !== null
  );

  return (
    <div className="space-y-8">
      {/* Search and filters */}
      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            Find your stay
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-gray-900">
            Where would you like to stay?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Search */}
          <div className="space-y-2">
            <label
              htmlFor="hotel-keyword"
              className="text-sm font-medium text-gray-700"
            >
              Hotel name
            </label>

            <div className="flex items-center rounded-xl border border-border px-3 transition focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-100">
              <span aria-hidden="true" className="mr-2 text-gray-400">
                ⌕
              </span>
              <input
                id="hotel-keyword"
                type="search"
                placeholder="Search hotels..."
                value={keyword}
                onChange={(e) =>
                  updateSearchParam("keyword", e.target.value)
                }
                className="w-full bg-transparent py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <label
              htmlFor="hotel-city"
              className="text-sm font-medium text-gray-700"
            >
              Destination
            </label>

            <select
              id="hotel-city"
              value={city}
              onChange={(e) =>
                updateSearchParam("city", e.target.value)
              }
              className="w-full rounded-xl border border-border bg-white px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
            >
              <option value="">All destinations</option>
              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <label
              htmlFor="hotel-rating"
              className="text-sm font-medium text-gray-700"
            >
              Minimum rating
            </label>

            <select
              id="hotel-rating"
              value={rating}
              onChange={(e) =>
                updateSearchParam("rating", e.target.value)
              }
              className="w-full rounded-xl border border-border bg-white px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
            >
              <option value="">Any rating</option>
              <option value="3">3 stars & above</option>
              <option value="4">4 stars & above</option>
              <option value="5">5 stars</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results heading and sorting */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-muted-foreground">
              Explore our collection
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
              Hotels and resorts
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredHotels.length}{" "}
              {filteredHotels.length === 1 ? "property" : "properties"} found
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="hotel-sort"
              className="whitespace-nowrap text-sm text-muted-foreground"
            >
              Sort by
            </label>

            <select
              id="hotel-sort"
              value={sort}
              onChange={(e) =>
                updateSearchParam("sort", e.target.value)
              }
              className="min-w-44 rounded-xl border border-border bg-white px-3 py-2.5 text-sm font-medium text-gray-800 outline-none focus:border-gray-900"
            >
              <option value="recommended">Recommended</option>
              <option value="rating-desc">Highest rating</option>
              <option value="name-asc">Hotel name (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Active filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted-foreground">
              Active filters:
            </span>

            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => updateSearchParam(filter.key, "")}
                className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200"
                aria-label={`Remove ${filter.label} filter`}
              >
                {filter.label}
                <span aria-hidden="true">×</span>
              </button>
            ))}

            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-gray-900"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Hotel cards */}
        {filteredHotels.length > 0 ? (
          <HotelListing hotels={filteredHotels} />
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
            <div className="text-3xl" aria-hidden="true">
              ⌕
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              No hotels found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              We couldn't find any properties matching your search.
              Try changing your destination or adjusting your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-gray-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
