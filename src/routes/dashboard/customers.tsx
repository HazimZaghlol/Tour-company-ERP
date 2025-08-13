import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CustomerForm } from "@/components/customers/CustomerForm";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";
import { useCreateClientMutation, useDeleteClientMutation, useGetAllClientsQuery, useUpdateClientMutation } from "@/hooks/useclients";
import type { Client, CreateClientBody } from "@/types/customers";
import { GridData } from "@/components/ui/ag-grid-table";

export const Route = createFileRoute("/dashboard/customers")({
  component: Customers,
});

function Customers() {
  const [selectedCustomer, setSelectedCustomer] = useState<Client | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { data } = useGetAllClientsQuery();

  const customers = useMemo(() => {
    return (data?.clients ?? []).map((c) => ({
      ...c,
      phonesText: c.phones.map((p) => p.number).join(" / "),
    }));
  }, [data]);

  const { mutate: createClient, isPending: isCreating } = useCreateClientMutation(() => setIsFormOpen(false));

  const { mutate: updateClient, isPending: isUpdating } = useUpdateClientMutation(() => {
    setIsFormOpen(false);
    setSelectedCustomer(null);
  });
  const { mutate: deleteClient, isPending: isDeleting } = useDeleteClientMutation(() => {
    setIsDeleteOpen(false);
    setSelectedCustomer(null);
  });

  const handleEdit = (customer: Client) => {
    setSelectedCustomer(customer);
    setIsFormOpen(true);
  };

  const handleDelete = (customer: Client) => {
    setSelectedCustomer(customer);
    setIsDeleteOpen(true);
  };

  // const handleView = (customer: Client) => {
  //   setSelectedCustomer(customer);
  //   setIsDetailsOpen(true);
  // };

  const handleFormSubmit = (data: CreateClientBody) => {
    if (selectedCustomer) {
      updateClient({ id: selectedCustomer.id, data });
    } else {
      createClient(data);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">بيانات العملاء</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedCustomer(null)}>
              <Plus className="w-4 h-4 ml-2" />
              إضافة عميل جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedCustomer ? "تعديل بيانات العميل" : "إضافة عميل جديد"}</DialogTitle>
            </DialogHeader>
            <CustomerForm client={selectedCustomer} onSubmit={handleFormSubmit} isLoading={isCreating || isUpdating} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة العملاء</CardTitle>
        </CardHeader>
        <CardContent>
          <GridData
            enableCellTextSelection={true}
            columnDefs={[
              { field: "name", headerName: "الاسم", filter: true, floatingFilter: true },
              {
                field: "phonesText",
                headerName: "أرقام الهاتف",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "idNumber",
                headerName: "رقم الهوية",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "city",
                headerName: "المدينة",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "governorate",
                headerName: "المحافظة",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "actions",
                headerName: "الإجراءات",
                cellRenderer: (params: any) => {
                  const customer = params.data;
                  return (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(customer)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(customer)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  );
                },
                sortable: false,
                filter: false,
              },
            ]}
            rowData={customers}
          />
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={() => selectedCustomer && deleteClient(selectedCustomer.id)}
        title="حذف العميل"
        description={` هل أنت متأكد أنك تريد حذف العميل ؟ `}
        isLoading={isDeleting}
      />
    </div>
  );
}
