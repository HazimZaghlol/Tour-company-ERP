import type { CreateUmrahAgentBody, GetAgentsResponse, UmrahAgent } from "@/types/agents";
import type { AxiosResponse } from "axios";
import { axiosInstance } from "../axios";

export const getAgents = async (): Promise<GetAgentsResponse> => {
  try {
    const response: AxiosResponse<GetAgentsResponse> = await axiosInstance.get("agents");
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل المناديب";
    console.error("Get agents error:", message);
    throw new Error(message);
  }
};

export const createUmrahAgent = async (body: CreateUmrahAgentBody): Promise<UmrahAgent> => {
  try {
    const response: AxiosResponse<UmrahAgent> = await axiosInstance.post("agents", body);
    return response.data;
  } catch (error: unknown) {
    console.error("Create umrah agent error:", error);
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء إضافة المندوب";
    throw new Error(message);
  }
};

export const updateUmrahAgent = async (id: number, data: CreateUmrahAgentBody): Promise<UmrahAgent> => {
  try {
    const response: AxiosResponse<UmrahAgent> = await axiosInstance.put(`agents/${id}`, data);
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء تعديل بيانات المندوب";
    console.error("Update agent error:", message);
    throw new Error(message);
  }
};

export const deleteUmrahAgent = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`agents/${id}`);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء حذف المندوب";
    console.error("Delete agent error:", message);
    throw new Error(message);
  }
};
