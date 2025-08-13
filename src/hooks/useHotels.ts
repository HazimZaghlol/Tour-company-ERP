// mutations/useCreateHotelMutation.ts
import { createHotel, deleteHotel, getAllHotels, updateHotel } from "@/api/endpoint/hotels";
import type { CreateHotelBody, UpdateHotelBody } from "@/types/hotels";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllHotels = () => {
  return useQuery({
    queryKey: ["hotels"],
    queryFn: getAllHotels,
  });
};

export const useCreateHotelMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateHotelBody) => createHotel(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
      toast.success("تم إضافة الفندق بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء إضافة الفندق");
    },
  });
};

export const useUpdateHotelMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateHotelBody }) => updateHotel(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
      toast.success("تم تحديث بيانات الفندق بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء تحديث بيانات الفندق");
    },
  });
};

export const useDeleteHotelMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteHotel(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
      toast.success("تم حذف الفندق بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء حذف الفندق");
    },
  });
};
