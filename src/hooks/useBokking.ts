import { getBookings } from "@/api/endpoint/Booking";
import type { GetBookingsResponse } from "@/types/Booking";
import { useQuery } from "@tanstack/react-query";

export const useGetAllBookingsQuery = () => {
  return useQuery<GetBookingsResponse>({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });
};
