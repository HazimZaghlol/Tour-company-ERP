import type { CreateHotelBody, CreateHotelResponse, GetHotelsResponse, Hotel, UpdateHotelBody, UpdateHotelResponse } from "@/types/hotels";
import type { AxiosResponse } from "axios";
import { axiosInstance } from "../axios";

export const getAllHotels = async (): Promise<GetHotelsResponse> => {
  try {
    const response: AxiosResponse<GetHotelsResponse> = await axiosInstance.get("hotels");
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل الفنادق";
    console.error("Get hotels error:", message);
    throw new Error(message);
  }
};

export const createHotel = async (body: CreateHotelBody): Promise<Hotel> => {
  try {
    const response: AxiosResponse<CreateHotelResponse> = await axiosInstance.post("hotels", body);
    return response.data.hotel;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء إضافة الفندق";
    console.error("Create hotel error:", message);
    throw new Error(message);
  }
};

export const updateHotel = async (id: number, data: UpdateHotelBody): Promise<UpdateHotelResponse> => {
  try {
    const response: AxiosResponse<UpdateHotelResponse> = await axiosInstance.put(`hotels/${id}`, data);
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء تحديث بيانات الفندق";
    console.error("Update hotel error:", message);
    throw new Error(message);
  }
};

export const deleteHotel = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`hotels/${id}`);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء حذف الفندق";
    console.error("Delete hotel error:", message);
    throw new Error(message);
  }
};
