import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UmrahAgentForm } from "@/components/umrah-agents/UmrahAgentForm";
import { GridData } from "@/components/ui/ag-grid-table";
import { useCreateUmrahAgentMutation, useDeleteUmrahAgentMutation, useGetAllAgentsQuery, useUpdateUmrahAgentMutation } from "@/hooks/useAgents";
import type { CreateUmrahAgentBody, UmrahAgent } from "@/types/agents";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";

export const Route = createFileRoute("/dashboard/umrah-agents")({
  component: UmrahAgents,
});

function UmrahAgents() {
  const [selectedAgent, setSelectedAgent] = useState<UmrahAgent | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { data } = useGetAllAgentsQuery();

  const agents = useMemo(() => {
    return (
      data?.agents?.map((agent) => ({
        ...agent,
        phoneText: agent.phones.map((p) => p.number).join(" / "),
        address: `${agent.governorate} - ${agent.city}`,
      })) ?? []
    );
  }, [data]);

  const { mutate: createUmrahAgent, isPending: isCreating } = useCreateUmrahAgentMutation(() => {
    setIsFormOpen(false);
  });
  const { mutate: updateUmrahAgent, isPending: isUpdating } = useUpdateUmrahAgentMutation(() => {
    setIsFormOpen(false);
    setSelectedAgent(null);
  });

  const { mutate: deleteUmrahAgent, isPending: isDeleting } = useDeleteUmrahAgentMutation(() => {
    setIsDeleteOpen(false);
    setSelectedAgent(null);
  });

  const handleEdit = (agent: UmrahAgent) => {
    setSelectedAgent(agent);
    setIsFormOpen(true);
  };

  const handleDelete = (agent: UmrahAgent) => {
    setSelectedAgent(agent);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = (data: CreateUmrahAgentBody) => {
    if (selectedAgent) {
      updateUmrahAgent({ id: selectedAgent.id, data });
    } else {
      createUmrahAgent(data);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">بيانات مناديب العمرة</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedAgent(null)}>
              <Plus className="ml-2 h-4 w-4" />
              إضافة مندوب جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogHeader>
                <DialogTitle>{selectedAgent ? "تعديل بيانات المندوب" : "إضافة مندوب عمرة جديد"}</DialogTitle>
              </DialogHeader>
            </DialogHeader>
            <UmrahAgentForm agent={selectedAgent} onSubmit={handleFormSubmit} isLoading={isCreating || isUpdating} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة مناديب العمرة</CardTitle>
        </CardHeader>
        <CardContent>
          <GridData
            enableCellTextSelection
            columnDefs={[
              { field: "name", headerName: "الاسم", filter: true, floatingFilter: true },
              { field: "phoneText", headerName: "الهاتف", filter: true, floatingFilter: true },
              { field: "address", headerName: "العنوان", filter: true, floatingFilter: true },
              {
                field: "actions",
                headerName: "الإجراءات",
                cellRenderer: (params: any) => {
                  const agent = params.data;
                  return (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(agent)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(agent)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  );
                },
                sortable: false,
                filter: false,
              },
            ]}
            rowData={agents}
          />
        </CardContent>
      </Card>
      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={() => selectedAgent && deleteUmrahAgent(selectedAgent.id)}
        title="حذف العميل"
        description={` هل أنت متأكد أنك تريد حذف العميل ؟ `}
        isLoading={isDeleting}
      />
    </div>
  );
}
