import { createCompany, deleteCompany, getAllCompanies, updateCompany } from "@/api/endpoint/Companies";
import type { CreateCompanyBody, UpdateCompanyBody } from "@/types/Companies";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllCompanies = () => {
  return useQuery({
    queryKey: ["companies"],
    queryFn: getAllCompanies,
  });
};

export const useCreateCompanyMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateCompanyBody) => createCompany(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      toast.success("تم إضافة الشركة بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء إضافة الشركة");
    },
  });
};

export const useUpdateCompanyMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: UpdateCompanyBody }) => updateCompany(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      toast.success("تم تحديث بيانات الشركة بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء تحديث بيانات الشركة");
    },
  });
};

export const useDeleteCompanyMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      toast.success("تم حذف الشركة بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء حذف الشركة");
    },
  });
};
