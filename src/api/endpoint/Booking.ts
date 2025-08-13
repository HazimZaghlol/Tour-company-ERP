import type { GetBookingsResponse } from "@/types/Booking";
import type { AxiosResponse } from "axios";
import { axiosInstance } from "../axios";

export const getBookings = async (): Promise<GetBookingsResponse> => {
  try {
    const response: AxiosResponse<GetBookingsResponse> = await axiosInstance.get("bookings");
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل الحجوزات";
    console.error("Get bookings error:", message);
    throw new Error(message);
  }
};
