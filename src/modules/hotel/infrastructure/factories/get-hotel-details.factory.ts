import { GetHotelDetails } from "../../application/use-cases/get-hotel-details";
import { HotelRepositoryMock } from "../repository/hotel.repository.mock";

export function createGetHotelDetails() {
  const repository = new HotelRepositoryMock();

  return new GetHotelDetails(repository);
}