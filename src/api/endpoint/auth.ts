import type { AxiosResponse } from "axios";
import { type LoginBody, type LoginResponse } from "../../types/auth";
import { axiosInstance } from "../axios";

export const LoginUser = async (body: LoginBody): Promise<LoginResponse> => {
  try {
    const response: AxiosResponse<LoginResponse> = await axiosInstance.post("users/login", body);

    if (!response.data.success) {
      throw new Error("فشل تسجيل الدخول");
    }

    return response.data;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تسجيل الدخول";
    console.error("Login error:", message);
    throw new Error(message);
  }
};
