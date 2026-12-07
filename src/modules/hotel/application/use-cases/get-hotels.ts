import { HotelRepository } from "../../domain/repository/hotel.repository";

export class GetHotels {
  constructor(
    private readonly hotelRepository: HotelRepository
  ) {}

  async execute() {
    return this.hotelRepository.findAll();
  }
}