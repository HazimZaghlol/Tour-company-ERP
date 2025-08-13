import { axiosInstance } from "@/api/axios";
import { useQuery } from "@tanstack/react-query";

export type GetGovernoratesResponse = {
  success: boolean;
  message: string;
  governorates: string[];
};

type GetCitiesResponse = {
  success: boolean;
  message: string;
  cities: string[];
};

export const useGovernoratesQuery = () => {
  return useQuery({
    queryKey: ["governorates"],
    queryFn: async () => {
      const { data } = await axiosInstance.get<GetGovernoratesResponse>("clients/static/governorates");
      return data.governorates;
    },
  });
};

export const useCitiesQuery = (governorate: string) => {
  return useQuery({
    queryKey: ["cities", governorate],
    enabled: !!governorate,
    queryFn: async () => {
      const { data } = await axiosInstance.get<GetCitiesResponse>(`clients/static/cities/${governorate}`);
      return data.cities;
    },
  });
};
