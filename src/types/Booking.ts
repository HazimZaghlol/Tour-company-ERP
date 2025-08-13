export type Booking = {
  id: number;
  clientId: number;
  hotelId: number;
  companyId: number | null;
  checkInDate: string;
  checkOutDate: string;
  adultsCount: number;
  childrenFreeCount: number;
  childrenWithCostCount: number;
  paymentMethod: string;
  totalSellingPrice: string;
  totalPaid: string;
  remainingAmount: string;
  notes: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  Client: {
    id: number;
    name: string;
    idNumber: string;
    city: string;
    governorate: string;
    createdAt: string;
    updatedAt: string;
  };
  Hotel: {
    id: number;
    name: string;
    city: string;
    governorate: string;
    stars: number;
    email: string;
    createdAt: string;
    updatedAt: string;
  };
  Company: {
    id: number;
    name: string;
    city: string;
    governorate: string;
    address: string;
    email: string;
    createdAt: string;
    updatedAt: string;
  } | null;
  rooms: Room[];
  transportation: Transportation[];
  payments: Payment[];
};

export type Room = {
  id: number;
  bookingId: number;
  roomType: string;
  roomView: string;
  roomCount: number;
  nightsCount: number;
  costPricePerRoom: string;
  sellingPricePerRoom: string;
  totalCostPrice: string;
  totalSellingPrice: string;
  createdAt: string;
  updatedAt: string;
};

export type Transportation = {
  id: number;
  bookingId: number;
  transportationType: string;
  costPrice: string;
  sellingPrice: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Payment = {
  id: number;
  bookingId: number;
  amount: string;
  paymentMethod: string;
  paymentDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type GetBookingsResponse = {
  success: boolean;
  message: string;
  bookings: Booking[];
};
