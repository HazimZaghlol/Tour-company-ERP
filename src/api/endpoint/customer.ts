import type { AxiosResponse } from "axios";
import { axiosInstance } from "../axios";
import type { Client, CreateClientBody, GetClientsResponse } from "@/types/customers";

export const getClients = async (): Promise<GetClientsResponse> => {
  try {
    const response: AxiosResponse<GetClientsResponse> = await axiosInstance.get("clients");
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل العملاء";
    console.error("Get clients error:", message);
    throw new Error(message);
  }
};

export const createClient = async (body: CreateClientBody): Promise<Client> => {
  console.log(body);

  try {
    const response: AxiosResponse<Client> = await axiosInstance.post("clients", body);
    return response.data;
  } catch (error: unknown) {
    console.log(error);
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء إضافة العميل";
    console.error("Create client error:", message);
    throw new Error(message);
  }
};

export const updateClient = async (id: number, body: CreateClientBody): Promise<Client> => {
  try {
    const response: AxiosResponse<Client> = await axiosInstance.put(`clients/${id}`, body);
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء تحديث بيانات العميل";
    console.error("Update client error:", message);
    throw new Error(message);
  }
};

export const deleteClient = async (id: number): Promise<void> => {
  try {
    console.log(id);
    await axiosInstance.delete(`clients/${id}`);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء حذف العميل";
    console.error("Delete client error:", message);
    throw new Error(message);
  }
};
