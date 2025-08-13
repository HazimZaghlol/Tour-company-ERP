import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCreateCompanyMutation, useDeleteCompanyMutation, useGetAllCompanies, useUpdateCompanyMutation } from "@/hooks/useCompanies";
import { GridData } from "@/components/ui/ag-grid-table";
import type { Company, CreateCompanyBody } from "@/types/Companies";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";
import { CompanyForm } from "@/components/companies/CompanyForm";

export const Route = createFileRoute("/dashboard/Companies")({
  component: Companies,
});

function Companies() {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [IsFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { data } = useGetAllCompanies();
  const companies = useMemo(() => {
    return (
      data?.companies.map((company) => ({
        ...company,
        phonesText: company.phones.map((p) => p.number).join(" / "),
        addresses: `${company.governorate} - ${company.city}`,
      })) ?? []
    );
  }, [data]);

  const { mutate: createCompany, isPending: isCreating } = useCreateCompanyMutation(() => {
    setIsFormOpen(false);
  });

  const { mutate: updateCompany, isPending: isUpdating } = useUpdateCompanyMutation(() => {
    setIsFormOpen(false);
    setSelectedCompany(null);
  });

  const { mutate: deleteCompany, isPending: isDeleting } = useDeleteCompanyMutation(() => {
    setIsDeleteOpen(false);
    setSelectedCompany(null);
  });

  const handleEdit = (company: Company) => {
    setSelectedCompany(company);
    setIsFormOpen(true);
  };

  const handleDelete = (company: Company) => {
    setSelectedCompany(company);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = (data: CreateCompanyBody) => {
    if (selectedCompany) {
      updateCompany({ id: selectedCompany.id, body: data });
    } else {
      createCompany(data);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">بيانات الشركات</h1>
        <Dialog open={IsFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedCompany(null)}>
              <Plus className="ml-2 h-4 w-4" />
              إضافة شركة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة شركة جديدة</DialogTitle>
            </DialogHeader>
            <CompanyForm company={selectedCompany} onSubmit={handleFormSubmit} isLoading={isCreating || isUpdating} onClose={() => setIsFormOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة الشركات</CardTitle>
        </CardHeader>
        <CardContent>
          <GridData
            enableCellTextSelection
            columnDefs={[
              {
                field: "name",
                headerName: "اسم الشركة",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "phonesText",
                headerName: "أرقام الهاتف",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "addresses",
                headerName: "العنوان",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "email",
                headerName: "البريد الإلكتروني",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "actions",
                headerName: "الإجراءات",
                cellRenderer: (params: any) => {
                  const company = params.data;
                  return (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(company)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(company)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  );
                },
                sortable: false,
                filter: false,
              },
            ]}
            rowData={companies}
          />
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={() => selectedCompany && deleteCompany(selectedCompany.id)}
        title="حذف الفندق"
        description={`هل أنت متأكد من حذف الفندق ؟ `}
        isLoading={isDeleting}
      />
    </div>
  );
}
