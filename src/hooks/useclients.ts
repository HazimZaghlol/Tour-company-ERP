import { createClient, deleteClient, getClients, updateClient } from "@/api/endpoint/customer";
import type { CreateClientBody, GetClientsResponse } from "@/types/customers";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllClientsQuery = () => {
  return useQuery<GetClientsResponse>({
    queryKey: ["clients"],
    queryFn: getClients,
  });
};

export const useCreateClientMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateClientBody) => createClient(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("تم إضافة العميل الجديد إلى قاعدة البيانات");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء إضافة العميل");
    },
  });
};

export const useUpdateClientMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateClientBody }) => updateClient(id, data),

    onSuccess: () => {
      toast.success("تم تحديث بيانات العميل بنجاح");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      onSuccessCallback?.();
    },

    onError: (error) => {
      toast.error("فشل التحديث: " + (error as Error).message);
    },
  });
};

export const useDeleteClientMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteClient(id),

    onSuccess: () => {
      toast.success("تم حذف العميل بنجاح");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      onSuccessCallback?.();
    },

    onError: (error) => {
      toast.error("فشل الحذف: " + (error as Error).message);
    },
  });
};
