import type { Company, CreateCompanyBody, CreateCompanyResponse, GetCompaniesResponse, UpdateCompanyBody, UpdateCompanyResponse } from "@/types/Companies";
import { axiosInstance } from "../axios";
import type { AxiosResponse } from "axios";

export const getAllCompanies = async (): Promise<GetCompaniesResponse> => {
  try {
    const response: AxiosResponse<GetCompaniesResponse> = await axiosInstance.get("companies");
    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل الشركات";
    console.error("Get companies error:", message);
    throw new Error(message);
  }
};

export const createCompany = async (body: CreateCompanyBody): Promise<Company> => {
  try {
    const response: AxiosResponse<CreateCompanyResponse> = await axiosInstance.post("companies", body);
    return response.data.company;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء إضافة الشركة";
    console.error("Create company error:", message);
    throw new Error(message);
  }
};

export const updateCompany = async (id: number, body: UpdateCompanyBody): Promise<Company> => {
  try {
    const response: AxiosResponse<UpdateCompanyResponse> = await axiosInstance.put(`companies/${id}`, body);
    return response.data.company;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء تحديث بيانات الشركة";
    console.error("Update company error:", message);
    throw new Error(message);
  }
};

export const deleteCompany = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`companies/${id}`);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ أثناء حذف الشركة";
    console.error("Delete company error:", message);
    throw new Error(message);
  }
};
