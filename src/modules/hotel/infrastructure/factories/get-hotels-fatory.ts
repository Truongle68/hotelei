import { GetHotels } from "../../application/use-cases/get-hotels";
import { HotelRepositoryMock } from "../repository/hotel.repository.mock";

export function createGetHotels() {
  const repository = new HotelRepositoryMock();

  return new GetHotels(repository);
}