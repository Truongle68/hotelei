import { GetFeaturedHotels } from "../../application/use-cases/get-featured-hotels";
import { HotelRepositoryMock } from "../repository/hotel.repository.mock";

export function createGetFeaturedHotels() {
  const repository = new HotelRepositoryMock();

  return new GetFeaturedHotels(repository);
}