import { createUmrahAgent, deleteUmrahAgent, getAgents, updateUmrahAgent } from "@/api/endpoint/agents";
import type { CreateUmrahAgentBody, GetAgentsResponse } from "@/types/agents";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllAgentsQuery = () => {
  return useQuery<GetAgentsResponse>({
    queryKey: ["umrah-agents"],
    queryFn: getAgents,
  });
};

export const useCreateUmrahAgentMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateUmrahAgentBody) => createUmrahAgent(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["umrah-agents"] });
      toast.success("تم إضافة المندوب بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء إضافة المندوب");
    },
  });
};

export const useUpdateUmrahAgentMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateUmrahAgentBody }) => updateUmrahAgent(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["umrah-agents"] });
      toast.success("تم تعديل بيانات المندوب بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء تعديل بيانات المندوب");
    },
  });
};

export const useDeleteUmrahAgentMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteUmrahAgent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["umrah-agents"] });
      toast.success("تم حذف المندوب بنجاح");
      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء حذف المندوب");
    },
  });
};
