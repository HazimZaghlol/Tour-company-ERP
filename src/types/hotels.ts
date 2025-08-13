export type UpdateHotelBody = Partial<{
  name: string;
  city: string;
  governorate: string;
  stars: string;
  email: string;
  phones: string[];
}>;

export type CreateHotelBody = {
  name: string;
  governorate: string;
  city: string;
  stars: string;
  email: string;
  phones: string[];
};

export type HotelPhone = {
  id: number;
  number: string;
  hotelId: number;
  createdAt: string;
  updatedAt: string;
};

export type Hotel = {
  id: number;
  name: string;
  governorate: string;
  city: string;
  stars: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  phones: HotelPhone[];
};

export type GetHotelsResponse = {
  success: boolean;
  message: string;
  hotels: Hotel[];
};

export type CreateHotelResponse = {
  success: boolean;
  message: string;
  hotel: Hotel;
};

export interface UpdateHotelResponse {
  success: boolean;
  message: string;
  hotel: Hotel;
}
